import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { supabaseAdmin } from '@/lib/supabase'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const { userId, plan } = session.metadata!

    await supabaseAdmin.from('subscriptions').upsert({
      user_id: userId,
      stripe_subscription_id: session.subscription as string,
      stripe_customer_id: session.customer as string,
      plan,
      status: 'active',
    })

    await supabaseAdmin
      .from('profiles')
      .update({ plan, stripe_customer_id: session.customer as string })
      .eq('id', userId)
  }

  if (event.type === 'customer.subscription.deleted') {
    const sub = event.data.object as Stripe.Subscription

    const { data } = await supabaseAdmin
      .from('subscriptions')
      .select('user_id')
      .eq('stripe_subscription_id', sub.id)
      .single()

    await supabaseAdmin
      .from('subscriptions')
      .update({ status: 'canceled' })
      .eq('stripe_subscription_id', sub.id)

    if (data) {
      await supabaseAdmin
        .from('profiles')
        .update({ plan: 'none' })
        .eq('id', data.user_id)
    }
  }

  if (event.type === 'customer.subscription.updated') {
    const sub = event.data.object as Stripe.Subscription

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const subAny = sub as any
    await supabaseAdmin
      .from('subscriptions')
      .update({
        status: sub.status,
        current_period_end: subAny.current_period_end
          ? new Date(subAny.current_period_end * 1000).toISOString()
          : null,
      })
      .eq('stripe_subscription_id', sub.id)
  }

  return NextResponse.json({ received: true })
}

import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

const PLANS = {
  starter: { priceId: process.env.STRIPE_STARTER_PRICE_ID!, name: 'Starter', apps: 3 },
  builder: { priceId: process.env.STRIPE_BUILDER_PRICE_ID!, name: 'Builder', apps: 10 },
  studio: { priceId: process.env.STRIPE_STUDIO_PRICE_ID!, name: 'Studio', apps: 30 },
}

export async function POST(req: NextRequest) {
  try {
    const { plan, userId, email } = await req.json()
    const planConfig = PLANS[plan as keyof typeof PLANS]
    if (!planConfig) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      customer_email: email,
      line_items: [{ price: planConfig.priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_URL}/dashboard?success=true&plan=${plan}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/pricing`,
      metadata: { userId, plan },
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

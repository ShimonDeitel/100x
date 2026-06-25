/**
 * revenueShare.ts
 *
 * Stub for the 100x revenue share system.
 *
 * Flow:
 *   Apple/RevenueCat → webhook → parseWebhook() → calculateSplit()
 *   → recordTransaction() → triggerStripeTransfer()
 *
 * 100x takes 15% of IAP revenue after Apple's cut (30% or 15% for small devs).
 *
 * Example:
 *   User earns $0.70 from a $0.99 IAP (Apple takes $0.29).
 *   100x takes 15% of $0.70 = $0.105.
 *   Developer receives $0.70 - $0.105 = $0.595.
 */

export const REVENUE_SHARE_RATE = 0.15 // 15%

export interface IAPEvent {
  appId: string
  transactionId: string
  productId: string
  grossRevenue: number   // what Apple received
  netRevenue: number     // what the developer received after Apple's cut
  currency: string
  timestamp: string
}

export interface RevenueSplit {
  transactionId: string
  developerPayout: number
  platformFee: number
  currency: string
}

/**
 * Calculate the 100x platform fee and developer payout from a RevenueCat webhook event.
 */
export function calculateSplit(event: IAPEvent): RevenueSplit {
  const platformFee = event.netRevenue * REVENUE_SHARE_RATE
  const developerPayout = event.netRevenue - platformFee

  return {
    transactionId: event.transactionId,
    developerPayout: Math.round(developerPayout * 100) / 100,
    platformFee: Math.round(platformFee * 100) / 100,
    currency: event.currency,
  }
}

/**
 * Parse a RevenueCat webhook payload into an IAPEvent.
 * In production this would handle the full RevenueCat event schema.
 */
export function parseWebhook(payload: Record<string, unknown>): IAPEvent | null {
  try {
    const event = payload.event as Record<string, unknown>
    if (!event || event.type !== 'INITIAL_PURCHASE') return null

    return {
      appId: event.app_id as string,
      transactionId: event.transaction_id as string,
      productId: event.product_id as string,
      grossRevenue: event.price as number,
      netRevenue: (event.price as number) * 0.7, // Apple's 30% cut
      currency: event.currency as string,
      timestamp: new Date().toISOString(),
    }
  } catch {
    return null
  }
}

/**
 * Stub: record the transaction in your database.
 */
export async function recordTransaction(split: RevenueSplit): Promise<void> {
  // TODO: write to Postgres/Firebase
  console.log('[revenueShare] recorded transaction', split)
}

/**
 * Stub: trigger a Stripe Connect transfer to the developer's connected account.
 */
export async function triggerStripeTransfer(
  developerStripeAccountId: string,
  split: RevenueSplit,
): Promise<{ transferId: string }> {
  // TODO: call Stripe API
  console.log('[revenueShare] stripe transfer stub', {
    to: developerStripeAccountId,
    amount: split.developerPayout,
    currency: split.currency,
  })
  return { transferId: `tr_stub_${split.transactionId}` }
}

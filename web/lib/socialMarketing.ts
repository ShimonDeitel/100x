// Auto-schedules 5 posts when an app ships
export function generateMarketingPosts(
  appName: string,
  appStoreUrl: string,
  description: string
) {
  const now = new Date()
  const day = (d: number) => new Date(now.getTime() + d * 24 * 60 * 60 * 1000)

  return [
    {
      scheduledAt: day(0),
      content: `Just launched: ${appName} — ${description} Download free on the App Store. ${appStoreUrl}`,
      platform: 'x',
    },
    {
      scheduledAt: day(2),
      content: `${appName} solves a real problem. ${description} Here's how it works → ${appStoreUrl}`,
      platform: 'x',
    },
    {
      scheduledAt: day(4),
      content: `If you've ever struggled with this, you need ${appName}. Free to download. ${appStoreUrl}`,
      platform: 'x',
    },
    {
      scheduledAt: day(6),
      content: `${appName} is live on the App Store. Rate it 5 stars if you love it ${appStoreUrl}`,
      platform: 'x',
    },
    {
      scheduledAt: day(10),
      content: `Still using ${appName}? Drop a review — it helps more people find it. ${appStoreUrl}`,
      platform: 'x',
    },
  ]
}

export async function postToX(content: string, accessToken: string): Promise<boolean> {
  // Twitter API v2
  const res = await fetch('https://api.twitter.com/2/tweets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text: content }),
  })
  return res.ok
}

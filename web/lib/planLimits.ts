export const PLAN_LIMITS = {
  none: { appsPerMonth: 0, models: [] as string[] },
  starter: { appsPerMonth: 3, models: ['haiku', 'free'] },
  builder: { appsPerMonth: 10, models: ['haiku', 'sonnet', 'free'] },
  studio: { appsPerMonth: 30, models: ['haiku', 'sonnet', 'opus', 'free'] },
}

export function canGenerateApp(plan: string, appsUsed: number): boolean {
  const limit = PLAN_LIMITS[plan as keyof typeof PLAN_LIMITS]
  if (!limit) return false
  return appsUsed < limit.appsPerMonth
}

export function selectModel(complexity: string, plan: string): string {
  if (complexity === 'simple') return 'anthropic/claude-haiku-4-5-20251001'
  if (complexity === 'standard') return 'anthropic/claude-sonnet-4-6'
  if (complexity === 'complex' && plan === 'studio') return 'anthropic/claude-opus-4-8'
  return 'anthropic/claude-sonnet-4-6'
}

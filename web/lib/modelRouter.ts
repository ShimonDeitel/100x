export type Complexity = 'simple' | 'standard' | 'complex'
export type Plan = 'starter' | 'builder' | 'studio' | 'credits'

export function selectModel(complexity: Complexity, plan: Plan = 'builder'): string {
  if (complexity === 'simple') return 'anthropic/claude-haiku-4-5-20251001'
  if (complexity === 'complex' && plan === 'studio') return 'anthropic/claude-opus-4-8'
  return 'anthropic/claude-sonnet-4-6'
}

export function estimateCost(complexity: Complexity): number {
  const base: Record<Complexity, number> = { simple: 2, standard: 5, complex: 12 }
  return base[complexity] ?? 5
}

export function estimateBuildTime(complexity: Complexity): string {
  if (complexity === 'simple') return '< 1 minute'
  if (complexity === 'complex') return '2–3 minutes'
  return '< 2 minutes'
}

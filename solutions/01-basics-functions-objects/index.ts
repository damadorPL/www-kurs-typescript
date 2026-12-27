export type Plan = 'free' | 'pro' | 'team'

export const PLAN_PRICES_PLN = {
  free: 0,
  pro: 49,
  team: 149,
} as const satisfies Record<Plan, number>

export function addShipping(price: number, shipping: number): number {
  return price + shipping
}

export function formatLabel(text: string, prefix = 'INFO'): string {
  return prefix !== '' ? `[${prefix}] ${text}` : text
}

export function parseInput(value: string): string
export function parseInput(value: number): number
export function parseInput(value: string | number): string | number {
  if (typeof value === 'string') {
    return value.trim()
  }
  return Math.round(value)
}

export function getPlanPrice(plan: Plan): number {
  return PLAN_PRICES_PLN[plan]
}

export type Plan = 'free' | 'pro' | 'team'

export const PLAN_PRICES_PLN = {
  free: 0,
  pro: 49,
  team: 149,
} as const satisfies Record<Plan, number>

export function addShipping(_price: number, _shipping: number): number {
  throw new Error('TODO: implement addShipping')
}

export function formatLabel(_text: string, _prefix = 'INFO'): string {
  // TODO: Domyślny parametr `prefix` to 'INFO' (zwróć `[${prefix}] ${text}`). Dla pustego napisu '' zwróć samo `text` bez nawiasów.
  throw new Error('TODO: implement formatLabel')
}

export function parseInput(value: string): string
export function parseInput(value: number): number
export function parseInput(_value: string | number): string | number {
  // TODO: Dla string zwróć value.trim(), a dla number Math.round(value).
  throw new Error('TODO: implement parseInput')
}

export function getPlanPrice(_plan: Plan): number {
  throw new Error('TODO: implement getPlanPrice')
}

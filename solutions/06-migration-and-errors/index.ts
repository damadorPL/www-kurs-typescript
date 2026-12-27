import { calculateGross } from './legacy-math.js'

export function calculateOrderGross(itemsNet: readonly number[], vatPercent: number): number {
  const totalNet = itemsNet.reduce((sum, price) => sum + price, 0)
  return calculateGross(totalNet, vatPercent)
}

export function getItemAt<T>(items: readonly T[], index: number, fallback: T): T {
  const value = items[index]
  return value !== undefined ? value : fallback
}

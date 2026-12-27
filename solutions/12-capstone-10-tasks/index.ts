// Rozwiązania zadań końcowych (Rozdział 27 kursu)
import type { Result } from '../02-unions-narrowing-result/index.ts'

export type CartItem = { name: string; price: number; qty: number }

export function cartTotal(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0)
}

export function formatId(id: string | number): string {
  if (typeof id === 'string') {
    return id.toUpperCase()
  }
  return `#${String(id).padStart(4, '0')}`
}

export type Profile = { name: string; city: string; bio: string }

export function updateProfile(current: Profile, changes: Partial<Profile>): Profile {
  return { ...current, ...changes }
}

export function lastItem<T>(items: readonly T[]): T | undefined {
  return items.at(-1)
}

export type AppNotification =
  | { kind: 'email'; to: string; subject: string }
  | { kind: 'sms'; phone: string; body: string }
  | { kind: 'push'; deviceId: string; title: string }

export function formatNotification(item: AppNotification): string {
  switch (item.kind) {
    case 'email':
      return `Email ${item.to}: ${item.subject}`
    case 'sms':
      return `SMS ${item.phone}: ${item.body}`
    case 'push':
      return `Push ${item.deviceId}: ${item.title}`
    default: {
      const unreachable: never = item
      return unreachable
    }
  }
}

export type Product = { id: number; name: string; price: number }

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  if (!('id' in value) || !('name' in value) || !('price' in value)) {
    return false
  }
  return (
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.price === 'number' &&
    Number.isFinite(value.price)
  )
}

export function countBy<T, K extends string | number>(
  items: readonly T[],
  getKey: (item: T) => K,
): Partial<Record<K, number>> {
  const counts: Partial<Record<K, number>> = Object.create(null)
  for (const item of items) {
    const key = getKey(item)
    counts[key] = (counts[key] ?? 0) + 1
  }
  return counts
}

export function countByMap<T, K>(items: readonly T[], getKey: (item: T) => K): Map<K, number> {
  const counts = new Map<K, number>()
  for (const item of items) {
    const key = getKey(item)
    counts.set(key, counts.getOrInsert(key, 0) + 1)
  }
  return counts
}

export type JobStatus = 'queued' | 'running' | 'done' | 'failed'
export type Badge = { label: string; color: string }

export const STATUS_BADGES = {
  queued: { label: 'W kolejce', color: 'gray' },
  running: { label: 'W trakcie', color: 'blue' },
  done: { label: 'Gotowe', color: 'green' },
  failed: { label: 'Błąd', color: 'red' },
} satisfies Record<JobStatus, Badge>

export function safeJsonParse(raw: string): Result<unknown> {
  try {
    const value: unknown = JSON.parse(raw)
    return { ok: true, value }
  } catch (err: unknown) {
    const message = Error.isError(err) ? err.message : String(err)
    return { ok: false, error: message }
  }
}

export const PLANS = {
  free: 'free',
  pro: 'pro',
  team: 'team',
} as const

export type Plan = (typeof PLANS)[keyof typeof PLANS]

export async function loadAccount(id: number): Promise<{
  id: number
  email: string
  passwordHash: string
  plan: Plan
}> {
  const plan: Plan = PLANS.pro
  return {
    id,
    email: 'ada@example.com',
    passwordHash: 'hashed_secret',
    plan,
  }
}

export type Account = Awaited<ReturnType<typeof loadAccount>>
export type PublicAccount = Omit<Account, 'passwordHash'>

export function toPublic(account: Account): PublicAccount {
  const { passwordHash: _, ...publicFields } = account
  return publicFields
}

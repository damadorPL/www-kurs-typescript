// Pliki startowe zadań końcowych (Rozdział 27 kursu)
import type { Result } from '../02-unions-narrowing-result/index.ts'

export type CartItem = { name: string; price: number; qty: number }

export function cartTotal(_items: readonly CartItem[]): number {
  throw new Error('TODO: implement cartTotal')
}

export function formatId(_id: string | number): string {
  // TODO: Dla liczby zwróć `#${String(_id).padStart(4, '0')}`, dla ciągu znaków zwróć _id.trim().toUpperCase().
  throw new Error('TODO: implement formatId')
}

export type Profile = { name: string; city: string; bio: string }

export function updateProfile(_current: Profile, _changes: Partial<Profile>): Profile {
  // TODO: Zwróć nowy obiekt bez mutowania _current.
  throw new Error('TODO: implement updateProfile')
}

export function lastItem<T>(_items: readonly T[]): T | undefined {
  throw new Error('TODO: implement lastItem')
}

export type AppNotification =
  | { kind: 'email'; to: string; subject: string }
  | { kind: 'sms'; phone: string; body: string }
  | { kind: 'push'; deviceId: string; title: string }

export function formatNotification(_item: AppNotification): string {
  // TODO: Zwróć 'Email <to>: <subject>', 'SMS <phone>: <body>' lub 'Push <deviceId>: <title>' oraz gałąź default z never.
  throw new Error('TODO: implement formatNotification')
}

export type Product = { id: number; name: string; price: number }

export function isProduct(_value: unknown): _value is Product {
  // TODO: Sprawdź pola id/price jako skończone liczby (Number.isFinite) i name jako string.
  throw new Error('TODO: implement isProduct')
}

export function countBy<T, K extends string | number>(
  _items: readonly T[],
  _getKey: (item: T) => K,
): Partial<Record<K, number>> {
  // TODO: Użyj Object.create(null), aby uniknąć kolizji z polami prototypu (np. 'toString').
  throw new Error('TODO: implement countBy')
}

export function countByMap<T, K>(_items: readonly T[], _getKey: (item: T) => K): Map<K, number> {
  throw new Error('TODO: implement countByMap')
}

export type JobStatus = 'queued' | 'running' | 'done' | 'failed'
export type Badge = { label: string; color: string }

// TODO: Zastąp wartości etykietami i kolorami zgodnymi z Rozdziałem 27 ('W kolejce'/'gray', 'W trakcie'/'blue', 'Gotowe'/'green', 'Błąd'/'red').
export const STATUS_BADGES = {
  queued: { label: 'TODO', color: 'TODO' },
  running: { label: 'TODO', color: 'TODO' },
  done: { label: 'TODO', color: 'TODO' },
  failed: { label: 'TODO', color: 'TODO' },
} satisfies Record<JobStatus, Badge>

export function safeJsonParse(_raw: string): Result<unknown> {
  throw new Error('TODO: implement safeJsonParse')
}

export const PLANS = {
  free: 'free',
  pro: 'pro',
  team: 'team',
} as const

export type Plan = (typeof PLANS)[keyof typeof PLANS]

export async function loadAccount(_id: number): Promise<{
  id: number
  email: string
  passwordHash: string
  plan: Plan
}> {
  // TODO: Zwróć { id: _id, email: 'ada@example.com', passwordHash: 'hashed_secret', plan: 'pro' }.
  throw new Error('TODO: implement loadAccount')
}

export type Account = Awaited<ReturnType<typeof loadAccount>>
export type PublicAccount = Omit<Account, 'passwordHash'>

export function toPublic(_account: Account): PublicAccount {
  // TODO: Usuń passwordHash za pomocą destrukturyzacji z resztą i zwróć pozostałe pola.
  throw new Error('TODO: implement toPublic')
}

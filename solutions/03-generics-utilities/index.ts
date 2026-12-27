export function first<T>(items: readonly T[]): T | undefined {
  return items[0]
}

export function pickDefault<T extends string>(
  allowed: readonly T[],
  preferred: NoInfer<T>,
): T {
  if (allowed.includes(preferred)) {
    return preferred
  }
  const fallback = allowed[0]
  if (fallback === undefined) {
    throw new Error('Lista dozwolonych wartości jest pusta')
  }
  return fallback
}

export function countBy<T, K extends PropertyKey>(
  items: readonly T[],
  getKey: (item: T) => K,
): Map<K, number> {
  const counts = new Map<K, number>()
  for (const item of items) {
    const key = getKey(item)
    const current = counts.getOrInsert(key, 0)
    counts.set(key, current + 1)
  }
  return counts
}

export function groupByKey<T, K extends PropertyKey>(
  items: readonly T[],
  getKey: (item: T) => K,
): Partial<Record<K, T[]>> {
  return Object.groupBy(items, getKey)
}

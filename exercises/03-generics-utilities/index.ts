export function first<T>(_items: readonly T[]): T | undefined {
  throw new Error('TODO: implement first')
}

export function pickDefault<T extends string>(
  _allowed: readonly T[],
  _preferred: NoInfer<T>,
): T {
  // TODO: Rzuć Error dla pustej tablicy _allowed; zwróć _preferred, jeśli jest na liście, w przeciwnym razie _allowed[0].
  throw new Error('TODO: implement pickDefault')
}

export function countBy<T, K extends PropertyKey>(
  _items: readonly T[],
  _getKey: (item: T) => K,
): Map<K, number> {
  throw new Error('TODO: implement countBy')
}

export function groupByKey<T, K extends PropertyKey>(
  _items: readonly T[],
  _getKey: (item: T) => K,
): Partial<Record<K, T[]>> {
  // TODO: Użyj Object.groupBy() (zwraca obiekt bez prototypu).
  throw new Error('TODO: implement groupByKey')
}

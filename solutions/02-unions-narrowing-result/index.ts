export type Result<T, E = string> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E }

export type PaymentState =
  | { readonly status: 'pending'; readonly startedAt: string }
  | { readonly status: 'paid'; readonly receiptId: string; readonly amountPln: number }
  | { readonly status: 'failed'; readonly reason: string }

export function assertNever(value: never): never {
  throw new Error(`Nieobsłużony wariant: ${JSON.stringify(value)}`)
}

export function describePayment(state: PaymentState): string {
  switch (state.status) {
    case 'pending':
      return `Oczekuje od ${state.startedAt}`
    case 'paid':
      return `Opłacono ${state.amountPln} PLN (${state.receiptId})`
    case 'failed':
      return `Błąd: ${state.reason}`
    default:
      return assertNever(state)
  }
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

export function assertDefined<T>(value: T | null | undefined, label: string): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error(`Brak wymaganej wartości: ${label}`)
  }
}

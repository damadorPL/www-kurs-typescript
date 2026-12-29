export type Result<T, E = string> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E }

export type PaymentState =
  | { readonly status: 'pending'; readonly startedAt: string }
  | { readonly status: 'paid'; readonly receiptId: string; readonly amountPln: number }
  | { readonly status: 'failed'; readonly reason: string }

export function assertNever(_value: never): never {
  throw new Error('TODO: implement assertNever')
}

export function describePayment(_state: PaymentState): string {
  // TODO: Zwróć 'Oczekuje od <startedAt>', 'Opłacono <amountPln> PLN (<receiptId>)' lub 'Błąd: <reason>'; w default użyj assertNever().
  throw new Error('TODO: implement describePayment')
}

export function isNonEmptyString(_value: unknown): _value is string {
  // TODO: Zwróć true tylko dla string z niepustym trim().
  throw new Error('TODO: implement isNonEmptyString')
}

export function assertDefined<T>(_value: T | null | undefined, _label: string): asserts _value is T {
  // TODO: Rzuć Error z komunikatem `Brak wymaganej wartości: ${_label}`, jeśli wartość to null lub undefined.
  throw new Error('TODO: implement assertDefined')
}

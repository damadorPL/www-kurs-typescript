export class BankAccount {
  #balance: number

  constructor(initialBalance: number) {
    if (initialBalance < 0) {
      throw new Error('Saldo początkowe nie może być ujemne')
    }
    this.#balance = initialBalance
  }

  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error('Wpłata musi być dodatnia')
    }
    this.#balance += amount
  }

  getBalance(): number {
    return this.#balance
  }
}

export function getErrorMessage(error: unknown): string {
  if (Error.isError(error)) {
    return error.message
  }
  return String(error)
}

export async function summarizeSettled<T>(
  tasks: readonly Promise<T>[],
): Promise<{ fulfilled: T[]; errors: string[] }> {
  const results = await Promise.allSettled(tasks)
  const fulfilled: T[] = []
  const errors: string[] = []
  for (const r of results) {
    if (r.status === 'fulfilled') {
      fulfilled.push(r.value)
    } else {
      errors.push(getErrorMessage(r.reason))
    }
  }
  return { fulfilled, errors }
}

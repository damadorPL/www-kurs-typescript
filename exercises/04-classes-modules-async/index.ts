export class BankAccount {
  // TODO: Użyj prywatnego pola ECMAScript (#balance) - bez właściwości parametrów konstruktora!
  constructor(_initialBalance: number) {
    throw new Error('TODO: implement BankAccount')
  }
  deposit(_amount: number): void {
    throw new Error('TODO: implement deposit')
  }
  getBalance(): number {
    throw new Error('TODO: implement getBalance')
  }
}

export function getErrorMessage(_error: unknown): string {
  // TODO: Użyj metody Error.isError() z ES2026.
  throw new Error('TODO: implement getErrorMessage')
}

export async function summarizeSettled<T>(
  _tasks: readonly Promise<T>[],
): Promise<{ fulfilled: T[]; errors: string[] }> {
  throw new Error('TODO: implement summarizeSettled')
}

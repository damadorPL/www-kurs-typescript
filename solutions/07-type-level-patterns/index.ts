declare const userIdBrand: unique symbol
declare const orderIdBrand: unique symbol

export type UserId = string & { readonly [userIdBrand]: 'UserId' }
export type OrderId = string & { readonly [orderIdBrand]: 'OrderId' }

export type ApiRoute = `/v1/${string}`
export type NonDistributiveIsNever<T> = [T] extends [never] ? true : false

export function toUserId(raw: string): UserId {
  if (!raw.startsWith('usr_')) {
    throw new Error(`Nieprawidłowy UserId: ${raw}`)
  }
  return raw as UserId
}

export function toOrderId(raw: string): OrderId {
  if (!raw.startsWith('ord_')) {
    throw new Error(`Nieprawidłowy OrderId: ${raw}`)
  }
  return raw as OrderId
}

export function buildApiUrl(route: ApiRoute): string {
  return `https://api.example.com${route}`
}

export function findOrderForUser(userId: UserId, orderId: OrderId): string {
  return `${userId}:${orderId}`
}

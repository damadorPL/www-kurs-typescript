declare const userIdBrand: unique symbol
declare const orderIdBrand: unique symbol

export type UserId = string & { readonly [userIdBrand]: 'UserId' }
export type OrderId = string & { readonly [orderIdBrand]: 'OrderId' }

export type ApiRoute = `/v1/${string}`
export type NonDistributiveIsNever<T> = [T] extends [never] ? true : false

export function toUserId(_raw: string): UserId {
  // TODO: Sprawdź prefiks 'usr_' i zwróć wartość markowaną jako UserId.
  throw new Error('TODO: implement toUserId')
}

export function toOrderId(_raw: string): OrderId {
  // TODO: Sprawdź prefiks 'ord_' i zwróć wartość markowaną jako OrderId.
  throw new Error('TODO: implement toOrderId')
}

export function buildApiUrl(_route: ApiRoute): string {
  // TODO: Zwróć `https://api.example.com${_route}`.
  throw new Error('TODO: implement buildApiUrl')
}

export function findOrderForUser(_userId: UserId, _orderId: OrderId): string {
  // TODO: Zwróć `${_userId}:${_orderId}`.
  throw new Error('TODO: implement findOrderForUser')
}

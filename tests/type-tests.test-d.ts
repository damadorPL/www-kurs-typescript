import type { InferRequestType, InferResponseType } from 'hono/client'
import { describe, expectTypeOf, it } from 'vitest'
import type { Result } from '../solutions/02-unions-narrowing-result/index.ts'
import { pickDefault } from '../solutions/03-generics-utilities/index.ts'
import type { UserPayload } from '../solutions/05-zod4-boundaries/index.ts'
import {
  buildApiUrl,
  findOrderForUser,
  toOrderId,
  toUserId,
  type ApiRoute,
  type NonDistributiveIsNever,
  type OrderId,
  type UserId,
} from '../solutions/07-type-level-patterns/index.ts'
import {
  createTasksApp,
  createTasksClient,
  type TasksAppType,
} from '../solutions/10-hono-api/index.ts'
import {
  lastItem,
  type Plan,
  type PublicAccount,
} from '../solutions/12-capstone-10-tasks/index.ts'

describe('Testy typów (Vitest 5)', () => {
  it('zachowuje unię dyskryminowaną Result<T, E>', () => {
    type UserResult = Result<UserPayload>
    expectTypeOf<UserResult>().toExtend<
      { readonly ok: true; readonly value: UserPayload } | { readonly ok: false; readonly error: string }
    >()
  })

  it('wnioskuje konkretny typ dla generyków', () => {
    const chosen = pickDefault(['draft', 'published'] as const, 'draft')
    expectTypeOf(chosen).toEqualTypeOf<'draft' | 'published'>()
    // @ts-expect-error NoInfer<T> odrzuca wartość spoza tablicy allowed
    pickDefault(['draft', 'published'] as const, 'archived')

    const tail = lastItem(['Warszawa', 'Kraków'])
    expectTypeOf(tail).toEqualTypeOf<string | undefined>()
  })

  it('rozróżnia typy markowane i typy literałów szablonu', () => {
    expectTypeOf<UserId>().not.toEqualTypeOf<OrderId>()
    expectTypeOf<'/v1/users'>().toExtend<ApiRoute>()
    expectTypeOf<NonDistributiveIsNever<never>>().toEqualTypeOf<true>()
    expectTypeOf<NonDistributiveIsNever<string>>().toEqualTypeOf<false>()

    const uid = toUserId('usr_1')
    const oid = toOrderId('ord_9')
    // @ts-expect-error zamiana UserId i OrderId jest błędem typów
    findOrderForUser(oid, uid)
    // @ts-expect-error ścieżka spoza /v1/ nie pasuje do ApiRoute
    buildApiUrl('/v2/orders')
  })

  it('usuwa passwordHash z wyniku funkcji async', () => {
    expectTypeOf<PublicAccount>().toEqualTypeOf<{ id: number; email: string; plan: Plan }>()
  })

  it('wyprowadza typy żądania i odpowiedzi dla klienta Hono RPC (10-hono-api)', () => {
    const app = createTasksApp()
    const client = createTasksClient(app)

    expectTypeOf(app).toEqualTypeOf<TasksAppType>()

    type CreateTaskReq = InferRequestType<typeof client.tasks.$post>['json']
    type CreateTaskCreated = InferResponseType<typeof client.tasks.$post, 201>
    type TasksListOk = InferResponseType<typeof client.tasks.$get, 200>

    expectTypeOf<CreateTaskReq>().toEqualTypeOf<{ title: string; done?: boolean | undefined }>()
    expectTypeOf<CreateTaskCreated>().toEqualTypeOf<{ id: number; title: string; done: boolean }>()
    expectTypeOf<TasksListOk>().toEqualTypeOf<{
      items: Array<{ id: number; title: string; done: boolean }>
    }>()

    // @ts-expect-error pole title musi być typu string
    void client.tasks.$post({ json: { title: 123 } })
  })
})

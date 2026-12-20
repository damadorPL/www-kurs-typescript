import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { API } from 'typescript/sync'
import { createFileSystemLayer, createFileSystemWithLib } from 'typescript/fs'
import type * as m10 from '../solutions/10-hono-api/index.ts'
import type { Result } from '../solutions/02-unions-narrowing-result/index.ts'
import type { PaymentState } from '../solutions/02-unions-narrowing-result/index.ts'
import type { Plan } from '../solutions/01-basics-functions-objects/index.ts'
import type { UserPayload } from '../solutions/05-zod4-boundaries/index.ts'
import type { ApiRoute } from '../solutions/07-type-level-patterns/index.ts'
import type { AgentState, SearchToolInput } from '../solutions/11-ai-mcp-structured/index.ts'
import type {
  Account,
  AppNotification,
  Badge,
  CartItem,
  JobStatus,
  Product,
  Profile,
  PublicAccount,
} from '../solutions/12-capstone-10-tasks/index.ts'

export type CourseModules<TUserId extends string = string, TOrderId extends string = string> = {
  mod01: {
    addShipping(price: number, shipping: number): number
    formatLabel(text: string, prefix?: string): string
    parseInput(value: string): string
    parseInput(value: number): number
    getPlanPrice(plan: Plan): number
  }
  mod02: {
    describePayment(state: PaymentState): string
    assertNever(value: never): never
    isNonEmptyString(value: unknown): value is string
    assertDefined<T>(value: T | null | undefined, label: string): asserts value is T
  }
  mod03: {
    first<T>(items: readonly T[]): T | undefined
    pickDefault<T extends string>(allowed: readonly T[], preferred: NoInfer<T>): T
    countBy<T, K extends PropertyKey>(items: readonly T[], getKey: (item: T) => K): Map<K, number>
    groupByKey<T, K extends PropertyKey>(items: readonly T[], getKey: (item: T) => K): Partial<Record<K, T[]>>
  }
  mod04: {
    BankAccount: new (initialBalance: number) => {
      deposit(amount: number): void
      getBalance(): number
    }
    getErrorMessage(error: unknown): string
    summarizeSettled<T>(tasks: readonly Promise<T>[]): Promise<{ fulfilled: T[]; errors: string[] }>
  }
  mod05: {
    parseUserJson(rawJson: string): Result<UserPayload>
    parseEnvPort(env: Record<string, string | undefined>): number
  }
  mod06: {
    calculateOrderGross(itemsNet: readonly number[], vatPercent: number): number
    getItemAt<T>(items: readonly T[], index: number, fallback: T): T
  }
  mod07: {
    toUserId(raw: string): TUserId
    toOrderId(raw: string): TOrderId
    buildApiUrl(route: ApiRoute): string
    findOrderForUser(userId: TUserId, orderId: TOrderId): string
  }
  mod08: {
    runWithTrackedResources(log: string[]): string
    runWithAdoptedAbort(log: string[]): boolean
  }
  mod09: {
    transpileSnippet(source: string): string
    checkVirtualFile(fileName: string, source: string): number[]
  }
  mod10: {
    createTasksApp(): m10.TasksAppType
    createTasksClient(app: m10.TasksAppType): ReturnType<typeof m10.createTasksClient>
  }
  mod11: {
    buildToolJsonSchema(): { type?: unknown }
    parseToolCall(rawJson: string): Result<SearchToolInput>
    formatAgentState(state: AgentState): string
  }
  mod12: {
    cartTotal(items: readonly CartItem[]): number
    formatId(id: string | number): string
    updateProfile(current: Profile, changes: Partial<Profile>): Profile
    lastItem<T>(items: readonly T[]): T | undefined
    formatNotification(item: AppNotification): string
    isProduct(value: unknown): value is Product
    countBy<T, K extends string | number>(items: readonly T[], getKey: (item: T) => K): Partial<Record<K, number>>
    countByMap<T, K>(items: readonly T[], getKey: (item: T) => K): Map<K, number>
    STATUS_BADGES: Record<JobStatus, Badge>
    safeJsonParse(raw: string): Result<unknown>
    loadAccount(id: number): Promise<Account>
    toPublic(account: Account): PublicAccount
  }
}

export function registerCourseTests<TUserId extends string, TOrderId extends string>(
  label: string,
  m: CourseModules<TUserId, TOrderId>,
): void {
  describe(`[${label}] Moduły 01-06 (podstawy, typy, async, Zod 4, migracja)`, () => {
    it('01: funkcje, domyślny prefix "INFO", pusty prefix "" i przeciążenia', () => {
      assert.equal(m.mod01.addShipping(100, 15), 115)
      assert.equal(m.mod01.formatLabel('Start'), '[INFO] Start')
      assert.equal(m.mod01.formatLabel('Start', ''), 'Start')
      assert.equal(m.mod01.parseInput('  ok  '), 'ok')
      assert.equal(m.mod01.parseInput(3.7), 4)
      assert.equal(m.mod01.getPlanPrice('pro'), 49)
    })

    it('02: unie dyskryminowane, predykaty is, assertNever i funkcje asercji', () => {
      assert.equal(m.mod02.describePayment({ status: 'pending', startedAt: '10:00' }), 'Oczekuje od 10:00')
      assert.equal(
        m.mod02.describePayment({ status: 'paid', receiptId: 'R-1', amountPln: 99 }),
        'Opłacono 99 PLN (R-1)',
      )
      assert.equal(m.mod02.describePayment({ status: 'failed', reason: 'brak środków' }), 'Błąd: brak środków')
      assert.throws(() => m.mod02.assertNever({ status: 'unknown' } as never), /Nieobsłużony wariant/)
      assert.equal(m.mod02.isNonEmptyString('  ok '), true)
      assert.equal(m.mod02.isNonEmptyString('   '), false)
      assert.equal(m.mod02.isNonEmptyString(''), false)
      assert.equal(m.mod02.isNonEmptyString(123), false)
      assert.equal(m.mod02.isNonEmptyString(null), false)
      const maybe: string | undefined = 'jest'
      m.mod02.assertDefined(maybe, 'maybe')
      assert.equal(maybe.toUpperCase(), 'JEST')
      assert.throws(() => m.mod02.assertDefined(undefined, 'pole'), /Brak wymaganej wartości/)
      assert.throws(() => m.mod02.assertDefined(null, 'pole'), /Brak wymaganej wartości: pole/)
    })

    it('03: generyki, NoInfer, Map.getOrInsert i Object.groupBy', () => {
      assert.equal(m.mod03.first(['Warszawa', 'Kraków']), 'Warszawa')
      assert.equal(m.mod03.first<string>([]), undefined)
      assert.equal(m.mod03.pickDefault(['draft', 'published'] as const, 'published'), 'published')
      const subsetAllowed: readonly ('draft' | 'published')[] = ['draft']
      assert.equal(m.mod03.pickDefault(subsetAllowed, 'published'), 'draft')
      assert.throws(() => m.mod03.pickDefault([] as readonly ('draft' | 'published')[], 'draft'))
      const counts = m.mod03.countBy(['a', 'b', 'a'], (x) => x)
      assert.equal(counts.get('a'), 2)
      const grouped = m.mod03.groupByKey([{ role: 'admin' }, { role: 'user' }], (u) => u.role)
      assert.equal(Object.getPrototypeOf(grouped), null)
      assert.equal(grouped['admin']?.length, 1)
    })

    it('04: pole #private, walidacja, Promise.allSettled i Error.isError', async () => {
      const acc = new m.mod04.BankAccount(100)
      acc.deposit(50)
      assert.equal(acc.getBalance(), 150)
      assert.throws(() => new m.mod04.BankAccount(-1))
      assert.throws(() => acc.deposit(0))
      assert.equal(m.mod04.getErrorMessage(new TypeError('boom')), 'boom')
      assert.equal(m.mod04.getErrorMessage('string error'), 'string error')
      assert.equal(m.mod04.getErrorMessage(null), 'null')
      assert.equal(m.mod04.getErrorMessage({ code: 500 }), '[object Object]')
      const vmError: unknown = vm.runInNewContext('new Error("vm boom")')
      assert.equal(vmError instanceof Error, false)
      assert.equal(m.mod04.getErrorMessage(vmError), 'vm boom')
      const summary = await m.mod04.summarizeSettled([Promise.resolve(1), Promise.reject(new Error('fail'))])
      assert.deepEqual(summary, { fulfilled: [1], errors: ['fail'] })
    })

    it('05: Zod 4.6.7 i parsowanie process.env', () => {
      const ok = m.mod05.parseUserJson(
        JSON.stringify({ id: '550e8400-e29b-41d4-a716-446655440000', email: 'ada@example.com' }),
      )
      assert.equal(ok.ok, true)
      if (ok.ok) assert.equal(ok.value.role, 'reader')
      assert.equal(m.mod05.parseUserJson('{bad').ok, false)
      const invalidPayload = m.mod05.parseUserJson(JSON.stringify({ id: 'not-a-uuid', email: 'bad' }))
      assert.equal(invalidPayload.ok, false)
      assert.equal(m.mod05.parseEnvPort({ PORT: '' }), 3000)
      assert.equal(m.mod05.parseEnvPort({ PORT: '8080' }), 8080)
      assert.throws(() => m.mod05.parseEnvPort({ PORT: '99999' }))
    })

    it('06: migracja JS (// @ts-check) i noUncheckedIndexedAccess', () => {
      assert.equal(m.mod06.calculateOrderGross([100, 100], 23), 246)
      assert.equal(m.mod06.getItemAt(['a'], 5, 'brak'), 'brak')
      assert.equal(m.mod06.getItemAt(['a', 'b'], 1, 'brak'), 'b')
      assert.equal(m.mod06.getItemAt([0, 1], 0, 99), 0)
      assert.equal(m.mod06.getItemAt(['', 'ok'], 0, 'brak'), '')
      assert.equal(m.mod06.getItemAt([false, true], 0, true), false)
    })
  })

  describe(`[${label}] Moduły 07-12 (wzorce typów, using, TS 7.1 API, Hono, AI/MCP, zadania)`, () => {
    it('07: typy markowane i typy literałów szablonu', () => {
      const uid = m.mod07.toUserId('usr_1')
      const oid = m.mod07.toOrderId('ord_9')
      assert.equal(m.mod07.findOrderForUser(uid, oid), 'usr_1:ord_9')
      assert.equal(m.mod07.buildApiUrl('/v1/orders'), 'https://api.example.com/v1/orders')
      assert.throws(() => m.mod07.toUserId('bad_1'))
      assert.throws(() => m.mod07.toOrderId('bad_9'))
    })

    it('08: DisposableStack LIFO i przejęcie AbortController', () => {
      const log: string[] = []
      assert.equal(m.mod08.runWithTrackedResources(log), 'ok')
      assert.deepEqual(log, ['open:A', 'open:B', 'work', 'close:B', 'close:A'])
      const abortLog: string[] = []
      assert.equal(m.mod08.runWithAdoptedAbort(abortLog), true)
      assert.deepEqual(abortLog, ['aborted'])
    })

    it('09: natywne modułowe API TypeScript 7.1 (typescript/sync)', () => {
      const js = m.mod09.transpileSnippet('const n: number = 42;')
      assert.match(js, /const n = 42;/)
      const codes = m.mod09.checkVirtualFile('/virtual/bad.ts', 'const n: number = "oops";')
      assert.ok(codes.includes(2322), `Expected TS2322, got ${JSON.stringify(codes)}`)
      assert.deepEqual(m.mod09.checkVirtualFile('/virtual/ok.ts', 'const n: number = 42;'), [])
    })

    if (label === 'solutions') {
      it('09b: warstwowa migawka snapshot.update + createFileSystemLayer', () => {
        using api = new API()
        using before = api.createSnapshot({
          fileSystem: createFileSystemWithLib([['/src/a.ts', 'export const count: number = "bad"']]),
          createPrograms: [
            {
              rootFiles: ['/src/a.ts'],
              compilerOptions: { strict: true, noEmit: true },
            },
          ],
        })
        const [beforeProgram] = before.operation.createdPrograms
        assert.deepEqual(
          beforeProgram.getSemanticDiagnostics().map((diag) => diag.code),
          [2322],
        )

        using after = before.update({
          fileSystem: createFileSystemLayer([['/src/a.ts', 'export const count: number = 1']]),
          ensurePrograms: [beforeProgram.id],
        })
        const afterProgram = after.getProgram(beforeProgram.id)
        assert.ok(afterProgram)
        assert.deepEqual(afterProgram.getSemanticDiagnostics(), [])
      })
    }

    it('10: Hono 5 z walidacją Zod 4 i klientem RPC hc', async () => {
      const app = m.mod10.createTasksApp()
      const client = m.mod10.createTasksClient(app)

      const createRes = await client.tasks.$post({
        json: { title: 'Napisać testy' },
      })
      assert.equal(createRes.status, 201)
      assert.deepEqual(await createRes.json(), { id: 1, title: 'Napisać testy', done: false })

      const listRes = await client.tasks.$get()
      assert.equal(listRes.status, 200)
      assert.deepEqual(await listRes.json(), {
        items: [{ id: 1, title: 'Napisać testy', done: false }],
      })

      const invalidRes = await client.tasks.$post({
        json: { title: 'x' },
      })
      assert.equal(invalidRes.status, 400)
    })

    it('11: JSON Schema z Zod 4 i stan agenta MCP', () => {
      assert.equal(m.mod11.buildToolJsonSchema().type, 'object')
      const ok = m.mod11.parseToolCall(JSON.stringify({ query: 'TypeScript 7.1' }))
      assert.equal(ok.ok, true)
      if (ok.ok) assert.equal(ok.value.limit, 5)
      assert.equal(m.mod11.parseToolCall(JSON.stringify({ query: '' })).ok, false)
      assert.equal(m.mod11.formatAgentState({ phase: 'idle' }), 'Oczekiwanie na zadanie')
      assert.equal(m.mod11.formatAgentState({ phase: 'running', iteration: 2 }), 'Krok 2')
      assert.equal(m.mod11.formatAgentState({ phase: 'done', answer: 'OK' }), 'Wynik: OK')
      assert.equal(m.mod11.formatAgentState({ phase: 'error', reason: 'timeout' }), 'Błąd: timeout')
    })

    it('12: zadania końcowe (Rozdział 27)', async () => {
      assert.equal(
        m.mod12.cartTotal([
          { name: 'Książka', price: 50, qty: 2 },
          { name: 'Kubek', price: 70, qty: 1 },
        ]),
        170,
      )
      assert.equal(m.mod12.formatId(42), '#0042')
      assert.equal(m.mod12.formatId(12345), '#12345')
      assert.equal(m.mod12.formatId('ab-12'), 'AB-12')
      const profile: Profile = { name: 'Anna Nowak', city: 'Kraków', bio: 'Inżynierka backendu' }
      assert.deepEqual(m.mod12.updateProfile(profile, { city: 'Gdańsk' }), {
        name: 'Anna Nowak',
        city: 'Gdańsk',
        bio: 'Inżynierka backendu',
      })
      assert.equal(profile.city, 'Kraków')
      assert.equal(m.mod12.lastItem(['a', 'b', 'c']), 'c')
      assert.equal(m.mod12.lastItem<number>([]), undefined)
      assert.equal(
        m.mod12.formatNotification({ kind: 'email', to: 'ada@example.com', subject: 'Witaj' }),
        'Email ada@example.com: Witaj',
      )
      assert.equal(
        m.mod12.formatNotification({ kind: 'sms', phone: '+48500100200', body: 'Kod: 4821' }),
        'SMS +48500100200: Kod: 4821',
      )
      assert.equal(
        m.mod12.formatNotification({ kind: 'push', deviceId: 'dev-1', title: 'Nowa wiadomość' }),
        'Push dev-1: Nowa wiadomość',
      )
      assert.equal(m.mod12.isProduct({ id: 1, name: 'Notes', price: 12 }), true)
      assert.equal(m.mod12.isProduct({ id: 2, name: 'Długopis' }), false)
      assert.equal(m.mod12.isProduct({ id: 1, name: 'Notes', price: Number.NaN }), false)
      assert.equal(m.mod12.isProduct({ id: 1, name: 'Notes', price: Number.POSITIVE_INFINITY }), false)
      assert.equal(m.mod12.isProduct('niepoprawny wpis'), false)
      assert.equal(m.mod12.isProduct(null), false)
      const protoCounts = m.mod12.countBy(['toString', 'done', 'toString'], (s) => s)
      assert.equal(Object.getPrototypeOf(protoCounts), null)
      assert.equal(protoCounts['toString'], 2)
      assert.equal(protoCounts['done'], 1)
      assert.equal(m.mod12.countByMap(['ok', 'err', 'ok'], (s) => s).get('ok'), 2)
      assert.equal(m.mod12.STATUS_BADGES.queued.label, 'W kolejce')
      assert.equal(m.mod12.STATUS_BADGES.running.label, 'W trakcie')
      assert.equal(m.mod12.STATUS_BADGES.done.label, 'Gotowe')
      assert.equal(m.mod12.STATUS_BADGES.failed.label, 'Błąd')
      assert.equal(m.mod12.STATUS_BADGES.queued.color, 'gray')
      assert.equal(m.mod12.STATUS_BADGES.running.color, 'blue')
      assert.equal(m.mod12.STATUS_BADGES.done.color, 'green')
      assert.equal(m.mod12.STATUS_BADGES.failed.color, 'red')
      const parsedOk = m.mod12.safeJsonParse('{"port":3000}')
      assert.equal(parsedOk.ok, true)
      if (parsedOk.ok) assert.deepEqual(parsedOk.value, { port: 3000 })
      assert.equal(m.mod12.safeJsonParse('{oops').ok, false)
      const account = await m.mod12.loadAccount(1)
      assert.equal(account.plan, 'pro')
      assert.equal(account.passwordHash, 'hashed_secret')
      const publicAccount = m.mod12.toPublic(account)
      assert.deepEqual(publicAccount, { id: 1, email: 'ada@example.com', plan: 'pro' })
      assert.equal('passwordHash' in publicAccount, false)
    })
  })
}

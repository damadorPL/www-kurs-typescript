import { z } from 'zod'
import type { Result } from '../02-unions-narrowing-result/index.ts'

export const UserPayloadSchema = z.object({
  id: z.uuid(),
  email: z.email({ error: 'Podaj poprawny adres e-mail' }),
  role: z.enum(['admin', 'editor', 'reader']).default('reader'),
})

export type UserPayload = z.infer<typeof UserPayloadSchema>

export function parseUserJson(rawJson: string): Result<UserPayload> {
  let unknownData: unknown
  try {
    unknownData = JSON.parse(rawJson)
  } catch (err: unknown) {
    return { ok: false, error: Error.isError(err) ? err.message : String(err) }
  }

  const parsed = UserPayloadSchema.safeParse(unknownData)
  if (!parsed.success) {
    return { ok: false, error: z.prettifyError(parsed.error) }
  }
  return { ok: true, value: parsed.data }
}

export const EnvSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
})

export function parseEnvPort(env: Record<string, string | undefined>): number {
  const raw = env['PORT']
  const parsed = EnvSchema.parse({ PORT: raw?.trim() === '' ? undefined : raw })
  return parsed.PORT
}

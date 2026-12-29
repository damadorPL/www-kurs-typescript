import { z } from 'zod'
import type { Result } from '../02-unions-narrowing-result/index.ts'

export const UserPayloadSchema = z.object({
  id: z.uuid(),
  email: z.email({ error: 'Podaj poprawny adres e-mail' }),
  role: z.enum(['admin', 'editor', 'reader']).default('reader'),
})

export type UserPayload = z.infer<typeof UserPayloadSchema>

export function parseUserJson(_rawJson: string): Result<UserPayload> {
  throw new Error('TODO: implement parseUserJson')
}

export const EnvSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
})

export function parseEnvPort(_env: Record<string, string | undefined>): number {
  // TODO: Zamień pusty lub złożony wyłącznie ze spacji _env.PORT na undefined przed EnvSchema.parse() (domyślny port 3000).
  throw new Error('TODO: implement parseEnvPort')
}

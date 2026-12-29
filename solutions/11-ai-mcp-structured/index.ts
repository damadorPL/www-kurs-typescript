import { z } from 'zod'
import type { Result } from '../02-unions-narrowing-result/index.ts'

export const SearchToolInputSchema = z.object({
  query: z.string().min(1),
  limit: z.number().int().min(1).max(20).default(5),
})

export type SearchToolInput = z.infer<typeof SearchToolInputSchema>

export type AgentState =
  | { readonly phase: 'idle' }
  | { readonly phase: 'running'; readonly iteration: number }
  | { readonly phase: 'done'; readonly answer: string }
  | { readonly phase: 'error'; readonly reason: string }

export function buildToolJsonSchema() {
  return z.toJSONSchema(SearchToolInputSchema, { target: 'draft-2020-12' })
}

export function parseToolCall(rawJson: string): Result<SearchToolInput> {
  let payload: unknown
  try {
    payload = JSON.parse(rawJson)
  } catch (err: unknown) {
    return { ok: false, error: Error.isError(err) ? err.message : String(err) }
  }
  const parsed = SearchToolInputSchema.safeParse(payload)
  if (!parsed.success) {
    return { ok: false, error: z.prettifyError(parsed.error) }
  }
  return { ok: true, value: parsed.data }
}

export function formatAgentState(state: AgentState): string {
  switch (state.phase) {
    case 'idle':
      return 'Oczekiwanie na zadanie'
    case 'running':
      return `Krok ${state.iteration}`
    case 'done':
      return `Wynik: ${state.answer}`
    case 'error':
      return `Błąd: ${state.reason}`
    default: {
      const unreachable: never = state
      return unreachable
    }
  }
}

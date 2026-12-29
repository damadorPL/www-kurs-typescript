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

export function buildToolJsonSchema(): { type?: unknown } {
  throw new Error('TODO: implement buildToolJsonSchema')
}

export function parseToolCall(_rawJson: string): Result<SearchToolInput> {
  throw new Error('TODO: implement parseToolCall')
}

export function formatAgentState(_state: AgentState): string {
  // TODO: Zwróć 'Oczekiwanie na zadanie', `Krok ${_state.iteration}`, `Wynik: ${_state.answer}` lub `Błąd: ${_state.reason}` z exhaustive never.
  throw new Error('TODO: implement formatAgentState')
}

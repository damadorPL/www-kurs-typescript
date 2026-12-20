import { Hono } from 'hono'
import { hc } from 'hono/client'
import { z } from 'zod'

export const CreateTaskSchema = z.object({
  title: z.string().min(2),
  done: z.boolean().default(false),
})

export function createTasksApp() {
  // TODO: Dodaj trasy GET /tasks oraz POST /tasks z walidacją zValidator('json', CreateTaskSchema).
  return new Hono()
    .get('/tasks', (c) => c.json({ items: [] as Array<{ id: number; title: string; done: boolean }> }))
    .post('/tasks', (c) => c.json({ id: 0, title: '', done: false }, 201))
}

export type TasksAppType = ReturnType<typeof createTasksApp>

export function createTasksClient(_app: TasksAppType) {
  // TODO: Zwróć klienta RPC hc<TasksAppType>('http://localhost', { fetch: ... }).
  return hc<TasksAppType>('http://localhost', {
    fetch: () => {
      throw new Error('TODO: implement createTasksClient')
    },
  })
}

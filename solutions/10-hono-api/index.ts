import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { hc } from 'hono/client'
import { z } from 'zod'

export const CreateTaskSchema = z.object({
  title: z.string().min(2),
  done: z.boolean().default(false),
})

export function createTasksApp() {
  const tasks: Array<{ id: number; title: string; done: boolean }> = []
  const app = new Hono()
    .get('/tasks', (c) => c.json({ items: tasks }))
    .post('/tasks', zValidator('json', CreateTaskSchema), (c) => {
      const body = c.req.valid('json')
      const created = { id: tasks.length + 1, title: body.title, done: body.done }
      tasks.push(created)
      return c.json(created, 201)
    })

  return app
}

export type TasksAppType = ReturnType<typeof createTasksApp>

export function createTasksClient(app: TasksAppType) {
  return hc<TasksAppType>('http://localhost', {
    fetch: (input: string | URL | Request, init?: RequestInit) => Promise.resolve(app.request(input, init)),
  })
}

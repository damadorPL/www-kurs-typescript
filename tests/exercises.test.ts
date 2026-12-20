import * as mod01 from '../exercises/01-basics-functions-objects/index.ts'
import * as mod02 from '../exercises/02-unions-narrowing-result/index.ts'
import * as mod03 from '../exercises/03-generics-utilities/index.ts'
import * as mod04 from '../exercises/04-classes-modules-async/index.ts'
import * as mod05 from '../exercises/05-zod4-boundaries/index.ts'
import * as mod06 from '../exercises/06-migration-and-errors/index.ts'
import * as mod07 from '../exercises/07-type-level-patterns/index.ts'
import * as mod08 from '../exercises/08-using-resources/index.ts'
import * as mod09 from '../exercises/09-ts71-modular-api/index.ts'
import * as mod10 from '../exercises/10-hono-api/index.ts'
import * as mod11 from '../exercises/11-ai-mcp-structured/index.ts'
import * as mod12 from '../exercises/12-capstone-10-tasks/index.ts'
import { registerCourseTests } from './course-suite.ts'

registerCourseTests('exercises', {
  mod01,
  mod02,
  mod03,
  mod04,
  mod05,
  mod06,
  mod07,
  mod08,
  mod09,
  mod10,
  mod11,
  mod12,
})

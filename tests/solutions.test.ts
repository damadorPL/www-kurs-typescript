import * as mod01 from '../solutions/01-basics-functions-objects/index.ts'
import * as mod02 from '../solutions/02-unions-narrowing-result/index.ts'
import * as mod03 from '../solutions/03-generics-utilities/index.ts'
import * as mod04 from '../solutions/04-classes-modules-async/index.ts'
import * as mod05 from '../solutions/05-zod4-boundaries/index.ts'
import * as mod06 from '../solutions/06-migration-and-errors/index.ts'
import * as mod07 from '../solutions/07-type-level-patterns/index.ts'
import * as mod08 from '../solutions/08-using-resources/index.ts'
import * as mod09 from '../solutions/09-ts71-modular-api/index.ts'
import * as mod10 from '../solutions/10-hono-api/index.ts'
import * as mod11 from '../solutions/11-ai-mcp-structured/index.ts'
import * as mod12 from '../solutions/12-capstone-10-tasks/index.ts'
import { registerCourseTests } from './course-suite.ts'

registerCourseTests('solutions', {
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

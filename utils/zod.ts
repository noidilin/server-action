import type { ZodError } from 'zod'
import type { StringMap } from '@/utils/types'

export function convertZodErrors(error: ZodError): StringMap {
  return error.issues.reduce((acc: { [key: string]: string }, issue) => {
    const key = issue.path[0]
    if (typeof key === 'string' || typeof key === 'number') {
      acc[key] = issue.message
    }
    return acc
  }, {})
}

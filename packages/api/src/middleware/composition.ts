import type { RequestHandler } from 'express'
import { authenticate, authorize } from './auth.js'
import { validate } from './validate.js'
import type { ZodSchema } from 'zod'

type Role = 'user' | 'curator' | 'admin'

/**
 * Composes authenticate + authorize into a single middleware array.
 * Usage: router.get('/route', withAuth('curator'), handler)
 *        router.get('/route', withAuth(['curator', 'admin']), handler)
 *        router.get('/route', withAuth(), handler)  // any authenticated user
 */
export function withAuth(roles?: Role | Role[]): RequestHandler[] {
  const roleList = roles ? (Array.isArray(roles) ? roles : [roles]) : []
  if (roleList.length === 0) return [authenticate]
  return [authenticate, authorize(...roleList)]
}

/**
 * Composes authenticate + authorize + validate into a single middleware array.
 */
export function withAuthAndValidation(role: Role, rules: ZodSchema): RequestHandler[] {
  return [authenticate, authorize(role), validate(rules)]
}

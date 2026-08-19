import { resolveSession } from '../../auth/session'
import type { User } from '../../types/user'

export async function requireUser(req: Request): Promise<User> {
  const token = req.headers.get('authorization')?.slice(7)
  if (!token) throw new Response('Unauthorized', { status: 401 })
  const user = await resolveSession(token)
  if (!user) throw new Response('Unauthorized', { status: 401 })
  return user
}

export async function optionalUser(req: Request) {
  try { return await requireUser(req) } catch { return null }
}

import { resolveSession } from '../../auth/session'
import type { User } from '../../types/user'

export async function requireUser(req: Request): Promise<User> {
  const token = req.headers.get('authorization')?.slice(7)
  if (!token) throw new Response('Unauthorized', { status: 401 })
  const user = await resolveSession(token)
  if (!user) throw new Response('Unauthorized', { status: 401 })
  return user
}

export function withErrorBoundary(h: (r: Request) => Promise<Response>) {
  return async (r: Request) => {
    try { return await h(r) } catch (e) { return e instanceof Response ? e : Response.json({ error: "Internal" }, { status: 500 }) }
  }
}

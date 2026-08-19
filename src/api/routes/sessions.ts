import { createSession, resolveSession } from '../../auth/session'
import { db } from '../../lib/db'

export async function postSession(req: Request): Promise<Response> {
  const { email } = await req.json()
  const user = await db.users.findByEmail(email)
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  return Response.json({ token: await createSession(user) })
}

export async function deleteSession(req: Request): Promise<Response> {
  const token = req.headers.get('authorization')?.slice(7)
  if (token) await db.sessions.revoke(token)
  return Response.json({ ok: true })
}

export async function refreshSession(req: Request): Promise<Response> {
  const token = req.headers.get("authorization")?.slice(7)
  if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 })
  return Response.json({ ok: true })
}

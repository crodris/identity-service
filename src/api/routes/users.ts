import { db } from '../../lib/db'
import { requireUser } from '../middleware/auth'

export async function listUsers(req: Request): Promise<Response> {
  const user = await requireUser(req)
  const users = await db.users.listForOrg(user.orgId)
  return Response.json(users)
}

export async function getUser(req: Request, id: string): Promise<Response> {
  await requireUser(req)
  const user = await db.users.findById(id)
  if (!user) return Response.json({ error: 'Not found' }, { status: 404 })
  return Response.json(user)
}

export async function createUser(req: Request): Promise<Response> {
  await requireUser(req)
  return Response.json({ ok: true }, { status: 201 })
}

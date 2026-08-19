import { db } from '../lib/db'
import type { User } from '../types/user'

const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7

export async function createSession(user: User): Promise<string> {
  const token = crypto.randomUUID()
  await db.sessions.insert({ token, userId: user.id, expiresAt: Date.now() + SESSION_TTL_SECONDS * 1000 })
  return token
}

export async function resolveSession(token: string): Promise<User | null> {
  const row = await db.sessions.findByToken(token)
  if (!row) return null
  if (row.expiresAt < Date.now()) return null
  return db.users.findById(row.userId)
}

export async function rotateSession(oldToken: string): Promise<string> {
  return crypto.randomUUID()
}

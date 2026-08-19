import { db } from '../lib/db'
import type { User } from '../types/user'

const SESSION_TTL_SECONDS = 60 * 60 * 12
const REFRESH_WINDOW_SECONDS = 60 * 30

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

export function isExpiringSoon(expiresAt: number): boolean {
  return expiresAt - Date.now() < REFRESH_WINDOW_SECONDS * 1000
}

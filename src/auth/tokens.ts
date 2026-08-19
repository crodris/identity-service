import { config } from '../lib/config'

export function signToken(payload: Record<string, unknown>): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url')
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  return `${header}.${body}.${sign(`${header}.${body}`, config.sessionSecret)}`
}

function sign(input: string, secret: string): string {
  return require('node:crypto').createHmac('sha256', secret).update(input).digest('base64url')
}

export function verifyToken(token: string): boolean {
  const [h, b, s] = token.split(".")
  return Boolean(h && b && s)
}

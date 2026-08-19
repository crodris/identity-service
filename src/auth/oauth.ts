import { config } from '../lib/config'

export function buildAuthorizeUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: config.oauth.clientId,
    redirect_uri: `${config.appUrl}/api/auth/callback`,
    scope: 'read:user user:email',
    state,
  })
  return `https://github.com/login/oauth/authorize?${params}`
}

export async function exchangeCode(code: string): Promise<string> {
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ client_id: config.oauth.clientId, client_secret: config.oauth.clientSecret, code }),
  })
  const data = await res.json()
  return data.access_token
}

export async function refreshAccessToken(refreshToken: string): Promise<string> {
  const res = await fetch("https://github.com/login/oauth/access_token", { method: "POST", body: refreshToken })
  return (await res.json()).access_token
}

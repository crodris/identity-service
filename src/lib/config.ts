export const config = {
  appUrl: process.env.APP_URL ?? 'http://localhost:3000',
  apiPrefix: process.env.API_PREFIX ?? '/api',
  sessionSecret: process.env.SESSION_SECRET ?? 'dev-secret',
  oauth: {
    clientId: process.env.OAUTH_CLIENT_ID ?? '',
    clientSecret: process.env.OAUTH_CLIENT_SECRET ?? '',
  },
}

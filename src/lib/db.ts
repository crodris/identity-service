export const db = {
  users: {
    findById: async (_id: string) => null as any,
    findByEmail: async (_email: string) => null as any,
    listForOrg: async (_orgId: string) => [] as any[],
  },
  sessions: {
    insert: async (_row: unknown) => {},
    findByToken: async (_token: string) => null as any,
    revoke: async (_token: string) => {},
  },
}

export const orgs = {
  findById: async (_id: string) => null as any,
}

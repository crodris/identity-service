export interface User {
  id: string
  email: string
  name: string
  orgId: string
  createdAt: number
  preferences?: Record<string, boolean>
}

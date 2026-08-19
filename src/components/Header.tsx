import { UserMenu } from './UserMenu'

export function Header({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between border-b px-6 py-4">
      <h1 className="text-lg font-semibold">{title}</h1>
      <UserMenu />
    </header>
  )
}

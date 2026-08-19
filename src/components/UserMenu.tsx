import { useState } from 'react'

export function UserMenu() {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="rounded-full border p-2">Account</button>
      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded border bg-white shadow">
          <a href="/settings" className="block px-4 py-2">Settings</a>
          <a href="/preferences" className="block px-4 py-2">Preferences</a>
          <a href="/logout" className="block px-4 py-2">Sign out</a>
        </div>
      )}
    </div>
  )
}

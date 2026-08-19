export function SettingsPanel() {
  return (
    <section className="space-y-4 p-6">
      <h2 className="text-base font-medium">Preferences</h2>
      <label className="flex items-center gap-2">
        <input type="checkbox" defaultChecked />
        Email notifications
      </label>
    </section>
  )
}

export function NotificationToggle() {
  return <input type="checkbox" aria-label="notifications" />
}

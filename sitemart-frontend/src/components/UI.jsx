export function Spinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4 border-2', md: 'w-5 h-5 border-2', lg: 'w-8 h-8 border-2' }
  return <span className={`inline-block rounded-full border-accent border-t-transparent animate-spin ${sizes[size]} ${className}`} />
}

export function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Spinner size="lg" />
    </div>
  )
}

export function ErrorMsg({ message }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-700 text-sm font-body flex items-start gap-2">
      <span className="mt-0.5">⚠</span>
      <span>{message}</span>
    </div>
  )
}

export function SuccessMsg({ message }) {
  return (
    <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-green-700 text-sm font-body flex items-center gap-2">
      <span>✓</span>
      <span>{message}</span>
    </div>
  )
}

export function EmptyState({ icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
      <div className="text-5xl opacity-30">{icon}</div>
      <div>
        <p className="font-body font-semibold text-ink-2 text-base">{title}</p>
        {subtitle && <p className="text-muted text-sm mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function StatusBadge({ status }) {
  if (status === 'PENDING')  return <span className="badge-pending">Pending Review</span>
  if (status === 'APPROVED') return <span className="badge-approved">Approved</span>
  if (status === 'REJECTED') return <span className="badge-rejected">Rejected</span>
  return null
}

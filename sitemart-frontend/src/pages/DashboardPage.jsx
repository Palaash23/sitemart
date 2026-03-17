import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { PageLoader, ErrorMsg, EmptyState, StatusBadge } from '../components/UI'

const TABS = [
  { id: 'listings', label: 'My Listings' },
  { id: 'purchases', label: 'Purchases' },
  { id: 'inquiries', label: 'Inquiries' },
]

function MyListings() {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    api.get('/api/listings/mine').then((r) => setListings(r.data.listings)).catch(() => setError('Failed to load.')).finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoader />
  if (error) return <ErrorMsg message={error} />
  if (listings.length === 0) return <EmptyState icon="📦" title="No listings yet" subtitle="Create your first listing to start selling." action={<Link to="/listings/new" className="btn-primary text-sm px-6 py-2.5">+ Create Listing</Link>} />

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center mb-4">
        <p className="text-xs text-muted font-body">{listings.length} listing{listings.length !== 1 ? 's' : ''}</p>
        <Link to="/listings/new" className="btn-primary text-xs px-4 py-2">+ New</Link>
      </div>
      {listings.map((l) => (
        <div key={l.id} className="bg-surface border border-border rounded-xl p-4 flex gap-4 items-start hover:shadow-card-hover transition-shadow">
          <div className="w-20 h-14 rounded-lg overflow-hidden bg-surface-2 border border-border shrink-0">
            {l.imageUrl ? <img src={l.imageUrl} alt={l.title} className="w-full h-full object-cover" /> : <div className="w-full h-full" />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-body font-semibold text-sm text-ink line-clamp-1">{l.title}</h3>
                  <StatusBadge status={l.status} />
                </div>
                <p className="text-xs text-muted mt-0.5">{l.category} · ${Number(l.price).toFixed(2)}</p>
                {l.status === 'REJECTED' && l.rejectedReason && (
                  <p className="text-xs text-red-600 mt-1 bg-red-50 border border-red-100 rounded-lg px-2 py-1">Reason: {l.rejectedReason}</p>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {l.status === 'APPROVED' && <Link to={`/listings/${l.id}`} className="text-xs text-muted hover:text-accent px-2 py-1 rounded hover:bg-accent-light transition-colors">View</Link>}
                <Link to={`/listings/${l.id}/edit`} className="text-xs text-muted hover:text-accent px-2 py-1 rounded hover:bg-accent-light transition-colors">Edit</Link>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-xs text-accent font-medium">{l._count?.orders || 0} sold</span>
              <span className="text-xs text-muted">{l._count?.inquiries || 0} inquiries</span>
              <span className="text-xs text-muted">{new Date(l.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Purchases() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/orders').then((r) => setOrders(r.data.orders)).finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoader />
  if (orders.length === 0) return <EmptyState icon="🛍️" title="No purchases yet" subtitle="Browse the marketplace and buy a template." action={<Link to="/" className="btn-primary text-sm px-6 py-2.5">Browse Marketplace</Link>} />

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted mb-4">{orders.length} purchase{orders.length !== 1 ? 's' : ''}</p>
      {orders.map((o) => (
        <div key={o.id} className="bg-surface border border-border rounded-xl p-4 flex gap-4 items-start">
          <div className="w-20 h-14 rounded-lg overflow-hidden bg-surface-2 border border-border shrink-0">
            {o.listing?.imageUrl ? <img src={o.listing.imageUrl} alt={o.listing.title} className="w-full h-full object-cover" /> : <div />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-body font-semibold text-sm text-ink line-clamp-1">{o.listing?.title}</h3>
                <p className="text-xs text-muted mt-0.5">by {o.listing?.seller?.name} · ${Number(o.amount).toFixed(2)}</p>
              </div>
              <span className="badge-approved shrink-0">✓ Purchased</span>
            </div>
            <div className="flex items-center gap-3 mt-3">
              {o.listing?.downloadUrl && (
                <a href={o.listing.downloadUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-accent font-medium hover:underline">↓ Download</a>
              )}
              <Link to={`/listings/${o.listing?.id}`} className="text-xs text-muted hover:text-ink transition-colors">View Listing</Link>
              <span className="text-xs text-muted ml-auto">{new Date(o.orderedAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Inquiries() {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/inquiries/received').then((r) => setInquiries(r.data.inquiries)).finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoader />
  if (inquiries.length === 0) return <EmptyState icon="💬" title="No inquiries yet" subtitle="Buyer messages about your listings appear here." />

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted mb-4">{inquiries.length} message{inquiries.length !== 1 ? 's' : ''}</p>
      {inquiries.map((inq) => (
        <div key={inq.id} className="bg-surface border border-border rounded-xl p-5 hover:shadow-card-hover transition-shadow">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-accent-mid border border-accent/30 flex items-center justify-center">
                <span className="text-accent font-body text-xs font-semibold">{inq.buyer?.name?.charAt(0).toUpperCase()}</span>
              </div>
              <div>
                <p className="text-xs font-body font-semibold text-ink">{inq.buyer?.name}</p>
                <p className="text-xs text-muted">{inq.buyer?.email}</p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <Link to={`/listings/${inq.listing?.id}`} className="text-xs text-accent hover:underline line-clamp-1 max-w-[140px] block">{inq.listing?.title}</Link>
              <p className="text-xs text-muted mt-0.5">{new Date(inq.sentAt).toLocaleDateString()}</p>
            </div>
          </div>
          <p className="text-sm text-ink-2 font-body leading-relaxed bg-surface-2 rounded-xl px-4 py-3 border border-border">{inq.message}</p>
          <a href={`mailto:${inq.buyer?.email}?subject=Re: ${inq.listing?.title}`} className="text-xs text-muted hover:text-accent transition-colors mt-3 block">✉ Reply via email →</a>
        </div>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [tab, setTab] = useState('listings')

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8 pb-6 border-b border-border flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-body font-semibold text-accent uppercase tracking-wider mb-1">Dashboard</p>
          <h1 className="font-display text-3xl text-ink">Hey, {user?.name?.split(' ')[0]}</h1>
          <p className="text-sm text-muted mt-1">{user?.email}</p>
        </div>
        <Link to="/listings/new" className="btn-primary text-sm shrink-0">+ Sell Template</Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface-2 border border-border rounded-xl p-1 mb-8">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-body font-medium transition-all ${tab === t.id ? 'bg-surface shadow-card text-ink border border-border' : 'text-muted hover:text-ink-2'}`}
          >{t.label}</button>
        ))}
      </div>

      {tab === 'listings' && <MyListings />}
      {tab === 'purchases' && <Purchases />}
      {tab === 'inquiries' && <Inquiries />}
    </main>
  )
}

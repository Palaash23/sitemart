import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/api'
import { PageLoader, ErrorMsg, StatusBadge, CategoryBadge, Spinner } from '../components/UI'

const STATUS_TABS = [
  { id: '', label: 'All' },
  { id: 'PENDING', label: 'Pending' },
  { id: 'APPROVED', label: 'Approved' },
  { id: 'REJECTED', label: 'Rejected' },
]

function StatCard({ label, value, color }) {
  const colors = {
    blue: 'bg-blue-50 border-blue-100 text-accent',
    amber: 'bg-amber-50 border-amber-100 text-warning',
    green: 'bg-green-50 border-green-100 text-success',
    red: 'bg-red-50 border-red-100 text-danger',
    slate: 'bg-surface-2 border-border text-ink-2',
  }
  return (
    <div className={`rounded-xl border p-4 ${colors[color]}`}>
      <p className="text-2xl font-display font-bold">{value}</p>
      <p className="text-xs font-body font-medium mt-0.5 opacity-80">{label}</p>
    </div>
  )
}

export default function AdminPage() {
  const [listings, setListings] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [statusFilter, setStatusFilter] = useState('PENDING')
  const [actionLoading, setActionLoading] = useState({})

  const fetchData = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const [listingsRes, statsRes] = await Promise.all([
        api.get(`/api/admin/listings${statusFilter ? `?status=${statusFilter}` : ''}`),
        api.get('/api/admin/stats'),
      ])
      setListings(listingsRes.data.listings)
      setStats(statsRes.data)
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to load admin data.')
    } finally { setLoading(false) }
  }, [statusFilter])

  useEffect(() => { fetchData() }, [fetchData])

  const handleAction = async (id, action) => {
    setActionLoading(prev => ({ ...prev, [id]: action }))
    try {
      await api.patch(`/api/admin/listings/${id}/${action}`)
      // Update listing in place
      setListings(prev => prev.map(l =>
        l.id === id ? { ...l, status: action === 'approve' ? 'APPROVED' : 'REJECTED' } : l
      ))
      // Refresh stats
      const statsRes = await api.get('/api/admin/stats')
      setStats(statsRes.data)
    } catch (e) {
      alert(e.response?.data?.error || 'Action failed.')
    } finally {
      setActionLoading(prev => { const n = {...prev}; delete n[id]; return n })
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-7 pb-6 border-b border-border">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded">ADMIN</span>
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">Admin Panel</h1>
        <p className="text-sm text-muted font-body mt-1">Review and approve seller listings before they go live.</p>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          <StatCard label="Total Users" value={stats.totalUsers} color="slate" />
          <StatCard label="Pending Review" value={stats.pendingListings} color="amber" />
          <StatCard label="Approved" value={stats.approvedListings} color="green" />
          <StatCard label="Rejected" value={stats.rejectedListings} color="red" />
          <StatCard label="Total Orders" value={stats.totalOrders} color="blue" />
        </div>
      )}

      {/* Status filter tabs */}
      <div className="flex gap-1 mb-6 border-b border-border">
        {STATUS_TABS.map(t => (
          <button key={t.id} onClick={() => setStatusFilter(t.id)}
            className={`px-4 py-2.5 text-sm font-body font-medium transition-all border-b-2 -mb-px ${
              statusFilter === t.id ? 'border-accent text-accent' : 'border-transparent text-muted hover:text-ink'
            }`}>
            {t.label}
            {t.id === 'PENDING' && stats?.pendingListings > 0 && (
              <span className="ml-1.5 text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-mono">
                {stats.pendingListings}
              </span>
            )}
          </button>
        ))}
      </div>

      {error && <ErrorMsg message={error} />}

      {loading ? <PageLoader /> : listings.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-4xl mb-3">✅</p>
          <p className="font-display font-semibold text-ink-2 text-lg">No listings here</p>
          <p className="text-muted text-sm font-body mt-1">
            {statusFilter === 'PENDING' ? 'All caught up! No pending listings.' : 'No listings with this status.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map(listing => (
            <div key={listing.id} className="card p-5">
              <div className="flex gap-4">
                {/* Image */}
                <div className="w-28 h-20 rounded-lg overflow-hidden bg-surface-2 border border-border shrink-0">
                  {listing.imageUrl
                    ? <img src={listing.imageUrl} alt={listing.title} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-muted text-xs">No image</div>
                  }
                </div>

                {/* Main content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-display font-semibold text-base text-ink">{listing.title}</h3>
                        <StatusBadge status={listing.status} />
                        <CategoryBadge category={listing.category} />
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted font-mono">
                        <span>by <span className="text-ink-2 font-medium">{listing.seller?.name}</span> ({listing.seller?.email})</span>
                        <span>${Number(listing.price).toFixed(2)}</span>
                        <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
                        {listing._count?.orders > 0 && <span className="text-success">{listing._count.orders} sold</span>}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-ink-2 font-body leading-relaxed mt-2 line-clamp-2">{listing.description}</p>

                  {/* Links + Actions */}
                  <div className="flex items-center justify-between gap-4 mt-3 pt-3 border-t border-border">
                    <div className="flex items-center gap-3">
                      <a href={listing.demoUrl} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-accent hover:underline font-body font-medium flex items-center gap-1">
                        ↗ View Demo
                      </a>
                      <Link to={`/listings/${listing.id}`} className="text-xs text-muted hover:text-ink transition-colors font-body">
                        View Listing Page
                      </Link>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                      {listing.status !== 'APPROVED' && (
                        <button
                          onClick={() => handleAction(listing.id, 'approve')}
                          disabled={!!actionLoading[listing.id]}
                          className="flex items-center gap-1.5 bg-green-50 hover:bg-green-100 border border-green-200 text-success text-xs font-body font-medium px-3 py-1.5 rounded-lg transition-all disabled:opacity-50">
                          {actionLoading[listing.id] === 'approve' ? <Spinner size="sm" /> : '✓'} Approve
                        </button>
                      )}
                      {listing.status !== 'REJECTED' && (
                        <button
                          onClick={() => handleAction(listing.id, 'reject')}
                          disabled={!!actionLoading[listing.id]}
                          className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-danger text-xs font-body font-medium px-3 py-1.5 rounded-lg transition-all disabled:opacity-50">
                          {actionLoading[listing.id] === 'reject' ? <Spinner size="sm" /> : '✗'} Reject
                        </button>
                      )}
                      {listing.status === 'APPROVED' && (
                        <span className="text-xs font-mono text-success bg-green-50 border border-green-200 px-2 py-1 rounded-lg">Live on marketplace</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

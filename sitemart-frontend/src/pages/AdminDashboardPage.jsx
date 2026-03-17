import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/api'
import { PageLoader, ErrorMsg, Spinner, StatusBadge } from '../components/UI'

const STATUS_TABS = ['PENDING', 'APPROVED', 'REJECTED']

function StatCard({ label, value, color = 'text-ink' }) {
  return (
    <div className="bg-surface border border-border rounded-2xl p-5 shadow-card">
      <p className="text-xs font-body text-muted mb-1">{label}</p>
      <p className={`font-body font-bold text-2xl ${color}`}>{value ?? '—'}</p>
    </div>
  )
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null)
  const [listings, setListings] = useState([])
  const [activeTab, setActiveTab] = useState('PENDING')
  const [loadingListings, setLoadingListings] = useState(true)
  const [error, setError] = useState(null)
  const [actioningId, setActioningId] = useState(null)
  const [rejectModal, setRejectModal] = useState(null) // listingId
  const [rejectReason, setRejectReason] = useState('')

  useEffect(() => {
    api.get('/api/admin/stats').then((r) => setStats(r.data)).catch(() => {})
  }, [])

  useEffect(() => {
    setLoadingListings(true); setError(null)
    api.get(`/api/admin/listings?status=${activeTab}`)
      .then((r) => setListings(r.data.listings))
      .catch(() => setError('Failed to load listings.'))
      .finally(() => setLoadingListings(false))
  }, [activeTab])

  const handleApprove = async (id) => {
    setActioningId(id)
    try {
      await api.patch(`/api/admin/listings/${id}/approve`)
      setListings((prev) => prev.filter((l) => l.id !== id))
      setStats((s) => s ? { ...s, pendingCount: s.pendingCount - 1, approvedCount: s.approvedCount + 1 } : s)
    } catch (e) { alert(e.response?.data?.error || 'Failed to approve.') }
    finally { setActioningId(null) }
  }

  const handleReject = async () => {
    if (!rejectModal) return
    setActioningId(rejectModal)
    try {
      await api.patch(`/api/admin/listings/${rejectModal}/reject`, { reason: rejectReason })
      setListings((prev) => prev.filter((l) => l.id !== rejectModal))
      setStats((s) => s ? { ...s, pendingCount: s.pendingCount - 1, rejectedCount: s.rejectedCount + 1 } : s)
      setRejectModal(null); setRejectReason('')
    } catch (e) { alert(e.response?.data?.error || 'Failed to reject.') }
    finally { setActioningId(null) }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-8 pb-6 border-b border-border">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-body font-semibold text-purple-600 uppercase tracking-wider bg-purple-50 border border-purple-200 rounded-full px-2.5 py-0.5">Admin Panel</span>
        </div>
        <h1 className="font-display text-3xl text-ink mt-2">Listings Review Queue</h1>
        <p className="text-sm text-muted mt-1">Approve or reject listings before they appear in the marketplace.</p>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          <StatCard label="Total Users" value={stats.totalUsers} />
          <StatCard label="Total Listings" value={stats.totalListings} />
          <StatCard label="Pending" value={stats.pendingCount} color="text-amber-600" />
          <StatCard label="Approved" value={stats.approvedCount} color="text-green-600" />
          <StatCard label="Rejected" value={stats.rejectedCount} color="text-red-600" />
          <StatCard label="Orders" value={stats.totalOrders} color="text-blue-600" />
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-surface-2 border border-border rounded-xl p-1 mb-6 w-fit">
        {STATUS_TABS.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-xs font-body font-medium transition-all ${activeTab === tab ? 'bg-surface shadow-card text-ink border border-border' : 'text-muted hover:text-ink-2'}`}
          >
            {tab.charAt(0) + tab.slice(1).toLowerCase()}
            {tab === 'PENDING' && stats?.pendingCount > 0 && (
              <span className="ml-1.5 bg-amber-100 text-amber-700 text-xs font-mono rounded-full px-1.5 py-0.5">{stats.pendingCount}</span>
            )}
          </button>
        ))}
      </div>

      {/* Listings */}
      {loadingListings ? <PageLoader />
        : error ? <ErrorMsg message={error} />
        : listings.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-4xl mb-4">
              {activeTab === 'PENDING' ? '🎉' : activeTab === 'APPROVED' ? '✅' : '❌'}
            </p>
            <p className="font-body font-semibold text-ink-2">No {activeTab.toLowerCase()} listings</p>
          </div>
        ) : (
          <div className="space-y-4">
            {listings.map((l) => (
              <div key={l.id} className="bg-surface border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow">
                <div className="flex gap-0">
                  {/* Thumbnail */}
                  <div className="w-40 sm:w-52 shrink-0 bg-surface-2 border-r border-border">
                    {l.imageUrl
                      ? <img src={l.imageUrl} alt={l.title} className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center"><span className="text-3xl opacity-20">🖼</span></div>
                    }
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-5 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className="font-body font-semibold text-base text-ink">{l.title}</h3>
                          <StatusBadge status={l.status} />
                          <span className="text-xs text-muted font-body bg-surface-2 border border-border rounded-full px-2 py-0.5">{l.category}</span>
                        </div>
                        <p className="text-xs text-muted mb-1">
                          by <span className="font-medium text-ink-2">{l.seller?.name}</span>
                          <span className="mx-1.5">·</span>
                          <span className="font-mono text-green-700">${Number(l.price).toFixed(2)}</span>
                          <span className="mx-1.5">·</span>
                          {new Date(l.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-muted line-clamp-2 leading-relaxed max-w-xl">{l.description}</p>

                        {l.rejectedReason && (
                          <p className="text-xs text-red-600 mt-2 bg-red-50 border border-red-100 rounded-lg px-2 py-1">Reason: {l.rejectedReason}</p>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-4 flex-wrap">
                      <a href={l.demoUrl} target="_blank" rel="noopener noreferrer"
                        className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        View Demo
                      </a>

                      {activeTab !== 'APPROVED' && (
                        <button
                          onClick={() => handleApprove(l.id)}
                          disabled={actioningId === l.id}
                          className="btn-primary text-xs px-4 py-1.5 flex items-center gap-1.5"
                        >
                          {actioningId === l.id ? <Spinner size="sm" /> : '✓ Approve'}
                        </button>
                      )}

                      {activeTab !== 'REJECTED' && (
                        <button
                          onClick={() => { setRejectModal(l.id); setRejectReason('') }}
                          disabled={actioningId === l.id}
                          className="btn-danger text-xs px-4 py-1.5"
                        >
                          ✕ Reject
                        </button>
                      )}

                      {activeTab === 'APPROVED' && (
                        <Link to={`/listings/${l.id}`} className="btn-ghost text-xs px-3 py-1.5">View on Site</Link>
                      )}

                      <span className="text-xs text-muted ml-auto font-mono">{l.seller?.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      }

      {/* Reject Modal */}
      {rejectModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-2xl p-6 w-full max-w-md shadow-card-hover animate-fade-in">
            <h3 className="font-body font-bold text-lg text-ink mb-1">Reject Listing</h3>
            <p className="text-sm text-muted mb-4">Provide a reason so the seller can improve their submission.</p>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows={3}
              placeholder="e.g. Demo link is broken, description is too vague, screenshots are low quality..."
              className="input-base resize-none text-sm mb-4"
            />
            <div className="flex gap-2 justify-end">
              <button onClick={() => setRejectModal(null)} className="btn-secondary text-sm">Cancel</button>
              <button
                onClick={handleReject}
                disabled={actioningId === rejectModal}
                className="btn-danger text-sm flex items-center gap-2"
              >
                {actioningId === rejectModal ? <Spinner size="sm" /> : 'Confirm Reject'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

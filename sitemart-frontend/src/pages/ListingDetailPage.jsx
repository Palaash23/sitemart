import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { PageLoader, ErrorMsg, Spinner } from '../components/UI'

export default function ListingDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [buyState, setBuyState] = useState('idle')
  const [downloadUrl, setDownloadUrl] = useState(null)
  const [buyError, setBuyError] = useState(null)
  const [message, setMessage] = useState('')
  const [inquiryState, setInquiryState] = useState('idle')
  const [inquiryError, setInquiryError] = useState(null)

  useEffect(() => {
    api.get(`/api/listings/${id}`)
      .then((res) => setListing(res.data.listing))
      .catch(() => setError('Listing not found.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleBuy = async () => {
    if (!user) return navigate('/login')
    setBuyState('loading'); setBuyError(null)
    await new Promise((r) => setTimeout(r, 2000))
    try {
      const res = await api.post('/api/orders', { listingId: listing.id })
      setDownloadUrl(res.data.downloadUrl); setBuyState('success')
    } catch (e) {
      if (e.response?.data?.downloadUrl) { setDownloadUrl(e.response.data.downloadUrl); setBuyState('success') }
      else { setBuyError(e.response?.data?.error || 'Purchase failed.'); setBuyState('error') }
    }
  }

  const handleInquiry = async (e) => {
    e.preventDefault()
    if (!user) return navigate('/login')
    setInquiryState('loading'); setInquiryError(null)
    try {
      await api.post('/api/inquiries', { listingId: listing.id, message })
      setInquiryState('success'); setMessage('')
    } catch (e) {
      setInquiryError(e.response?.data?.error || 'Failed to send.')
      setInquiryState('error')
    }
  }

  if (loading) return <PageLoader />
  if (error) return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <ErrorMsg message={error} />
      <Link to="/" className="btn-secondary mt-4 inline-block">← Back</Link>
    </div>
  )

  const isOwner = user?.id === listing.seller?.id

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted font-body mb-8">
        <Link to="/" className="hover:text-accent transition-colors">Marketplace</Link>
        <span>/</span>
        <span className="text-ink-2 truncate max-w-xs">{listing.title}</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* ── Left ─── */}
        <div className="lg:col-span-2 space-y-5">
          <div className="aspect-video rounded-2xl overflow-hidden border border-border bg-surface-2 shadow-card">
            {listing.imageUrl
              ? <img src={listing.imageUrl} alt={listing.title} className="w-full h-full object-cover" />
              : <div className="w-full h-full flex items-center justify-center text-muted">No preview</div>
            }
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-body font-medium px-2.5 py-1 rounded-full bg-surface-2 border border-border text-ink-2">{listing.category}</span>
              {listing._count?.orders > 0 && <span className="text-xs text-accent font-body font-medium">✓ {listing._count.orders} sold</span>}
              <span className="text-xs text-muted">{new Date(listing.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight mb-1">{listing.title}</h1>
            <p className="text-sm text-muted">by <span className="text-ink-2 font-medium">{listing.seller?.name}</span></p>
          </div>

          <div className="bg-surface border border-border rounded-2xl p-6 shadow-card">
            <h2 className="font-body font-semibold text-xs text-muted uppercase tracking-wider mb-3">Description</h2>
            <p className="text-ink-2 font-body text-sm leading-relaxed whitespace-pre-wrap">{listing.description}</p>
          </div>

          <div className="bg-surface border border-border rounded-2xl p-5 flex items-center justify-between gap-4 shadow-card">
            <div>
              <p className="font-body font-semibold text-sm text-ink mb-0.5">Live Preview</p>
              <p className="text-xs text-muted">See it in action before buying</p>
            </div>
            <a href={listing.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs flex items-center gap-1.5 shrink-0">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              Open Demo
            </a>
          </div>
        </div>

        {/* ── Right ─── */}
        <div className="space-y-4">
          <div className="bg-surface border border-border rounded-2xl p-6 sticky top-20 shadow-card">
            <div className="flex items-baseline gap-1 mb-0.5">
              <span className="font-body font-bold text-4xl text-ink">${Number(listing.price).toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted mb-5">One-time purchase · Instant delivery</p>

            {isOwner ? (
              <div className="space-y-2">
                <div className="text-center py-3 bg-surface-2 rounded-xl border border-border">
                  <p className="text-xs text-muted font-body">This is your listing</p>
                </div>
                <Link to={`/listings/${listing.id}/edit`} className="btn-secondary w-full text-center text-xs block">Edit Listing</Link>
              </div>
            ) : buyState === 'success' ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Purchase successful!
                </div>
                {downloadUrl && (
                  <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center text-sm block py-3">↓ Download Source Code</a>
                )}
                <Link to="/dashboard" className="btn-ghost w-full text-center text-xs block">View Purchase History</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {buyError && <ErrorMsg message={buyError} />}
                <button onClick={handleBuy} disabled={buyState === 'loading'} className="btn-primary w-full py-3 text-sm flex items-center justify-center gap-2">
                  {buyState === 'loading' ? <><Spinner size="sm" /> Processing...</> : 'Buy Now'}
                </button>
                {!user && <p className="text-xs text-center text-muted"><Link to="/login" className="text-accent hover:underline">Log in</Link> to purchase</p>}
              </div>
            )}

            {/* Seller */}
            <div className="mt-5 pt-4 border-t border-border flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent-mid border border-accent/30 flex items-center justify-center shrink-0">
                <span className="text-accent font-body text-sm font-semibold">{listing.seller?.name?.charAt(0).toUpperCase()}</span>
              </div>
              <div className="flex-1">
                <p className="text-xs font-body font-medium text-ink">{listing.seller?.name}</p>
                <p className="text-xs text-muted">Seller</p>
              </div>
              {listing.seller?.email && (
                <a href={`mailto:${listing.seller.email}?subject=Re: ${listing.title}`} className="text-muted hover:text-accent transition-colors text-sm" title="Email seller">✉</a>
              )}
            </div>
          </div>

          {/* Inquiry form */}
          {!isOwner && (
            <div className="bg-surface border border-border rounded-2xl p-5 shadow-card">
              <h3 className="font-body font-semibold text-sm text-ink mb-0.5">Ask the Seller</h3>
              <p className="text-xs text-muted mb-4">Have a question about this template?</p>
              {inquiryState === 'success' ? (
                <div className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm">✓ Message sent!</div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-3">
                  {inquiryError && <ErrorMsg message={inquiryError} />}
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="Does this include the backend API?" className="input-base resize-none text-xs" required minLength={10} />
                  <button type="submit" disabled={inquiryState === 'loading' || !message.trim()} className="btn-secondary w-full text-xs py-2.5 flex items-center justify-center gap-2">
                    {inquiryState === 'loading' ? <Spinner size="sm" /> : 'Send Message'}
                  </button>
                  {!user && <p className="text-xs text-center text-muted"><Link to="/login" className="text-accent hover:underline">Log in</Link> to contact</p>}
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

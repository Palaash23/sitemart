import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../lib/api'
import { ErrorMsg, Spinner, PageLoader, StatusBadge } from '../components/UI'

const CATEGORIES = ['E-commerce', 'Portfolio', 'Blog', 'Landing Page', 'Dashboard', 'Other']

export default function EditListingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [listing, setListing] = useState(null)
  const [form, setForm] = useState(null)
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    api.get('/api/listings/mine').then((res) => {
      const l = res.data.listings.find((x) => x.id === parseInt(id))
      if (!l) { navigate('/dashboard'); return }
      setListing(l)
      setForm({ title: l.title, description: l.description, price: l.price, category: l.category, demoUrl: l.demoUrl, downloadUrl: l.downloadUrl })
      setPreview(l.imageUrl)
    }).catch(() => navigate('/dashboard')).finally(() => setLoading(false))
  }, [id, navigate])

  const handleImage = (e) => { const f = e.target.files[0]; if (f) { setImage(f); setPreview(URL.createObjectURL(f)) } }

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true); setError(null)
    try {
      const data = new FormData()
      Object.entries(form).forEach(([k, v]) => data.append(k, v))
      if (image) data.append('image', image)
      await api.put(`/api/listings/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } })
      navigate('/dashboard')
    } catch (err) { setError(err.response?.data?.error || 'Update failed.') }
    finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!window.confirm('Delete this listing permanently?')) return
    setDeleting(true)
    try { await api.delete(`/api/listings/${id}`); navigate('/dashboard') }
    catch (err) { setError(err.response?.data?.error || 'Delete failed.'); setDeleting(false) }
  }

  if (loading || !form) return <PageLoader />

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <Link to="/dashboard" className="text-xs text-muted hover:text-accent mb-4 block">← Back to dashboard</Link>
        <div className="flex items-center gap-3">
          <h1 className="font-display text-2xl text-ink">Edit Listing</h1>
          {listing && <StatusBadge status={listing.status} />}
        </div>
        {listing?.status === 'REJECTED' && listing.rejectedReason && (
          <div className="mt-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-700 text-sm">
            <strong>Rejection reason:</strong> {listing.rejectedReason}
            <p className="text-xs mt-1 text-red-500">Saving changes will resubmit this listing for review.</p>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <ErrorMsg message={error} />}

        <div className="bg-surface border border-border rounded-2xl p-6">
          <h2 className="font-body font-semibold text-sm text-ink mb-4">Screenshot</h2>
          <label className="cursor-pointer block">
            {preview && (
              <div className="relative aspect-video rounded-xl overflow-hidden border border-border mb-2">
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <span className="text-xs text-white bg-black/60 px-3 py-1 rounded-full">Click to replace</span>
                </div>
              </div>
            )}
            <input type="file" accept="image/*" onChange={handleImage} className="sr-only" />
          </label>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Title</label>
            <input value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required className="input-base" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Category</label>
              <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} required className="input-base">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Price (USD)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm">$</span>
                <input type="number" min="0.01" step="0.01" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required className="input-base pl-7" />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={4} required minLength={20} className="input-base resize-none text-sm leading-relaxed" />
          </div>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Live Demo URL</label>
            <input type="url" value={form.demoUrl} onChange={(e) => setForm({...form, demoUrl: e.target.value})} required className="input-base" />
          </div>
          <div>
            <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Source Code URL <span className="text-amber-600 font-normal">(private)</span></label>
            <input type="url" value={form.downloadUrl} onChange={(e) => setForm({...form, downloadUrl: e.target.value})} required className="input-base" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={handleDelete} disabled={deleting} className="btn-danger flex items-center gap-2">
            {deleting ? <Spinner size="sm" /> : 'Delete Listing'}
          </button>
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="btn-secondary text-sm">Cancel</Link>
            <button type="submit" disabled={saving} className="btn-primary px-8 py-3 text-sm flex items-center gap-2">
              {saving ? <><Spinner size="sm" /> Saving...</> : 'Save Changes'}
            </button>
          </div>
        </div>
      </form>
    </main>
  )
}

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../lib/api'
import { ErrorMsg, Spinner } from '../components/UI'

const CATEGORIES = ['E-commerce', 'Portfolio', 'Blog', 'Landing Page', 'Dashboard', 'Other']

export default function CreateListingPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '', demoUrl: '', downloadUrl: '' })
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleImage = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImage(file); setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!image) return setError('Please upload a screenshot.')
    setLoading(true); setError(null)
    try {
      const data = new FormData()
      Object.entries(form).forEach(([k, v]) => data.append(k, v))
      data.append('image', image)
      await api.post('/api/listings', data, { headers: { 'Content-Type': 'multipart/form-data' } })
      navigate('/dashboard')
    } catch (err) {
      const details = err.response?.data?.details
      setError(details ? details.map((d) => d.message).join(' · ') : err.response?.data?.error || 'Failed to create listing.')
    } finally { setLoading(false) }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <Link to="/dashboard" className="text-xs text-muted hover:text-accent transition-colors mb-4 block">← Back to dashboard</Link>
        <p className="text-xs font-body font-semibold text-accent uppercase tracking-wider mb-1">New Listing</p>
        <h1 className="font-display text-3xl text-ink">Sell your template</h1>
        <p className="text-muted text-sm mt-1">Your listing will be reviewed by an admin before it goes live on the marketplace.</p>
      </div>

      {/* Review notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-amber-800 text-sm font-body flex items-start gap-2 mb-6">
        <span className="text-base">⏳</span>
        <span><strong>Admin review required.</strong> After submitting, your listing will be reviewed. You'll see its status in your dashboard.</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <ErrorMsg message={error} />}

        {/* Screenshot */}
        <div className="bg-surface border border-border rounded-2xl p-6">
          <h2 className="font-body font-semibold text-sm text-ink mb-4">Screenshot <span className="text-red-500">*</span></h2>
          <label className="cursor-pointer block">
            {preview ? (
              <div className="relative aspect-video rounded-xl overflow-hidden border border-border">
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <span className="text-xs font-body text-white bg-black/60 px-3 py-1 rounded-full">Click to change</span>
                </div>
              </div>
            ) : (
              <div className="aspect-video rounded-xl border-2 border-dashed border-border hover:border-accent/50 flex flex-col items-center justify-center gap-3 transition-colors bg-surface-2">
                <svg className="w-8 h-8 text-faint" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <div className="text-center">
                  <p className="text-sm font-body text-ink-2">Click to upload screenshot</p>
                  <p className="text-xs text-muted mt-0.5 font-mono">JPG, PNG, WEBP · Max 5MB</p>
                </div>
              </div>
            )}
            <input type="file" accept="image/*" onChange={handleImage} className="sr-only" />
          </label>
        </div>

        {/* Info */}
        <div className="bg-surface border border-border rounded-2xl p-6 space-y-4">
          <h2 className="font-body font-semibold text-sm text-ink">Basic Info</h2>
          <div>
            <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Title <span className="text-red-500">*</span></label>
            <input name="title" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} placeholder="Modern E-Commerce Storefront" required className="input-base" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Category <span className="text-red-500">*</span></label>
              <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} required className="input-base">
                <option value="">Select...</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Price (USD) <span className="text-red-500">*</span></label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm">$</span>
                <input type="number" min="0.01" step="0.01" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} placeholder="29.99" required className="input-base pl-7" />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Description <span className="text-red-500">*</span></label>
            <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={4} placeholder="Describe what's included, the tech stack, and key features..." required minLength={20} className="input-base resize-none text-sm leading-relaxed" />
            <p className="text-xs text-muted mt-1">{form.description.length} chars (min 20)</p>
          </div>
        </div>

        {/* Links */}
        <div className="bg-surface border border-border rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="font-body font-semibold text-sm text-ink mb-0.5">Links</h2>
            <p className="text-xs text-muted">The download link is private — only revealed to buyers after purchase.</p>
          </div>
          <div>
            <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Live Demo URL <span className="text-red-500">*</span> <span className="text-green-600 font-normal">(public)</span></label>
            <input type="url" value={form.demoUrl} onChange={(e) => setForm({...form, demoUrl: e.target.value})} placeholder="https://your-demo.vercel.app" required className="input-base" />
          </div>
          <div>
            <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Source Code URL <span className="text-red-500">*</span> <span className="text-amber-600 font-normal">(private)</span></label>
            <input type="url" value={form.downloadUrl} onChange={(e) => setForm({...form, downloadUrl: e.target.value})} placeholder="https://drive.google.com/drive/folders/..." required className="input-base" />
          </div>
        </div>

        <div className="flex items-center gap-3 justify-end">
          <Link to="/dashboard" className="btn-secondary text-sm">Cancel</Link>
          <button type="submit" disabled={loading} className="btn-primary px-8 py-3 text-sm flex items-center gap-2">
            {loading ? <><Spinner size="sm" /> Submitting...</> : 'Submit for Review'}
          </button>
        </div>
      </form>
    </main>
  )
}

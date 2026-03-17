import { useState, useEffect, useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import api from '../lib/api'
import ListingCard from '../components/ListingCard'
import { PageLoader, ErrorMsg } from '../components/UI'
import PricingSection from '../components/PricingSection'

const CATEGORIES = ['All', 'E-commerce', 'Portfolio', 'Blog', 'Landing Page', 'Dashboard']
const PRICE_RANGES = [
  { label: 'Any Price', min: '', max: '' },
  { label: 'Under $20', min: '', max: '20' },
  { label: '$20–$40', min: '20', max: '40' },
  { label: '$40+', min: '40', max: '' },
]

// ── Mock cards shown in the hero animation ──────────────────────────────────
const MOCK_CARDS = [
  { title: 'SaaS Landing Page', cat: 'Landing Page', price: '$29', color: '#f0fdf4', border: '#bbf7d0', dot: '#16a34a' },
  { title: 'Dev Portfolio', cat: 'Portfolio', price: '$19', color: '#eff6ff', border: '#bfdbfe', dot: '#2563eb' },
  { title: 'E-Commerce Store', cat: 'E-commerce', price: '$49', color: '#fefce8', border: '#fde68a', dot: '#d97706' },
  { title: 'Tech Blog Starter', cat: 'Blog', price: '$34', color: '#fdf4ff', border: '#e9d5ff', dot: '#9333ea' },
]

function HeroAnimation() {
  return (
    <div className="hidden lg:flex items-center justify-center relative h-[480px] select-none">
      {/* Main browser window */}
      <div className="relative w-[360px] hero-float"
        style={{ animation: 'heroFloat 5s ease-in-out infinite' }}>

        {/* Browser chrome */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
          style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06)' }}>

          {/* Title bar */}
          <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 bg-white border border-gray-200 rounded-md px-3 py-1 flex items-center gap-2">
              <svg className="w-3 h-3 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
              </svg>
              <span className="text-xs text-gray-400 font-mono">sitemart.dev/listings</span>
            </div>
          </div>

          {/* Page content */}
          <div className="p-4 bg-white">
            {/* Search bar mock */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 flex items-center gap-2 mb-4">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-xs text-gray-400 font-mono">Search templates...</span>
            </div>

            {/* Mini listing cards grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {MOCK_CARDS.map((card, i) => (
                <div key={card.title}
                  className="rounded-xl border p-3 card-appear"
                  style={{
                    background: card.color,
                    borderColor: card.border,
                    animation: `cardAppear 0.5s ease forwards`,
                    animationDelay: `${0.1 + i * 0.15}s`,
                    opacity: 0,
                  }}>
                  {/* Mock image bar */}
                  <div className="w-full h-12 rounded-lg mb-2 overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${card.border}, ${card.color})` }}>
                    <div className="w-full h-full flex items-center justify-center opacity-40">
                      <svg className="w-5 h-5" style={{ color: card.dot }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <p className="font-display font-semibold text-gray-800 text-xs leading-tight mb-1">{card.title}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-medium" style={{ color: card.dot }}>{card.cat}</span>
                    <span className="text-[10px] font-mono font-bold text-gray-700">{card.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Floating stat badges ── */}

        {/* Top-right: Verified badge */}
        <div className="absolute -top-5 -right-8 bg-white border border-gray-200 rounded-xl px-3 py-2 flex items-center gap-2"
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', animation: 'floatBadge1 4s ease-in-out infinite' }}>
          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-3.5 h-3.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-display font-bold text-gray-800 leading-none">Admin Approved</p>
            <p className="text-[10px] text-gray-400 font-mono mt-0.5">Quality reviewed</p>
          </div>
        </div>

        {/* Bottom-left: Sales badge */}
        <div className="absolute -bottom-5 -left-8 bg-white border border-gray-200 rounded-xl px-3 py-2 flex items-center gap-2"
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', animation: 'floatBadge2 4.5s ease-in-out infinite 0.5s' }}>
          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-display font-bold text-gray-800 leading-none">124 sales today</p>
            <p className="text-[10px] text-gray-400 font-mono mt-0.5">↑ 18% this week</p>
          </div>
        </div>

        {/* Right-middle: Instant download badge */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-14 bg-white border border-gray-200 rounded-xl px-3 py-2 flex items-center gap-2"
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', animation: 'floatBadge1 3.8s ease-in-out infinite 1s' }}>
          <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-3.5 h-3.5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-display font-bold text-gray-800 leading-none">Instant access</p>
            <p className="text-[10px] text-gray-400 font-mono mt-0.5">After purchase</p>
          </div>
        </div>
      </div>

      {/* Keyframe styles injected inline */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-12px); }
        }
        @keyframes floatBadge1 {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-7px); }
        }
        @keyframes floatBadge2 {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(7px); }
        }
        @keyframes cardAppear {
          from { opacity: 0; transform: translateY(10px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        /* Fix right badge translateY centering */
        [style*="floatBadge1"][style*="1s"] {
          top: 50%;
        }
      `}</style>
    </div>
  )
}

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [listings, setListings] = useState([])
  const [pagination, setPagination] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const category = searchParams.get('category') || 'All'
  const priceIdx = parseInt(searchParams.get('price') || '0')
  const page = parseInt(searchParams.get('page') || '1')

  const fetchListings = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const range = PRICE_RANGES[priceIdx] || PRICE_RANGES[0]
      const params = new URLSearchParams({ page, limit: 9 })
      if (category !== 'All') params.set('category', category)
      if (range.min) params.set('minPrice', range.min)
      if (range.max) params.set('maxPrice', range.max)
      const res = await api.get(`/api/listings?${params}`)
      setListings(res.data.listings)
      setPagination(res.data.pagination)
    } catch { setError('Failed to load listings. Is the backend running?') }
    finally { setLoading(false) }
  }, [category, priceIdx, page])

  useEffect(() => { fetchListings() }, [fetchListings])

  const setFilter = (key, val) => {
    const next = new URLSearchParams(searchParams)
    next.set(key, val); next.set('page', '1')
    setSearchParams(next)
  }

  return (
    <main>
      {/* ── Hero ─────────── */}
      <section className="relative overflow-hidden border-b border-border bg-white">
        {/* Dot grid */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.4 }} />
        {/* Green ambient glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at top right, rgba(22,163,74,0.07) 0%, transparent 65%)' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center">

            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-3 py-1 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-accent text-xs font-medium">Curated marketplace</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-[3.8rem] xl:text-[4.2rem] text-ink leading-[1.02] mb-5">
                Templates built<br />
                <span className="italic text-accent">by developers,</span><br />
                for developers.
              </h1>

              <p className="text-muted font-body text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
                Browse, buy, and sell production-ready website templates and source code. Every listing is reviewed before it goes live.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link to="/register" className="btn-primary px-7 py-3 text-sm">Start selling →</Link>
                <a href="#listings" className="btn-secondary px-7 py-3 text-sm">Browse templates</a>
              </div>

              <div className="flex items-center gap-8 mt-10 pt-8 border-t border-border">
                {[
                  { val: pagination.total || '—', label: 'Live templates' },
                  { val: 'Reviewed', label: 'Every listing' },
                  { val: 'Instant', label: 'Download' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-body font-bold text-ink text-xl">{s.val}</p>
                    <p className="font-body text-xs text-muted mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: animated UI */}
            <HeroAnimation />
          </div>
        </div>
      </section>

      {/* ── Listings ─────── */}
      <section id="listings" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 pb-6 border-b border-border">
          <div className="flex flex-wrap gap-2 flex-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter('category', cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all border ${
                  category === cat
                    ? 'bg-accent text-white border-accent shadow-sm'
                    : 'bg-surface text-muted border-border hover:border-border-strong hover:text-ink-2'
                }`}
              >{cat}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted font-body">Price:</span>
            <select
              value={priceIdx}
              onChange={(e) => setFilter('price', e.target.value)}
              className="bg-white border border-border text-ink-2 text-xs font-body rounded-lg px-3 py-1.5 focus:outline-none focus:border-accent shadow-sm"
            >
              {PRICE_RANGES.map((r, i) => <option key={i} value={i}>{r.label}</option>)}
            </select>
          </div>
        </div>

        {/* Count */}
        {!loading && (
          <p className="text-xs text-muted font-mono mb-6">
            {listings.length} of {pagination.total || 0} templates
            {category !== 'All' && <> · <span className="text-ink-2">{category}</span></>}
          </p>
        )}

        {/* Grid */}
        {loading ? <PageLoader />
          : error ? <ErrorMsg message={error} />
          : listings.length === 0
            ? <div className="py-20 text-center">
                <p className="font-display font-semibold text-ink-2 text-xl mb-1">No templates found</p>
                <p className="text-muted text-sm font-body">Try a different category or price range</p>
              </div>
            : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {listings.map((l, i) => <ListingCard key={l.id} listing={l} index={i} />)}
              </div>
        }

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button disabled={page <= 1} onClick={() => setFilter('page', page - 1)} className="btn-secondary text-xs px-4 py-2 disabled:opacity-40">← Prev</button>
            <span className="font-mono text-xs text-muted px-3">{page} / {pagination.totalPages}</span>
            <button disabled={page >= pagination.totalPages} onClick={() => setFilter('page', page + 1)} className="btn-secondary text-xs px-4 py-2 disabled:opacity-40">Next →</button>
          </div>
        )}
      </section>
      <PricingSection />
    </main>
  )
}

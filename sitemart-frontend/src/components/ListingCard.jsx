import { Link } from 'react-router-dom'

const CATEGORY_STYLES = {
  'E-commerce': 'text-emerald-700 bg-emerald-50 border-emerald-200',
  'Portfolio':  'text-blue-700   bg-blue-50   border-blue-200',
  'Blog':       'text-violet-700 bg-violet-50 border-violet-200',
  'Landing Page': 'text-orange-700 bg-orange-50 border-orange-200',
  'Dashboard':  'text-cyan-700   bg-cyan-50   border-cyan-200',
}
const getCat = (c) => CATEGORY_STYLES[c] || 'text-zinc-600 bg-zinc-100 border-zinc-200'
const DELAYS = ['stagger-1','stagger-2','stagger-3','stagger-4','stagger-5','stagger-6']

export default function ListingCard({ listing, index = 0 }) {
  return (
    <Link to={`/listings/${listing.id}`} className={`block animate-fade-up ${DELAYS[index % 6]}`}>
      <article className="card overflow-hidden h-full flex flex-col group">
        {/* Image */}
        <div className="relative aspect-video overflow-hidden bg-surface-2">
          {listing.imageUrl
            ? <img src={listing.imageUrl} alt={listing.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            : <div className="w-full h-full flex items-center justify-center"><svg className="w-8 h-8 text-border-strong" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
          }
          {/* Price pill */}
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm border border-border rounded-lg px-2.5 py-1 shadow-sm">
            <span className="font-mono font-semibold text-accent text-sm">${Number(listing.price).toFixed(2)}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 flex flex-col flex-1 gap-2.5">
          <div className="flex items-center justify-between">
            <span className={`text-xs font-body font-medium px-2 py-0.5 rounded-full border ${getCat(listing.category)}`}>{listing.category}</span>
            <span className="text-xs text-faint font-body">{listing.seller?.name}</span>
          </div>

          <h3 className="font-body font-semibold text-ink text-sm leading-snug line-clamp-2 group-hover:text-accent transition-colors">
            {listing.title}
          </h3>

          <p className="text-xs text-muted font-body leading-relaxed line-clamp-2 flex-1">
            {listing.description}
          </p>

          <div className="pt-2 border-t border-border flex items-center justify-between">
            <span className="text-xs text-faint font-mono">
              {new Date(listing.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </span>
            <span className="text-xs text-accent font-body font-medium group-hover:underline">View →</span>
          </div>
        </div>
      </article>
    </Link>
  )
}

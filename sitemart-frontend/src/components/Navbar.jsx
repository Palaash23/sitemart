import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false) }

  return (
    <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 bg-accent rounded-lg flex items-center justify-center shadow-sm">
            <span className="font-mono font-bold text-white text-[10px]">CM</span>
          </div>
          <span className="font-body font-bold text-base text-ink tracking-tight">
            Code<span className="text-accent">Market</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
          <NavLink to="/" end className={({ isActive }) =>
            `px-3 py-1.5 rounded-lg text-sm font-body transition-colors ${isActive ? 'text-accent bg-accent-light font-medium' : 'text-muted hover:text-ink hover:bg-surface-2'}`
          }>Marketplace</NavLink>
          {user && (
            <NavLink to="/dashboard" className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-sm font-body transition-colors ${isActive ? 'text-accent bg-accent-light font-medium' : 'text-muted hover:text-ink hover:bg-surface-2'}`
            }>Dashboard</NavLink>
          )}
          {user?.role === 'ADMIN' && (
            <NavLink to="/admin" className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-sm font-body transition-colors ${isActive ? 'text-purple-700 bg-purple-50 font-medium' : 'text-purple-600 hover:bg-purple-50'}`
            }>Admin Panel</NavLink>
          )}
        </nav>

        {/* Auth */}
        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              {user.role !== 'ADMIN' && (
                <Link to="/listings/new" className="btn-primary text-xs px-4 py-2">+ Sell</Link>
              )}
              <div className="flex items-center gap-2 pl-2 border-l border-border">
                <div className="w-7 h-7 rounded-full bg-accent-mid border border-accent/30 flex items-center justify-center">
                  <span className="text-accent font-body text-xs font-semibold">{user.name?.charAt(0).toUpperCase()}</span>
                </div>
                <span className="text-sm text-ink-2 font-body">{user.name}</span>
                <button onClick={handleLogout} className="btn-ghost text-xs py-1.5 px-3">Logout</button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost text-sm py-2 px-4">Log in</Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-4">Sign up</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-muted p-1" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-3 flex flex-col gap-1">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-sm text-ink-2 py-2 px-3 rounded-lg hover:bg-surface-2">Marketplace</Link>
          {user && <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="text-sm text-ink-2 py-2 px-3 rounded-lg hover:bg-surface-2">Dashboard</Link>}
          {user?.role === 'ADMIN' && <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-sm text-purple-700 py-2 px-3 rounded-lg hover:bg-purple-50">Admin Panel</Link>}
          {user?.role !== 'ADMIN' && user && <Link to="/listings/new" onClick={() => setMenuOpen(false)} className="text-sm text-accent py-2 px-3 rounded-lg hover:bg-accent-light">+ Sell Template</Link>}
          {user
            ? <button onClick={handleLogout} className="text-left text-sm text-muted py-2 px-3 rounded-lg hover:bg-red-50 hover:text-red-600 mt-1">Logout</button>
            : <div className="flex gap-2 pt-2"><Link to="/login" onClick={() => setMenuOpen(false)} className="btn-secondary text-xs flex-1 text-center">Log in</Link><Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary text-xs flex-1 text-center">Sign up</Link></div>
          }
        </div>
      )}
    </header>
  )
}

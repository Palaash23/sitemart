import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ErrorMsg, Spinner } from '../components/UI'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true); setError(null)
    try {
      const user = await login(form.email, form.password)
      navigate(user.role === 'ADMIN' ? '/admin' : from, { replace: true })
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email or password.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 bg-ink items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-10" />
        <div className="relative text-center max-w-sm">
          <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <span className="font-mono font-bold text-white text-sm">CM</span>
          </div>
          <h2 className="font-display text-4xl text-white leading-tight mb-4">
            The <span className="italic text-accent">curated</span> marketplace for web templates.
          </h2>
          <p className="text-zinc-400 font-body text-sm leading-relaxed">
            Every template is reviewed by our admin team before going live. Quality guaranteed.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-canvas">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="font-body font-bold text-2xl text-ink mb-1">Welcome back</h1>
            <p className="text-sm text-muted">Sign in to your account</p>
          </div>

          {error && <div className="mb-4"><ErrorMsg message={error} /></div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
                placeholder="you@example.com" required autoComplete="email" className="input-base" />
            </div>
            <div>
              <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})}
                placeholder="••••••••" required className="input-base" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2 mt-2">
              {loading ? <><Spinner size="sm" /> Signing in...</> : 'Sign in'}
            </button>
          </form>

          {/* Dev shortcut */}
          <div className="mt-5 bg-surface border border-border rounded-xl p-3">
            <p className="text-xs font-mono text-muted mb-2">🧪 Test accounts:</p>
            <div className="flex flex-col gap-1">
              {[
                { label: 'Alice (user)', email: 'alice@example.com', pw: 'password123' },
                { label: 'Admin', email: 'admin@sitemart.com', pw: 'admin123' },
              ].map((a) => (
                <button key={a.email} type="button" onClick={() => setForm({ email: a.email, password: a.pw })}
                  className="text-left text-xs font-mono text-accent hover:underline px-1">
                  {a.label} →
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-muted mt-6">
            No account? <Link to="/register" className="text-accent font-medium hover:underline">Sign up free</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

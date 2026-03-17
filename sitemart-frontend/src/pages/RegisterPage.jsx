import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ErrorMsg, Spinner } from '../components/UI'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    setLoading(true); setError(null)
    try {
      await register(form.name, form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4 py-12 bg-canvas">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <span className="font-mono font-bold text-white text-xs">CM</span>
          </div>
          <h1 className="font-body font-bold text-2xl text-ink mb-1">Create your account</h1>
          <p className="text-sm text-muted">Join SiteMart and start buying or selling</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-7 shadow-card">
          {error && <div className="mb-4"><ErrorMsg message={error} /></div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Full Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
                placeholder="Jane Smith" required className="input-base" />
            </div>
            <div>
              <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
                placeholder="you@example.com" required className="input-base" />
            </div>
            <div>
              <label className="block text-xs font-body font-semibold text-ink-2 mb-1.5">Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})}
                placeholder="Min. 6 characters" required minLength={6} className="input-base" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2 mt-1">
              {loading ? <><Spinner size="sm" /> Creating account...</> : 'Create Account'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-muted mt-5">
          Already have an account? <Link to="/login" className="text-accent font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

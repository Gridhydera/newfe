import { useState } from 'react'
import { authApi } from '../lib/api'
import { safeNext } from '../lib/authFlow'

export default function PasswordLoginForm({ domain, checking, nextPath, onError }) {
  const [emailInput, setEmailInput] = useState('')
  const [passwordInput, setPasswordInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (loading || checking) return
    onError?.('')
    setLoading(true)
    try {
      await authApi.passwordLogin(emailInput.trim(), passwordInput)
      window.location.assign(safeNext(nextPath))
    } catch (cause) {
      onError?.(cause?.payload?.error?.message || cause?.message || 'Sign-in failed.')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 16, display: 'grid', gap: 10 }}>
      <label style={{ fontSize: 12, fontWeight: 600 }}>
        Email
        <input
          type="email"
          required
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
          placeholder={`you@${domain}`}
          style={{ width: '100%', marginTop: 4, padding: '10px 12px', border: '1px solid #d7d0c1', borderRadius: 8 }}
        />
      </label>
      <label style={{ fontSize: 12, fontWeight: 600 }}>
        Password
        <input
          type="password"
          required
          value={passwordInput}
          onChange={(e) => setPasswordInput(e.target.value)}
          placeholder="Enter your password"
          style={{ width: '100%', marginTop: 4, padding: '10px 12px', border: '1px solid #d7d0c1', borderRadius: 8 }}
        />
      </label>
      <button
        type="submit"
        disabled={loading || checking}
        style={{ padding: '11px 14px', borderRadius: 8, border: 0, background: '#1B5E3F', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
      >
        {loading ? 'Signing in…' : 'Sign in with Email'}
      </button>
    </form>
  )
}

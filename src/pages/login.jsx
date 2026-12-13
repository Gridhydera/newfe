import Head from 'next/head'
import { useState } from 'react'

export default function LoginPage({ error = '', submitting = false, checking = false, onSubmit = () => {} }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const submit = (event) => {
    event.preventDefault()
    onSubmit(email.trim(), password)
  }
  return (
    <>
      <Head>
        <title>Sign in · Grid</title>
        <meta name="description" content="Sign in to Grid CRM" />
      </Head>
      <main className="grid-login-page">
        <section className="grid-login-card" aria-labelledby="grid-login-title">
          <div className="grid-login-mark" aria-hidden="true">
            G
          </div>
          <p className="grid-login-kicker">CLEAR ENERGY · GRID</p>
          <h1 id="grid-login-title">Welcome back</h1>
          <p className="grid-login-subtitle">Sign in to continue to your workspace.</p>
          <form className="grid-login-form" onSubmit={submit}>
            <label htmlFor="grid-email">Email address</label>
            <input
              id="grid-email"
              name="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoFocus
            />
            <label htmlFor="grid-password">Password</label>
            <input
              id="grid-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            {error && (
              <p className="grid-login-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" disabled={submitting || checking}>
              {submitting ? 'Signing in…' : checking ? 'Checking session…' : 'Sign in'}
            </button>
          </form>
          <p className="grid-login-footer">Secure access to your Grid workspace</p>
        </section>
      </main>
    </>
  )
}

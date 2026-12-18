import Head from 'next/head'
import { useEffect, useState } from 'react'
import { authApi } from '../lib/api'

export function zohoSignInMessage(error, email, domain) {
  const d = domain || 'clearenergy.ai'
  const who = email || 'This account'
  switch (error) {
    case null:
    case undefined:
    case '':
      return ''
    case 'not_added':
      return `${who} isn’t added to Grid yet. Ask your Admin to add you in People › Add member.`
    case 'wrong_domain':
      return `${who} can’t sign in to Grid. Sign in with your @${d} Zoho account.`
    case 'turned_off':
      return 'Your Grid access is turned off. Ask your Admin if you think this is a mistake.'
    case 'unverified':
      return 'Your Zoho email isn’t verified yet. Verify it in Zoho, then try again.'
    case 'cancelled':
      return 'Sign-in was cancelled. Click Sign in with Zoho to try again.'
    case 'idle':
      return 'You were signed out after a period of inactivity.'
    case 'expired':
      return 'The sign-in took too long or was opened in another browser. Try again.'
    default:
      return 'Something went wrong signing in with Zoho. Try again.'
  }
}

export default function LoginPage({
  error = '',
  submitting = false,
  checking = false,
  authConfig = null,
  zohoQuery = null,
  onSubmit = () => {},
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [zohoPendingMsg, setZohoPendingMsg] = useState('')
  const [zohoLoading, setZohoLoading] = useState(false)
  useEffect(() => {
    const reset = () => setZohoLoading(false)
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])
  const authMode = authConfig?.authMode || 'hybrid'
  const zohoConfigured = Boolean(authConfig?.zohoConfigured)
  const domain = zohoQuery?.domain || authConfig?.allowedDomains?.[0] || 'clearenergy.ai'
  const zohoError = zohoSignInMessage(zohoQuery?.error, zohoQuery?.email, domain)
  const displayError = zohoError || zohoPendingMsg || error
  const zohoHref = authApi.zohoSignInUrl('/today')

  const handleZohoClick = (event) => {
    if (zohoLoading || submitting || checking) { event.preventDefault(); return }
    if (!zohoConfigured) {
      event.preventDefault()
      setZohoPendingMsg('Zoho sign-in is unavailable. Use workspace credentials or contact your administrator.')
      return
    }
    setZohoPendingMsg('')
    setZohoLoading(true)
  }

  const submit = (event) => {
    event.preventDefault()
    onSubmit(email.trim(), password)
  }

  return (
    <>
      <Head>
        <title>Sign in · Grid</title>
        <meta name="description" content="Sign in to Clear Energy Grid" />
      </Head>
      <main className="grid-login-page grid-v102-signin">
        <section className="grid-v102-brand" aria-label="Clear Energy workspace overview">
          <p className="grid-v102-kicker">CLEAR ENERGY · INTERNAL WORKSPACE</p>
          <div className="grid-v102-brand-copy">
            <h1>Every lead, task and site visit, in one place.</h1>
            <p>
              Grid is how the Clear Energy team plans the day, follows up with customers and gets approvals, on the
              web and on the phone app.
            </p>
          </div>
        </section>

        <section className="grid-v102-form-pane">
          <div className="grid-login-card" aria-labelledby="grid-login-title">
            <div className="grid-login-mark" aria-hidden="true">
              G
            </div>
            <p className="grid-login-kicker">CLEAR ENERGY · GRID</p>
            <h2 id="grid-login-title">Sign in</h2>
            <p className="grid-login-subtitle">
              {authMode === 'zoho_only'
                ? 'Use your Clear Energy Zoho account. Zoho checks it is you, then brings you back to Grid.'
                : 'Sign in with your Clear Energy Zoho account or workspace credentials.'}
            </p>

            {authMode !== 'password' && (
              <a
                className="grid-btn-zoho"
                href={zohoHref}
                onClick={handleZohoClick}
                aria-disabled={!zohoConfigured || zohoLoading || submitting || checking ? 'true' : undefined}
                aria-busy={zohoLoading}
                aria-label={zohoLoading ? 'Connecting to Zoho' : 'Sign in with Zoho'}
              >
                <span className="grid-zoho-mark" aria-hidden="true"><i>Z</i><i>O</i><i>H</i><i>O</i></span>
                <span>{zohoLoading ? 'Connecting to Zoho…' : 'Sign in with Zoho'}</span>
              </a>
            )}

            {authMode === 'zoho_only' && !zohoConfigured && (
              <p className="grid-login-error" role="status">
                Zoho sign-in is currently unavailable. Contact your workspace administrator.
              </p>
            )}

            {authMode !== 'zoho_only' && (
              <>
                {authMode !== 'password' && (
                  <div className="grid-login-divider" aria-hidden="true">
                    <span>or use workspace credentials</span>
                  </div>
                )}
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
                    autoFocus={!zohoConfigured}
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
                  <button type="submit" disabled={submitting || checking || zohoLoading}>
                    {submitting ? 'Signing in…' : checking ? 'Checking session…' : 'Sign in'}
                  </button>
                </form>
              </>
            )}

            {displayError && (
              <p className="grid-login-error" role="alert">
                {displayError}
              </p>
            )}

            <p className="grid-login-footer">
              Only <b>@{domain}</b> Zoho accounts that an Admin has added to Grid can sign in.
            </p>
          </div>
        </section>
      </main>
    </>
  )
}

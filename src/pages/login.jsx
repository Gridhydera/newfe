import Head from 'next/head'
import { useEffect, useState } from 'react'
import { authApi } from '../lib/api'
import { safeNext } from '../lib/authFlow'
import PasswordLoginForm from '../components/PasswordLoginForm'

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
  checking = false,
  authConfig = null,
  zohoQuery = null,
}) {
  const [zohoPendingMsg, setZohoPendingMsg] = useState('')
  const [zohoLoading, setZohoLoading] = useState(false)
  const [pwError, setPwError] = useState('')
  useEffect(() => {
    const reset = () => setZohoLoading(false)
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])
  const zohoConfigured = Boolean(authConfig?.zohoConfigured)
  const passwordLoginEnabled = Boolean(authConfig?.passwordLoginEnabled)
  const domain = zohoQuery?.domain || authConfig?.allowedDomains?.[0] || 'clearenergy.ai'
  const zohoError = zohoSignInMessage(zohoQuery?.error, zohoQuery?.email, domain)
  const displayError = pwError || zohoError || zohoPendingMsg || error
  const zohoHref = authApi.zohoSignInUrl(safeNext(zohoQuery?.next))

  const handleZohoClick = (event) => {
    if (zohoLoading || checking) { event.preventDefault(); return }
    if (!zohoConfigured) {
      event.preventDefault()
      setZohoPendingMsg('Zoho sign-in is currently unavailable. Contact your workspace administrator.')
      return
    }
    setZohoPendingMsg('')
    setZohoLoading(true)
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
              Use your Clear Energy Zoho account. Zoho checks it is you, then brings you back to Grid.
            </p>

            <a
              className="grid-btn-zoho"
              href={zohoHref}
              onClick={handleZohoClick}
              aria-disabled={!zohoConfigured || zohoLoading || checking ? 'true' : undefined}
              aria-busy={zohoLoading}
              aria-label={zohoLoading ? 'Connecting to Zoho' : 'Sign in with Zoho'}
            >
              <span className="grid-zoho-mark" aria-hidden="true"><i>Z</i><i>O</i><i>H</i><i>O</i></span>
              <span>{zohoLoading ? 'Connecting to Zoho…' : 'Sign in with Zoho'}</span>
            </a>

            {!zohoConfigured && !passwordLoginEnabled && (
              <p className="grid-login-error" role="status">
                Zoho sign-in is currently unavailable. Contact your workspace administrator.
              </p>
            )}

            {passwordLoginEnabled && (
              <PasswordLoginForm
                domain={domain}
                checking={checking}
                nextPath={zohoQuery?.next}
                onError={setPwError}
              />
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

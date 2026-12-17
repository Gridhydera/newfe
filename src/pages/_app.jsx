import dynamic from 'next/dynamic'
import '../native/fonts.css'
import '../styles/auth.css'
import '../native/outer.css'
import '../native/shared.css'
import '../native/field.css'
import '../native/proposal.css'
import '../native/activity.css'
import '../native/native.css'
import AuthGate from '../components/AuthGate'
const NativeProvider = dynamic(() => import('../native/NativeContext').then((m) => m.NativeProvider), { ssr: false })
const AppShell = dynamic(() => import('../native/NativeScreen').then((m) => m.AppShell), { ssr: false })
export default function App({ Component, pageProps }) {
  return (
    <AuthGate>
      {(user, logout) => (
        <NativeProvider user={user} logout={logout}>
          <AppShell>
            <Component {...pageProps} />
          </AppShell>
        </NativeProvider>
      )}
    </AuthGate>
  )
}

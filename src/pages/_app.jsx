import '../native/fonts.css'
import '../styles/auth.css'
import '../native/outer.css'
import '../native/shared.css'
import '../native/field.css'
import '../native/proposal.css'
import '../native/activity.css'
import '../native/native.css'
import AuthGate from '../components/AuthGate'
import { NativeProvider } from '../native/NativeContext'
export default function App({ Component, pageProps }) {
  return (
    <AuthGate>
      {(user, logout) => (
        <NativeProvider user={user} logout={logout}>
          <Component {...pageProps} />
        </NativeProvider>
      )}
    </AuthGate>
  )
}

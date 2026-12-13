import { Suspense, useEffect, useState } from 'react'
import Head from 'next/head'
import { screens } from './registry'
import { screenFor } from './screenRouting'
import { useNative } from './NativeContext'
import { useScreenUI } from './hooks/useScreenUI'
import { useNativeRoles } from './RoleManagement'
import NativeDialog from './NativeDialog'
const cache = new Map()
function Page({ name, support = {} }) {
  const { router } = useNative(),
    [metadata, Metadata] = useState(cache.get(name) || null)
  const entry = screens[name],
    ui = useScreenUI(name, metadata, support)
  useEffect(() => {
    let current = true
    if (cache.has(name)) {
      Metadata(cache.get(name))
      return
    }
    Metadata(null)
    entry?.metadata().then((data) => {
      cache.set(name, data)
      if (current) Metadata(data)
    })
    return () => {
      current = false
    }
  }, [name])
  if (!entry)
    return (
      <main className="native-loading">
        This view is unavailable. <a href="/">Go to Today</a>
      </main>
    )
  const Component = entry.Component
  return (
    <>
      <Head>
        <title>{name.replace(/-/g, ' ')} · Grid</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>
      {support.error && (
        <div className="native-roles-error" role="alert">
          {support.error}
        </div>
      )}
      {metadata ? (
        <Suspense fallback={<div className="native-loading">Opening your workspace…</div>}>
          <Component ui={ui} />
        </Suspense>
      ) : (
        <div className="native-loading">Opening your workspace…</div>
      )}
    </>
  )
}
function RolesPage() {
  const support = useNativeRoles()
  return <Page name="settings-roles" support={support} />
}
export default function NativeScreen({ target }) {
  const ctx = useNative(),
    name = screenFor(target, ctx.router.asPath, ctx.view)
  useEffect(() => {
    ctx.View(null)
  }, [ctx.router.asPath])
  useEffect(() => {
    if (!ctx.toast) return
    const timer = setTimeout(() => ctx.Toast(''), 3500)
    return () => clearTimeout(timer)
  }, [ctx.toast])
  return (
    <>
      {name === 'settings-roles' ? <RolesPage /> : <Page key={name} name={name} />}
      <NativeDialog />
      {ctx.account && (
        <div className="native-account" role="menu">
          <strong>{ctx.user.fullName}</strong>
          <small>{ctx.user.roleCode}</small>
          <button role="menuitem" onClick={() => ctx.navigate('people:person=' + ctx.user.fullName)}>
            My profile
          </button>
          <button
            role="menuitem"
            onClick={() => {
              ctx.Account(false)
              ctx.logout()
            }}
          >
            Sign out
          </button>
          <button role="menuitem" onClick={() => ctx.Account(false)}>
            Close
          </button>
        </div>
      )}
      {ctx.toast && (
        <div className="native-toast" role="status">
          {ctx.toast}
        </div>
      )}
    </>
  )
}

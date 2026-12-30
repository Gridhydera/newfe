import { useEffect, useState } from 'react'
import { apiRequest } from '../lib/api'
import { canAccessModule } from '../lib/roleAccess'
import { useNative } from './NativeContext'

export default function WhatsappSidebarTogglePanel() {
  const { user, Toast } = useNative()
  const isAdmin = canAccessModule(user, 'whatsapp-settings', 'read')
  const [showInSidebar, setShowInSidebar] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.localStorage.getItem('grid_wa_show_sidebar') !== 'false'
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAdmin) return undefined
    let active = true
    apiRequest('/api/v1/whatsapp/settings')
      .then((res) => {
        if (!active || typeof res?.showInSidebar !== 'boolean') return
        setShowInSidebar(res.showInSidebar)
        if (typeof window !== 'undefined') {
          window.localStorage.setItem('grid_wa_show_sidebar', String(res.showInSidebar))
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [isAdmin])

  if (!isAdmin) return null

  const handleToggle = async (nextValue) => {
    if (saving) return
    setSaving(true)
    setError('')
    setShowInSidebar(nextValue)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('grid_wa_show_sidebar', String(nextValue))
      window.dispatchEvent(new CustomEvent('grid:whatsapp-sidebar-toggle', { detail: { showInSidebar: nextValue } }))
    }
    try {
      const updated = await apiRequest('/api/v1/whatsapp/settings', {
        method: 'PATCH',
        body: { showInSidebar: nextValue },
      })
      const persisted = updated?.showInSidebar !== false
      setShowInSidebar(persisted)
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('grid_wa_show_sidebar', String(persisted))
        window.dispatchEvent(new CustomEvent('grid:whatsapp-sidebar-toggle', { detail: { showInSidebar: persisted } }))
      }
      Toast?.(persisted ? 'WhatsApp sidebar showcase enabled' : 'WhatsApp sidebar showcase hidden')
    } catch (cause) {
      const rollback = !nextValue
      setShowInSidebar(rollback)
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('grid_wa_show_sidebar', String(rollback))
        window.dispatchEvent(new CustomEvent('grid:whatsapp-sidebar-toggle', { detail: { showInSidebar: rollback } }))
      }
      setError(cause?.payload?.error?.message || cause?.message || 'Could not update sidebar setting.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="card" style={{ marginTop: 16, padding: 18 }} data-native-key="settings-whatsapp-sidebar-panel">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div>
          <h3 style={{ margin: '0 0 4px' }}>WhatsApp Sidebar Showcase</h3>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>
            Show or hide the WhatsApp section in the left navigation sidebar across the workspace.
          </p>
        </div>
        <label className="wa-switch" title={showInSidebar ? 'Hide WhatsApp in sidebar' : 'Show WhatsApp in sidebar'}>
          <input
            type="checkbox"
            checked={showInSidebar}
            disabled={saving}
            onChange={(e) => handleToggle(e.target.checked)}
            aria-label="Show WhatsApp in sidebar"
          />
          <span className="wa-switch-track">
            <span className="wa-switch-thumb" />
          </span>
        </label>
      </div>
      {error && (
        <div role="alert" style={{ color: '#b42318', fontSize: 13, marginTop: 10 }}>
          {error}
        </div>
      )}
    </div>
  )
}

export function WhatsappSidebarToggleRow() {
  const { user, Toast } = useNative()
  const isAdmin = canAccessModule(user, 'whatsapp-settings', 'read')
  const [showInSidebar, setShowInSidebar] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.localStorage.getItem('grid_wa_show_sidebar') !== 'false'
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!isAdmin) return undefined
    let active = true
    apiRequest('/api/v1/whatsapp/settings')
      .then((res) => {
        if (!active || typeof res?.showInSidebar !== 'boolean') return
        setShowInSidebar(res.showInSidebar)
        if (typeof window !== 'undefined') {
          window.localStorage.setItem('grid_wa_show_sidebar', String(res.showInSidebar))
        }
      })
      .catch(() => {})
    return () => { active = false }
  }, [isAdmin])

  if (!isAdmin) return null

  const toggle = async () => {
    if (saving) return
    const nextValue = !showInSidebar
    setSaving(true)
    setShowInSidebar(nextValue)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('grid_wa_show_sidebar', String(nextValue))
      window.dispatchEvent(new CustomEvent('grid:whatsapp-sidebar-toggle', { detail: { showInSidebar: nextValue } }))
    }
    try {
      const updated = await apiRequest('/api/v1/whatsapp/settings', {
        method: 'PATCH',
        body: { showInSidebar: nextValue },
      })
      const persisted = updated?.showInSidebar !== false
      setShowInSidebar(persisted)
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('grid_wa_show_sidebar', String(persisted))
        window.dispatchEvent(new CustomEvent('grid:whatsapp-sidebar-toggle', { detail: { showInSidebar: persisted } }))
      }
      Toast?.(persisted ? 'WhatsApp sidebar showcase enabled' : 'WhatsApp sidebar showcase hidden')
    } catch {
      const rollback = !nextValue
      setShowInSidebar(rollback)
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('grid_wa_show_sidebar', String(rollback))
        window.dispatchEvent(new CustomEvent('grid:whatsapp-sidebar-toggle', { detail: { showInSidebar: rollback } }))
      }
      Toast?.('Could not update WhatsApp sidebar setting')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="v4tg" data-native-key="settings-channels-wa-sidebar-toggle">
      <div>
        <b>Show WhatsApp in sidebar</b>
        <small>Off hides the WhatsApp section from the left navigation sidebar</small>
      </div>
      <button
        type="button"
        className={showInSidebar ? 'v4sw on' : 'v4sw'}
        data-sw={showInSidebar ? '1' : '0'}
        role="switch"
        aria-checked={showInSidebar ? 'true' : 'false'}
        aria-label="Show WhatsApp in sidebar"
        disabled={saving}
        onClick={toggle}
      />
    </div>
  )
}

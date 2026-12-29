import { useEffect, useState } from 'react'
import { apiRequest } from '../lib/api'
import { useNative } from './NativeContext'

export default function WhatsappSidebarTogglePanel() {
  const { user, Toast } = useNative()
  const isAdmin = String(user?.roleCode || '').toLowerCase() === 'admin'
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

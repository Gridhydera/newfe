import { useEffect, useState } from 'react'
import { apiRequest, getCsrfToken } from '../lib/api'
import { apiUrl } from '../lib/apiUrl'
import { useNative } from './NativeContext'

function extractFilename(dispositionHeader) {
  if (typeof dispositionHeader === 'string') {
    const match = dispositionHeader.match(/filename="?([^";\r\n]+)"?/i)
    if (match?.[1]) return match[1].trim()
  }
  const iso = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
  return `grid_crm_backup_${iso}.sql`
}

export default function DatabaseBackupPanel() {
  const { user, Toast } = useNative()
  const isAdmin = String(user?.roleCode || '').toLowerCase() === 'admin'
  const [enabled, setEnabled] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [acknowledged, setAcknowledged] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!isAdmin) return undefined
    let active = true
    apiRequest('/admin/db-backup/status', { forceCache: true, onUnauthorized: false })
      .then((res) => {
        if (!active) return
        setEnabled(Boolean(res?.data?.enabled))
      })
      .catch(() => {
        if (active) setEnabled(false)
      })
    return () => {
      active = false
    }
  }, [isAdmin])

  if (!isAdmin || !enabled) return null

  const openConfirmation = () => {
    if (downloading) return
    setError('')
    setNotice('')
    setAcknowledged(false)
    setConfirmOpen(true)
  }

  const closeConfirmation = () => {
    if (downloading) return
    setConfirmOpen(false)
    setAcknowledged(false)
  }

  const handleDownload = async () => {
    if (downloading || !acknowledged) return
    setDownloading(true)
    setError('')
    setNotice('')
    try {
      const headers = new Headers({ 'Content-Type': 'application/json' })
      const csrf = getCsrfToken()
      if (csrf) headers.set('X-CSRF-Token', csrf)

      const response = await fetch(apiUrl('/admin/db-backup/download'), {
        method: 'POST',
        headers,
        credentials: 'include',
        cache: 'no-store',
        body: JSON.stringify({ confirm: 'DOWNLOAD' }),
      })

      if (!response.ok) {
        let message = `Backup download failed (${response.status})`
        try {
          const payload = await response.json()
          message = payload?.error?.message || payload?.message || message
        } catch {}
        throw new Error(message)
      }

      const blob = await response.blob()
      const filename = extractFilename(response.headers.get('content-disposition'))
      const objectUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = filename
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(objectUrl)

      setConfirmOpen(false)
      setAcknowledged(false)
      setNotice(`Database backup downloaded (${filename}).`)
      Toast?.('Database backup downloaded')
    } catch (cause) {
      setError(cause?.message || 'Could not download database backup.')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <section className="card" style={{ marginTop: 16, padding: 18 }} data-native-key="settings-db-backup-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h3 style={{ margin: '0 0 6px' }}>Database Backup (Temporary)</h3>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>
            Export a full MySQL <code>.sql</code> snapshot of the CRM database. Activity is recorded in System Activity.
          </p>
        </div>
        <button type="button" className="btn pri sm" onClick={openConfirmation} disabled={downloading}>
          {downloading ? 'Preparing backup…' : 'Download Database'}
        </button>
      </div>

      {error && (
        <p className="native-error" role="alert" style={{ marginTop: 10 }}>
          {error}
        </p>
      )}
      {notice && (
        <p style={{ marginTop: 10, color: '#1B5E3F', fontSize: 13 }} role="status">
          {notice}
        </p>
      )}

      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="db-backup-confirm-title"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            zIndex: 1000,
          }}
        >
          <div className="card" style={{ maxWidth: 460, width: '100%', padding: 20 }}>
            <h3 id="db-backup-confirm-title" style={{ margin: '0 0 8px' }}>
              Confirm Database Download
            </h3>
            <p className="muted" style={{ margin: '0 0 12px', fontSize: 13, lineHeight: 1.5 }}>
              This will generate and download a complete <code>.sql</code> dump of the database. Store the file
              securely and delete it from local devices when no longer needed.
            </p>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, marginBottom: 16, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
                disabled={downloading}
              />
              <span>I confirm I want to download the full database backup.</span>
            </label>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button type="button" className="btn sm" onClick={closeConfirmation} disabled={downloading}>
                Cancel
              </button>
              <button
                type="button"
                className="btn pri sm"
                onClick={handleDownload}
                disabled={!acknowledged || downloading}
              >
                {downloading ? 'Downloading…' : 'Confirm & Download'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

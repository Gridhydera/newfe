import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { useNative } from '../NativeContext'

const KIND_LABELS = {
  tasks: 'Task',
  leads: 'Lead',
  employees: 'Person',
  vendors: 'Vendor',
  items: 'Item',
  'item-requests': 'Item request',
  offices: 'Office',
  warehouses: 'Warehouse',
  proposals: 'Proposal',
  'purchase-orders': 'Purchase order',
  announcements: 'Announcement',
  notes: 'Note',
  comments: 'Comment',
  reminders: 'Reminder',
  visits: 'Visit',
  'leave-requests': 'Leave request',
  roles: 'Role',
}

function labelForKind(kind) {
  const key = String(kind || 'record').trim()
  if (KIND_LABELS[key]) return KIND_LABELS[key]
  const clean = key.replace(/^master:/, '').replace(/-/g, ' ')
  return clean.charAt(0).toUpperCase() + clean.slice(1)
}

function titleForRow(row) {
  return (
    row.title ||
    row.companyName ||
    row.fullName ||
    row.name ||
    row.subject ||
    (row.text ? String(row.text).slice(0, 80) : '') ||
    row.code ||
    row.id
  )
}

function subtitleForRow(row) {
  const parts = []
  if (row.code) parts.push(row.code)
  if (row.workEmail || row.email) parts.push(row.workEmail || row.email)
  if (row.city) parts.push(row.city)
  if (row.followUpOf) parts.push('Follow-up')
  return parts.join(' · ')
}

function formatDate(value) {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function retentionLabel(deletedAt) {
  if (!deletedAt) return '30 days'
  const ms = Date.parse(deletedAt)
  if (!Number.isFinite(ms)) return '—'
  const daysElapsed = Math.floor((Date.now() - ms) / 86_400_000)
  const left = 30 - daysElapsed
  if (left <= 0) return 'Expired'
  return `${left} day${left === 1 ? '' : 's'} left`
}

async function fetchAllTrash() {
  const rows = []
  let page = 1
  let total = 0
  do {
    const response = await apiRequest(`/trash?page=${page}&pageSize=200`, { forceCache: true })
    const batch = Array.isArray(response?.data)
      ? response.data
      : Array.isArray(response?.data?.data)
        ? response.data.data
        : Array.isArray(response)
          ? response
          : []
    rows.push(...batch)
    total = Number(response?.meta?.total ?? response?.data?.meta?.total ?? rows.length)
    page += 1
    if (!batch.length) break
  } while (rows.length < total && page <= 50)
  return rows.sort((a, b) => Date.parse(b.deletedAt || b.updatedAt || 0) - Date.parse(a.deletedAt || a.updatedAt || 0))
}

export default function DynamicTrashPanel() {
  const { user, Toast, refreshNavCounts } = useNative()
  const isAdmin = user?.roleCode === 'Admin'
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [kindFilter, setKindFilter] = useState('All')
  const [busyId, setBusyId] = useState('')
  const [confirmPurge, setConfirmPurge] = useState(null)
  const reqSeqRef = useRef(0)

  const load = useCallback(async () => {
    if (!isAdmin) {
      setLoading(false)
      setRows([])
      return
    }
    const seq = ++reqSeqRef.current
    setLoading(true)
    setError('')
    try {
      const data = await fetchAllTrash()
      if (seq === reqSeqRef.current) setRows(data)
    } catch (cause) {
      if (seq === reqSeqRef.current) {
        setError(cause?.payload?.error?.message || cause?.message || 'Could not load Trash.')
      }
    } finally {
      if (seq === reqSeqRef.current) setLoading(false)
    }
  }, [isAdmin])

  useEffect(() => {
    void load()
  }, [load])

  const kindCounts = useMemo(() => {
    const counts = new Map()
    for (const row of rows) {
      const k = String(row.kind || 'record')
      counts.set(k, (counts.get(k) || 0) + 1)
    }
    return [...counts.entries()].sort((a, b) => labelForKind(a[0]).localeCompare(labelForKind(b[0])))
  }, [rows])

  const filtered = useMemo(() => {
    const q = String(search || '').trim().toLowerCase()
    return rows.filter((row) => {
      if (kindFilter !== 'All' && String(row.kind || 'record') !== kindFilter) return false
      if (!q) return true
      const hay = `${titleForRow(row)} ${subtitleForRow(row)} ${labelForKind(row.kind)} ${row.kind || ''} ${row.id || ''}`.toLowerCase()
      return hay.includes(q)
    })
  }, [rows, kindFilter, search])

  async function handleRestore(row) {
    if (busyId) return
    setBusyId(row.id)
    setError('')
    try {
      await apiRequest(`/trash/${encodeURIComponent(row.id)}/restore`, {
        method: 'POST',
        body: { version: row.version },
      })
      Toast(`${labelForKind(row.kind)} restored.`)
      await Promise.all([load(), refreshNavCounts?.()])
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not restore this item.')
    } finally {
      setBusyId('')
    }
  }

  async function handlePurgeConfirmed(event) {
    event?.preventDefault?.()
    if (!confirmPurge || busyId) return
    const target = confirmPurge
    setBusyId(target.id)
    setError('')
    try {
      await apiRequest(
        `/trash/${encodeURIComponent(target.id)}/permanent?version=${encodeURIComponent(target.version)}`,
        { method: 'DELETE' },
      )
      setConfirmPurge(null)
      Toast(`${labelForKind(target.kind)} permanently deleted.`)
      await Promise.all([load(), refreshNavCounts?.()])
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not permanently delete this item.')
    } finally {
      setBusyId('')
    }
  }

  if (!isAdmin) {
    return (
      <div className="v4pg">
        <h1>Trash</h1>
        <p className="native-error" role="alert">Admin access is required to view and manage Trash.</p>
      </div>
    )
  }

  return (
    <div className="v4pg">
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ margin: 0 }}>Trash.</h1>
          <div className="sub">
            {loading ? 'Loading deleted items…' : `${rows.length} deleted ${rows.length === 1 ? 'item' : 'items'} · 30-day retention`}
          </div>
        </div>
        <button type="button" className="btn" onClick={() => load()} disabled={loading || Boolean(busyId)}>
          Refresh
        </button>
      </div>

      {error && (
        <p className="native-error" role="alert" style={{ marginBottom: 12 }}>
          {error}
        </p>
      )}

      <div className="fbar v4fb" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
        <label className="pill" style={{ padding: '6px 12px' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="text"
            placeholder="Search deleted items, codes, emails…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <button
          type="button"
          className={`chip${kindFilter === 'All' ? ' on' : ''}`}
          onClick={() => setKindFilter('All')}
        >
          All · {rows.length}
        </button>
        {kindCounts.map(([kind, count]) => (
          <button
            type="button"
            key={kind}
            className={`chip${kindFilter === kind ? ' on' : ''}`}
            onClick={() => setKindFilter(kind)}
          >
            {labelForKind(kind)} · {count}
          </button>
        ))}
      </div>

      <div className="tw">
        <table className="at v4tbl">
          <thead>
            <tr>
              <th>Item</th>
              <th>Type</th>
              <th>Deleted</th>
              <th>Retention</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && !rows.length ? (
              <tr><td colSpan={5} className="muted">Loading Trash…</td></tr>
            ) : !filtered.length ? (
              <tr>
                <td colSpan={5} className="muted">
                  {rows.length ? 'No deleted items match these filters.' : 'Trash is empty.'}
                </td>
              </tr>
            ) : filtered.map((row) => {
              const subtitle = subtitleForRow(row)
              const busy = busyId === row.id
              return (
                <tr key={row.id}>
                  <td>
                    <b>{titleForRow(row)}</b>
                    {subtitle && <small style={{ display: 'block', color: 'var(--muted)' }}>{subtitle}</small>}
                  </td>
                  <td><span className="role Member">{labelForKind(row.kind)}</span></td>
                  <td>{formatDate(row.deletedAt || row.updatedAt)}</td>
                  <td>{retentionLabel(row.deletedAt)}</td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <button
                      type="button"
                      className="btn sm"
                      disabled={busy || Boolean(busyId)}
                      onClick={() => handleRestore(row)}
                    >
                      {busy ? 'Working…' : 'Restore'}
                    </button>
                    <button
                      type="button"
                      className="btn sm native-btn-danger-outline"
                      style={{ marginLeft: 6 }}
                      disabled={busy || Boolean(busyId)}
                      onClick={() => setConfirmPurge(row)}
                    >
                      Delete forever
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="note" style={{ marginTop: 10 }}>
        Deleted items stay in Trash for 30 days before retention expires. Restoring a lead also restores its linked deleted tasks.
      </div>

      {confirmPurge && (
        <div
          className="native-modal-shade"
          onClick={(event) => {
            if (event.target === event.currentTarget && !busyId) setConfirmPurge(null)
          }}
        >
          <section className="native-modal" role="dialog" aria-modal="true" aria-label="Permanently delete item">
            <header>
              <h2>Delete forever</h2>
              <button type="button" aria-label="Close" onClick={() => setConfirmPurge(null)} disabled={Boolean(busyId)}>
                ×
              </button>
            </header>
            <form onSubmit={handlePurgeConfirmed}>
              <div className="native-danger-box" role="alert">
                <strong>{titleForRow(confirmPurge)}</strong>
                <div>{labelForKind(confirmPurge.kind)}{subtitleForRow(confirmPurge) ? ` · ${subtitleForRow(confirmPurge)}` : ''}</div>
                <p>This action is permanent and cannot be undone.</p>
              </div>
              <footer>
                <button type="button" onClick={() => setConfirmPurge(null)} disabled={Boolean(busyId)}>
                  Cancel
                </button>
                <button type="submit" className="native-btn-danger" disabled={Boolean(busyId)}>
                  {busyId === confirmPurge.id ? 'Deleting…' : 'Delete forever'}
                </button>
              </footer>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

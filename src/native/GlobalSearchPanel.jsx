import { useEffect, useRef, useState } from 'react'
import { apiRequest } from '../lib/api'

const KIND_LABELS = {
  leads: 'Lead',
  tasks: 'Task',
  employees: 'Person',
  vendors: 'Vendor',
  items: 'Item',
  proposals: 'Proposal',
  announcements: 'Announcement',
  offices: 'Office',
  roles: 'Role',
  'leave-requests': 'Leave',
  visits: 'Field visit',
  reminders: 'Reminder',
  comments: 'Comment',
}

function labelForKind(kind) {
  if (!kind) return 'Record'
  if (KIND_LABELS[kind]) return KIND_LABELS[kind]
  if (kind.startsWith('master:')) return `Master · ${kind.slice(7)}`
  return kind
}

function titleForRow(row) {
  return (
    row.title ||
    row.fullName ||
    row.companyName ||
    row.name ||
    row.subject ||
    row.code ||
    row.workEmail ||
    row.id
  )
}

function subtitleForRow(row) {
  const parts = [row.code, row.city, row.workEmail, row.status, row.stageName, row.designation].filter(
    (v) => v && v !== titleForRow(row),
  )
  return parts.slice(0, 3).join(' · ')
}

export function routeForSearchRow(row) {
  const kind = row?.kind
  if (!kind) return ''
  if (kind === 'leads') return `/lead/${encodeURIComponent(row.id)}`
  if (kind === 'tasks') return `/task/${encodeURIComponent(row.id)}`
  if (kind === 'employees') return `/people/${encodeURIComponent(row.id)}`
  if (kind === 'vendors') return `/vendor/${encodeURIComponent(row.id)}`
  if (kind === 'items') return '/item'
  if (kind === 'proposals') return '/proposal'
  if (kind === 'announcements') return '/announcements'
  if (kind === 'offices') return '/admin/offices'
  if (kind === 'roles') return '/admin/users-permissions'
  if (kind === 'leave-requests') return '/leave'
  if (kind === 'visits') return '/activity/field'
  if (kind === 'reminders' || kind === 'comments') return '/reminders'
  if (kind.startsWith('master:')) return '/masters'
  return ''
}

export default function GlobalSearchPanel({ onNavigate, onClose }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const seqRef = useRef(0)
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      seqRef.current += 1
      setResults([])
      setLoading(false)
      setError('')
      return
    }
    const seq = ++seqRef.current
    setLoading(true)
    setError('')
    const timer = window.setTimeout(() => {
      apiRequest(`/search?q=${encodeURIComponent(trimmed)}&page=1&pageSize=25`)
        .then((response) => {
          if (seq !== seqRef.current) return
          const rows = Array.isArray(response?.data) ? response.data : []
          setResults(rows)
        })
        .catch((cause) => {
          if (seq !== seqRef.current) return
          setError(cause?.payload?.error?.message || cause?.message || 'Search failed.')
          setResults([])
        })
        .finally(() => {
          if (seq === seqRef.current) setLoading(false)
        })
    }, 200)
    return () => window.clearTimeout(timer)
  }, [query])

  return (
    <div className="native-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input
          ref={inputRef}
          type="search"
          aria-label="Global CRM search"
          placeholder="Search tasks, leads, people, vendors, masters…"
          value={query}
          autoComplete="off"
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border, #d8d4cb)' }}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              inputRef.current?.focus()
            }}
          >
            Clear
          </button>
        )}
      </div>
      {error && (
        <p className="native-error" role="alert">
          {error}
        </p>
      )}
      {!query.trim() ? (
        <p className="muted" style={{ margin: 0, fontSize: 13 }}>
          Type at least 1 character to search across permitted CRM records.
        </p>
      ) : loading ? (
        <p className="muted" style={{ margin: 0, fontSize: 13 }}>
          Searching…
        </p>
      ) : !results.length ? (
        <p className="muted" style={{ margin: 0, fontSize: 13 }}>
          No permitted records match “{query.trim()}”.
        </p>
      ) : (
        <div style={{ maxHeight: 360, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {results.map((row) => {
            const target = routeForSearchRow(row)
            const subtitle = subtitleForRow(row)
            return (
              <button
                key={`${row.kind}-${row.id}`}
                type="button"
                onClick={() => {
                  onClose?.()
                  if (target) onNavigate?.(target)
                }}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--border, #e6e2d8)',
                  background: '#fff',
                  cursor: target ? 'pointer' : 'default',
                }}
              >
                <span style={{ minWidth: 0 }}>
                  <strong style={{ display: 'block', fontSize: 13 }}>{titleForRow(row)}</strong>
                  {subtitle && (
                    <span className="muted" style={{ display: 'block', fontSize: 12 }}>
                      {subtitle}
                    </span>
                  )}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    padding: '2px 8px',
                    borderRadius: 999,
                    background: 'var(--cream, #f5f2eb)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {labelForKind(row.kind)}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

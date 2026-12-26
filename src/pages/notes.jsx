import { useCallback, useEffect, useState } from 'react'
import Head from 'next/head'
import PersistentSidebar from '../native/PersistentSidebar'
import { useNative } from '../native/NativeContext'
import { apiRequest } from '../lib/api'
import { formatDateTime } from '../lib/dateTime'

const unwrap = (res) => res?.data ?? res

export default function NotesPage() {
  const { user, Toast } = useNative()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  const loadNotes = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await apiRequest('/notes?entityType=general&page=1&pageSize=200')
      const rows = unwrap(res)
      const list = Array.isArray(rows) ? rows : Array.isArray(rows?.items) ? rows.items : []
      setNotes(list.sort((a, b) => Date.parse(b.updatedAt || b.createdAt || 0) - Date.parse(a.updatedAt || a.createdAt || 0)))
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not load notes.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadNotes() }, [loadNotes])

  const handleAdd = async (event) => {
    event.preventDefault()
    const cleanText = text.trim()
    const cleanTitle = title.trim()
    if (!cleanText && !cleanTitle) { Toast?.('Write a note before saving.'); return }
    setSaving(true)
    try {
      await apiRequest('/notes', {
        method: 'POST',
        body: {
          entityType: 'general',
          entityId: 'general',
          ...(cleanTitle ? { title: cleanTitle } : {}),
          text: cleanText || cleanTitle,
          internal: true,
        },
      })
      setTitle('')
      setText('')
      Toast?.('Note saved')
      await loadNotes()
    } catch (cause) {
      Toast?.(cause?.payload?.error?.message || cause?.message || 'Could not save note.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (note) => {
    if (!note?.id) return
    try {
      await apiRequest(`/notes/${encodeURIComponent(note.id)}?version=${encodeURIComponent(note.version ?? 1)}`, { method: 'DELETE' })
      Toast?.('Note deleted')
      await loadNotes()
    } catch (cause) {
      Toast?.(cause?.payload?.error?.message || cause?.message || 'Could not delete note.')
    }
  }

  const filtered = notes.filter((n) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return `${n.title || ''} ${n.text || ''} ${n.ownerName || ''}`.toLowerCase().includes(q)
  })

  return (
    <div className="native-document native-outer native-shared-shell" data-native-screen="notes">
      <Head>
        <title>Notes · Grid</title>
      </Head>
      <div className="app-shell">
        <PersistentSidebar name="notes" />
        <main className="app-main" style={{ minWidth: 0 }}>
          <div className="topbar">
            <div>
              <div className="crumb">Workspace › <b>Notes</b></div>
              <h1>Notes</h1>
            </div>
            <span className="pill" style={{ marginLeft: 12 }}>General notes · not tied to a lead</span>
          </div>
          <div className="content" style={{ maxWidth: 960, display: 'grid', gap: 16 }}>
            <form className="card" onSubmit={handleAdd} style={{ display: 'grid', gap: 10 }}>
              <h3 style={{ margin: 0 }}>New note</h3>
              <input
                className="input"
                type="text"
                placeholder="Title (optional) — e.g. Weekly dispatch review, Supplier meeting…"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="input"
                rows={4}
                placeholder="Write a standalone note for yourself or the team…"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <span className="muted" style={{ fontSize: 12 }}>
                  Saved to Grid under your account ({user?.fullName || 'Team member'}). Lead-specific notes stay on each lead page.
                </span>
                <button type="submit" className="btn primary" disabled={saving}>
                  {saving ? 'Saving…' : 'Save note'}
                </button>
              </div>
            </form>

            <div className="card" style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <h3 style={{ margin: 0 }}>Saved notes ({filtered.length})</h3>
                <input
                  className="input"
                  type="search"
                  placeholder="Search notes…"
                  style={{ maxWidth: 280 }}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              {error ? <div className="note" role="alert">{error}</div> : null}
              {loading ? (
                <div className="note">Loading notes…</div>
              ) : filtered.length === 0 ? (
                <div className="note">No standalone notes yet. Add your first note above.</div>
              ) : (
                <div style={{ display: 'grid', gap: 10 }}>
                  {filtered.map((n) => (
                    <div key={n.id} style={{ padding: 12, border: '1px solid var(--border)', borderRadius: 9, background: '#fff', display: 'grid', gap: 6 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                        <div>
                          {n.title ? <div style={{ fontWeight: 700, marginBottom: 3 }}>{n.title}</div> : null}
                          <div style={{ whiteSpace: 'pre-wrap' }}>{n.text}</div>
                        </div>
                        <button type="button" className="btn sm ghost" onClick={() => handleDelete(n)}>Delete</button>
                      </div>
                      <small className="muted">
                        {n.createdAt ? formatDateTime(n.createdAt) : ''}
                        {n.ownerName ? ` · ${n.ownerName}` : ''}
                      </small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

import { useCallback, useEffect, useState } from 'react'
import Head from 'next/head'
import { useNative } from '../native/NativeContext'
import { apiRequest } from '../lib/api'
import { formatDateTime } from '../lib/dateTime'

const unwrap = (res) => res?.data ?? res

const S = {
  page: {
    minHeight: '100dvh',
    background: '#FAF7F0',
    color: '#1F2421',
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    fontSize: 13,
    lineHeight: 1.5,
  },
  topbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    flexWrap: 'wrap',
    padding: '18px 28px',
    background: '#FAF7F0',
    borderBottom: '1px solid #E6E0D0',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  crumb: {
    fontSize: 12,
    color: '#6E7470',
    marginBottom: 4,
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    margin: 0,
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontSize: 28,
    fontWeight: 600,
    color: '#0F4A3A',
    letterSpacing: '-0.01em',
    lineHeight: 1.15,
  },
  countBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 24,
    height: 24,
    padding: '0 8px',
    borderRadius: 999,
    background: '#E8F1EC',
    color: '#0F4A3A',
    fontSize: 12,
    fontWeight: 700,
  },
  pill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 12px',
    borderRadius: 999,
    border: '1px solid #E6E0D0',
    background: '#FFFDF8',
    color: '#5C635E',
    fontSize: 12,
    fontWeight: 500,
  },
  content: {
    maxWidth: 960,
    margin: '0 auto',
    padding: '24px 28px 40px',
    display: 'grid',
    gap: 18,
  },
  card: {
    background: '#FFFFFF',
    border: '1px solid #E6E0D0',
    borderRadius: 14,
    boxShadow: '0 2px 10px rgba(15, 74, 58, 0.04)',
    padding: 20,
    display: 'grid',
    gap: 12,
  },
  cardTitle: {
    margin: 0,
    fontSize: 15,
    fontWeight: 700,
    color: '#0F4A3A',
  },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '10px 12px',
    border: '1px solid #D9D1BE',
    borderRadius: 9,
    background: '#FFFDF9',
    color: '#1F2421',
    fontFamily: 'inherit',
    fontSize: 13,
    outline: 'none',
  },
  textarea: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '10px 12px',
    border: '1px solid #D9D1BE',
    borderRadius: 9,
    background: '#FFFDF9',
    color: '#1F2421',
    fontFamily: 'inherit',
    fontSize: 13,
    lineHeight: 1.55,
    resize: 'vertical',
    outline: 'none',
  },
  btnPrimary: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: '8px 16px',
    borderRadius: 8,
    border: '1px solid #0F4A3A',
    background: '#0F4A3A',
    color: '#FFFFFF',
    fontFamily: 'inherit',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
  },
  btnGhost: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    padding: '5px 10px',
    borderRadius: 7,
    border: '1px solid #E6E0D0',
    background: '#FFFFFF',
    color: '#3E4641',
    fontFamily: 'inherit',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
  },
  btnDanger: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    padding: '5px 10px',
    borderRadius: 7,
    border: '1px solid #F0D0CB',
    background: '#FFF7F6',
    color: '#9C2E21',
    fontFamily: 'inherit',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
  },
  noteCard: (isInternal) => ({
    padding: '14px 16px',
    border: isInternal ? '1px solid #E6CF96' : '1px solid #E6E0D0',
    borderLeft: isInternal ? '4px solid #C79A3B' : '4px solid #0F4A3A',
    borderRadius: 10,
    background: isInternal ? '#FFFBF0' : '#FFFFFF',
    display: 'grid',
    gap: 8,
  }),
  internalBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '2px 8px',
    borderRadius: 999,
    background: '#FBF0D4',
    color: '#8B6212',
    border: '1px solid #E6CF96',
    fontSize: 11,
    fontWeight: 600,
  },
  infoBanner: {
    padding: '12px 14px',
    borderRadius: 9,
    background: '#F8F4EA',
    border: '1px solid #E6E0D0',
    color: '#5C635E',
    fontSize: 13,
  },
  errorBanner: {
    padding: '12px 14px',
    borderRadius: 9,
    background: '#FFF1EF',
    border: '1px solid #EEC8BF',
    color: '#9C2E21',
    fontSize: 13,
  },
}

export default function NotesPage() {
  const { user, Toast } = useNative()
  const isManagerOrAdmin = ['admin', 'manager'].includes(String(user?.roleCode || '').toLowerCase())
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [internal, setInternal] = useState(false)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editText, setEditText] = useState('')
  const [editBusy, setEditBusy] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [statusMsg, setStatusMsg] = useState('')

  const notify = (msg) => {
    setStatusMsg(msg)
    Toast?.(msg)
    if (typeof window !== 'undefined') {
      clearTimeout(window.__gridNotesToastTimer)
      window.__gridNotesToastTimer = setTimeout(() => setStatusMsg(''), 3000)
    }
  }

  const loadNotes = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await apiRequest('/notes?entityType=general&entityId=general&page=1&pageSize=200')
      const rows = unwrap(res)
      const list = Array.isArray(rows) ? rows : Array.isArray(rows?.items) ? rows.items : []
      setNotes(
        list.sort(
          (a, b) =>
            Date.parse(b.updatedAt || b.createdAt || 0) - Date.parse(a.updatedAt || a.createdAt || 0),
        ),
      )
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not load notes.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadNotes() }, [loadNotes])

  const submitNote = async () => {
    const cleanText = text.trim()
    const cleanTitle = title.trim()
    if (!cleanText && !cleanTitle) {
      notify('Write a note before saving.')
      return
    }
    setSaving(true)
    setError('')
    try {
      await apiRequest('/notes', {
        method: 'POST',
        body: {
          entityType: 'general',
          entityId: 'general',
          ...(cleanTitle ? { title: cleanTitle } : {}),
          text: cleanText || cleanTitle,
          internal: isManagerOrAdmin ? internal : false,
        },
      })
      setTitle('')
      setText('')
      setInternal(false)
      notify('Note saved')
      await loadNotes()
    } catch (cause) {
      const message = cause?.payload?.error?.message || cause?.message || 'Could not save note.'
      setError(message)
      notify(message)
    } finally {
      setSaving(false)
    }
  }

  const handleAdd = async (event) => {
    event.preventDefault()
    await submitNote()
  }

  const startEdit = (note) => {
    setEditingId(note.id)
    setEditTitle(note.title || '')
    setEditText(note.text || '')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
    setEditText('')
  }

  const saveEdit = async (note) => {
    const cleanText = editText.trim()
    const cleanTitle = editTitle.trim()
    if (!cleanText && !cleanTitle) {
      notify('Note text cannot be empty.')
      return
    }
    setEditBusy(true)
    setError('')
    try {
      await apiRequest(`/notes/${encodeURIComponent(note.id)}`, {
        method: 'PATCH',
        body: {
          title: cleanTitle || null,
          text: cleanText || cleanTitle,
          version: Number(note.version ?? 1),
        },
      })
      notify('Note updated')
      cancelEdit()
      await loadNotes()
    } catch (cause) {
      const message = cause?.payload?.error?.message || cause?.message || 'Could not update note.'
      setError(message)
      notify(message)
    } finally {
      setEditBusy(false)
    }
  }

  const handleDelete = async (note) => {
    if (!note?.id) return
    setDeletingId(note.id)
    setError('')
    try {
      await apiRequest(
        `/notes/${encodeURIComponent(note.id)}?version=${encodeURIComponent(note.version ?? 1)}`,
        { method: 'DELETE' },
      )
      notify('Note moved to trash')
      if (editingId === note.id) cancelEdit()
      await loadNotes()
    } catch (cause) {
      const message = cause?.payload?.error?.message || cause?.message || 'Could not delete note.'
      setError(message)
      notify(message)
    } finally {
      setDeletingId(null)
    }
  }

  const filtered = notes.filter((n) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return `${n.title || ''} ${n.text || ''} ${n.authorName || ''} ${n.ownerName || ''}`
      .toLowerCase()
      .includes(q)
  })

  return (
    <main style={S.page} data-native-screen="notes">
      <Head>
        <title>Notes · Grid</title>
      </Head>

      <header style={S.topbar}>
        <div>
          <div style={S.crumb}>
            Workspace › <b style={{ color: '#1F2421' }}>Notes</b>
          </div>
          <div style={S.titleRow}>
            <h1 style={S.title}>Notes</h1>
            <span style={S.countBadge}>{notes.length}</span>
          </div>
        </div>
        <span style={S.pill}>General notes · not tied to a lead</span>
      </header>

      <div style={S.content}>
        <form style={S.card} onSubmit={handleAdd}>
          <h2 style={S.cardTitle}>New note</h2>
          <input
            style={S.input}
            type="text"
            placeholder="Title (optional) — e.g. Weekly dispatch review, Supplier meeting…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
          />
          <textarea
            style={S.textarea}
            rows={4}
            placeholder="Write a standalone note for yourself or the team… (Ctrl + Enter to save)"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !saving) {
                e.preventDefault()
                submitNote()
              }
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 12, color: '#6E7470' }}>
                Saved under <strong style={{ color: '#1F2421' }}>{user?.fullName || 'your account'}</strong>. Lead-specific notes stay on each lead page.
              </span>
              {isManagerOrAdmin && (
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#8B6212', fontWeight: 600, cursor: 'pointer', padding: '4px 10px', borderRadius: 999, background: internal ? '#FBF0D4' : '#F8F4EA', border: `1px solid ${internal ? '#E6CF96' : '#E6E0D0'}` }}>
                  <input
                    type="checkbox"
                    checked={internal}
                    onChange={(e) => setInternal(e.target.checked)}
                    style={{ margin: 0 }}
                  />
                  Internal note (Managers &amp; Admins)
                </label>
              )}
            </div>
            <button
              type="submit"
              style={{ ...S.btnPrimary, opacity: saving ? 0.65 : 1, cursor: saving ? 'not-allowed' : 'pointer' }}
              disabled={saving}
            >
              {saving ? 'Saving…' : 'Save note'}
            </button>
          </div>
        </form>

        <section style={S.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <h2 style={S.cardTitle}>
              Saved notes ({filtered.length}{search.trim() ? ` of ${notes.length}` : ''})
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                style={{ ...S.input, width: 260, maxWidth: '100%', padding: '7px 11px' }}
                type="search"
                placeholder="Search notes…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="button" style={S.btnGhost} onClick={loadNotes} disabled={loading}>
                Refresh
              </button>
            </div>
          </div>

          {error ? <div style={S.errorBanner} role="alert">{error}</div> : null}

          {loading ? (
            <div style={S.infoBanner}>Loading notes…</div>
          ) : filtered.length === 0 ? (
            <div style={S.infoBanner}>
              {search.trim()
                ? 'No notes match your search.'
                : 'No standalone notes yet. Add your first note above.'}
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {filtered.map((n) => {
                const isEditing = editingId === n.id
                const author = n.authorName || n.ownerName || ''
                return (
                  <article key={n.id} style={S.noteCard(n.internal === true)}>
                    {isEditing ? (
                      <div style={{ display: 'grid', gap: 8 }}>
                        <input
                          style={S.input}
                          type="text"
                          placeholder="Title (optional)"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          maxLength={200}
                        />
                        <textarea
                          style={S.textarea}
                          rows={3}
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyDown={(e) => {
                            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !editBusy) {
                              e.preventDefault()
                              saveEdit(n)
                            }
                          }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button type="button" style={S.btnGhost} onClick={cancelEdit} disabled={editBusy}>
                            Cancel
                          </button>
                          <button type="button" style={{ ...S.btnPrimary, padding: '6px 14px', fontSize: 12 }} onClick={() => saveEdit(n)} disabled={editBusy}>
                            {editBusy ? 'Saving…' : 'Save changes'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                          <div style={{ flex: 1, minWidth: 220 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: n.title || n.internal ? 4 : 0 }}>
                              {n.title ? (
                                <strong style={{ fontSize: 14, color: '#1F2421' }}>{n.title}</strong>
                              ) : null}
                              {n.internal === true ? (
                                <span style={S.internalBadge}>Internal</span>
                              ) : null}
                            </div>
                            <div style={{ whiteSpace: 'pre-wrap', color: '#2E3531', wordBreak: 'break-word' }}>
                              {n.text}
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                            <button type="button" style={S.btnGhost} onClick={() => startEdit(n)}>
                              Edit
                            </button>
                            <button
                              type="button"
                              style={{ ...S.btnDanger, opacity: deletingId === n.id ? 0.6 : 1 }}
                              onClick={() => handleDelete(n)}
                              disabled={deletingId === n.id}
                            >
                              {deletingId === n.id ? 'Deleting…' : 'Delete'}
                            </button>
                          </div>
                        </div>
                        <small style={{ color: '#6E7470', fontSize: 11.5 }}>
                          {n.updatedAt && n.updatedAt !== n.createdAt
                            ? `Updated ${formatDateTime(n.updatedAt)}`
                            : n.createdAt
                              ? formatDateTime(n.createdAt)
                              : ''}
                          {author ? ` · ${author}` : ''}
                        </small>
                      </>
                    )}
                  </article>
                )
              })}
            </div>
          )}
        </section>
      </div>

      {statusMsg ? (
        <div
          role="status"
          style={{
            position: 'fixed',
            bottom: 22,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#0F4A3A',
            color: '#FFFFFF',
            borderRadius: 8,
            padding: '10px 18px',
            fontSize: 12.5,
            fontWeight: 600,
            boxShadow: '0 6px 24px rgba(15, 74, 58, 0.25)',
            zIndex: 11000,
          }}
        >
          {statusMsg}
        </div>
      ) : null}
    </main>
  )
}

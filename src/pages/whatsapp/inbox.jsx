import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { io } from 'socket.io-client'
import WhatsappLayout, { DeliveryTicks, StatusPill, fmtDateTime } from '../../components/whatsapp/WhatsappLayout'
import { apiRequest } from '../../lib/api'
import { apiUrl } from '../../lib/apiUrl'

export default function WhatsappInboxPage() {
  const router = useRouter()
  const [conversations, setConversations] = useState([])
  const [employees, setEmployees] = useState([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [detail, setDetail] = useState(null)
  const [templates, setTemplates] = useState([])
  const [composerMode, setComposerMode] = useState('text')
  const [textBody, setTextBody] = useState('')
  const [selectedTpl, setSelectedTpl] = useState('')
  const [tplVars, setTplVars] = useState({})
  const [noteText, setNoteText] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [loadingList, setLoadingList] = useState(true)
  const fileRef = useRef(null)

  const loadConversations = async () => {
    setLoadingList(true)
    try {
      const qs = new URLSearchParams({ filter, ...(search ? { search } : {}) }).toString()
      const res = await apiRequest(`/api/v1/whatsapp/conversations?${qs}`)
      setConversations(res?.items || [])
      setEmployees(res?.employees || [])
      if (!selectedId && res?.items?.length > 0) {
        const qId = router.query?.conversationId
        setSelectedId(qId || res.items[0].id)
      }
    } catch (err) {
      setError(err?.message || 'Failed to load conversations')
    } finally {
      setLoadingList(false)
    }
  }

  const loadDetail = async (id) => {
    if (!id) return
    try {
      const res = await apiRequest(`/api/v1/whatsapp/conversations/${id}`)
      setDetail(res)
      if (res?.conversation?.unreadCount > 0) {
        await apiRequest(`/api/v1/whatsapp/conversations/${id}/read`, { method: 'POST' }).catch(() => {})
        setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)))
      }
    } catch (err) {
      setError(err?.message || 'Failed to load conversation')
    }
  }

  useEffect(() => {
    loadConversations()
  }, [filter, search])

  useEffect(() => {
    apiRequest('/api/v1/whatsapp/templates')
      .then((res) => {
        const approved = (res?.items || []).filter((t) => t.status === 'APPROVED')
        setTemplates(approved)
        if (approved.length > 0) setSelectedTpl(approved[0].name)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (selectedId) loadDetail(selectedId)
  }, [selectedId])

  useEffect(() => {
    let socket = null
    try {
      const socketUrl = apiUrl('/whatsapp').replace(/\/api\/v1\/whatsapp$/, '/whatsapp')
      socket = io(socketUrl, { withCredentials: true, transports: ['websocket', 'polling'] })
      socket.on('whatsapp.message.received', ({ conversationId }) => {
        loadConversations()
        if (conversationId === selectedId) loadDetail(conversationId)
      })
      socket.on('whatsapp.message.sent', ({ conversationId }) => {
        loadConversations()
        if (conversationId === selectedId) loadDetail(conversationId)
      })
      socket.on('whatsapp.message.status', () => {
        if (selectedId) loadDetail(selectedId)
      })
    } catch {
      // Fallback gracefully when socket unavailable
    }
    return () => { socket?.disconnect() }
  }, [selectedId])

  const conv = detail?.conversation
  const contact = detail?.contact
  const windowExpiresMs = conv?.serviceWindowExpiresAt ? new Date(conv.serviceWindowExpiresAt).getTime() : 0
  const windowOpen = windowExpiresMs > Date.now()
  const hoursRemaining = windowOpen ? Math.max(0, Math.round((windowExpiresMs - Date.now()) / 3600000)) : 0

  useEffect(() => {
    if (conv && !windowOpen) setComposerMode('template')
  }, [conv?.id, windowOpen])

  const activeTplObj = useMemo(() => templates.find((t) => t.name === selectedTpl), [templates, selectedTpl])
  const tplBodyText = activeTplObj?.components?.find((c) => c.type === 'BODY')?.text || ''
  const tplVarIndices = useMemo(() => {
    const m = String(tplBodyText).match(/\{\{\d+\}\}/g) || []
    return Array.from(new Set(m.map((x) => x.replace(/\D/g, '')))).sort()
  }, [tplBodyText])

  const handleSend = async (e) => {
    e.preventDefault()
    if (!selectedId) return
    setSending(true)
    setError('')
    try {
      const components =
        composerMode === 'template' && tplVarIndices.length > 0
          ? [{ type: 'body', parameters: tplVarIndices.map((idx) => ({ type: 'text', text: tplVars[idx] || contact?.displayName || '-' })) }]
          : []
      await apiRequest(`/api/v1/whatsapp/conversations/${selectedId}/messages`, {
        method: 'POST',
        body: composerMode === 'template'
          ? { type: 'template', templateName: selectedTpl, languageCode: activeTplObj?.language || 'en', components }
          : { type: 'text', textBody },
      })
      setTextBody('')
      await loadDetail(selectedId)
      await loadConversations()
    } catch (err) {
      setError(err?.message || 'Failed to send message')
    } finally {
      setSending(false)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file || !selectedId) return
    setSending(true)
    setError('')
    try {
      const form = new FormData()
      form.append('file', file)
      const res = await fetch(apiUrl('/api/v1/whatsapp/media/upload'), {
        method: 'POST',
        credentials: 'include',
        body: form,
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.message || 'Upload failed')
      const mime = file.type || ''
      const msgType = mime.startsWith('image/') ? 'image' : mime.startsWith('audio/') ? 'audio' : mime.startsWith('video/') ? 'video' : 'document'
      await apiRequest(`/api/v1/whatsapp/conversations/${selectedId}/messages`, {
        method: 'POST',
        body: { type: msgType, mediaId: json.mediaId, filename: file.name, caption: file.name },
      })
      await loadDetail(selectedId)
    } catch (err) {
      setError(err?.message || 'Media send failed')
    } finally {
      setSending(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const updateConv = async (patch) => {
    if (!selectedId) return
    try {
      await apiRequest(`/api/v1/whatsapp/conversations/${selectedId}`, { method: 'PATCH', body: patch })
      await loadDetail(selectedId)
      await loadConversations()
    } catch (err) {
      setError(err?.message || 'Update failed')
    }
  }

  return (
    <WhatsappLayout screenName="whatsapp-inbox" title="WhatsApp Inbox" subtitle="Three-column customer conversations, 24h service window & CRM context">
      {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, marginBottom: 12, fontSize: 13 }}>{error}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 14, minHeight: 620, alignItems: 'stretch' }}>
        {/* Left: Conversations */}
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: 12, borderBottom: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, message…"
              style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13 }}
            />
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {['all', 'unread', 'unassigned', 'open', 'resolved'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  style={{
                    padding: '4px 8px',
                    borderRadius: 6,
                    border: '1px solid #d1d5db',
                    background: filter === f ? '#065f46' : '#fff',
                    color: filter === f ? '#fff' : '#374151',
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'capitalize',
                    cursor: 'pointer',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {loadingList && conversations.length === 0 ? (
              <div style={{ padding: 20, color: '#6b7280', fontSize: 13 }}>Loading conversations…</div>
            ) : conversations.length === 0 ? (
              <div style={{ padding: 20, color: '#6b7280', fontSize: 13 }}>No conversations match this filter.</div>
            ) : (
              conversations.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '11px 12px',
                    border: 'none',
                    borderBottom: '1px solid #f3f4f6',
                    background: selectedId === c.id ? '#ecfdf5' : '#fff',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                    <strong style={{ fontSize: 13, color: '#111827' }}>{c.contactName || c.phoneNumber}</strong>
                    {c.unreadCount > 0 && (
                      <span style={{ background: '#059669', color: '#fff', borderRadius: 999, padding: '1px 7px', fontSize: 11, fontWeight: 700 }}>
                        {c.unreadCount}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {c.lastMessagePreview || 'No messages yet'}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: '#9ca3af' }}>
                    <span>{c.phoneNumber}</span>
                    <span>{fmtDateTime(c.lastMessageAt)}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Center: Chat */}
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {!conv ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280', fontSize: 14 }}>
              Select a conversation to view messages
            </div>
          ) : (
            <>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <strong style={{ fontSize: 15 }}>{conv.contactName || conv.phoneNumber}</strong>
                  <div style={{ fontSize: 12, color: '#6b7280' }}>
                    {conv.phoneNumber} · {windowOpen ? `24h Service Window Open (${hoursRemaining}h left)` : '24h Window Expired — Template Required'}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <StatusPill status={conv.status || 'open'} />
                  <button
                    type="button"
                    onClick={() => updateConv({ status: conv.status === 'resolved' ? 'open' : 'resolved' })}
                    style={{ padding: '5px 10px', borderRadius: 6, border: '1px solid #d1d5db', background: '#fff', fontSize: 12, cursor: 'pointer' }}
                  >
                    {conv.status === 'resolved' ? 'Reopen' : 'Resolve'}
                  </button>
                </div>
              </div>

              <div style={{ flex: 1, padding: 16, overflowY: 'auto', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(detail?.messages || []).map((m) => {
                  const isOut = m.direction === 'outbound'
                  return (
                    <div key={m.id} style={{ alignSelf: isOut ? 'flex-end' : 'flex-start', maxWidth: '75%' }}>
                      <div
                        style={{
                          padding: '9px 12px',
                          borderRadius: 12,
                          background: isOut ? '#d1fae5' : '#ffffff',
                          border: '1px solid #e2e8f0',
                          fontSize: 13,
                          color: '#111827',
                          whiteSpace: 'pre-wrap',
                        }}
                      >
                        {m.templateName && <div style={{ fontSize: 11, fontWeight: 700, color: '#065f46', marginBottom: 3 }}>Template: {m.templateName}</div>}
                        {m.media?.filename && (
                          <div style={{ fontSize: 11, fontWeight: 600, color: '#065f46', background: '#ecfdf5', padding: '4px 8px', borderRadius: 6, marginBottom: 4 }}>
                            📎 {m.media.filename}
                          </div>
                        )}
                        {m.content}
                        {m.failureReason && <div style={{ fontSize: 11, color: '#dc2626', marginTop: 4 }}>Failed: {m.failureReason}</div>}
                      </div>
                      <div style={{ display: 'flex', justifyContent: isOut ? 'flex-end' : 'flex-start', gap: 6, alignItems: 'center', marginTop: 2, fontSize: 10, color: '#6b7280' }}>
                        <span>{fmtDateTime(m.createdAt)}</span>
                        {isOut && <DeliveryTicks status={m.status} />}
                        {m.status === 'failed' && (
                          <button
                            type="button"
                            onClick={async () => {
                              await apiRequest(`/api/v1/whatsapp/messages/${m.id}/retry`, { method: 'POST' })
                              loadDetail(selectedId)
                            }}
                            style={{ border: 'none', background: 'none', color: '#dc2626', fontSize: 10, fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}
                          >
                            Retry
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              <form onSubmit={handleSend} style={{ padding: 12, borderTop: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <button
                    type="button"
                    disabled={!windowOpen}
                    onClick={() => setComposerMode('text')}
                    style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #d1d5db', background: composerMode === 'text' ? '#065f46' : '#fff', color: composerMode === 'text' ? '#fff' : '#374151', fontSize: 12, opacity: windowOpen ? 1 : 0.5, cursor: windowOpen ? 'pointer' : 'not-allowed' }}
                  >
                    Text
                  </button>
                  <button
                    type="button"
                    onClick={() => setComposerMode('template')}
                    style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #d1d5db', background: composerMode === 'template' ? '#065f46' : '#fff', color: composerMode === 'template' ? '#fff' : '#374151', fontSize: 12, cursor: 'pointer' }}
                  >
                    Approved Template
                  </button>
                  <input ref={fileRef} type="file" onChange={handleFileUpload} style={{ display: 'none' }} />
                  <button
                    type="button"
                    disabled={!windowOpen || sending}
                    onClick={() => fileRef.current?.click()}
                    style={{ marginLeft: 'auto', padding: '4px 10px', borderRadius: 6, border: '1px solid #d1d5db', background: '#fff', fontSize: 12, opacity: windowOpen ? 1 : 0.5, cursor: windowOpen ? 'pointer' : 'not-allowed' }}
                  >
                    Attach File
                  </button>
                </div>

                {composerMode === 'text' ? (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      value={textBody}
                      onChange={(e) => setTextBody(e.target.value)}
                      placeholder={windowOpen ? 'Type a WhatsApp reply…' : '24h window closed — switch to Approved Template'}
                      disabled={!windowOpen}
                      style={{ flex: 1, padding: '9px 12px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13 }}
                    />
                    <button type="submit" disabled={!windowOpen || sending || !textBody.trim()} style={{ padding: '9px 18px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                      {sending ? '…' : 'Send'}
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <select value={selectedTpl} onChange={(e) => setSelectedTpl(e.target.value)} style={{ flex: 1, padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 13 }}>
                        {templates.length === 0 && <option value="">No approved templates synced</option>}
                        {templates.map((t) => <option key={t.id} value={t.name}>{t.name} ({t.language})</option>)}
                      </select>
                      <button type="submit" disabled={sending || !selectedTpl} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                        {sending ? '…' : 'Send Template'}
                      </button>
                    </div>
                    {tplVarIndices.map((idx) => (
                      <input
                        key={idx}
                        value={tplVars[idx] || ''}
                        onChange={(e) => setTplVars((p) => ({ ...p, [idx]: e.target.value }))}
                        placeholder={`Template variable {{${idx}}}`}
                        style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 12 }}
                      />
                    ))}
                  </div>
                )}
              </form>
            </>
          )}
        </div>

        {/* Right: Customer Context */}
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 14, display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto' }}>
          {!conv ? (
            <div style={{ color: '#6b7280', fontSize: 13 }}>Customer details appear here.</div>
          ) : (
            <>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', marginBottom: 6 }}>Contact & Consent</div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{contact?.displayName || conv.phoneNumber}</div>
                <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 6 }}>{conv.phoneNumber}</div>
                <StatusPill status={contact?.optedOut ? 'REJECTED' : contact?.consentStatus === 'opted_in' ? 'APPROVED' : 'PENDING'} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', marginBottom: 4 }}>Assigned Employee</label>
                <select
                  value={conv.assignedTo || ''}
                  onChange={(e) => updateConv({ assignedTo: e.target.value || null })}
                  style={{ width: '100%', padding: '7px 8px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 12 }}
                >
                  <option value="">Unassigned</option>
                  {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', marginBottom: 4 }}>Linked Lead</label>
                <select
                  value={conv.linkedLeadId || ''}
                  onChange={(e) => updateConv({ linkedLeadId: e.target.value || null })}
                  style={{ width: '100%', padding: '7px 8px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 12 }}
                >
                  <option value="">Not linked</option>
                  {(detail?.availableLeads || []).map((l) => (
                    <option key={l.id} value={l.id}>{l.company || l.contactName} ({l.stage})</option>
                  ))}
                </select>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {conv.linkedLeadId ? (
                    <button type="button" onClick={() => router.push(`/lead/${conv.linkedLeadId}`)} style={{ padding: '5px 9px', borderRadius: 6, border: '1px solid #d1d5db', background: '#fff', fontSize: 11, cursor: 'pointer' }}>
                      View Lead
                    </button>
                  ) : (
                    <button type="button" onClick={() => router.push('/lead/new')} style={{ padding: '5px 9px', borderRadius: 6, border: '1px solid #d1d5db', background: '#fff', fontSize: 11, cursor: 'pointer' }}>
                      + Create Lead
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const created = await apiRequest(`/api/v1/whatsapp/conversations/${selectedId}/create-proposal`, {
                          method: 'POST',
                          body: {
                            leadId: conv.linkedLeadId || undefined,
                            ...(!conv.linkedLeadId ? { createLead: { companyName: contact?.displayName || conv.phoneNumber, contactName: contact?.displayName || '' } } : {}),
                          },
                        })
                        await loadDetail(selectedId)
                        router.push(created?.leadId ? `/lead/${created.leadId}/proposal/new` : '/proposal')
                      } catch (err) {
                        setError(err?.message || 'Failed to create draft proposal')
                      }
                    }}
                    style={{ padding: '5px 9px', borderRadius: 6, border: 'none', background: '#065f46', color: '#fff', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}
                  >
                    Create Proposal
                  </button>
                  <button type="button" onClick={() => router.push('/task')} style={{ padding: '5px 9px', borderRadius: 6, border: '1px solid #d1d5db', background: '#fff', fontSize: 11, cursor: 'pointer' }}>
                    + Task
                  </button>
                </div>
              </div>

              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', marginBottom: 4 }}>
                  Related Proposals ({(detail?.relatedProposals || []).length})
                </div>
                {(detail?.relatedProposals || []).slice(0, 3).map((p) => (
                  <div key={p.id} style={{ padding: 6, border: '1px solid #f3f4f6', borderRadius: 6, fontSize: 12, marginBottom: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                    <span><strong>{p.code || p.companyName || 'Proposal'}</strong> · {p.status}</span>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm(`Generate PDF and send proposal ${p.code || p.id} to ${conv.phoneNumber} via WhatsApp?`)) return
                        setSending(true)
                        setError('')
                        try {
                          await apiRequest(`/api/v1/whatsapp/proposals/${p.id}/send`, {
                            method: 'POST',
                            body: { confirmed: true, to: conv.phoneNumber },
                          })
                          await loadDetail(selectedId)
                        } catch (err) {
                          setError(err?.message || 'Failed to send proposal PDF')
                        } finally {
                          setSending(false)
                        }
                      }}
                      style={{ padding: '3px 7px', borderRadius: 5, border: '1px solid #065f46', background: '#fff', color: '#065f46', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}
                    >
                      Send PDF
                    </button>
                  </div>
                ))}
              </div>

              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', marginBottom: 4 }}>Internal Notes</div>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                  <input
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add internal note…"
                    style={{ flex: 1, padding: '6px 8px', borderRadius: 6, border: '1px solid #d1d5db', fontSize: 12 }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!noteText.trim()) return
                      updateConv({ note: noteText.trim() })
                      setNoteText('')
                    }}
                    style={{ padding: '6px 10px', borderRadius: 6, border: 'none', background: '#111827', color: '#fff', fontSize: 11, cursor: 'pointer' }}
                  >
                    Add
                  </button>
                </div>
                {(conv.notes || []).map((n) => (
                  <div key={n.id} style={{ background: '#fefce8', border: '1px solid #fef08a', borderRadius: 6, padding: 7, fontSize: 12, marginBottom: 4 }}>
                    <div>{n.text}</div>
                    <div style={{ fontSize: 10, color: '#6b7280', marginTop: 2 }}>{fmtDateTime(n.createdAt)}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </WhatsappLayout>
  )
}

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { apiRequest } from "../../lib/api"
import { buildApiUrl } from "../../lib/apiUrl"

const REACTION_CHOICES = [
  ["like", "👍"],
  ["check", "✅"],
  ["heart", "❤️"],
  ["eyes", "👀"],
]

function unwrapList(res) {
  const v = res?.data ?? res
  if (Array.isArray(v)) return v
  if (Array.isArray(v?.items)) return v.items
  if (Array.isArray(v?.data)) return v.data
  return []
}

function initialsOf(name) {
  const parts = String(name || "?").trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return "?"
  return (parts.length === 1 ? parts[0].slice(0, 2) : parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function fmtWhen(value) {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return String(value)
  return d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
}

function renderFormattedText(text) {
  if (!text) return null
  const tokens = String(text).split(/(\*\*[^*]+\*\*|@[A-Za-z][A-Za-z0-9._-]*(?:\s+[A-Za-z][A-Za-z0-9._-]*)?)/g)
  return tokens.map((part, idx) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={idx}>{part.slice(2, -2)}</strong>
    if (part.startsWith("@") && part.length > 1) return <span key={idx} style={{ color: "#0F4A3A", fontWeight: 600 }}>{part}</span>
    return <span key={idx}>{part}</span>
  })
}

export default function NextGenCommentBox({
  entityType,
  entityId,
  employees: propEmployees,
  reminders = [],
  user,
  notify,
  title = "Comments",
  subtitle = "",
  onCommentsChanged,
}) {
  const isManagerOrAdmin = ["admin", "manager"].includes(String(user?.roleCode || "").toLowerCase())

  const [loadedEmployees, setLoadedEmployees] = useState([])
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState("all")

  const [text, setText] = useState("")
  const [internal, setInternal] = useState(false)
  const [replyToId, setReplyToId] = useState("")
  const [mentionOpen, setMentionOpen] = useState(false)
  const [mentionQuery, setMentionQuery] = useState("")
  const [mentionedIds, setMentionedIds] = useState([])
  const [attachFiles, setAttachFiles] = useState([])
  const [voiceFile, setVoiceFile] = useState(null)
  const [recording, setRecording] = useState(false)
  const [sending, setSending] = useState(false)
  const [editingId, setEditingId] = useState("")
  const [editingText, setEditingText] = useState("")
  const [error, setError] = useState("")

  const fileInputRef = useRef(null)
  const textareaRef = useRef(null)
  const recorderRef = useRef(null)

  const employees = useMemo(() => {
    const src = Array.isArray(propEmployees) && propEmployees.length ? propEmployees : loadedEmployees
    return src.filter((e) => e && e.active !== false)
  }, [propEmployees, loadedEmployees])

  const empById = useMemo(() => new Map(employees.map((e) => [String(e.id), e])), [employees])
  const empByUserId = useMemo(() => new Map(employees.filter((e) => e.userId).map((e) => [String(e.userId), e])), [employees])

  const loadComments = useCallback(async () => {
    if (!entityType || !entityId) { setComments([]); return }
    setLoading(true)
    setError("")
    try {
      const res = await apiRequest(`/comments?entityType=${encodeURIComponent(entityType)}&entityId=${encodeURIComponent(entityId)}&page=1&pageSize=200`)
      const list = unwrapList(res).sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")))
      setComments(list)
      onCommentsChanged?.(list)
    } catch (err) {
      setError(err?.payload?.error?.message || err?.message || "Could not load comments.")
    } finally {
      setLoading(false)
    }
  }, [entityType, entityId, onCommentsChanged])

  useEffect(() => {
    if (Array.isArray(propEmployees) && propEmployees.length) return
    let active = true
    apiRequest("/employees?page=1&pageSize=200")
      .then((res) => { if (active) setLoadedEmployees(unwrapList(res)) })
      .catch(() => {})
    return () => { active = false }
  }, [propEmployees])

  useEffect(() => {
    void loadComments()
  }, [loadComments])

  const authorOf = (c) =>
    c.authorName ||
    empById.get(String(c.ownerId || ""))?.fullName ||
    empByUserId.get(String(c.createdBy || ""))?.fullName ||
    (String(c.createdBy) === String(user?.id) ? user?.fullName : "") ||
    "Team member"

  const authorRoleOf = (c) => {
    const emp = empById.get(String(c.ownerId || "")) || empByUserId.get(String(c.createdBy || ""))
    const r = emp?.roleCode || (String(c.createdBy) === String(user?.id) ? user?.roleCode : "")
    if (/admin/i.test(r)) return "Admin"
    if (/manager/i.test(r)) return "Manager"
    return "Member"
  }

  const visibleComments = useMemo(() => {
    return comments.filter((c) => {
      if (c.internal && !isManagerOrAdmin) return false
      if (filter === "c") return !c.internal
      if (filter === "s") return Boolean(c.internal)
      return true
    })
  }, [comments, filter, isManagerOrAdmin])

  const pinnedComments = useMemo(() => visibleComments.filter((c) => c.pinned), [visibleComments])
  const topComments = useMemo(() => visibleComments.filter((c) => !c.parentCommentId), [visibleComments])

  const mentionCandidates = useMemo(() => {
    const q = mentionQuery.trim().toLowerCase()
    return employees
      .filter((e) => !q || String(e.fullName || "").toLowerCase().includes(q))
      .slice(0, 8)
  }, [employees, mentionQuery])

  const insertMention = (emp) => {
    setText((prev) => {
      const updated = prev.replace(/@[A-Za-z0-9._\s]*$/, `@${emp.fullName} `)
      return updated === prev ? `${prev}${prev && !prev.endsWith(" ") ? " " : ""}@${emp.fullName} ` : updated
    })
    setMentionedIds((prev) => (prev.includes(emp.id) ? prev : [...prev, emp.id]))
    setMentionOpen(false)
    setMentionQuery("")
    textareaRef.current?.focus()
  }

  const uploadSingleFile = async (file, purpose) => {
    const fd = new FormData()
    fd.append("file", file)
    fd.append("purpose", purpose)
    if (entityType) fd.append("entityType", entityType)
    if (entityId) fd.append("entityId", entityId)
    const up = await apiRequest("/files", { method: "POST", body: fd })
    return (up?.data ?? up)?.id || ""
  }

  const toggleVoiceRecording = async () => {
    if (recorderRef.current?.state === "recording") {
      recorderRef.current.stop()
      return
    }
    if (!globalThis.navigator?.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) {
      notify?.("Voice recording is not supported in this browser.")
      return
    }
    try {
      const stream = await globalThis.navigator.mediaDevices.getUserMedia({ audio: true })
      const mimeType = globalThis.MediaRecorder.isTypeSupported?.("audio/webm") ? "audio/webm" : ""
      const recorder = new globalThis.MediaRecorder(stream, mimeType ? { mimeType } : undefined)
      const chunks = []
      recorder.ondataavailable = (ev) => { if (ev.data?.size) chunks.push(ev.data) }
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        if (chunks.length) {
          setVoiceFile(new File([new Blob(chunks, { type: "audio/webm" })], `voice-note-${Date.now()}.webm`, { type: "audio/webm" }))
          notify?.("Voice note recorded — click Send to post.")
        }
        setRecording(false)
        recorderRef.current = null
      }
      recorderRef.current = recorder
      recorder.start()
      setRecording(true)
    } catch {
      notify?.("Microphone permission denied.")
    }
  }

  const handleSend = async (e) => {
    e?.preventDefault?.()
    if (!entityId) return
    if (!text.trim() && !attachFiles.length && !voiceFile) {
      notify?.("Write a comment, attach a file, or record a voice note.")
      return
    }
    setSending(true)
    setError("")
    try {
      const attachmentIds = []
      for (const f of attachFiles) {
        const fid = await uploadSingleFile(f, "comment-attachment")
        if (fid) attachmentIds.push(fid)
      }
      let voiceFileId = ""
      if (voiceFile) voiceFileId = await uploadSingleFile(voiceFile, "comment-voice")
      await apiRequest("/comments", {
        method: "POST",
        body: {
          entityType,
          entityId,
          ...(text.trim() ? { text: text.trim() } : {}),
          internal: Boolean(isManagerOrAdmin && internal),
          ...(replyToId ? { parentCommentId: replyToId } : {}),
          ...(mentionedIds.length ? { mentionedUserIds: mentionedIds } : {}),
          ...(attachmentIds.length ? { attachmentIds } : {}),
          ...(voiceFileId ? { voiceFileId } : {}),
        },
      })
      setText("")
      setReplyToId("")
      setMentionedIds([])
      setAttachFiles([])
      setVoiceFile(null)
      setInternal(false)
      notify?.(replyToId ? "Reply posted." : "Comment posted.")
      await loadComments()
    } catch (err) {
      const msg = err?.payload?.error?.message || err?.message || "Could not post comment."
      setError(msg)
      notify?.(msg)
    } finally {
      setSending(false)
    }
  }

  const handleTogglePin = async (cmt) => {
    try {
      await apiRequest(`/comments/${encodeURIComponent(cmt.id)}/pin`, {
        method: "PATCH",
        body: { pinned: !cmt.pinned, version: Number(cmt.version) || 1 },
      })
      notify?.(cmt.pinned ? "Unpinned." : "Pinned.")
      await loadComments()
    } catch (err) {
      notify?.(err?.payload?.error?.message || err?.message || "Could not update pin.")
    }
  }

  const handleToggleReaction = async (cmt, code) => {
    const mine = (cmt.reactions || []).some((r) => r.code === code && (r.createdBy === user?.id || r.userId === user?.id))
    try {
      await apiRequest(`/comments/${encodeURIComponent(cmt.id)}/reactions${mine ? `/${encodeURIComponent(code)}` : ""}`, {
        method: mine ? "DELETE" : "POST",
        ...(mine ? {} : { body: { reactionCode: code } }),
      })
      await loadComments()
    } catch (err) {
      notify?.(err?.payload?.error?.message || err?.message || "Could not update reaction.")
    }
  }

  const handleSaveEdit = async (cmt) => {
    if (!editingText.trim()) return
    try {
      await apiRequest(`/comments/${encodeURIComponent(cmt.id)}`, {
        method: "PATCH",
        body: { text: editingText.trim(), version: Number(cmt.version) || 1 },
      })
      setEditingId("")
      setEditingText("")
      await loadComments()
    } catch (err) {
      notify?.(err?.payload?.error?.message || err?.message || "Could not edit comment.")
    }
  }

  const handleDelete = async (cmt) => {
    if (typeof window !== "undefined" && !window.confirm("Delete this comment?")) return
    try {
      await apiRequest(`/comments/${encodeURIComponent(cmt.id)}?version=${encodeURIComponent(Number(cmt.version) || 1)}`, {
        method: "DELETE",
      })
      await loadComments()
    } catch (err) {
      notify?.(err?.payload?.error?.message || err?.message || "Could not delete comment.")
    }
  }

  const renderComment = (cmt, isReply = false) => {
    const who = authorOf(cmt)
    const role = authorRoleOf(cmt)
    const isMine = String(cmt.createdBy || "") === String(user?.id || "")
    const replies = isReply ? [] : visibleComments.filter((r) => r.parentCommentId === cmt.id)
    return (
      <div className={cmt.internal ? "cmt intc" : "cmt"} key={cmt.id} style={{ marginBottom: isReply ? 6 : 10 }}>
        <span className="avt" title={who} style={{ background: cmt.internal ? "#9A6B12" : "#0F4A3A", width: isReply ? 26 : 32, height: isReply ? 26 : 32, fontSize: isReply ? 9.5 : 11 }}>
          {initialsOf(who)}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="who" style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            <b>{who}</b>
            <span className={`role ${role}`}>{role}</span>
            {cmt.pinned && <span className="lockb">Pinned</span>}
            {cmt.internal && <span className="lockb">Internal note</span>}
            <span className="when">{fmtWhen(cmt.createdAt)}</span>
          </div>
          {editingId === cmt.id ? (
            <div style={{ marginTop: 6 }}>
              <textarea className="inp" rows={2} style={{ width: "100%" }} value={editingText} onChange={(e) => setEditingText(e.target.value)} />
              <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                <button type="button" className="btn pri sm" onClick={() => handleSaveEdit(cmt)}>Save</button>
                <button type="button" className="btn sm" onClick={() => setEditingId("")}>Cancel</button>
              </div>
            </div>
          ) : (
            <>
              {cmt.text && <div className="body" style={{ marginTop: 4 }}>{renderFormattedText(cmt.text)}</div>}
              {Array.isArray(cmt.attachmentIds) && cmt.attachmentIds.length > 0 && (
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
                  {cmt.attachmentIds.map((fid, i) => (
                    <a
                      key={fid}
                      className="btn sm"
                      href={buildApiUrl(`/files/${encodeURIComponent(fid)}/download`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      📎 Attachment {i + 1}
                    </a>
                  ))}
                </div>
              )}
              {cmt.voiceFileId && (
                <div style={{ marginTop: 6 }}>
                  <audio controls preload="metadata" src={buildApiUrl(`/files/${encodeURIComponent(cmt.voiceFileId)}/preview`)} style={{ maxWidth: 260, height: 32 }} />
                </div>
              )}
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginTop: 6 }}>
                {REACTION_CHOICES.map(([code, emoji]) => {
                  const count = (cmt.reactions || []).filter((r) => r.code === code).length
                  const mine = (cmt.reactions || []).some((r) => r.code === code && (r.createdBy === user?.id || r.userId === user?.id))
                  return (
                    <button
                      key={code}
                      type="button"
                      className={`rc${mine ? " mine" : ""}`}
                      style={{ fontSize: 11, padding: "2px 6px" }}
                      title={code}
                      onClick={() => handleToggleReaction(cmt, code)}
                    >
                      {emoji}{count ? ` ${count}` : ""}
                    </button>
                  )
                })}
                {!isReply && (
                  <button type="button" className="btn sm" onClick={() => { setReplyToId(cmt.id); textareaRef.current?.focus() }}>
                    Reply
                  </button>
                )}
                {!isReply && isManagerOrAdmin && (
                  <button type="button" className="btn sm" onClick={() => handleTogglePin(cmt)}>
                    {cmt.pinned ? "Unpin" : "Pin"}
                  </button>
                )}
                {isMine && (
                  <button type="button" className="btn sm" onClick={() => { setEditingId(cmt.id); setEditingText(cmt.text || "") }}>
                    Edit
                  </button>
                )}
                {(isMine || isManagerOrAdmin) && (
                  <button type="button" className="btn sm" style={{ color: "#B5472B" }} onClick={() => handleDelete(cmt)}>
                    Delete
                  </button>
                )}
              </div>
            </>
          )}
          {replies.length > 0 && (
            <div style={{ marginTop: 8, paddingLeft: 14, borderLeft: "2px solid #E5E0D0" }}>
              {replies.map((rep) => renderComment(rep, true))}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="panel" style={{ padding: "16px 18px" }}>
      <div className="thd" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <h3 style={{ margin: 0 }}>
          {title} <span className="cn">{visibleComments.length}</span>
          {subtitle ? <small style={{ marginLeft: 8, fontWeight: 400, color: "#777" }}>{subtitle}</small> : null}
        </h3>
        <div className="seg sm">
          <button type="button" className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>All</button>
          <button type="button" className={filter === "c" ? "on" : ""} onClick={() => setFilter("c")}>Comments</button>
          {isManagerOrAdmin && (
            <button type="button" className={filter === "s" ? "on" : ""} onClick={() => setFilter("s")}>Internal</button>
          )}
        </div>
      </div>

      {error && <div className="grid-login-error" role="alert" style={{ fontSize: 12, marginBottom: 8 }}>{error}</div>}

      {pinnedComments.map((pc) => (
        <div className="pinned" key={`pin-${pc.id}`} style={{ marginBottom: 8 }}>
          <div className="pl">Pinned</div>
          <div style={{ fontSize: 12.5 }}><b>{authorOf(pc)}:</b> {renderFormattedText(pc.text || "(attachment)")}</div>
        </div>
      ))}

      {loading && !comments.length ? (
        <div className="note" style={{ padding: "10px 0" }}>Loading comments…</div>
      ) : topComments.length === 0 ? (
        <div className="note" style={{ padding: "10px 0" }}>
          No comments yet. Write a comment below — type @ to mention someone.
        </div>
      ) : (
        topComments.map((cmt) => renderComment(cmt, false))
      )}

      {Array.isArray(reminders) && reminders.length > 0 && (
        <div style={{ margin: "10px 0", display: "grid", gap: 6 }}>
          {reminders.map((rem) => {
            const toNames = (rem.recipientIds || []).map((id) => empById.get(String(id))?.fullName || id).join(", ")
            return (
              <div className="sysc" key={rem.id} style={{ fontSize: 12 }}>
                <span className="si">🔔</span>
                <span>
                  <b>{rem.createdByName || "Manager"}</b> sent a reminder to {toNames || "Team"} · {(rem.channels || []).join(", ")} · {fmtWhen(rem.scheduledAt || rem.createdAt)} · {rem.status}
                </span>
              </div>
            )
          })}
        </div>
      )}

      <form className="comp" onSubmit={handleSend} style={{ marginTop: 12 }}>
        {replyToId && (
          <div style={{ fontSize: 11.5, marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="muted">Replying to comment…</span>
            <button type="button" className="btn sm" onClick={() => setReplyToId("")}>Cancel reply</button>
          </div>
        )}
        {mentionOpen && (
          <div className="mdrop" style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 6 }}>
            {mentionCandidates.length === 0 ? (
              <span className="muted" style={{ fontSize: 11.5, padding: 4 }}>No matching team member</span>
            ) : (
              mentionCandidates.map((emp) => (
                <button key={emp.id} type="button" className="btn sm" onClick={() => insertMention(emp)}>
                  @{emp.fullName}
                </button>
              ))
            )}
          </div>
        )}
        <textarea
          ref={textareaRef}
          placeholder="Write a comment… type @ to mention someone"
          value={text}
          onChange={(e) => {
            const val = e.target.value
            setText(val)
            const match = val.match(/@([A-Za-z0-9._\s]{0,20})$/)
            if (match) {
              setMentionQuery(match[1])
              setMentionOpen(true)
            } else {
              setMentionOpen(false)
            }
          }}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
              e.preventDefault()
              void handleSend(e)
            }
          }}
        />
        {(attachFiles.length > 0 || voiceFile || mentionedIds.length > 0) && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", padding: "4px 8px", fontSize: 11.5 }}>
            {mentionedIds.map((mid) => (
              <span key={mid} className="pch">
                @{empById.get(String(mid))?.fullName || mid}
                <b role="button" tabIndex={0} onClick={() => setMentionedIds((prev) => prev.filter((x) => x !== mid))}>×</b>
              </span>
            ))}
            {attachFiles.map((f, i) => (
              <span key={`${f.name}-${i}`} className="pch">
                📎 {f.name} <b role="button" tabIndex={0} onClick={() => setAttachFiles((prev) => prev.filter((_, idx) => idx !== i))}>×</b>
              </span>
            ))}
            {voiceFile && (
              <span className="pch">
                🎙 {voiceFile.name} <b role="button" tabIndex={0} onClick={() => setVoiceFile(null)}>×</b>
              </span>
            )}
          </div>
        )}
        <div className="ctb">
          <button type="button" className="i" title="Bold" onClick={() => setText((t) => `${t}**bold**`)}>B</button>
          <button type="button" className="i" title="Italic" style={{ fontStyle: "italic" }} onClick={() => setText((t) => `${t}_italic_`)}>I</button>
          <button type="button" className="i" title="Bulleted list" onClick={() => setText((t) => `${t}${t && !t.endsWith("\n") ? "\n" : ""}• `)}>•</button>
          <button type="button" className="i" title="Mention someone" onClick={() => { setMentionQuery(""); setMentionOpen((v) => !v) }}>@</button>
          <button type="button" className="i" title="Attach file or photo" onClick={() => fileInputRef.current?.click()}>📎</button>
          <button type="button" className="i" title={recording ? "Stop recording" : "Record voice note"} onClick={toggleVoiceRecording}>
            {recording ? "■" : "🎙"}
          </button>
          <span className="sp" />
          {isManagerOrAdmin && (
            <label className="intt" title="Only managers and admins can see internal notes">
              <input type="checkbox" checked={internal} onChange={(e) => setInternal(e.target.checked)} />
              Internal note
            </label>
          )}
          <span className="hint">Ctrl + Enter to send</span>
          <button type="submit" className="btn pri sm" disabled={sending || !entityId}>
            {sending ? "Sending…" : "Send"}
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          hidden
          accept="image/*,.pdf,.docx,.xlsx,.csv"
          onChange={(e) => {
            const picked = Array.from(e.target.files || [])
            if (picked.length) setAttachFiles((prev) => [...prev, ...picked].slice(0, 6))
            e.target.value = ""
          }}
        />
      </form>
    </div>
  )
}

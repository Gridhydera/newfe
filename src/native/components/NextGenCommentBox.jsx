import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { apiRequest } from "../../lib/api"
import { buildApiUrl } from "../../lib/apiUrl"

const REACTION_CHOICES = [
  ["like", "👍"],
  ["check", "✅"],
  ["heart", "❤️"],
  ["eyes", "👀"],
]

const ROLE_BADGE_STYLES = {
  Admin: { background: "#F6EBD8", color: "#8B5E2A", border: "1px solid #EBD7B7" },
  Manager: { background: "#E8F0FA", color: "#2D5D9F", border: "1px solid #CEDFF2" },
  Member: { background: "#E7F1EC", color: "#0F4A3A", border: "1px solid #CCE0D6" },
}

const ICON_BTN = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 30,
  height: 30,
  borderRadius: 7,
  border: "1px solid transparent",
  background: "transparent",
  color: "#4B5550",
  cursor: "pointer",
  padding: 0,
  fontSize: 13,
  fontWeight: 600,
  transition: "background 120ms ease",
}

const ACTION_LINK = {
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  border: 0,
  background: "transparent",
  color: "#5A6560",
  fontSize: 12,
  fontWeight: 500,
  cursor: "pointer",
  padding: "3px 6px",
  borderRadius: 6,
}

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
  const tokens = String(text).split(/(\*\*[^*]+\*\*|_[^_]+_|@[A-Za-z][A-Za-z0-9._-]*(?:\s+[A-Za-z][A-Za-z0-9._-]*)?)/g)
  return tokens.map((part, idx) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={idx}>{part.slice(2, -2)}</strong>
    if (/^_[^_]+_$/.test(part)) return <em key={idx}>{part.slice(1, -1)}</em>
    if (part.startsWith("@") && part.length > 1) {
      return (
        <span
          key={idx}
          style={{
            display: "inline-block",
            background: "#E7F1EC",
            color: "#0F4A3A",
            fontWeight: 600,
            padding: "0 6px",
            borderRadius: 6,
            fontSize: "0.94em",
          }}
        >
          {part}
        </span>
      )
    }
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

  const replyTarget = replyToId ? comments.find((c) => c.id === replyToId) : null

  const renderComment = (cmt, isReply = false) => {
    const who = authorOf(cmt)
    const role = authorRoleOf(cmt)
    const roleStyle = ROLE_BADGE_STYLES[role] || ROLE_BADGE_STYLES.Member
    const isMine = String(cmt.createdBy || "") === String(user?.id || "")
    const replies = isReply ? [] : visibleComments.filter((r) => r.parentCommentId === cmt.id)
    const isInternal = Boolean(cmt.internal)

    return (
      <div
        key={cmt.id}
        style={{
          display: "flex",
          gap: 12,
          padding: isReply ? "10px 12px" : "12px 14px",
          marginBottom: isReply ? 8 : 10,
          borderRadius: 12,
          background: isInternal ? "#FCF7E9" : isReply ? "#FAFAF7" : "#FFFFFF",
          border: isInternal ? "1px solid #EAD8B0" : "1px solid #EFEAE0",
          borderLeft: isInternal ? "3px solid #C99A3B" : (isReply ? "1px solid #EAE4D7" : "1px solid #EFEAE0"),
        }}
      >
        <div
          title={who}
          style={{
            width: isReply ? 28 : 34,
            height: isReply ? 28 : 34,
            borderRadius: "50%",
            background: isInternal ? "#9A6B12" : "#0F4A3A",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: isReply ? 10 : 11.5,
            fontWeight: 700,
            letterSpacing: "0.02em",
            flexShrink: 0,
            marginTop: 1,
          }}
        >
          {initialsOf(who)}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13.5, fontWeight: 700, color: "#1B2420" }}>{who}</span>
            <span
              style={{
                ...roleStyle,
                fontSize: 10.5,
                fontWeight: 700,
                padding: "1px 7px",
                borderRadius: 999,
                lineHeight: 1.5,
              }}
            >
              {role}
            </span>
            {isInternal && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 3,
                  background: "#F5E7C3",
                  color: "#7C520C",
                  border: "1px solid #E5CE95",
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: "1px 7px",
                  borderRadius: 999,
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                Internal note
              </span>
            )}
            {cmt.pinned && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 3,
                  background: "#E7F1EC",
                  color: "#0F4A3A",
                  border: "1px solid #C5DDD2",
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: "1px 7px",
                  borderRadius: 999,
                }}
              >
                📌 Pinned
              </span>
            )}
            <span style={{ fontSize: 11.5, color: "#7B8580", marginLeft: 2 }}>{fmtWhen(cmt.createdAt)}</span>
          </div>

          {editingId === cmt.id ? (
            <div style={{ marginTop: 8 }}>
              <textarea
                rows={3}
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "8px 10px",
                  borderRadius: 8,
                  border: "1px solid #D5CEBC",
                  fontSize: 13.5,
                  fontFamily: "inherit",
                  resize: "vertical",
                }}
              />
              <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                <button
                  type="button"
                  onClick={() => handleSaveEdit(cmt)}
                  style={{
                    background: "#0F4A3A", color: "#fff", border: 0, borderRadius: 7,
                    padding: "5px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer",
                  }}
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditingId("")}
                  style={{
                    background: "#fff", color: "#4B5550", border: "1px solid #DDD6C3", borderRadius: 7,
                    padding: "5px 12px", fontSize: 12, fontWeight: 500, cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              {cmt.text && (
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    color: "#222C28",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                  }}
                >
                  {renderFormattedText(cmt.text)}
                </div>
              )}

              {Array.isArray(cmt.attachmentIds) && cmt.attachmentIds.length > 0 && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
                  {cmt.attachmentIds.map((fid, i) => (
                    <a
                      key={fid}
                      href={buildApiUrl(`/files/${encodeURIComponent(fid)}/download`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        padding: "4px 10px",
                        borderRadius: 8,
                        border: "1px solid #DDD6C3",
                        background: "#FAF9F5",
                        color: "#0F4A3A",
                        fontSize: 12,
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
                      </svg>
                      Attachment {i + 1}
                    </a>
                  ))}
                </div>
              )}

              {cmt.voiceFileId && (
                <div
                  style={{
                    marginTop: 8,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 10px",
                    borderRadius: 10,
                    background: "#F4F6F4",
                    border: "1px solid #DFE5E1",
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#0F4A3A" }}>🎙 Voice note</span>
                  <audio controls preload="metadata" src={buildApiUrl(`/files/${encodeURIComponent(cmt.voiceFileId)}/preview`)} style={{ maxWidth: 240, height: 30 }} />
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 6,
                  marginTop: 10,
                  paddingTop: 8,
                  borderTop: "1px dashed #ECE6D8",
                }}
              >
                <div style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  {REACTION_CHOICES.map(([code, emoji]) => {
                    const count = (cmt.reactions || []).filter((r) => r.code === code).length
                    const mine = (cmt.reactions || []).some((r) => r.code === code && (r.createdBy === user?.id || r.userId === user?.id))
                    return (
                      <button
                        key={code}
                        type="button"
                        title={`React with ${code}`}
                        onClick={() => handleToggleReaction(cmt, code)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 3,
                          height: 26,
                          padding: "0 8px",
                          borderRadius: 999,
                          border: mine ? "1px solid #0F4A3A" : "1px solid #E2DDD0",
                          background: mine ? "#E7F1EC" : "#FAF9F5",
                          color: mine ? "#0F4A3A" : "#3E4A45",
                          fontSize: 12,
                          fontWeight: mine ? 700 : 500,
                          cursor: "pointer",
                        }}
                      >
                        <span>{emoji}</span>
                        {count > 0 && <span>{count}</span>}
                      </button>
                    )
                  })}
                </div>

                <span style={{ width: 1, height: 14, background: "#E5DFD2", margin: "0 2px" }} />

                {!isReply && (
                  <button type="button" style={ACTION_LINK} onClick={() => { setReplyToId(cmt.id); textareaRef.current?.focus() }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 17 4 12l5-5" /><path d="M20 18v-2a4 4 0 0 0-4-4H4" />
                    </svg>
                    Reply
                  </button>
                )}
                {!isReply && isManagerOrAdmin && (
                  <button type="button" style={ACTION_LINK} onClick={() => handleTogglePin(cmt)}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
                    </svg>
                    {cmt.pinned ? "Unpin" : "Pin"}
                  </button>
                )}
                {isMine && (
                  <button type="button" style={ACTION_LINK} onClick={() => { setEditingId(cmt.id); setEditingText(cmt.text || "") }}>
                    Edit
                  </button>
                )}
                {(isMine || isManagerOrAdmin) && (
                  <button type="button" style={{ ...ACTION_LINK, color: "#B5472B" }} onClick={() => handleDelete(cmt)}>
                    Delete
                  </button>
                )}
              </div>
            </>
          )}

          {replies.length > 0 && (
            <div style={{ marginTop: 10, paddingLeft: 12, borderLeft: "2px solid #E2DCCB" }}>
              {replies.map((rep) => renderComment(rep, true))}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <section
      style={{
        background: "#FFFFFF",
        border: "1px solid #E6E0D0",
        borderRadius: 14,
        padding: "18px 20px",
        boxShadow: "0 1px 2px rgba(15, 30, 24, 0.04)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <h3 style={{ margin: 0, fontSize: 16.5, fontWeight: 700, color: "#0F4A3A", letterSpacing: "-0.01em" }}>
            {title}
          </h3>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 22,
              height: 22,
              padding: "0 7px",
              borderRadius: 999,
              background: "#E7F1EC",
              color: "#0F4A3A",
              fontSize: 11.5,
              fontWeight: 700,
            }}
          >
            {visibleComments.length}
          </span>
          {subtitle ? (
            <span style={{ fontSize: 12, color: "#7B8580" }}>{subtitle}</span>
          ) : null}
        </div>

        <div
          style={{
            display: "inline-flex",
            padding: 3,
            borderRadius: 9,
            background: "#F4F0E6",
            border: "1px solid #E6E0D0",
            gap: 2,
          }}
        >
          {[
            ["all", "All"],
            ["c", "Comments"],
            ...(isManagerOrAdmin ? [["s", "Internal"]] : []),
          ].map(([key, label]) => {
            const active = filter === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                style={{
                  border: 0,
                  borderRadius: 6,
                  padding: "5px 12px",
                  fontSize: 12,
                  fontWeight: active ? 700 : 500,
                  background: active ? "#0F4A3A" : "transparent",
                  color: active ? "#FFFFFF" : "#4B5550",
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          style={{
            padding: "8px 12px",
            borderRadius: 8,
            background: "#FEF2F2",
            color: "#991B1B",
            border: "1px solid #FECACA",
            fontSize: 12.5,
            marginBottom: 10,
          }}
        >
          {error}
        </div>
      )}

      {/* Pinned banner */}
      {pinnedComments.map((pc) => (
        <div
          key={`pin-${pc.id}`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 12px",
            marginBottom: 10,
            borderRadius: 10,
            background: "#FCF8EC",
            border: "1px solid #EAD8B0",
            borderLeft: "3px solid #C99A3B",
            fontSize: 12.5,
            color: "#3F3216",
          }}
        >
          <span style={{ fontWeight: 700, color: "#8B5E2A", whiteSpace: "nowrap" }}>📌 Pinned</span>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            <b>{authorOf(pc)}:</b> {renderFormattedText(pc.text || "(attachment)")}
          </span>
        </div>
      ))}

      {/* Comments list */}
      {loading && !comments.length ? (
        <div style={{ padding: "14px 0", fontSize: 13, color: "#7B8580" }}>Loading comments…</div>
      ) : topComments.length === 0 ? (
        <div
          style={{
            padding: "16px",
            borderRadius: 10,
            background: "#FAF9F5",
            border: "1px dashed #DED8C7",
            fontSize: 13,
            color: "#6B7470",
            textAlign: "center",
            marginBottom: 12,
          }}
        >
          No comments yet. Start the conversation below — type <b>@</b> to mention someone.
        </div>
      ) : (
        <div style={{ marginBottom: 12 }}>
          {topComments.map((cmt) => renderComment(cmt, false))}
        </div>
      )}

      {/* Inline reminder history */}
      {Array.isArray(reminders) && reminders.length > 0 && (
        <div style={{ display: "grid", gap: 6, marginBottom: 12 }}>
          {reminders.map((rem) => {
            const toNames = (rem.recipientIds || []).map((id) => empById.get(String(id))?.fullName || id).join(", ")
            return (
              <div
                key={rem.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 11px",
                  borderRadius: 9,
                  background: "#F4F7F5",
                  border: "1px solid #DCE6DF",
                  fontSize: 12,
                  color: "#2C3B35",
                }}
              >
                <span aria-hidden="true">🔔</span>
                <span>
                  <b>{rem.createdByName || "Manager"}</b> sent a reminder to <b>{toNames || "Team"}</b> · {(rem.channels || []).join(", ")} · {fmtWhen(rem.scheduledAt || rem.createdAt)} · <span style={{ textTransform: "capitalize" }}>{rem.status || "queued"}</span>
                </span>
              </div>
            )
          })}
        </div>
      )}

      {/* Composer */}
      <form
        onSubmit={handleSend}
        style={{
          border: internal ? "1.5px solid #D9B45A" : "1px solid #D8D1C0",
          borderRadius: 12,
          background: internal ? "#FFFBF0" : "#FFFFFF",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {replyToId && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "6px 12px",
              background: "#F4F0E6",
              borderBottom: "1px solid #E6E0D0",
              fontSize: 12,
              color: "#3F4A45",
            }}
          >
            <span>
              Replying to <b>{replyTarget ? authorOf(replyTarget) : "comment"}</b>
            </span>
            <button
              type="button"
              onClick={() => setReplyToId("")}
              style={{ border: 0, background: "transparent", color: "#0F4A3A", fontWeight: 600, cursor: "pointer", fontSize: 12 }}
            >
              Cancel
            </button>
          </div>
        )}

        {mentionOpen && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              padding: "8px 12px",
              background: "#F8FAF9",
              borderBottom: "1px solid #E3EAE6",
            }}
          >
            {mentionCandidates.length === 0 ? (
              <span style={{ fontSize: 12, color: "#7B8580" }}>No matching team member</span>
            ) : (
              mentionCandidates.map((emp) => (
                <button
                  key={emp.id}
                  type="button"
                  onClick={() => insertMention(emp)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 9px 4px 5px",
                    borderRadius: 999,
                    border: "1px solid #CFE0D7",
                    background: "#FFFFFF",
                    color: "#0F4A3A",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <span
                    style={{
                      width: 20, height: 20, borderRadius: "50%",
                      background: "#0F4A3A", color: "#fff", fontSize: 9,
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                    }}
                  >
                    {initialsOf(emp.fullName)}
                  </span>
                  {emp.fullName}
                </button>
              ))
            )}
          </div>
        )}

        <textarea
          ref={textareaRef}
          rows={3}
          placeholder={internal ? "Write an internal note (only managers & admins can see this)…" : "Write a comment… type @ to mention someone"}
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
          style={{
            width: "100%",
            minHeight: 78,
            boxSizing: "border-box",
            border: 0,
            outline: "none",
            background: "transparent",
            padding: "12px 14px 8px",
            fontSize: 13.5,
            lineHeight: 1.5,
            color: "#1B2420",
            fontFamily: "inherit",
            resize: "vertical",
          }}
        />

        {(attachFiles.length > 0 || voiceFile || mentionedIds.length > 0) && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", padding: "0 12px 8px" }}>
            {mentionedIds.map((mid) => (
              <span
                key={mid}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "3px 8px", borderRadius: 999,
                  background: "#E7F1EC", color: "#0F4A3A", fontSize: 11.5, fontWeight: 600,
                }}
              >
                @{empById.get(String(mid))?.fullName || mid}
                <button type="button" onClick={() => setMentionedIds((prev) => prev.filter((x) => x !== mid))} style={{ border: 0, background: "transparent", cursor: "pointer", padding: 0, color: "#0F4A3A", fontWeight: 700 }}>×</button>
              </span>
            ))}
            {attachFiles.map((f, i) => (
              <span
                key={`${f.name}-${i}`}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "3px 8px", borderRadius: 999,
                  background: "#F4F0E6", color: "#3A3324", fontSize: 11.5, fontWeight: 600,
                }}
              >
                📎 {f.name}
                <button type="button" onClick={() => setAttachFiles((prev) => prev.filter((_, idx) => idx !== i))} style={{ border: 0, background: "transparent", cursor: "pointer", padding: 0, color: "#5A4E36", fontWeight: 700 }}>×</button>
              </span>
            ))}
            {voiceFile && (
              <span
                style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "3px 8px", borderRadius: 999,
                  background: "#E7F1EC", color: "#0F4A3A", fontSize: 11.5, fontWeight: 600,
                }}
              >
                🎙 {voiceFile.name}
                <button type="button" onClick={() => setVoiceFile(null)} style={{ border: 0, background: "transparent", cursor: "pointer", padding: 0, color: "#0F4A3A", fontWeight: 700 }}>×</button>
              </span>
            )}
          </div>
        )}

        {/* Toolbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 4,
            padding: "8px 10px",
            background: internal ? "#FBF2DC" : "#FAF8F2",
            borderTop: internal ? "1px solid #EAD8B0" : "1px solid #ECE6D8",
          }}
        >
          <button type="button" style={ICON_BTN} title="Bold" onClick={() => setText((t) => `${t}**bold**`)}>
            B
          </button>
          <button type="button" style={{ ...ICON_BTN, fontStyle: "italic", fontFamily: "Georgia, serif" }} title="Italic" onClick={() => setText((t) => `${t}_italic_`)}>
            I
          </button>
          <button type="button" style={ICON_BTN} title="Bulleted list" onClick={() => setText((t) => `${t}${t && !t.endsWith("\n") ? "\n" : ""}• `)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
            </svg>
          </button>
          <span style={{ width: 1, height: 18, background: "#DFD9C9", margin: "0 3px" }} />
          <button type="button" style={ICON_BTN} title="Mention someone" onClick={() => { setMentionQuery(""); setMentionOpen((v) => !v) }}>
            @
          </button>
          <button type="button" style={ICON_BTN} title="Attach file or photo" onClick={() => fileInputRef.current?.click()}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7" />
            </svg>
          </button>
          <button
            type="button"
            style={{
              ...ICON_BTN,
              color: recording ? "#B42318" : "#4B5550",
              background: recording ? "#FEE4E2" : "transparent",
            }}
            title={recording ? "Stop recording" : "Record voice note"}
            onClick={toggleVoiceRecording}
          >
            {recording ? (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
              </svg>
            )}
          </button>

          <span style={{ flex: 1, minWidth: 8 }} />

          {isManagerOrAdmin && (
            <label
              title="Only managers and admins can see internal notes"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 10px",
                borderRadius: 999,
                border: internal ? "1px solid #C99A3B" : "1px solid #DCD5C5",
                background: internal ? "#F5E7C3" : "#FFFFFF",
                color: internal ? "#7C520C" : "#4B5550",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                userSelect: "none",
                marginRight: 6,
              }}
            >
              <input
                type="checkbox"
                checked={internal}
                onChange={(e) => setInternal(e.target.checked)}
                style={{ margin: 0, accentColor: "#9A6B12" }}
              />
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              Internal note
            </label>
          )}

          <span style={{ fontSize: 11.5, color: "#7B8580", marginRight: 8, whiteSpace: "nowrap" }}>
            Ctrl + Enter to send
          </span>

          <button
            type="submit"
            disabled={sending || !entityId}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 15px",
              borderRadius: 8,
              border: 0,
              background: sending || !entityId ? "#7C9B91" : "#0F4A3A",
              color: "#FFFFFF",
              fontSize: 12.5,
              fontWeight: 600,
              cursor: sending || !entityId ? "not-allowed" : "pointer",
            }}
          >
            {sending ? "Sending…" : "Send"}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />
            </svg>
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
    </section>
  )
}

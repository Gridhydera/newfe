import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/router"
import { apiRequest } from "../../lib/api"
import { buildApiUrl } from "../../lib/apiUrl"
import { useNative } from "../NativeContext"
import Hero from "./reminders-comments/Hero"
import Cols2 from "./reminders-comments/Cols2"
import Side from "./reminders-comments/Side"
import Main from "./reminders-comments/Main"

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

function RemindersCommentsWorkspace({ ui }) {
  const router = useRouter()
  const { user, navigate, Toast } = useNative()
  const isStaffManager = ["admin", "manager"].includes(String(user?.roleCode || "").toLowerCase())

  const [loading, setLoading] = useState(true)
  const [tasks, setTasks] = useState([])
  const [leads, setLeads] = useState([])
  const [employees, setEmployees] = useState([])
  const [reminders, setReminders] = useState([])
  const [comments, setComments] = useState([])

  const [entityType, setEntityType] = useState("tasks")
  const [entityId, setEntityId] = useState("")

  // Reminder composer state (CR-29)
  const [recipientIds, setRecipientIds] = useState([])
  const [channels, setChannels] = useState(["App", "WhatsApp"])
  const [remMessage, setRemMessage] = useState("")
  const [scheduleType, setScheduleType] = useState("now")
  const [scheduledAt, setScheduledAt] = useState("")
  const [repeatTime, setRepeatTime] = useState("09:30")
  const [repeatUntil, setRepeatUntil] = useState("")
  const [sendingRem, setSendingRem] = useState(false)
  const [showAllReminders, setShowAllReminders] = useState(false)

  // Next-gen comment box state (CR-30)
  const [cmtFilter, setCmtFilter] = useState("all")
  const [cmtText, setCmtText] = useState("")
  const [cmtInternal, setCmtInternal] = useState(false)
  const [replyToId, setReplyToId] = useState("")
  const [mentionOpen, setMentionOpen] = useState(false)
  const [mentionedIds, setMentionedIds] = useState([])
  const [attachFiles, setAttachFiles] = useState([])
  const [voiceFile, setVoiceFile] = useState(null)
  const [recording, setRecording] = useState(false)
  const [sendingCmt, setSendingCmt] = useState(false)
  const recorderRef = useRef(null)
  const fileInputRef = useRef(null)

  const unwrapList = (res) => {
    const v = res?.data ?? res
    return Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : []
  }

  const loadAll = useCallback(async () => {
    setLoading(true)
    try {
      const [tRes, lRes, eRes, rRes, cRes] = await Promise.all([
        apiRequest("/tasks?page=1&pageSize=200").catch(() => null),
        apiRequest("/leads?page=1&pageSize=200").catch(() => null),
        apiRequest("/employees?page=1&pageSize=200").catch(() => null),
        apiRequest("/reminders?page=1&pageSize=200").catch(() => null),
        apiRequest("/comments?page=1&pageSize=200").catch(() => null),
      ])
      const tList = tRes ? unwrapList(tRes) : []
      const lList = lRes ? unwrapList(lRes) : []
      const eList = eRes ? unwrapList(eRes) : []
      setTasks(tList)
      setLeads(lList)
      setEmployees(eList)
      setReminders(rRes ? unwrapList(rRes) : [])
      setComments(cRes ? unwrapList(cRes) : [])
      const qTask = typeof router.query?.taskId === "string" ? router.query.taskId : ""
      const qLead = typeof router.query?.leadId === "string" ? router.query.leadId : ""
      if (qLead && lList.some((l) => l.id === qLead)) {
        setEntityType("leads")
        setEntityId(qLead)
      } else if (qTask && tList.some((t) => t.id === qTask)) {
        setEntityType("tasks")
        setEntityId(qTask)
      } else if (!entityId) {
        if (tList[0]?.id) {
          setEntityType("tasks")
          setEntityId(tList[0].id)
        } else if (lList[0]?.id) {
          setEntityType("leads")
          setEntityId(lList[0].id)
        }
      }
    } finally {
      setLoading(false)
    }
  }, [router.query?.taskId, router.query?.leadId])

  useEffect(() => {
    void loadAll()
  }, [loadAll])

  const empById = useMemo(() => new Map(employees.map((e) => [e.id, e])), [employees])
  const empByUserId = useMemo(() => new Map(employees.filter((e) => e.userId).map((e) => [e.userId, e])), [employees])

  const activeRecord = useMemo(() => {
    if (entityType === "leads") return leads.find((l) => l.id === entityId) || leads[0] || null
    return tasks.find((t) => t.id === entityId) || tasks[0] || null
  }, [entityType, entityId, tasks, leads])

  const activeId = activeRecord?.id || ""
  const activeTitle = entityType === "leads"
    ? (activeRecord?.companyName || activeRecord?.code || "Select a lead")
    : (activeRecord?.title || activeRecord?.code || "Select a task")

  // Default recipient & message when record switches
  useEffect(() => {
    if (!activeRecord?.id) return
    const defaultIds = entityType === "leads"
      ? [activeRecord.ownerId].filter(Boolean)
      : (Array.isArray(activeRecord.assigneeIds) && activeRecord.assigneeIds.length ? activeRecord.assigneeIds : [activeRecord.ownerId].filter(Boolean))
    setRecipientIds(defaultIds.length ? defaultIds : (employees[0]?.id ? [employees[0].id] : []))
    const firstRecipient = empById.get(defaultIds[0])?.fullName?.split(" ")[0] || "team"
    const due = String(activeRecord.dueDate || activeRecord.followUpDate || "").slice(0, 10)
    setRemMessage(`Hi ${firstRecipient}, a reminder about "${activeTitle}"${due ? ` (due ${due})` : ""}. Please update the status in Grid today.`)
  }, [activeRecord?.id, entityType])

  const recordReminders = useMemo(() => {
    const list = showAllReminders
      ? reminders
      : reminders.filter((r) => r.entityId === activeId)
    return [...list].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")))
  }, [reminders, activeId, showAllReminders])

  const recordComments = useMemo(() => {
    const list = comments.filter((c) => c.entityType === entityType && c.entityId === activeId)
    return list.sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")))
  }, [comments, entityType, activeId])

  const topComments = useMemo(() => {
    return recordComments.filter((c) => {
      if (c.parentCommentId) return false
      if (cmtFilter === "c") return !c.internal
      if (cmtFilter === "s") return Boolean(c.internal)
      return true
    })
  }, [recordComments, cmtFilter])

  const pinnedComments = useMemo(() => recordComments.filter((c) => c.pinned), [recordComments])

  const toggleChannel = (ch) => {
    setChannels((prev) => (prev.includes(ch) ? prev.filter((x) => x !== ch) : [...prev, ch]))
  }

  const handleSendReminder = async () => {
    if (!activeId) { Toast("Select a task or lead first."); return }
    if (!recipientIds.length) { Toast("Choose at least one recipient."); return }
    if (!channels.length) { Toast("Select at least one channel (App, Email or WhatsApp)."); return }
    if (!remMessage.trim()) { Toast("Enter a reminder message."); return }
    if (scheduleType === "once" && !scheduledAt) { Toast("Pick a date and time for the scheduled reminder."); return }
    if (scheduleType === "daily" && (!repeatTime || !repeatUntil)) { Toast("Pick a daily time and end date."); return }
    setSendingRem(true)
    try {
      const payload = {
        entityType,
        entityId: activeId,
        recipientIds,
        channels,
        message: remMessage.trim(),
        scheduleType,
        ...(scheduleType === "once" ? { scheduledAt: new Date(scheduledAt).toISOString() } : {}),
        ...(scheduleType === "daily" ? { repeatTime, repeatUntil } : {}),
      }
      await apiRequest("/reminders", { method: "POST", body: payload })
      Toast(scheduleType === "now" ? "Reminder sent." : scheduleType === "once" ? "Reminder scheduled." : "Daily reminder scheduled.")
      await loadAll()
    } catch (err) {
      Toast(err?.payload?.error?.message || err?.message || "Could not send reminder.")
    } finally {
      setSendingRem(false)
    }
  }

  const handleCancelReminder = async (rem) => {
    try {
      await apiRequest(`/reminders/${encodeURIComponent(rem.id)}/cancel`, {
        method: "POST",
        body: { version: Number(rem.version) || 1 },
      })
      Toast("Reminder cancelled.")
      await loadAll()
    } catch (err) {
      Toast(err?.payload?.error?.message || err?.message || "Could not cancel reminder.")
    }
  }

  const toggleVoiceRecording = async () => {
    if (recorderRef.current?.state === "recording") {
      recorderRef.current.stop()
      return
    }
    if (!globalThis.navigator?.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) {
      Toast("Voice recording is not supported in this browser.")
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
          Toast("Voice note recorded — click Send to post.")
        }
        setRecording(false)
        recorderRef.current = null
      }
      recorderRef.current = recorder
      recorder.start()
      setRecording(true)
    } catch {
      Toast("Microphone permission denied.")
    }
  }

  const uploadSingleFile = async (file, purpose) => {
    const fd = new FormData()
    fd.append("file", file)
    fd.append("purpose", purpose)
    const up = await apiRequest("/files", { method: "POST", body: fd })
    return (up?.data ?? up)?.id || ""
  }

  const handleSendComment = async () => {
    if (!activeId) { Toast("Select a task or lead first."); return }
    if (!cmtText.trim() && !attachFiles.length && !voiceFile) {
      Toast("Write a comment, attach a file, or record a voice note.")
      return
    }
    setSendingCmt(true)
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
          entityId: activeId,
          ...(cmtText.trim() ? { text: cmtText.trim() } : {}),
          internal: Boolean(cmtInternal),
          ...(replyToId ? { parentCommentId: replyToId } : {}),
          ...(mentionedIds.length ? { mentionedUserIds: mentionedIds } : {}),
          ...(attachmentIds.length ? { attachmentIds } : {}),
          ...(voiceFileId ? { voiceFileId } : {}),
        },
      })
      setCmtText("")
      setReplyToId("")
      setMentionedIds([])
      setAttachFiles([])
      setVoiceFile(null)
      Toast(replyToId ? "Reply posted." : "Comment posted.")
      await loadAll()
    } catch (err) {
      Toast(err?.payload?.error?.message || err?.message || "Could not post comment.")
    } finally {
      setSendingCmt(false)
    }
  }

  const handleTogglePin = async (cmt) => {
    try {
      await apiRequest(`/comments/${encodeURIComponent(cmt.id)}/pin`, {
        method: "PATCH",
        body: { pinned: !cmt.pinned, version: Number(cmt.version) || 1 },
      })
      Toast(cmt.pinned ? "Unpinned." : "Pinned.")
      await loadAll()
    } catch (err) {
      Toast(err?.payload?.error?.message || err?.message || "Could not update pin.")
    }
  }

  const handleToggleReaction = async (cmt, code = "like") => {
    const mine = (cmt.reactions || []).some((r) => r.code === code && (r.createdBy === user?.id || r.userId === user?.id))
    try {
      await apiRequest(`/comments/${encodeURIComponent(cmt.id)}/reactions${mine ? `/${encodeURIComponent(code)}` : ""}`, {
        method: mine ? "DELETE" : "POST",
        ...(mine ? {} : { body: { reactionCode: code } }),
      })
      await loadAll()
    } catch (err) {
      Toast(err?.payload?.error?.message || err?.message || "Could not update reaction.")
    }
  }

  const authorOf = (rec) =>
    empById.get(rec.ownerId)?.fullName ||
    empByUserId.get(rec.createdBy)?.fullName ||
    (rec.createdBy === user?.id ? user?.fullName : "") ||
    "Team member"

  const recipientNames = recipientIds.map((id) => empById.get(id)?.fullName || id).join(", ") || "No recipient selected"

  return (
    <div className={ui.className("reminders-comments-169", "wrap")} id={"view"} data-native-key="reminders-comments-169">
      <button
        className={ui.className("reminders-comments-170", "back")}
        data-back={"1"}
        type={"button"}
        data-native-key="reminders-comments-170"
        onClick={() => navigate(entityType === "leads" ? "/lead/follow-ups" : "/task")}
      >
        {entityType === "leads" ? "← Back to Lead Follow-ups" : "← Back to Tasks"}
      </button>

      {/* Hero with live record selector */}
      <div className={ui.className("reminders-comments-172", "hero")} data-native-key="reminders-comments-172">
        <div className={ui.className("reminders-comments-173", "hico")}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="m8 12 3 3 5-6" />
          </svg>
        </div>
        <div style={{ flex: 1, minWidth: 260 }}>
          <h1>{loading && !activeRecord ? "Loading…" : activeTitle}</h1>
          <div className="meta">
            <span>{activeRecord?.code || (entityType === "leads" ? "Lead" : "Task")}</span>
            {activeRecord?.dueDate || activeRecord?.followUpDate ? (
              <span>Due {String(activeRecord.dueDate || activeRecord.followUpDate).slice(0, 10)}</span>
            ) : null}
            {activeRecord?.status ? <span>Status: {activeRecord.status}</span> : null}
          </div>
        </div>
        <div className="r" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <select
            className="sel"
            aria-label="Record type"
            value={entityType}
            onChange={(e) => {
              const nextType = e.target.value
              setEntityType(nextType)
              const list = nextType === "leads" ? leads : tasks
              setEntityId(list[0]?.id || "")
            }}
          >
            <option value="tasks">Tasks ({tasks.length})</option>
            <option value="leads">Leads ({leads.length})</option>
          </select>
          <select
            className="sel"
            aria-label="Select record"
            style={{ maxWidth: 260 }}
            value={activeId}
            onChange={(e) => setEntityId(e.target.value)}
          >
            {(entityType === "leads" ? leads : tasks).map((r) => (
              <option key={r.id} value={r.id}>
                {entityType === "leads" ? (r.companyName || r.code || r.id) : (r.title || r.code || r.id)}
              </option>
            ))}
          </select>
          {activeId && (
            <button
              type="button"
              className="btn"
              onClick={() => navigate(entityType === "leads" ? `/lead/${encodeURIComponent(activeId)}` : `/task/${encodeURIComponent(activeId)}`)}
            >
              Open record
            </button>
          )}
        </div>
      </div>

      <div className={ui.className("reminders-comments-214", "cols2")} data-native-key="reminders-comments-214">
        <div>
          {/* CR-29: Send a reminder */}
          <div className="remc" data-native-key="reminders-comments-217">
            <div className="rh">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F4A3A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" />
              </svg>
              <b>Send a reminder</b>
              <span className="sub">about &ldquo;{activeTitle}&rdquo;</span>
            </div>

            <div className="rrow">
              <label>To</label>
              <div className="wr">
                {recipientIds.map((rid) => {
                  const emp = empById.get(rid)
                  const label = emp?.fullName || rid
                  return (
                    <span className="pch" key={rid}>
                      <span className="avt" style={{ background: "#3B82F6", width: 20, height: 20, fontSize: 8 }}>{initialsOf(label)}</span>
                      {label}
                      <b role="button" tabIndex={0} onClick={() => setRecipientIds((prev) => prev.filter((x) => x !== rid))}>×</b>
                    </span>
                  )
                })}
                <select
                  className="sel"
                  value=""
                  onChange={(e) => {
                    const id = e.target.value
                    if (id && !recipientIds.includes(id)) setRecipientIds((prev) => [...prev, id])
                  }}
                >
                  <option value="">+ Add recipient…</option>
                  {employees.filter((e) => !recipientIds.includes(e.id)).map((e) => (
                    <option key={e.id} value={e.id}>{e.fullName}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rrow">
              <label>Send on</label>
              <div className="wr">
                {[
                  ["App", "App notification"],
                  ["Email", "Email"],
                  ["WhatsApp", "WhatsApp"],
                ].map(([ch, label]) => (
                  <button
                    key={ch}
                    type="button"
                    className={channels.includes(ch) ? "tgl on" : "tgl"}
                    onClick={() => toggleChannel(ch)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rrow">
              <label>Message</label>
              <textarea
                className="inp"
                rows={3}
                value={remMessage}
                onChange={(e) => setRemMessage(e.target.value)}
                placeholder="Write the reminder message…"
              />
            </div>

            <div className="rrow">
              <label>When</label>
              <div className="wr" style={{ flexWrap: "wrap", gap: 6 }}>
                <button type="button" className={scheduleType === "now" ? "tgl on" : "tgl"} onClick={() => setScheduleType("now")}>Send now</button>
                <button type="button" className={scheduleType === "once" ? "tgl on" : "tgl"} onClick={() => setScheduleType("once")}>Schedule</button>
                <button type="button" className={scheduleType === "daily" ? "tgl on" : "tgl"} onClick={() => setScheduleType("daily")}>Every day until done</button>
              </div>
            </div>

            {scheduleType === "once" && (
              <div className="rrow">
                <label>Date &amp; time</label>
                <input className="inp" type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} />
              </div>
            )}
            {scheduleType === "daily" && (
              <div className="rrow">
                <label>Daily at / until</label>
                <div className="wr" style={{ gap: 8 }}>
                  <input className="inp" type="time" value={repeatTime} onChange={(e) => setRepeatTime(e.target.value)} />
                  <input className="inp" type="date" value={repeatUntil} onChange={(e) => setRepeatUntil(e.target.value)} />
                </div>
              </div>
            )}

            <div className="rprev">
              ✓ {recipientNames} will get this on {channels.join(", ") || "—"} {scheduleType === "now" ? "now" : scheduleType === "once" ? (scheduledAt ? `at ${scheduledAt}` : "on selected time") : `daily at ${repeatTime} until ${repeatUntil || "—"}`}.
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="btn pri" disabled={sendingRem || !activeId} onClick={handleSendReminder}>
                {sendingRem ? "Sending…" : "Send reminder"}
              </button>
              <button type="button" className="btn" onClick={() => setRemMessage("")}>Clear</button>
            </div>
          </div>

          {/* CR-30: Next-generation comments thread */}
          <div className="panel" style={{ padding: "16px 18px" }} id="tth">
            <div className="thd">
              <h3>
                Comments <span className="cn">{recordComments.length}</span>
              </h3>
              <div className="seg sm">
                <button type="button" className={cmtFilter === "all" ? "on" : ""} onClick={() => setCmtFilter("all")}>All</button>
                <button type="button" className={cmtFilter === "c" ? "on" : ""} onClick={() => setCmtFilter("c")}>Comments</button>
                <button type="button" className={cmtFilter === "s" ? "on" : ""} onClick={() => setCmtFilter("s")}>Internal</button>
              </div>
            </div>

            {pinnedComments.map((pc) => (
              <div className="pinned" key={`pin-${pc.id}`}>
                <div className="pl">Pinned</div>
                <div style={{ fontSize: 12.5 }}><b>{authorOf(pc)}:</b> {pc.text || "(attachment)"}</div>
              </div>
            ))}

            {topComments.length === 0 ? (
              <div className="muted" style={{ padding: "14px 0", fontSize: 12.5 }}>
                No comments on this record yet. Write a comment below — type @ to mention someone.
              </div>
            ) : (
              topComments.map((cmt) => {
                const replies = recordComments.filter((r) => r.parentCommentId === cmt.id)
                const likeCount = (cmt.reactions || []).filter((r) => r.code === "like").length
                const likedByMe = (cmt.reactions || []).some((r) => r.code === "like" && (r.createdBy === user?.id || r.userId === user?.id))
                return (
                  <div className={cmt.internal ? "cmt intc" : "cmt"} key={cmt.id} style={{ marginBottom: 10 }}>
                    <span className="avt" style={{ background: "#3B82F6", width: 32, height: 32, fontSize: 11 }}>{initialsOf(authorOf(cmt))}</span>
                    <div style={{ flex: 1 }}>
                      <div className="who">
                        <b>{authorOf(cmt)}</b>
                        {cmt.internal && <span className="role Member">Internal note</span>}
                        <small className="muted">{fmtWhen(cmt.createdAt)}</small>
                      </div>
                      {cmt.text && <div className="body" style={{ marginTop: 4 }}>{cmt.text}</div>}
                      {Array.isArray(cmt.attachmentIds) && cmt.attachmentIds.length > 0 && (
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
                          {cmt.attachmentIds.map((fid, i) => (
                            <a key={fid} className="btn sm" href={buildApiUrl(`/files/${encodeURIComponent(fid)}/download`)} target="_blank" rel="noopener noreferrer">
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
                      <div style={{ display: "flex", gap: 8, marginTop: 6, fontSize: 11.5 }}>
                        <button type="button" className="btn sm" onClick={() => handleToggleReaction(cmt, "like")}>
                          {likedByMe ? "👍 Liked" : "👍 Like"}{likeCount ? ` (${likeCount})` : ""}
                        </button>
                        <button type="button" className="btn sm" onClick={() => setReplyToId(cmt.id)}>Reply</button>
                        <button type="button" className="btn sm" onClick={() => handleTogglePin(cmt)}>{cmt.pinned ? "Unpin" : "Pin"}</button>
                      </div>
                      {replies.length > 0 && (
                        <div style={{ marginTop: 8, paddingLeft: 14, borderLeft: "2px solid var(--border)", display: "grid", gap: 6 }}>
                          {replies.map((rep) => (
                            <div key={rep.id} style={{ fontSize: 12.5 }}>
                              <b>{authorOf(rep)}</b> <small className="muted">{fmtWhen(rep.createdAt)}</small>
                              <div>{rep.text}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })
            )}

            {/* Composer */}
            <div className="comp" style={{ marginTop: 12 }}>
              {replyToId && (
                <div style={{ fontSize: 11.5, marginBottom: 6, display: "flex", justifyContent: "space-between" }}>
                  <span className="muted">Replying to comment…</span>
                  <button type="button" className="btn sm" onClick={() => setReplyToId("")}>Cancel reply</button>
                </div>
              )}
              {mentionOpen && (
                <div className="mdrop" style={{ display: "block", marginBottom: 6 }}>
                  {employees.slice(0, 8).map((emp) => (
                    <button
                      key={emp.id}
                      type="button"
                      className="btn sm"
                      style={{ margin: 2 }}
                      onClick={() => {
                        setCmtText((prev) => `${prev}${prev && !prev.endsWith(" ") ? " " : ""}@${emp.fullName} `)
                        if (!mentionedIds.includes(emp.id)) setMentionedIds((prev) => [...prev, emp.id])
                        setMentionOpen(false)
                      }}
                    >
                      @{emp.fullName}
                    </button>
                  ))}
                </div>
              )}
              <textarea
                placeholder="Write a comment… click @ to mention someone"
                value={cmtText}
                onChange={(e) => {
                  const val = e.target.value
                  setCmtText(val)
                  if (val.endsWith("@")) setMentionOpen(true)
                }}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                    e.preventDefault()
                    void handleSendComment()
                  }
                }}
              />
              {(attachFiles.length > 0 || voiceFile) && (
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", padding: "4px 8px", fontSize: 11.5 }}>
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
                <button type="button" className="i" title="Bold" onClick={() => setCmtText((t) => `${t}**bold**`)}>B</button>
                <button type="button" className="i" title="Italic" style={{ fontStyle: "italic" }} onClick={() => setCmtText((t) => `${t}_italic_`)}>I</button>
                <button type="button" className="i" title="Mention someone" onClick={() => setMentionOpen((v) => !v)}>@</button>
                <button type="button" className="i" title="Attach file or photo" onClick={() => fileInputRef.current?.click()}>📎</button>
                <button type="button" className="i" title={recording ? "Stop recording" : "Record voice note"} onClick={toggleVoiceRecording}>
                  {recording ? "■" : "🎙"}
                </button>
                <span className="sp" />
                {isStaffManager && (
                  <label className="intt" title="Only managers and admins can see internal notes">
                    <input type="checkbox" checked={cmtInternal} onChange={(e) => setCmtInternal(e.target.checked)} />
                    Internal note
                  </label>
                )}
                <span className="hint">Ctrl + Enter to send</span>
                <button type="button" className="btn pri sm" disabled={sendingCmt || !activeId} onClick={handleSendComment}>
                  {sendingCmt ? "Sending…" : "Send"}
                </button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                hidden
                accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.xlsx,.csv"
                onChange={(e) => {
                  const picked = Array.from(e.target.files || [])
                  if (picked.length) setAttachFiles((prev) => [...prev, ...picked].slice(0, 6))
                  e.target.value = ""
                }}
              />
            </div>
          </div>
        </div>

        {/* Right sidebar: Reminders sent */}
        <aside>
          <div className="panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <h3 style={{ margin: 0 }}>Reminders sent ({recordReminders.length})</h3>
              <button type="button" className="btn sm" onClick={() => setShowAllReminders((v) => !v)}>
                {showAllReminders ? "This record" : "Show all"}
              </button>
            </div>
            <div id="trh" style={{ marginTop: 10 }}>
              <div className="hist">
                {recordReminders.length === 0 ? (
                  <div className="muted" style={{ fontSize: 12.5 }}>No reminders sent yet.</div>
                ) : (
                  recordReminders.map((rem) => {
                    const toNames = (rem.recipientIds || []).map((id) => empById.get(id)?.fullName || id).join(", ")
                    const canCancel = ["queued", "scheduled"].includes(String(rem.status || "").toLowerCase())
                    return (
                      <div className="hi" key={rem.id}>
                        <span className="bi">🔔</span>
                        <div style={{ flex: 1 }}>
                          <b>{authorOf(rem)}</b> → {toNames || "Team"}
                          <small>
                            {fmtWhen(rem.scheduledAt || rem.createdAt)} ·{" "}
                            {(rem.channels || []).map((c) => (
                              <span key={c} className={`chn ${c}`} style={{ marginRight: 4 }}>{c}</span>
                            ))}
                            · {rem.status || "queued"}
                          </small>
                          <small style={{ color: "#444", fontStyle: "italic", display: "block" }}>
                            &ldquo;{rem.message}&rdquo;
                          </small>
                          {canCancel && (
                            <button type="button" className="btn sm" style={{ marginTop: 4 }} onClick={() => handleCancelReminder(rem)}>
                              Cancel reminder
                            </button>
                          )}
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          </div>
          <div className="panel">
            <h3>Audit trail</h3>
            <div className="note">
              Comments, reminders and status changes are recorded automatically in System Activity.
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default function RemindersCommentsScreen({ ui, shell = false }) {
  if (shell) return <RemindersCommentsWorkspace ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="reminders-comments">
      <Side ui={ui} />
      {ui.text("reminders-comments-137", "\n")}
      <Main ui={ui} />
      {ui.text("reminders-comments-577", "\n")}
      <div
        className={ui.className("reminders-comments-578", "toast")}
        id={"toast"}
        data-native-key="reminders-comments-578"
      ></div>
      {ui.text("reminders-comments-579", "\n\n\n\n")}
    </div>
  )
}

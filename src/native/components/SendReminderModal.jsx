import { useEffect, useMemo, useState } from "react"
import { apiRequest } from "../../lib/api"
import { invalidateApiCache } from "../../lib/apiCache"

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

function labelFor(item, entityType) {
  if (!item) return "record"
  if (entityType === "leads") return item.companyName || item.code || item.id
  return item.title || item.code || item.id
}

export default function SendReminderModal({
  open,
  onClose,
  entityType = "tasks",
  items = [],
  employees: propEmployees,
  user,
  onSent,
  notify,
  inline = false,
}) {
  const isManagerOrAdmin = ["admin", "manager"].includes(String(user?.roleCode || "").toLowerCase())
  const [loadedEmployees, setLoadedEmployees] = useState([])
  const [recipientIds, setRecipientIds] = useState([])
  const [useRecordRecipients, setUseRecordRecipients] = useState(false)
  const [channels, setChannels] = useState(["App"])
  const [message, setMessage] = useState("")
  const [scheduleType, setScheduleType] = useState("now")
  const [scheduledAt, setScheduledAt] = useState("")
  const [repeatTime, setRepeatTime] = useState("09:30")
  const [repeatUntil, setRepeatUntil] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  const employees = useMemo(() => {
    const src = Array.isArray(propEmployees) && propEmployees.length ? propEmployees : loadedEmployees
    return src.filter((e) => e && e.active !== false)
  }, [propEmployees, loadedEmployees])

  const empById = useMemo(() => new Map(employees.map((e) => [String(e.id), e])), [employees])

  useEffect(() => {
    if (!open) return
    if (Array.isArray(propEmployees) && propEmployees.length) return
    let active = true
    apiRequest("/employees?page=1&pageSize=200")
      .then((res) => { if (active) setLoadedEmployees(unwrapList(res)) })
      .catch(() => {})
    return () => { active = false }
  }, [open, propEmployees])

  useEffect(() => {
    if (!open || !items.length) return
    setError("")
    const collected = new Set()
    for (const item of items) {
      if (entityType === "leads") {
        if (item.ownerId) collected.add(String(item.ownerId))
      } else {
        const list = Array.isArray(item.assigneeIds) && item.assigneeIds.length ? item.assigneeIds : [item.ownerId].filter(Boolean)
        for (const id of list) collected.add(String(id))
      }
    }
    const defaultIds = [...collected]
    setRecipientIds(defaultIds)
    setUseRecordRecipients(items.length > 1)
    if (items.length === 1) {
      const item = items[0]
      const due = String(item.dueDate || item.followUpDate || "").slice(0, 10)
      setMessage(`Reminder about "${labelFor(item, entityType)}"${due ? ` (due ${due})` : ""}. Please update the status in Grid.`)
    } else {
      setMessage(`Reminder to update your assigned ${entityType === "leads" ? "leads" : "tasks"} in Grid.`)
    }
    const tomorrow = new Date(Date.now() + 86400000 * 7).toISOString().slice(0, 10)
    setRepeatUntil((prev) => prev || tomorrow)
  }, [open, items, entityType])

  if (!open) return null

  const toggleChannel = (ch) => {
    setChannels((prev) => (prev.includes(ch) ? prev.filter((x) => x !== ch) : [...prev, ch]))
  }

  const handleSubmit = async (e) => {
    e?.preventDefault?.()
    if (!isManagerOrAdmin) { setError("Only managers and admins can send reminders."); return }
    if (!items.length) { setError("No record selected."); return }
    if (!channels.length) { setError("Select at least one channel (App, Email or WhatsApp)."); return }
    if (!useRecordRecipients && !recipientIds.length) { setError("Select at least one recipient."); return }
    if (!message.trim()) { setError("Write a reminder message."); return }
    if (scheduleType === "once" && !scheduledAt) { setError("Pick a date and time."); return }
    if (scheduleType === "daily" && (!repeatTime || !repeatUntil)) { setError("Pick a daily time and end date."); return }

    setSubmitting(true)
    setError("")
    let okCount = 0
    const failures = []
    for (const item of items) {
      const itemRecipients = useRecordRecipients
        ? (entityType === "leads"
            ? [item.ownerId].filter(Boolean).map(String)
            : (Array.isArray(item.assigneeIds) && item.assigneeIds.length ? item.assigneeIds : [item.ownerId].filter(Boolean)).map(String))
        : recipientIds
      const finalRecipients = itemRecipients.length ? [...new Set(itemRecipients)] : recipientIds
      if (!finalRecipients.length) {
        failures.push(`${labelFor(item, entityType)}: no recipient`)
        continue
      }
      try {
        await apiRequest("/reminders", {
          method: "POST",
          body: {
            entityType,
            entityId: item.id,
            recipientIds: finalRecipients,
            channels,
            message: message.trim(),
            scheduleType,
            ...(scheduleType === "once" ? { scheduledAt: new Date(scheduledAt).toISOString() } : {}),
            ...(scheduleType === "daily" ? { repeatTime, repeatUntil } : {}),
          },
        })
        okCount += 1
      } catch (err) {
        failures.push(`${labelFor(item, entityType)}: ${err?.payload?.error?.message || err?.message || "failed"}`)
      }
    }
    setSubmitting(false)
    if (okCount > 0) {
      invalidateApiCache(["/today", "/tasks", "/leads", "/follow-ups", "/reminders"])
      const verb = scheduleType === "now" ? "sent" : "scheduled"
      notify?.(
        items.length === 1
          ? `Reminder ${verb} on ${channels.join(", ")}.`
          : `${okCount} of ${items.length} reminders ${verb}.`
      )
      await onSent?.()
      if (!failures.length) { onClose?.(); return }
    }
    if (failures.length) setError(failures.slice(0, 3).join(" · "))
  }

  const recipientPreview = useRecordRecipients
    ? `Each ${entityType === "leads" ? "lead's owner" : "task's assignees"}`
    : (recipientIds.map((id) => empById.get(id)?.fullName || id).join(", ") || "No recipient selected")

  const composerCard = (
    <div
      className="remc"
      role={inline ? "region" : "dialog"}
      aria-modal={inline ? undefined : "true"}
      aria-label="Send a reminder"
      style={inline ? {
        width: "100%", background: "#fff", border: "1px solid #d5e2dc", borderRadius: 12,
        padding: "16px 20px", marginBottom: 14, boxShadow: "0 4px 16px rgba(15,74,58,0.06)",
      } : {
        width: "100%", maxWidth: 540, background: "#fff", borderRadius: 14, padding: "20px 22px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.22)", maxHeight: "90vh", overflowY: "auto",
      }}
    >
      <div className="rh" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F4A3A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" />
        </svg>
        <b style={{ fontSize: 14 }}>
          {items.length > 1 ? `Send reminder (${items.length} selected)` : "Send a reminder"}
        </b>
        <span className="sub" style={{ marginLeft: 2, fontSize: 12.5, color: "#666", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {items.length === 1 ? `about "${labelFor(items[0], entityType)}"` : `${items.length} ${entityType === "leads" ? "leads" : "tasks"}`}
        </span>
        {!inline && (
          <button
            type="button"
            className="btn sm"
            style={{ marginLeft: "auto" }}
            disabled={submitting}
            onClick={() => onClose?.()}
            aria-label="Close"
          >
            ✕
          </button>
        )}
      </div>

      {!isManagerOrAdmin ? (
        <div className="note">Only managers and admins can send reminders.</div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          {items.length > 1 && (
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 }}>
              <input
                type="checkbox"
                checked={useRecordRecipients}
                onChange={(e) => setUseRecordRecipients(e.target.checked)}
              />
              Send each reminder to that {entityType === "leads" ? "lead's own owner" : "task's own assignees"}
            </label>
          )}

          {!useRecordRecipients && (
            <div className="rrow">
              <label>To</label>
              <div className="wr" style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                {recipientIds.map((rid) => {
                  const label = empById.get(rid)?.fullName || rid
                  return (
                    <span className="pch" key={rid}>
                      <span className="avt" style={{ background: "#0F4A3A", width: 20, height: 20, fontSize: 8 }}>{initialsOf(label)}</span>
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
                  <option value="">+ Add person…</option>
                  {employees.filter((e) => !recipientIds.includes(String(e.id))).map((e) => (
                    <option key={e.id} value={String(e.id)}>{e.fullName}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="rrow">
            <label>Send on</label>
            <div className="wr" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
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
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write the reminder message…"
            />
          </div>

          <div className="rrow">
            <label>When</label>
            <div className="wr" style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <button type="button" className={scheduleType === "now" ? "tgl on" : "tgl"} onClick={() => setScheduleType("now")}>Send now</button>
              <button type="button" className={scheduleType === "once" ? "tgl on" : "tgl"} onClick={() => setScheduleType("once")}>Schedule</button>
              <button type="button" className={scheduleType === "daily" ? "tgl on" : "tgl"} onClick={() => setScheduleType("daily")}>Every day until task is done</button>
            </div>
          </div>

          {scheduleType === "once" && (
            <div className="rrow">
              <label>Date &amp; time</label>
              <input className="inp" type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} required />
            </div>
          )}
          {scheduleType === "daily" && (
            <div className="rrow">
              <label>Daily at / until</label>
              <div className="wr" style={{ display: "flex", gap: 8 }}>
                <input className="inp" type="time" value={repeatTime} onChange={(e) => setRepeatTime(e.target.value)} required />
                <input className="inp" type="date" value={repeatUntil} onChange={(e) => setRepeatUntil(e.target.value)} required />
              </div>
            </div>
          )}

          <div className="rprev" style={{ fontSize: 12 }}>
            ✓ {recipientPreview} will get this on {channels.join(", ") || "—"}{" "}
            {scheduleType === "now" ? "now" : scheduleType === "once" ? (scheduledAt ? `at ${scheduledAt}` : "at selected time") : `daily at ${repeatTime} until ${repeatUntil || "—"}`}.
          </div>

          {error && <div className="grid-login-error" role="alert" style={{ fontSize: 12 }}>{error}</div>}

          <div style={{ display: "flex", gap: 8, justifyContent: inline ? "flex-start" : "flex-end" }}>
            <button type="submit" className="btn pri" disabled={submitting}>
              {submitting ? "Sending…" : scheduleType === "now" ? "SEND REMINDER" : "Schedule reminder"}
            </button>
            <button type="button" className="btn" disabled={submitting} onClick={() => onClose?.()}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  )

  if (inline) return composerCard

  return (
    <div
      className="modal-backdrop"
      style={{
        position: "fixed", inset: 0, background: "rgba(17,24,22,0.45)", zIndex: 1200,
        display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
      }}
      onClick={(e) => { if (e.target === e.currentTarget && !submitting) onClose?.() }}
    >
      {composerCard}
    </div>
  )
}

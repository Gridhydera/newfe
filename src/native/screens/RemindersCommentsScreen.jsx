import { useCallback, useEffect, useMemo, useState } from "react"
import { useRouter } from "next/router"
import { apiRequest } from "../../lib/api"
import { useNative } from "../NativeContext"
import NextGenCommentBox from "../components/NextGenCommentBox"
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
  const [leaves, setLeaves] = useState([])
  const [employees, setEmployees] = useState([])
  const [reminders, setReminders] = useState([])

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

  const unwrapList = (res) => {
    const v = res?.data ?? res
    return Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : []
  }

  const loadAll = useCallback(async () => {
    setLoading(true)
    try {
      const [tRes, lRes, lvRes, eRes, rRes] = await Promise.all([
        apiRequest("/tasks?page=1&pageSize=200").catch(() => null),
        apiRequest("/leads?page=1&pageSize=200").catch(() => null),
        apiRequest("/leave/requests?page=1&pageSize=200").catch(() => null),
        apiRequest("/employees?page=1&pageSize=200").catch(() => null),
        apiRequest("/reminders?page=1&pageSize=200").catch(() => null),
      ])
      const tList = tRes ? unwrapList(tRes) : []
      const lList = lRes ? unwrapList(lRes) : []
      const lvList = lvRes ? unwrapList(lvRes) : []
      const eList = eRes ? unwrapList(eRes) : []
      setTasks(tList)
      setLeads(lList)
      setLeaves(lvList)
      setEmployees(eList)
      setReminders(rRes ? unwrapList(rRes) : [])

      const qTask = typeof router.query?.taskId === "string" ? router.query.taskId : ""
      const qLead = typeof router.query?.leadId === "string" ? router.query.leadId : ""
      const qLeave = typeof router.query?.leaveId === "string" ? router.query.leaveId : ""
      if (qLead && lList.some((l) => l.id === qLead)) {
        setEntityType("leads")
        setEntityId(qLead)
      } else if (qLeave && lvList.some((lv) => lv.id === qLeave)) {
        setEntityType("leave-requests")
        setEntityId(qLeave)
      } else if (qTask && tList.some((t) => t.id === qTask)) {
        setEntityType("tasks")
        setEntityId(qTask)
      } else if (!entityId) {
        if (tList[0]?.id) { setEntityType("tasks"); setEntityId(tList[0].id) }
        else if (lList[0]?.id) { setEntityType("leads"); setEntityId(lList[0].id) }
        else if (lvList[0]?.id) { setEntityType("leave-requests"); setEntityId(lvList[0].id) }
      }
    } finally {
      setLoading(false)
    }
  }, [router.query?.taskId, router.query?.leadId, router.query?.leaveId])

  useEffect(() => {
    void loadAll()
  }, [loadAll])

  const empById = useMemo(() => new Map(employees.map((e) => [String(e.id), e])), [employees])
  const empByUserId = useMemo(() => new Map(employees.filter((e) => e.userId).map((e) => [String(e.userId), e])), [employees])

  const activeList = entityType === "leads" ? leads : entityType === "leave-requests" ? leaves : tasks
  const activeRecord = useMemo(
    () => activeList.find((r) => r.id === entityId) || activeList[0] || null,
    [activeList, entityId]
  )
  const activeId = activeRecord?.id || ""

  const labelFor = useCallback((rec, type = entityType) => {
    if (!rec) return "Select a record"
    if (type === "leads") return rec.companyName || rec.code || rec.id
    if (type === "leave-requests") {
      const empName = empById.get(String(rec.employeeId))?.fullName || "Employee"
      return `${empName} · ${rec.fromDate || ""} ${rec.toDate && rec.toDate !== rec.fromDate ? `– ${rec.toDate}` : ""}`.trim()
    }
    return rec.title || rec.code || rec.id
  }, [entityType, empById])

  const activeTitle = labelFor(activeRecord)

  // Default recipients & message when record switches
  useEffect(() => {
    if (!activeRecord?.id) return
    const defaultIds = entityType === "leads"
      ? [activeRecord.ownerId].filter(Boolean).map(String)
      : entityType === "leave-requests"
        ? [activeRecord.employeeId].filter(Boolean).map(String)
        : (Array.isArray(activeRecord.assigneeIds) && activeRecord.assigneeIds.length ? activeRecord.assigneeIds : [activeRecord.ownerId].filter(Boolean)).map(String)
    setRecipientIds(defaultIds)
    const firstRecipient = empById.get(defaultIds[0])?.fullName?.split(" ")[0] || "team"
    const due = String(activeRecord.dueDate || activeRecord.followUpDate || activeRecord.fromDate || "").slice(0, 10)
    setRemMessage(`Hi ${firstRecipient}, a reminder about "${activeTitle}"${due ? ` (${due})` : ""}. Please review in Grid today.`)
  }, [activeRecord?.id, entityType])

  const recordReminders = useMemo(() => {
    const list = showAllReminders ? reminders : reminders.filter((r) => r.entityId === activeId)
    return [...list].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")))
  }, [reminders, activeId, showAllReminders])

  const toggleChannel = (ch) => {
    setChannels((prev) => (prev.includes(ch) ? prev.filter((x) => x !== ch) : [...prev, ch]))
  }

  const handleSendReminder = async () => {
    if (!isStaffManager) { Toast("Only managers and admins can send reminders."); return }
    if (!activeId) { Toast("Select a record first."); return }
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

  const authorOf = (rec) =>
    rec.createdByName ||
    empById.get(String(rec.ownerId || ""))?.fullName ||
    empByUserId.get(String(rec.createdBy || ""))?.fullName ||
    (String(rec.createdBy) === String(user?.id) ? user?.fullName : "") ||
    "Team member"

  const recipientNames = recipientIds.map((id) => empById.get(String(id))?.fullName || id).join(", ") || "No recipient selected"

  return (
    <div className={ui.className("reminders-comments-169", "wrap")} id={"view"} data-native-key="reminders-comments-169">
      <button
        className={ui.className("reminders-comments-170", "back")}
        data-back={"1"}
        type={"button"}
        data-native-key="reminders-comments-170"
        onClick={() => navigate(entityType === "leads" ? "/lead/follow-ups" : entityType === "leave-requests" ? "/leave" : "/task")}
      >
        {entityType === "leads" ? "← Back to Lead Follow-ups" : entityType === "leave-requests" ? "← Back to Leave" : "← Back to Tasks"}
      </button>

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
            <span>{activeRecord?.code || (entityType === "leads" ? "Lead" : entityType === "leave-requests" ? "Leave" : "Task")}</span>
            {activeRecord?.dueDate || activeRecord?.followUpDate || activeRecord?.fromDate ? (
              <span>{String(activeRecord.dueDate || activeRecord.followUpDate || activeRecord.fromDate).slice(0, 10)}</span>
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
              const list = nextType === "leads" ? leads : nextType === "leave-requests" ? leaves : tasks
              setEntityId(list[0]?.id || "")
            }}
          >
            <option value="tasks">Tasks ({tasks.length})</option>
            <option value="leads">Leads ({leads.length})</option>
            <option value="leave-requests">Leave ({leaves.length})</option>
          </select>
          <select
            className="sel"
            aria-label="Select record"
            style={{ maxWidth: 260 }}
            value={activeId}
            onChange={(e) => setEntityId(e.target.value)}
          >
            {activeList.map((r) => (
              <option key={r.id} value={r.id}>{labelFor(r)}</option>
            ))}
          </select>
          {activeId && (
            <button
              type="button"
              className="btn"
              onClick={() => navigate(entityType === "leads" ? `/lead/${encodeURIComponent(activeId)}` : entityType === "leave-requests" ? "/leave" : `/task/${encodeURIComponent(activeId)}`)}
            >
              Open record
            </button>
          )}
        </div>
      </div>

      <div className={ui.className("reminders-comments-214", "cols2")} data-native-key="reminders-comments-214">
        <div>
          {/* CR-29: Send a reminder (Admin/Manager only) */}
          {isStaffManager ? (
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
                    const label = empById.get(String(rid))?.fullName || rid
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
                    <option value="">+ Add recipient…</option>
                    {employees.filter((e) => e.active !== false && !recipientIds.includes(String(e.id))).map((e) => (
                      <option key={e.id} value={String(e.id)}>{e.fullName}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rrow">
                <label>Send on</label>
                <div className="wr">
                  {[
                    ["App", "App & Mobile push"],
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
                  {sendingRem ? "Sending…" : scheduleType === "now" ? "Send reminder" : "Schedule reminder"}
                </button>
                <button type="button" className="btn" onClick={() => setRemMessage("")}>Clear</button>
              </div>
            </div>
          ) : (
            <div className="panel" style={{ marginBottom: 14 }}>
              <div className="note">Only managers and admins can send reminders. You can comment and reply below.</div>
            </div>
          )}

          {/* CR-30: Shared next-generation comments box */}
          <NextGenCommentBox
            entityType={entityType}
            entityId={activeId}
            employees={employees}
            reminders={recordReminders.filter((r) => r.entityId === activeId)}
            user={user}
            notify={Toast}
            title="Comments"
          />
        </div>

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
                    const toNames = (rem.recipientIds || []).map((id) => empById.get(String(id))?.fullName || id).join(", ")
                    const canCancel = isStaffManager && ["queued", "scheduled"].includes(String(rem.status || "").toLowerCase())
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
              Comments, @mentions, reminders and status changes are recorded automatically in System Activity and pushed to registered mobile devices.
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

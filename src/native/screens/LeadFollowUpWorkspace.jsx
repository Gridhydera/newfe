import { useCallback, useEffect, useMemo, useState } from "react"
import Head from "next/head"
import { useRouter } from "next/router"
import { apiRequest } from "../../lib/api"
import { invalidateApiCache } from "../../lib/apiCache"
import { formatDateTime } from "../../lib/dateTime"
import { useNative } from "../NativeContext"
import NextGenCommentBox from "../components/NextGenCommentBox"
import SendReminderModal from "../components/SendReminderModal"

const unwrap = (res) => res?.data ?? res
const asList = (res) => {
  const v = unwrap(res)
  if (Array.isArray(v)) return v
  if (Array.isArray(v?.items)) return v.items
  if (Array.isArray(v?.data)) return v.data
  return []
}

const S = {
  page: {
    minHeight: "100dvh",
    background: "#FAF7F0",
    color: "#1F2421",
    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
    fontSize: 13,
    lineHeight: 1.5,
    padding: "20px 28px 44px",
  },
  wrap: {
    maxWidth: 1180,
    margin: "0 auto",
    display: "grid",
    gap: 16,
  },
  backBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: 0,
    border: 0,
    background: "transparent",
    color: "#0F4A3A",
    fontSize: 12.5,
    fontWeight: 600,
    cursor: "pointer",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    flexWrap: "wrap",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 999,
    background: "#E2EFE8",
    color: "#0F4A3A",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 16,
    flexShrink: 0,
    border: "1px solid #C8DFD3",
  },
  title: {
    margin: 0,
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontSize: 28,
    fontWeight: 600,
    color: "#0F4A3A",
    lineHeight: 1.15,
    letterSpacing: "-0.01em",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.85fr) minmax(290px, 1fr)",
    gap: 16,
    alignItems: "start",
  },
  card: {
    background: "#FFFFFF",
    border: "1px solid #E6E0D0",
    borderRadius: 14,
    boxShadow: "0 2px 10px rgba(15, 74, 58, 0.04)",
    padding: "16px 20px",
    display: "grid",
    gap: 12,
  },
  cardHead: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  cardLabel: {
    margin: 0,
    fontSize: 11.5,
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#0F4A3A",
  },
  kvRow: {
    display: "grid",
    gridTemplateColumns: "145px minmax(0, 1fr)",
    gap: 10,
    padding: "8px 0",
    borderBottom: "1px solid #F2EDE2",
    alignItems: "center",
  },
  kvKey: {
    fontSize: 12.5,
    color: "#6E7470",
  },
  kvVal: {
    fontSize: 13,
    fontWeight: 600,
    color: "#1F2421",
    minWidth: 0,
    wordBreak: "break-word",
  },
  select: {
    padding: "7px 10px",
    borderRadius: 8,
    border: "1px solid #D9D1BE",
    background: "#FFFFFF",
    color: "#1F2421",
    fontSize: 12.5,
    fontFamily: "inherit",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #D9D1BE",
    background: "#FFFDF9",
    color: "#1F2421",
    fontSize: 12.5,
    fontFamily: "inherit",
  },
  btnPrimary: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: "8px 14px",
    borderRadius: 8,
    border: "1px solid #0F4A3A",
    background: "#0F4A3A",
    color: "#FFFFFF",
    fontSize: 12.5,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
  },
  btnGhost: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    padding: "6px 11px",
    borderRadius: 8,
    border: "1px solid #D9D1BE",
    background: "#FFFFFF",
    color: "#1F2421",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
  },
}

const PRI_BADGE = {
  High: { background: "#FFF3DC", color: "#9A6700", border: "1px solid #EBD09B" },
  Urgent: { background: "#FEECE9", color: "#A93226", border: "1px solid #F2C7C1" },
  Medium: { background: "#EBF3FA", color: "#2D5D9F", border: "1px solid #C8DDF2" },
  Low: { background: "#F3F1EC", color: "#5C635E", border: "1px solid #E0DAD0" },
}

function initialsOf(name) {
  const parts = String(name || "L").trim().split(/\s+/).filter(Boolean)
  return (parts.length === 1 ? parts[0].slice(0, 2) : parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function LeadFollowUpWorkspace() {
  const router = useRouter()
  const { user, Toast } = useNative()
  const leadId = router?.query?.leadId ? String(router.query.leadId) : ""
  const fromToday = router?.query?.from === "today" || String(router?.asPath || "").includes("from=today")
  const isManagerOrAdmin = ["admin", "manager"].includes(String(user?.roleCode || "").toLowerCase())

  const [lead, setLead] = useState(null)
  const [tasks, setTasks] = useState([])
  const [followUps, setFollowUps] = useState([])
  const [reminders, setReminders] = useState([])
  const [employees, setEmployees] = useState([])
  const [stages, setStages] = useState([])
  const [fuels, setFuels] = useState([])
  const [units, setUnits] = useState([])
  const [outcomes, setOutcomes] = useState([])
  const [nextSteps, setNextSteps] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [statusMsg, setStatusMsg] = useState("")
  const [reminderOpen, setReminderOpen] = useState(false)

  // Follow-up form state
  const [nextDate, setNextDate] = useState("")
  const [savingDate, setSavingDate] = useState(false)
  const [stageSaving, setStageSaving] = useState(false)
  const [outcomeId, setOutcomeId] = useState("")
  const [nextStepTypeId, setNextStepTypeId] = useState("")
  const [logDate, setLogDate] = useState("")
  const [logNotes, setLogNotes] = useState("")
  const [logging, setLogging] = useState(false)

  const notify = useCallback((msg) => {
    setStatusMsg(msg)
    Toast?.(msg)
    if (typeof window !== "undefined") {
      clearTimeout(window.__gridFuToast)
      window.__gridFuToast = setTimeout(() => setStatusMsg(""), 3200)
    }
  }, [Toast])

  const loadAll = useCallback(async () => {
    if (!leadId) return
    setLoading(true)
    setError("")
    try {
      const [leadRes, tasksRes, fuRes, remRes, empRes, stageRes, fuelRes, unitRes, outcomeRes, nextStepRes] = await Promise.all([
        apiRequest(`/leads/${encodeURIComponent(leadId)}`),
        apiRequest(`/leads/${encodeURIComponent(leadId)}/tasks?page=1&pageSize=100`).catch(() => null),
        apiRequest(`/leads/${encodeURIComponent(leadId)}/follow-ups?page=1&pageSize=100`).catch(() => null),
        apiRequest(`/reminders?entityType=leads&entityId=${encodeURIComponent(leadId)}&page=1&pageSize=100`).catch(() => null),
        apiRequest("/employees?page=1&pageSize=200").catch(() => null),
        apiRequest("/masters/lead-stages?page=1&pageSize=100").catch(() => null),
        apiRequest("/masters/fuels?page=1&pageSize=100").catch(() => null),
        apiRequest("/masters/units?page=1&pageSize=100").catch(() => null),
        apiRequest("/masters/visit-outcomes?page=1&pageSize=100").catch(() => null),
        apiRequest("/masters/next-step-types?page=1&pageSize=100").catch(() => null),
      ])
      const loadedLead = unwrap(leadRes)
      setLead(loadedLead)
      setNextDate(loadedLead?.followUpDate ? String(loadedLead.followUpDate).slice(0, 10) : "")
      setLogDate(loadedLead?.followUpDate ? String(loadedLead.followUpDate).slice(0, 10) : "")
      setTasks(tasksRes ? asList(tasksRes) : [])
      setFollowUps(fuRes ? asList(fuRes) : [])
      setReminders(remRes ? asList(remRes) : [])
      setEmployees(empRes ? asList(empRes) : [])
      setStages(stageRes ? asList(stageRes) : [])
      setFuels(fuelRes ? asList(fuelRes) : [])
      setUnits(unitRes ? asList(unitRes) : [])
      const loadedOutcomes = outcomeRes ? asList(outcomeRes).filter((o) => o.active !== false) : []
      setOutcomes(loadedOutcomes)
      setOutcomeId((prev) => prev || loadedOutcomes[0]?.id || "")
      setNextSteps(nextStepRes ? asList(nextStepRes).filter((n) => n.active !== false) : [])
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || "Could not load this lead follow-up workspace.")
    } finally {
      setLoading(false)
    }
  }, [leadId])

  useEffect(() => { loadAll() }, [loadAll])

  const owner = useMemo(() => {
    if (!lead?.ownerId) return null
    return employees.find((e) => e.id === lead.ownerId || e.userId === lead.ownerId) || null
  }, [lead?.ownerId, employees])

  const stageObj = useMemo(() => stages.find((s) => s.id === lead?.stageId) || null, [stages, lead?.stageId])
  const fuelObj = useMemo(() => fuels.find((f) => f.id === lead?.fuelId) || null, [fuels, lead?.fuelId])
  const unitLabel = useMemo(() => {
    const u = units.find((x) => x.id === lead?.monthlyUnitId || x.id === lead?.dailyUnitId)
    return u?.code || u?.name || ""
  }, [units, lead?.monthlyUnitId, lead?.dailyUnitId])

  const openTasks = useMemo(() => tasks.filter((t) => t.status !== "done" && !t.completedAt && !t.deletedAt), [tasks])

  const empName = (id) => employees.find((e) => e.id === id || e.userId === id)?.fullName || ""
  const outcomeName = (id) => outcomes.find((o) => o.id === id)?.name || "Follow-up"
  const nextStepName = (id) => nextSteps.find((n) => n.id === id)?.name || ""

  const handleStageChange = async (newStageId) => {
    if (!lead?.id || !newStageId || newStageId === lead.stageId) return
    setStageSaving(true)
    setError("")
    try {
      await apiRequest(`/leads/${encodeURIComponent(lead.id)}/stage`, {
        method: "PATCH",
        body: { stageId: newStageId, version: Number(lead.version ?? 1) },
      })
      invalidateApiCache(["/leads", "/tasks", "/follow-ups", "/today", "/dashboard"])
      notify("Stage updated")
      await loadAll()
    } catch (cause) {
      const msg = cause?.payload?.error?.message || cause?.message || "Could not update stage."
      setError(msg)
      notify(msg)
    } finally {
      setStageSaving(false)
    }
  }

  const handleSaveFollowUpDate = async () => {
    if (!lead?.id || !nextDate) {
      notify("Choose a next follow-up date.")
      return
    }
    setSavingDate(true)
    setError("")
    try {
      await apiRequest(`/leads/${encodeURIComponent(lead.id)}/follow-up`, {
        method: "PATCH",
        body: { followUpDate: nextDate, version: Number(lead.version ?? 1) },
      })
      invalidateApiCache(["/leads", "/tasks", "/follow-ups", "/today", "/dashboard"])
      notify(`Next follow-up updated to ${nextDate}`)
      await loadAll()
    } catch (cause) {
      const msg = cause?.payload?.error?.message || cause?.message || "Could not update follow-up date."
      setError(msg)
      notify(msg)
    } finally {
      setSavingDate(false)
    }
  }

  const handleLogFollowUp = async (event) => {
    event.preventDefault()
    if (!lead?.id) return
    if (!outcomeId) {
      notify("Choose a follow-up outcome.")
      return
    }
    if (!logNotes.trim()) {
      notify("Write a brief follow-up note.")
      return
    }
    setLogging(true)
    setError("")
    try {
      const saved = unwrap(await apiRequest(`/leads/${encodeURIComponent(lead.id)}/follow-ups`, {
        method: "POST",
        body: {
          outcomeId,
          ...(nextStepTypeId ? { nextStepTypeId } : {}),
          ...(logDate ? { followUpDate: logDate } : {}),
          notes: logNotes.trim(),
        },
      }))
      setLogNotes("")
      invalidateApiCache(["/leads", "/tasks", "/follow-ups", "/today", "/dashboard"])
      const syncedDate = saved?.followUpDate || logDate
      notify(syncedDate ? `Follow-up logged · next follow-up ${syncedDate}` : "Follow-up logged")
      await loadAll()
    } catch (cause) {
      const msg = cause?.payload?.error?.message || cause?.message || "Could not log follow-up."
      setError(msg)
      notify(msg)
    } finally {
      setLogging(false)
    }
  }

  const band = lead?.priorityBand || ""
  const badgeStyle = PRI_BADGE[band] || PRI_BADGE.Low
  const consumptionLabel = lead?.monthlyConsumption
    ? `${Number(lead.monthlyConsumption).toLocaleString("en-IN")} ${unitLabel || "L"}/month`
    : lead?.dailyConsumption
      ? `${Number(lead.dailyConsumption).toLocaleString("en-IN")} ${unitLabel || "L"}/day`
      : ""

  return (
    <main style={S.page} data-native-screen="lead-followups">
      <Head>
        <title>{lead?.companyName ? `${lead.companyName} · Follow-up · Grid` : "Lead follow-up · Grid"}</title>
      </Head>

      <div style={S.wrap}>
        <div>
          <button
            type="button"
            style={S.backBtn}
            onClick={() => router.push(fromToday ? "/today" : "/lead/follow-ups")}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            {fromToday ? "Back to Today" : "Back to Follow-ups"}
          </button>
        </div>

        {error ? (
          <div role="alert" style={{ padding: "11px 14px", borderRadius: 9, background: "#FFF1EF", border: "1px solid #EEC8BF", color: "#9C2E21", fontSize: 13 }}>
            {error}
          </div>
        ) : null}

        {loading && !lead ? (
          <div style={{ ...S.card, color: "#6E7470" }}>Loading lead follow-up workspace…</div>
        ) : !lead ? (
          <div style={{ ...S.card, color: "#6E7470" }}>Lead not found or you do not have access.</div>
        ) : (
          <>
            <header style={S.header}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
                <div style={S.avatar}>{initialsOf(lead.companyName)}</div>
                <div style={{ minWidth: 0 }}>
                  <h1 style={S.title}>{lead.companyName || lead.code || "Lead"}</h1>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: 5, fontSize: 12.5, color: "#5C635E" }}>
                    {lead.code ? <span style={{ fontWeight: 600, color: "#0F4A3A" }}>{lead.code}</span> : null}
                    {band ? (
                      <span style={{ ...badgeStyle, display: "inline-flex", alignItems: "center", padding: "1px 8px", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>
                        {band}{lead.score != null ? ` · ${lead.score}` : ""}
                      </span>
                    ) : null}
                    <span>{lead?.ownerId ? (lead.ownerName || owner?.fullName || "Unassigned") : "Unassigned"}</span>
                    {lead.phone ? <span>· {lead.phone}</span> : null}
                    {lead.email ? <span>· {lead.email}</span> : null}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <select
                  aria-label="Lead stage"
                  style={S.select}
                  value={lead.stageId || ""}
                  disabled={stageSaving}
                  onChange={(e) => handleStageChange(e.target.value)}
                >
                  {stages.filter((s) => s.active !== false).map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
                <button
                  type="button"
                  style={S.btnPrimary}
                  onClick={() => router.push(`/lead/${encodeURIComponent(lead.id)}`)}
                >
                  Open full lead
                </button>
              </div>
            </header>

            <div style={S.grid}>
              <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
                <section style={S.card}>
                  <div style={S.cardHead}>
                    <h2 style={S.cardLabel}>Lead summary</h2>
                    {lead.calculation?.monthlySavings != null ? (
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#0F4A3A" }}>
                        Est. saving ₹{Number(lead.calculation.monthlySavings).toLocaleString("en-IN", { maximumFractionDigits: 0 })}/mo
                      </span>
                    ) : null}
                  </div>

                  <div>
                    <div style={S.kvRow}>
                      <span style={S.kvKey}>Contact</span>
                      <span style={S.kvVal}>{[lead.contactName, lead.designation].filter(Boolean).join(" · ") || "—"}</span>
                    </div>
                    <div style={S.kvRow}>
                      <span style={S.kvKey}>Stage</span>
                      <span style={S.kvVal}>{stageObj?.name || "—"}</span>
                    </div>
                    <div style={S.kvRow}>
                      <span style={S.kvKey}>Current fuel</span>
                      <span style={S.kvVal}>{[fuelObj?.name, consumptionLabel].filter(Boolean).join(" · ") || "—"}</span>
                    </div>
                    <div style={S.kvRow}>
                      <span style={S.kvKey}>Next follow-up</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <input
                          type="date"
                          aria-label="Next follow-up date"
                          style={{ ...S.input, width: 170 }}
                          value={nextDate}
                          onChange={(e) => setNextDate(e.target.value)}
                        />
                        <button type="button" style={S.btnGhost} onClick={handleSaveFollowUpDate} disabled={savingDate}>
                          {savingDate ? "Saving…" : "Update date"}
                        </button>
                      </span>
                    </div>
                    <div style={{ ...S.kvRow, borderBottom: 0 }}>
                      <span style={S.kvKey}>Last update</span>
                      <span style={S.kvVal}>{lead.updatedAt ? formatDateTime(lead.updatedAt) : "—"}</span>
                    </div>
                  </div>

                  <form
                    onSubmit={handleLogFollowUp}
                    style={{
                      marginTop: 4,
                      padding: 14,
                      borderRadius: 10,
                      background: "#FAF7F0",
                      border: "1px solid #E6E0D0",
                      display: "grid",
                      gap: 10,
                    }}
                  >
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#0F4A3A" }}>Log follow-up</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 8 }}>
                      <label style={{ display: "grid", gap: 4, fontSize: 11.5, color: "#5C635E" }}>
                        Outcome *
                        <select style={S.select} value={outcomeId} onChange={(e) => setOutcomeId(e.target.value)} required>
                          <option value="">Select outcome…</option>
                          {outcomes.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </select>
                      </label>
                      <label style={{ display: "grid", gap: 4, fontSize: 11.5, color: "#5C635E" }}>
                        Next step
                        <select style={S.select} value={nextStepTypeId} onChange={(e) => setNextStepTypeId(e.target.value)}>
                          <option value="">Optional</option>
                          {nextSteps.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}
                        </select>
                      </label>
                      <label style={{ display: "grid", gap: 4, fontSize: 11.5, color: "#5C635E" }}>
                        Next follow-up date
                        <input type="date" style={S.input} value={logDate} onChange={(e) => setLogDate(e.target.value)} />
                      </label>
                    </div>
                    <textarea
                      style={{ ...S.input, minHeight: 68, resize: "vertical" }}
                      placeholder="What happened on this follow-up?"
                      value={logNotes}
                      onChange={(e) => setLogNotes(e.target.value)}
                      required
                    />
                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      <button type="submit" style={{ ...S.btnPrimary, opacity: logging ? 0.65 : 1 }} disabled={logging}>
                        {logging ? "Logging…" : "Log follow-up"}
                      </button>
                    </div>
                  </form>

                  {followUps.length > 0 && (
                    <div style={{ display: "grid", gap: 6, marginTop: 4 }}>
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: "#6E7470", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        Follow-up history ({followUps.length})
                      </div>
                      {followUps.slice(0, 8).map((fu) => {
                        const fuActor = fu.createdByName || fu.employeeName || empName(fu.createdBy || fu.ownerId) || "Team member"
                        return (
                          <div key={fu.id} style={{ padding: "8px 10px", borderRadius: 8, background: "#FFFDF8", border: "1px solid #EFEAE0", fontSize: 12.5 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                              <strong>{outcomeName(fu.outcomeId)}{fu.nextStepTypeId ? ` · ${nextStepName(fu.nextStepTypeId)}` : ""}</strong>
                              <span style={{ color: "#6E7470", fontSize: 11.5 }}>{fu.createdAt ? formatDateTime(fu.createdAt) : ""}{fuActor ? ` · ${fuActor}` : ""}</span>
                            </div>
                            {fu.notes ? <div style={{ color: "#3A423E", marginTop: 3, whiteSpace: "pre-wrap" }}>{fu.notes}</div> : null}
                            {fu.followUpDate ? <div style={{ color: "#0F4A3A", fontSize: 11.5, marginTop: 3 }}>Next follow-up: {fu.followUpDate}</div> : null}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </section>

                <NextGenCommentBox
                  entityType="leads"
                  entityId={lead.id}
                  employees={employees}
                  reminders={reminders}
                  user={user}
                  notify={notify}
                  title="Comments"
                  subtitle="same thread as Lead page"
                />
              </div>

              <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
                <section style={S.card}>
                  <div style={S.cardHead}>
                    <h2 style={S.cardLabel}>Reminders sent</h2>
                    {isManagerOrAdmin && (
                      <button type="button" style={S.btnGhost} onClick={() => setReminderOpen(true)}>
                        Remind
                      </button>
                    )}
                  </div>
                  {reminders.length === 0 ? (
                    <div style={{ fontSize: 12.5, color: "#6E7470" }}>No reminders sent for this lead yet.</div>
                  ) : (
                    <div style={{ display: "grid", gap: 8 }}>
                      {reminders.map((rem) => (
                        <div key={rem.id} style={{ padding: "8px 10px", borderRadius: 8, background: "#FAF7F0", border: "1px solid #EFEAE0", fontSize: 12 }}>
                          <div style={{ fontWeight: 600, color: "#1F2421" }}>{rem.message || rem.title || "Reminder"}</div>
                          <div style={{ color: "#6E7470", fontSize: 11, marginTop: 3 }}>
                            {rem.status || "sent"} · {rem.scheduledAt || rem.createdAt ? formatDateTime(rem.scheduledAt || rem.createdAt) : ""}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section style={S.card}>
                  <div style={S.cardHead}>
                    <h2 style={S.cardLabel}>Open tasks for this lead</h2>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: "#6E7470" }}>{openTasks.length}</span>
                  </div>
                  {openTasks.length === 0 ? (
                    <div style={{ fontSize: 12.5, color: "#6E7470" }}>No open tasks linked to this lead.</div>
                  ) : (
                    <div style={{ display: "grid", gap: 8 }}>
                      {openTasks.map((t) => {
                        const pb = PRI_BADGE[t.priorityBand] || PRI_BADGE.Medium
                        const assignees = (t.assigneeIds || []).map(empName).filter(Boolean).join(", ")
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => router.push(`/task/${encodeURIComponent(t.id)}`)}
                            style={{
                              textAlign: "left",
                              padding: "10px 12px",
                              borderRadius: 9,
                              border: "1px solid #E6E0D0",
                              background: "#FFFDF8",
                              cursor: "pointer",
                              display: "grid",
                              gap: 4,
                              fontFamily: "inherit",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <span style={{ ...pb, padding: "1px 7px", borderRadius: 999, fontSize: 10.5, fontWeight: 700 }}>
                                {t.priorityBand || "Medium"}
                              </span>
                              <span style={{ fontWeight: 600, fontSize: 12.5, color: "#1F2421" }}>{t.title}</span>
                            </div>
                            <div style={{ fontSize: 11.5, color: "#6E7470" }}>
                              {t.dueDate ? `Due ${t.dueDate}` : "No due date"}
                              {assignees ? ` · ${assignees}` : ""}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </section>
              </div>
            </div>
          </>
        )}
      </div>

      <SendReminderModal
        open={reminderOpen}
        onClose={() => setReminderOpen(false)}
        entityType="leads"
        items={lead ? [lead] : []}
        employees={employees}
        user={user}
        notify={notify}
        onSent={() => loadAll()}
      />

      {statusMsg ? (
        <div
          role="status"
          style={{
            position: "fixed",
            bottom: 22,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#0F4A3A",
            color: "#FFFFFF",
            borderRadius: 8,
            padding: "10px 18px",
            fontSize: 12.5,
            fontWeight: 600,
            boxShadow: "0 6px 24px rgba(15, 74, 58, 0.25)",
            zIndex: 11000,
          }}
        >
          {statusMsg}
        </div>
      ) : null}
    </main>
  )
}

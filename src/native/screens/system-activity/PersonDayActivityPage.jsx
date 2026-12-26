import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import { apiRequest } from "../../../lib/api"
import { apiUrl } from "../../../lib/apiUrl"
import { useNative } from "../../NativeContext"
import fieldActivityData from "../../lib/fieldActivityData.cjs"
import systemActivityData from "../../lib/systemActivityData.cjs"

const { listFromResponse } = fieldActivityData
const { canViewSystemActivity, normalizeActivityEvent, buildActivitySummary, extractBeforeAfterDiff } = systemActivityData

function todayIst() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())
}

function shiftDate(iso, days) {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

function formatTime(createdAt) {
  const dt = new Date(createdAt)
  if (!Number.isFinite(dt.getTime())) return "—"
  return new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(dt).toLowerCase()
}

function initialsOf(name) {
  const parts = String(name || "?").trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return "?"
  return (parts.length === 1 ? parts[0].slice(0, 2) : parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function PersonDayActivityPage({ personId }) {
  const router = useRouter()
  const { user, Dialog, Toast } = useNative()
  const allowed = canViewSystemActivity(user)
  const initialDate = typeof router.query?.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(router.query.date)
    ? router.query.date
    : todayIst()

  const [date, setDate] = useState(initialDate)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [eventsRaw, setEventsRaw] = useState([])
  const [employees, setEmployees] = useState([])
  const [offices, setOffices] = useState([])

  useEffect(() => {
    if (typeof router.query?.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(router.query.date)) {
      setDate(router.query.date)
    }
  }, [router.query?.date])

  const changeDate = (next) => {
    setDate(next)
    router.replace({ pathname: router.pathname, query: { ...router.query, date: next } }, undefined, { shallow: true })
  }

  useEffect(() => {
    if (!allowed || !personId) { setLoading(false); return }
    let active = true
    setLoading(true)
    setError("")
    Promise.all([
      apiRequest(`/activity?actorId=${encodeURIComponent(personId)}&fromDate=${encodeURIComponent(date)}&toDate=${encodeURIComponent(date)}&page=1&pageSize=500&sortOrder=asc`),
      apiRequest("/employees?page=1&pageSize=200").catch(() => null),
      apiRequest("/offices?page=1&pageSize=200").catch(() => null),
    ])
      .then(([actRes, empRes, offRes]) => {
        if (!active) return
        setEventsRaw(listFromResponse(actRes))
        setEmployees(empRes ? listFromResponse(empRes) : [])
        setOffices(offRes ? listFromResponse(offRes) : [])
      })
      .catch((err) => {
        if (!active) return
        setError(err?.payload?.error?.message || err?.message || "Could not load person activity.")
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [allowed, personId, date])

  const person = useMemo(
    () => employees.find((e) => e.id === personId || e.userId === personId) || null,
    [employees, personId]
  )

  const events = useMemo(() => {
    const employeesById = new Map(employees.map((e) => [e.id, e]))
    const officesById = new Map(offices.map((o) => [o.id, o]))
    return eventsRaw.map((ev) => normalizeActivityEvent(ev, { employeesById, officesById }))
  }, [eventsRaw, employees, offices])

  const summary = useMemo(() => buildActivitySummary(events), [events])
  const byHour = Array.isArray(summary.byHour) ? summary.byHour : []
  const maxHour = Math.max(1, ...byHour.map((h) => Number(h.count || 0)))

  const officeName = person?.officeId
    ? offices.find((o) => o.id === person.officeId)?.name || "—"
    : (events[0]?.officeName || "—")
  const displayName = person?.fullName || events[0]?.actorName || personId

  const sections = useMemo(() => {
    const out = []
    for (const ev of events) {
      const bucket = ev.timeBucket || "DAY"
      const last = out[out.length - 1]
      if (!last || last.bucket !== bucket) out.push({ bucket, items: [ev] })
      else last.items.push(ev)
    }
    return out
  }, [events])

  const exportPersonDay = async () => {
    try {
      const res = await apiRequest("/activity/export", {
        method: "POST",
        body: { format: "csv", filters: { actorId: personId, fromDate: date, toDate: date }, sortOrder: "asc" },
      })
      const data = res?.data || res || {}
      const fileId = data.resultFileId || data.fileId
      if (fileId) {
        Dialog({ kind: "download", title: `Download ${displayName} (${date})`, url: apiUrl(`/files/${encodeURIComponent(fileId)}/download`), filename: `activity-${displayName.replace(/\s+/g, "-")}-${date}.csv` })
      } else {
        Toast?.("The server returned no export file.")
      }
    } catch (err) {
      Toast?.(err?.payload?.error?.message || err?.message || "Could not export person day activity.")
    }
  }

  if (!allowed) {
    return (
      <div className="wrap" style={{ padding: 24 }}>
        <div className="panel" style={{ padding: 24 }}>
          <h2>Admin only</h2>
          <p className="muted">You do not have permission to view organization audit logs.</p>
          <Link href="/today" className="btn sm">← Back to Today</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="wrap" style={{ paddingBottom: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <Link href="/activity/system" className="btn sm">← Back to System Activity</Link>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <button type="button" className="btn sm" onClick={() => changeDate(shiftDate(date, -1))}>← Prev day</button>
          <input type="date" className="inp" value={date} onChange={(e) => e.target.value && changeDate(e.target.value)} style={{ height: 32 }} />
          <button type="button" className="btn sm" onClick={() => changeDate(shiftDate(date, 1))}>Next day →</button>
          <button type="button" className="btn sm" onClick={exportPersonDay}>↓ Download CSV</button>
          <button type="button" className="btn sm" onClick={() => typeof window !== "undefined" && window.print?.()}>📄 Print / PDF</button>
        </div>
      </div>

      <div className="panel" style={{ padding: "18px 22px", marginBottom: 14, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <span className="avt" style={{ background: "#0F4A3A", width: 46, height: 46, fontSize: 16 }}>{initialsOf(displayName)}</span>
        <div style={{ flex: 1, minWidth: 200 }}>
          <h1 style={{ margin: 0, fontSize: 22 }}>{displayName}</h1>
          <div className="muted" style={{ fontSize: 13 }}>
            {person?.roleCode || events[0]?.roleCode || "Team member"} · {officeName} · Full day activity for <b>{date}</b>
          </div>
        </div>
        {person?.id && (
          <Link href={`/people/${encodeURIComponent(person.id)}`} className="btn sm">Open profile</Link>
        )}
      </div>

      <div className="kpis" style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: 10, marginBottom: 14 }}>
        {[
          ["TOTAL ACTIONS", summary.total],
          ["SIGN-INS & OUTS", summary.signInsAndOuts],
          ["RECORDS CHANGED", summary.recordsChanged],
          ["FIELD ACTIVITY", summary.fieldActivity],
          ["EXPORTS", summary.exports],
          ["NEEDS A LOOK", summary.needsLook],
        ].map(([label, val]) => (
          <div className="kpi" key={label}>
            <div className="l" style={{ fontSize: 10.5, fontWeight: 700 }}>{label}</div>
            <div className="v">{loading ? "…" : val}</div>
          </div>
        ))}
      </div>

      <div className="panel" style={{ padding: "16px 20px", marginBottom: 14 }}>
        <h3 style={{ margin: "0 0 8px", fontSize: 11.5, letterSpacing: "0.06em" }}>HOURLY ACTIVITY ({date})</h3>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 64 }}>
          {byHour.map((h) => {
            const pct = Math.max(h.count > 0 ? 12 : 4, Math.round((Number(h.count || 0) / maxHour) * 100))
            return (
              <div
                key={h.hour}
                title={`${h.label}: ${h.count} events`}
                style={{ flex: 1, height: `${pct}%`, borderRadius: "3px 3px 0 0", background: h.count > 0 ? "#1B5E3F" : "#E8E4DA" }}
              />
            )
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10.5, color: "var(--muted)", marginTop: 6 }}>
          <span>8 am</span><span>12 pm</span><span>4 pm</span><span>9 pm</span>
        </div>
      </div>

      {error && <div className="grid-login-error" role="alert" style={{ marginBottom: 12 }}>{error}</div>}

      {loading ? (
        <div className="panel" style={{ padding: 20 }}>Loading full-day activity…</div>
      ) : events.length === 0 ? (
        <div className="panel" style={{ padding: 20 }}>
          <div className="muted">No activity recorded for {displayName} on {date}.</div>
        </div>
      ) : (
        sections.map((section) => (
          <div key={section.bucket} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "var(--muted)", padding: "6px 4px" }}>
              {section.bucket}
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              {section.items.map((ev) => {
                const diff = extractBeforeAfterDiff(ev.safeChanges)
                return (
                  <div key={ev.id} className="panel" style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap" }}>
                      <div style={{ flex: 1, minWidth: 220 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{ev.humanSummary}</div>
                        <div className="muted" style={{ fontSize: 12, marginTop: 3 }}>
                          {formatTime(ev.createdAt)} IST · {ev.moduleLabel} · <code>{ev.actionCode}</code>
                        </div>
                        {diff.rows.length > 0 && diff.mode === "diff" && (
                          <div style={{ marginTop: 6, fontSize: 12, color: "var(--charcoal)" }}>
                            {diff.rows.slice(0, 3).map((r) => (
                              <div key={r.field}>
                                <b>{r.label}:</b>{" "}
                                <span style={{ color: "#991B1B" }}>{r.before}</span> →{" "}
                                <span style={{ color: "#065F46" }}>{r.after}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                        {ev.relatedRoute && (
                          <Link href={ev.relatedRoute} className="btn sm">Record</Link>
                        )}
                        <Link href={`/activity/system/${encodeURIComponent(ev.id)}`} className="btn sm">Open entry →</Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))
      )}
    </div>
  )
}

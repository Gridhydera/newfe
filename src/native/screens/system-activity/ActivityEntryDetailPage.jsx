import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { apiRequest } from "../../../lib/api"
import { useNative } from "../../NativeContext"
import fieldActivityData from "../../lib/fieldActivityData.cjs"
import systemActivityData from "../../lib/systemActivityData.cjs"

const { listFromResponse } = fieldActivityData
const { canViewSystemActivity, normalizeActivityEvent, extractBeforeAfterDiff } = systemActivityData

function csvCell(v) {
  const s = String(v ?? "")
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s
  return `"${safe.replace(/"/g, '""')}"`
}

function formatStamp(createdAt) {
  const dt = new Date(createdAt)
  if (!Number.isFinite(dt.getTime())) return "—"
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    hour12: true, timeZone: "Asia/Kolkata",
  }).format(dt)
}

function roleStyle(roleCode) {
  const r = String(roleCode || "").toLowerCase()
  if (r === "admin") return { bg: "#F4EDE1", color: "#8B5E2A", label: "ADMIN" }
  if (r === "manager") return { bg: "#E8F0FA", color: "#2D5D9F", label: "MANAGER" }
  if (r === "member") return { bg: "#EAF3EE", color: "#1B5E3F", label: "MEMBER" }
  return null
}

function actionStyle(badge) {
  switch (badge) {
    case "EXPORT": return { bg: "#EFEAF8", color: "#5D3FA3" }
    case "LOGIN": return { bg: "#E8F0FA", color: "#2D5D9F" }
    case "LOGOUT": return { bg: "#F3F2EE", color: "#5E5B52" }
    case "FAILED":
    case "DELETE": return { bg: "#FDECEC", color: "#B42318" }
    case "CREATE":
    case "CHECK-IN": return { bg: "#EAF3EE", color: "#1B5E3F" }
    default: return { bg: "#F6F3EC", color: "#6A5D46" }
  }
}

export default function ActivityEntryDetailPage({ entryId }) {
  const { user } = useNative()
  const allowed = canViewSystemActivity(user)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [rawEvent, setRawEvent] = useState(null)
  const [employees, setEmployees] = useState([])
  const [offices, setOffices] = useState([])

  useEffect(() => {
    if (!allowed || !entryId) { setLoading(false); return }
    let active = true
    setLoading(true)
    setError("")
    Promise.all([
      apiRequest(`/activity/${encodeURIComponent(entryId)}`),
      apiRequest("/employees?page=1&pageSize=200").catch(() => null),
      apiRequest("/offices?page=1&pageSize=200").catch(() => null),
    ])
      .then(([evRes, empRes, offRes]) => {
        if (!active) return
        const payload = evRes?.data ?? evRes
        const row = Array.isArray(payload) ? payload[0] : (Array.isArray(payload?.data) ? payload.data[0] : payload)
        if (!row?.id) setError("Activity entry not found.")
        else setRawEvent(row)
        setEmployees(empRes ? listFromResponse(empRes) : [])
        setOffices(offRes ? listFromResponse(offRes) : [])
      })
      .catch((err) => {
        if (!active) return
        setError(err?.payload?.error?.message || err?.message || "Could not load activity entry.")
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [allowed, entryId])

  const event = useMemo(() => {
    if (!rawEvent) return null
    const employeesById = new Map(employees.map((e) => [e.id, e]))
    const officesById = new Map(offices.map((o) => [o.id, o]))
    return normalizeActivityEvent(rawEvent, { employeesById, officesById })
  }, [rawEvent, employees, offices])

  const diff = useMemo(() => extractBeforeAfterDiff(event?.safeChanges), [event])

  const downloadCsv = () => {
    if (!event) return
    const head = ["Entry ID", "Timestamp (IST)", "Person", "Role", "Office", "Module", "Action", "Entity ID", "Field", "Before", "After"]
    const lines = [head.map(csvCell).join(",")]
    if (diff.rows.length) {
      for (const r of diff.rows) {
        lines.push([event.id, event.createdAt, event.actorName, event.roleCode, event.officeName, event.moduleLabel, event.actionCode, event.entityId, r.label, r.before, r.after].map(csvCell).join(","))
      }
    } else {
      lines.push([event.id, event.createdAt, event.actorName, event.roleCode, event.officeName, event.moduleLabel, event.actionCode, event.entityId, "", "", event.humanSummary].map(csvCell).join(","))
    }
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" }))
    const a = document.createElement("a"); a.href = url; a.download = `activity-${event.id.slice(0, 8)}.csv`; a.click(); URL.revokeObjectURL(url)
  }

  const downloadJson = () => {
    if (!event) return
    const url = URL.createObjectURL(new Blob([JSON.stringify(event, null, 2)], { type: "application/json" }))
    const a = document.createElement("a"); a.href = url; a.download = `activity-${event.id.slice(0, 8)}.json`; a.click(); URL.revokeObjectURL(url)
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

  const role = event ? roleStyle(event.roleCode) : null
  const act = event ? actionStyle(event.actionBadge) : null

  return (
    <div className="wrap" style={{ paddingBottom: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
        <Link href="/activity/system" className="btn sm">← Back to System Activity</Link>
        {event && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {event.actorId && (
              <Link href={`/activity/system/person/${encodeURIComponent(event.actorId)}?date=${encodeURIComponent(event.istDate)}`} className="btn sm">
                View {event.actorName}&apos;s full day
              </Link>
            )}
            {event.relatedRoute && (
              <Link href={event.relatedRoute} className="btn sm">Open related record</Link>
            )}
            <button type="button" className="btn sm" onClick={downloadCsv}>Download CSV</button>
            <button type="button" className="btn sm" onClick={downloadJson}>Download JSON</button>
            <button type="button" className="btn sm" onClick={() => typeof window !== "undefined" && window.print?.()}>Print / PDF</button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="panel" style={{ padding: 24 }}>Loading activity entry…</div>
      ) : error || !event ? (
        <div className="panel" style={{ padding: 24 }}>
          <p className="grid-login-error" role="alert">{error || "Activity entry not found."}</p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 14 }}>
          <div className="panel" style={{ padding: "20px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 4 }}>
                  System Activity · Entry <code style={{ fontSize: 11 }}>{event.id}</code>
                </div>
                <h1 style={{ margin: "0 0 6px", fontSize: 22 }}>{event.humanSummary}</h1>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", fontSize: 12.5, color: "var(--muted)" }}>
                  <span>{formatStamp(event.createdAt)} IST</span>
                  <span>·</span>
                  <span>{event.moduleLabel}</span>
                  <span>·</span>
                  <span>Office: {event.officeName}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                {role && (
                  <span style={{ fontSize: 10.5, fontWeight: 700, padding: "4px 9px", borderRadius: 999, background: role.bg, color: role.color }}>
                    {role.label}
                  </span>
                )}
                <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: act.bg, color: act.color }}>
                  {event.actionBadge || event.actionCode}
                </span>
              </div>
            </div>
          </div>

          <div className="panel" style={{ padding: "18px 22px" }}>
            <h3 style={{ margin: "0 0 12px" }}>
              {diff.mode === "diff" ? "Before / After values" : "Event details"}
            </h3>
            <dl style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "6px 12px", fontSize: 13, marginBottom: 16 }}>
              <dt className="muted">Performed by</dt>
              <dd style={{ margin: 0 }}>
                {event.actorId ? (
                  <Link href={`/activity/system/person/${encodeURIComponent(event.actorId)}?date=${encodeURIComponent(event.istDate)}`} style={{ color: "#0F4A3A", fontWeight: 600 }}>
                    {event.actorName}
                  </Link>
                ) : <b>{event.actorName}</b>}
              </dd>
              <dt className="muted">Module</dt>
              <dd style={{ margin: 0 }}>{event.moduleLabel} (<code>{event.moduleCode}</code>)</dd>
              <dt className="muted">Action code</dt>
              <dd style={{ margin: 0 }}><code>{event.actionCode}</code></dd>
              <dt className="muted">Entity ID</dt>
              <dd style={{ margin: 0 }}><code>{event.entityId || "—"}</code></dd>
              <dt className="muted">Time bucket</dt>
              <dd style={{ margin: 0 }}>{event.timeBucket} · {event.istDate}</dd>
            </dl>

            {diff.rows.length === 0 ? (
              <div className="note">No field-level changes were recorded on this event.</div>
            ) : diff.mode === "diff" ? (
              <div className="tw">
                <table className="at">
                  <thead>
                    <tr>
                      <th style={{ width: "22%" }}>Field</th>
                      <th style={{ width: "34%" }}>Before</th>
                      <th style={{ width: "34%" }}>After</th>
                      <th style={{ width: "10%" }}>Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {diff.rows.map((r) => (
                      <tr key={r.field}>
                        <td><b>{r.label}</b><div className="muted" style={{ fontSize: 11 }}>{r.field}</div></td>
                        <td style={{ background: r.kind !== "added" ? "#FEF2F2" : undefined, color: r.kind !== "added" ? "#991B1B" : "var(--muted)", wordBreak: "break-word" }}>{r.before}</td>
                        <td style={{ background: r.kind !== "removed" ? "#ECFDF5" : undefined, color: r.kind !== "removed" ? "#065F46" : "var(--muted)", wordBreak: "break-word" }}>{r.after}</td>
                        <td>
                          <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase" }}>
                            {r.kind}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="tw">
                <table className="at">
                  <thead>
                    <tr>
                      <th style={{ width: "28%" }}>Field</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {diff.rows.map((r) => (
                      <tr key={r.field}>
                        <td><b>{r.label}</b><div className="muted" style={{ fontSize: 11 }}>{r.field}</div></td>
                        <td style={{ wordBreak: "break-word" }}>{r.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {event.safeChanges && Object.keys(event.safeChanges).length > 0 && (
            <div className="panel" style={{ padding: "18px 22px" }}>
              <h3 style={{ margin: "0 0 10px" }}>Sanitized payload (secrets redacted)</h3>
              <pre style={{ margin: 0, padding: "12px 14px", background: "#F8F7F4", borderRadius: 10, overflowX: "auto", fontSize: 11.5 }}>
                {JSON.stringify(event.safeChanges, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

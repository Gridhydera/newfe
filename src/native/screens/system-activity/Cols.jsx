import { useState } from "react"
import Link from "next/link"
import AsideBlock from "./AsideBlock"
import systemActivityData from "../../lib/systemActivityData.cjs"

const { extractBeforeAfterDiff } = systemActivityData

function roleTone(roleCode) {
  const r = String(roleCode || "").toLowerCase()
  if (r === "admin") return { bg: "#F4EDE1", color: "#8B5E2A", label: "ADMIN" }
  if (r === "manager") return { bg: "#E8F0FA", color: "#2D5D9F", label: "MANAGER" }
  if (r === "member") return { bg: "#EAF3EE", color: "#1B5E3F", label: "MEMBER" }
  return null
}

function actionTone(badge) {
  switch (badge) {
    case "EXPORT": return { bg: "#EFEAF8", color: "#5D3FA3", iconBg: "#EFEAF8", icon: "↓" }
    case "LOGIN": return { bg: "#E8F0FA", color: "#2D5D9F", iconBg: "#E8F0FA", icon: "→" }
    case "LOGOUT": return { bg: "#F3F2EE", color: "#5E5B52", iconBg: "#F3F2EE", icon: "←" }
    case "FAILED":
    case "DELETE": return { bg: "#FDECEC", color: "#B42318", iconBg: "#FDECEC", icon: "!" }
    case "CREATE":
    case "CHECK-IN": return { bg: "#EAF3EE", color: "#1B5E3F", iconBg: "#EAF3EE", icon: "+" }
    default: return { bg: "#F6F3EC", color: "#6A5D46", iconBg: "#F6F3EC", icon: "•" }
  }
}

function formatStamp(createdAt) {
  const dt = new Date(createdAt)
  if (!Number.isFinite(dt.getTime())) return "—"
  const datePart = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(dt)
  const timePart = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(dt).toLowerCase()
  return `${datePart}, ${timePart}`
}

export default function Cols({ ui }) {
  const model = ui.sysActivityModel || { visible: [], remaining: 0 }
  const loading = ui.sysActivityLoading
  const [expanded, setExpanded] = useState({})

  const sections = []
  for (const ev of model.visible || []) {
    const bucket = ev.timeBucket || "DAY"
    const last = sections[sections.length - 1]
    if (!last || last.bucket !== bucket) sections.push({ bucket, items: [ev] })
    else last.items.push(ev)
  }

  return (
    <div className={ui.className("system-activity-406", "cols")} data-native-key="system-activity-406">
      <div data-native-key="system-activity-408">
        <div id={"feed"} data-native-key="system-activity-410">
          {!ui.canViewSysActivity ? (
            <div style={{ padding: "16px", fontSize: "13px", color: "var(--muted)" }}>
              You do not have permission to view organization audit logs.
            </div>
          ) : loading && !model.visible.length ? (
            <div style={{ padding: "16px", fontSize: "13px", color: "var(--muted)" }}>
              Loading system activity…
            </div>
          ) : model.visible.length === 0 ? (
            <div style={{ padding: "16px", fontSize: "13px", color: "var(--muted)" }}>
              No audit events match the selected filters.
            </div>
          ) : (
            sections.map((section) => (
              <div key={section.bucket} style={{ marginBottom: "14px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", color: "var(--muted)", padding: "8px 4px 6px" }}>
                  {section.bucket}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {section.items.map((ev) => {
                    const role = roleTone(ev.roleCode)
                    const act = actionTone(ev.actionBadge)
                    const isOpen = !!expanded[ev.id]
                    return (
                      <div
                        key={ev.id}
                        className="row"
                        style={{
                          background: "#fff",
                          border: "1px solid var(--border)",
                          borderRadius: "12px",
                          padding: "12px 14px",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
                          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", minWidth: 0, flex: 1 }}>
                            <div
                              aria-hidden="true"
                              style={{
                                width: "30px",
                                height: "30px",
                                borderRadius: "999px",
                                background: act.iconBg,
                                color: act.color,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: 700,
                                fontSize: "13px",
                                flexShrink: 0,
                                marginTop: "2px",
                              }}
                            >
                              {act.icon}
                            </div>
                            <div style={{ minWidth: 0, flex: 1 }}>
                              <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                                {ev.actorId ? (
                                  <Link
                                    href={`/activity/system/person/${encodeURIComponent(ev.actorId)}?date=${encodeURIComponent(ev.istDate)}`}
                                    style={{ fontSize: "13.5px", fontWeight: 700, color: "#0F4A3A", textDecoration: "none" }}
                                    title={`Open full-day activity for ${ev.actorName}`}
                                  >
                                    {ev.actorName}
                                  </Link>
                                ) : (
                                  <b style={{ fontSize: "13.5px", color: "var(--ink)" }}>{ev.actorName}</b>
                                )}
                                {role && (
                                  <span style={{ fontSize: "10px", fontWeight: 700, padding: "2px 7px", borderRadius: "999px", background: role.bg, color: role.color, letterSpacing: "0.04em" }}>
                                    {role.label}
                                  </span>
                                )}
                              </div>
                              <div style={{ fontSize: "13px", color: "var(--charcoal)", marginTop: "3px" }}>
                                {ev.humanSummary || ev.description}
                              </div>
                              <div style={{ fontSize: "11.5px", color: "var(--muted)", marginTop: "6px", display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                                <span>{formatStamp(ev.createdAt)}</span>
                                <span>· {ev.moduleLabel}</span>
                                {ev.shortEntity && (
                                  <span style={{ padding: "1px 6px", borderRadius: "5px", border: "1px solid var(--border)", fontSize: "10.5px", fontFamily: "monospace" }}>
                                    {ev.shortEntity}
                                  </span>
                                )}
                                {ev.relatedRoute && (
                                  <button
                                    type="button"
                                    className="btn sm"
                                    onClick={() => ui.openActivityRecord?.(ev.relatedRoute)}
                                  >
                                    Open record
                                  </button>
                                )}
                                <Link href={`/activity/system/${encodeURIComponent(ev.id)}`} className="btn sm">
                                  Open entry →
                                </Link>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                            <span style={{ fontSize: "10.5px", fontWeight: 700, padding: "3px 8px", borderRadius: "999px", background: act.bg, color: act.color, letterSpacing: "0.04em" }}>
                              {ev.actionBadge || ev.actionCode}
                            </span>
                            <button
                              type="button"
                              aria-label={isOpen ? "Hide details" : "Show details"}
                              onClick={() => setExpanded((prev) => ({ ...prev, [ev.id]: !prev[ev.id] }))}
                              style={{ border: "none", background: "transparent", cursor: "pointer", padding: "4px 6px", color: "var(--muted)", fontSize: "12px" }}
                            >
                              {isOpen ? "▴" : "▾"}
                            </button>
                          </div>
                        </div>
                        {isOpen && (() => {
                          const diff = extractBeforeAfterDiff(ev.safeChanges)
                          return (
                            <div style={{ marginTop: "10px", paddingTop: "10px", borderTop: "1px dashed var(--border)", fontSize: "12px", color: "var(--charcoal)" }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                                <div><b>Action:</b> {ev.actionCode} · <b>Office:</b> {ev.officeName || "—"}</div>
                                <Link href={`/activity/system/${encodeURIComponent(ev.id)}`} style={{ color: "#0F4A3A", fontWeight: 600 }}>
                                  Full before / after page →
                                </Link>
                              </div>
                              {diff.rows.length > 0 && diff.mode === "diff" ? (
                                <table className="at" style={{ width: "100%", fontSize: "11.5px" }}>
                                  <thead><tr><th>Field</th><th>Before</th><th>After</th></tr></thead>
                                  <tbody>
                                    {diff.rows.slice(0, 8).map((r) => (
                                      <tr key={r.field}>
                                        <td><b>{r.label}</b></td>
                                        <td style={{ color: "#991B1B" }}>{r.before}</td>
                                        <td style={{ color: "#065F46" }}>{r.after}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              ) : ev.safeChanges && Object.keys(ev.safeChanges).length > 0 ? (
                                <pre style={{ margin: "6px 0 0", padding: "8px 10px", background: "#F8F7F4", borderRadius: "8px", overflowX: "auto", fontSize: "11px" }}>
                                  {JSON.stringify(ev.safeChanges, null, 2)}
                                </pre>
                              ) : null}
                            </div>
                          )
                        })()}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>
        {model.remaining > 0 && (
          <div className={ui.className("system-activity-715", "more")} data-native-key="system-activity-715">
            <button
              className={ui.className("system-activity-716", "btn")}
              id={"more"}
              type={"button"}
              data-native-key="system-activity-716"
              onClick={(event) => ui.activate("system-activity-716", event)}
            >
              {`Load earlier activity (${model.remaining} more)`}
            </button>
          </div>
        )}
      </div>
      <AsideBlock ui={ui} />
    </div>
  )
}

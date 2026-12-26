import Link from "next/link"
import Hd from "./Hd"
import PLog from "./PLog"
import PNotif from "./PNotif"

export default function Mainview({ ui }) {
  const activeTab = ui.sysActivityTab || "log"
  const unreadCount = Number(ui.sysUnreadNotificationCount ?? 0)
  const allEvents = ui.sysActivityModel?.filtered || []
  const byActor = new Map()
  for (const ev of allEvents) {
    const key = ev.actorName || "System"
    const prev = byActor.get(key) || { actorId: ev.actorId || "", name: key, role: ev.roleCode || "—", office: ev.officeName || "—", total: 0, creates: 0, updates: 0, deletes: 0 }
    prev.total += 1
    if (/create|check-in|start/i.test(ev.actionCode)) prev.creates += 1
    else if (/delete|remove|purge|stop/i.test(ev.actionCode)) prev.deletes += 1
    else prev.updates += 1
    byActor.set(key, prev)
  }
  const personRows = [...byActor.values()].sort((a, b) => b.total - a.total)

  return (
    <div id={"mainview"} data-native-key="system-activity-167">
      <Hd ui={ui} />
      <div className={ui.className("system-activity-208", "admnote")} data-native-key="system-activity-208">
        <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.9"} data-native-key="system-activity-209">
          <rect x={"5"} y={"11"} width={"14"} height={"9"} rx={"2"} data-native-key="system-activity-210"></rect>
          <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="system-activity-211"></path>
        </svg>
        <span data-native-key="system-activity-212">
          <b data-native-key="system-activity-213">{ui.text("system-activity-214", "Admin only.")}</b>
          {ui.text(
            "system-activity-215",
            " Every action by members, managers and admins is written to this one log automatically. Entries cannot be edited or deleted, and they are kept for 12 months.",
          )}
        </span>
      </div>

      <div className={ui.className("system-activity-217", "tabs")} data-native-key="system-activity-217">
        <button
          className={activeTab === "log" ? "tab on" : "tab"}
          data-tab={"log"}
          type={"button"}
          data-native-key="system-activity-219"
          onClick={(event) => ui.activate("system-activity-219", event)}
        >
          <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} data-native-key="system-activity-220">
            <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="system-activity-221"></path>
          </svg>
          {ui.text("system-activity-222", "Activity Log")}
        </button>

        <button
          className={activeTab === "all" ? "tab on" : "tab"}
          data-tab={"all"}
          type={"button"}
          data-native-key="system-activity-224"
          onClick={(event) => ui.activate("system-activity-224", event)}
        >
          <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} data-native-key="system-activity-225">
            <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} data-native-key="system-activity-226"></rect>
            <path d={"M3 10h18M9 4v16"} data-native-key="system-activity-227"></path>
          </svg>
          {ui.text("system-activity-228", "All data")}
        </button>

        <button
          className={activeTab === "notif" ? "tab on" : "tab"}
          data-tab={"notif"}
          type={"button"}
          data-native-key="system-activity-230"
          onClick={(event) => ui.activate("system-activity-230", event)}
        >
          <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} data-native-key="system-activity-231">
            <path d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"} data-native-key="system-activity-232"></path>
          </svg>
          {ui.text("system-activity-233", "Notifications ")}
          <span className={ui.className("system-activity-234", "b")} id={"nb"} data-native-key="system-activity-234">
            {String(unreadCount)}
          </span>
        </button>
      </div>

      {activeTab === "log" && <PLog ui={ui} />}

      {activeTab === "all" && (
        <section id={"p-all"} data-native-key="system-activity-915">
          <div
            className={ui.className("system-activity-917", "panel")}
            style={{ padding: "16px 18px", marginBottom: "14px", display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}
            data-native-key="system-activity-917"
          >
            <div style={{ flex: "1", minWidth: "220px" }} data-native-key="system-activity-919">
              <h3 style={{ margin: "0 0 3px" }} data-native-key="system-activity-920">
                {`All user activity · ${allEvents.length} events`}
              </h3>
              <div className={ui.className("system-activity-923", "sub")} data-native-key="system-activity-923">
                {ui.text(
                  "system-activity-924",
                  "Every member, manager and admin together. One click downloads it as a spreadsheet-ready CSV (summary per person + full log).",
                )}
              </div>
            </div>
            <button
              className={ui.className("system-activity-926", "btn pri")}
              id={"dlall2"}
              type={"button"}
              data-native-key="system-activity-926"
              onClick={(event) => ui.activate("system-activity-926", event)}
            >
              {ui.text("system-activity-927", "Download all activity")}
            </button>
          </div>

          <div className={ui.className("system-activity-930", "panel")} style={{ padding: "0", overflow: "auto", marginBottom: "14px" }} data-native-key="system-activity-930">
            <table className={ui.className("system-activity-931", "at")} id={"alls"} data-native-key="system-activity-931">
              <thead>
                <tr>
                  <th>Person</th>
                  <th>Role</th>
                  <th>Office</th>
                  <th>Total</th>
                  <th>Creates</th>
                  <th>Updates</th>
                  <th>Deletes</th>
                </tr>
              </thead>
              <tbody>
                {personRows.length === 0 ? (
                  <tr><td colSpan={7} style={{ color: "var(--muted)" }}>No user activity recorded</td></tr>
                ) : personRows.map((row) => {
                  const selectedDate = ui.value("system-activity-289", "") || new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())
                  return (
                    <tr
                      key={row.name}
                      style={{ cursor: row.actorId ? "pointer" : undefined }}
                      title={row.actorId ? `Open full-day page for ${row.name}` : undefined}
                      onClick={() => {
                        if (!row.actorId) return
                        ui.openActivityRecord?.(`/activity/system/person/${encodeURIComponent(row.actorId)}?date=${encodeURIComponent(selectedDate)}`)
                      }}
                    >
                      <td><b>{row.name}</b></td>
                      <td>{row.role}</td>
                      <td>{row.office}</td>
                      <td>{row.total}</td>
                      <td>{row.creates}</td>
                      <td>{row.updates}</td>
                      <td>{row.deletes}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className={ui.className("system-activity-933", "panel")} style={{ padding: "0", overflow: "auto", maxHeight: "560px" }} data-native-key="system-activity-933">
            <table className={ui.className("system-activity-934", "at")} id={"allt"} data-native-key="system-activity-934">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Person</th>
                  <th>Module</th>
                  <th>Action</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {allEvents.length === 0 ? (
                  <tr><td colSpan={5} style={{ color: "var(--muted)" }}>No audit events recorded</td></tr>
                ) : allEvents.slice(0, 200).map((ev) => (
                  <tr key={ev.id} style={{ cursor: "pointer" }} onClick={() => ui.openActivityRecord?.(`/activity/system/${encodeURIComponent(ev.id)}`)}>
                    <td>{new Date(ev.createdAt).toLocaleString()}</td>
                    <td>
                      {ev.actorId ? (
                        <Link
                          href={`/activity/system/person/${encodeURIComponent(ev.actorId)}?date=${encodeURIComponent(ev.istDate)}`}
                          onClick={(e) => e.stopPropagation()}
                          style={{ color: "#0F4A3A", fontWeight: 600 }}
                        >
                          {ev.actorName}
                        </Link>
                      ) : <b>{ev.actorName}</b>}
                    </td>
                    <td>{ev.moduleLabel}</td>
                    <td>{ev.actionBadge || ev.actionCode}</td>
                    <td>{ev.humanSummary || ev.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === "notif" && <PNotif ui={ui} />}
    </div>
  )
}

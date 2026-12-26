import { useCallback, useEffect, useState } from "react"
import { apiRequest } from "../../lib/api"
import { useNative } from "../NativeContext"
import Side from "./announcements/Side"
import Main from "./announcements/Main"

function AnnouncementsShellBody({ ui }) {
  const { user } = useNative()
  const isAdmin = String(user?.roleCode || "").toLowerCase() === "admin"

  const [rows, setRows] = useState([])
  const [roles, setRoles] = useState([])
  const [offices, setOffices] = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState("all")
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [audienceType, setAudienceType] = useState("all")
  const [audienceRoleIds, setAudienceRoleIds] = useState([])
  const [audienceOfficeIds, setAudienceOfficeIds] = useState([])
  const [audienceUserIds, setAudienceUserIds] = useState([])
  const [channels, setChannels] = useState(["App", "Email"])
  const [saving, setSaving] = useState(false)
  const [scheduleTargetId, setScheduleTargetId] = useState("")
  const [scheduleAt, setScheduleAt] = useState("")
  const [readStatusById, setReadStatusById] = useState({})
  const [deliveriesById, setDeliveriesById] = useState({})

  const unwrapList = (res) => {
    const v = res?.data ?? res
    return Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : []
  }

  const loadAnnouncements = useCallback(async () => {
    setLoading(true)
    try {
      const [annRes, roleRes, offRes, empRes] = await Promise.all([
        apiRequest("/announcements?page=1&pageSize=100").catch(() => null),
        isAdmin ? apiRequest("/roles?page=1&pageSize=100").catch(() => null) : Promise.resolve(null),
        isAdmin ? apiRequest("/offices?page=1&pageSize=100").catch(() => null) : Promise.resolve(null),
        isAdmin ? apiRequest("/employees?page=1&pageSize=200").catch(() => null) : Promise.resolve(null),
      ])
      setRows(annRes ? unwrapList(annRes) : [])
      if (roleRes) setRoles(unwrapList(roleRes))
      if (offRes) setOffices(unwrapList(offRes))
      if (empRes) setEmployees(unwrapList(empRes))
    } catch {
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [isAdmin])

  useEffect(() => {
    void loadAnnouncements()
  }, [loadAnnouncements])

  const toggleChannel = (ch) => {
    setChannels((prev) => (prev.includes(ch) ? prev.filter((x) => x !== ch) : [...prev, ch]))
  }

  const toggleId = (setter, id) => {
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      ui.notify?.("Title and message content are required.")
      return
    }
    if (!channels.length) {
      ui.notify?.("Select at least one delivery channel.")
      return
    }
    setSaving(true)
    try {
      await apiRequest("/announcements", {
        method: "POST",
        body: {
          title: title.trim(),
          content: content.trim(),
          audienceType,
          ...(audienceType === "roles" && audienceRoleIds.length ? { audienceRoleIds } : {}),
          ...(audienceType === "offices" && audienceOfficeIds.length ? { audienceOfficeIds } : {}),
          ...(audienceType === "users" && audienceUserIds.length ? { audienceUserIds } : {}),
          channels,
        },
      })
      setTitle("")
      setContent("")
      setAudienceRoleIds([])
      setAudienceOfficeIds([])
      setAudienceUserIds([])
      setShowForm(false)
      ui.notify?.("Announcement created as draft.")
      await loadAnnouncements()
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not create announcement.")
    } finally {
      setSaving(false)
    }
  }

  const handlePublish = async (row) => {
    try {
      await apiRequest(`/announcements/${encodeURIComponent(row.id)}/publish`, {
        method: "POST",
        body: { version: Number(row.version || 1) },
      })
      ui.notify?.("Announcement published to selected channels.")
      await loadAnnouncements()
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not publish announcement.")
    }
  }

  const handleSchedule = async (row) => {
    if (!scheduleAt) {
      ui.notify?.("Pick a future date and time to schedule.")
      return
    }
    try {
      await apiRequest(`/announcements/${encodeURIComponent(row.id)}/schedule`, {
        method: "POST",
        body: { scheduledAt: new Date(scheduleAt).toISOString(), version: Number(row.version || 1) },
      })
      setScheduleTargetId("")
      setScheduleAt("")
      ui.notify?.("Announcement scheduled.")
      await loadAnnouncements()
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not schedule announcement.")
    }
  }

  const handleCancelSchedule = async (row) => {
    try {
      await apiRequest(`/announcements/${encodeURIComponent(row.id)}/cancel-schedule`, {
        method: "POST",
        body: { version: Number(row.version || 1) },
      })
      ui.notify?.("Schedule cancelled — moved back to draft.")
      await loadAnnouncements()
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not cancel schedule.")
    }
  }

  const handleTogglePin = async (row) => {
    try {
      await apiRequest(`/announcements/${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        body: { pinned: !row.pinned, version: Number(row.version || 1) },
      })
      ui.notify?.(row.pinned ? "Announcement unpinned." : "Announcement pinned.")
      await loadAnnouncements()
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not update pin.")
    }
  }

  const handleMarkRead = async (row) => {
    try {
      await apiRequest(`/announcements/${encodeURIComponent(row.id)}/read`, { method: "POST", body: {} })
      ui.notify?.("Announcement acknowledged.")
      await loadAnnouncements()
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not acknowledge announcement.")
    }
  }

  const handleToggleReadStatus = async (row) => {
    if (readStatusById[row.id]) {
      setReadStatusById((prev) => { const next = { ...prev }; delete next[row.id]; return next })
      setDeliveriesById((prev) => { const next = { ...prev }; delete next[row.id]; return next })
      return
    }
    try {
      const [res, delRes] = await Promise.all([
        apiRequest(`/announcements/${encodeURIComponent(row.id)}/read-status?page=1&pageSize=200`),
        apiRequest(`/announcements/${encodeURIComponent(row.id)}/deliveries?page=1&pageSize=200`).catch(() => null),
      ])
      const recipients = unwrapList(res)
      setReadStatusById((prev) => ({ ...prev, [row.id]: recipients }))
      setDeliveriesById((prev) => ({ ...prev, [row.id]: delRes ? unwrapList(delRes) : [] }))
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not load read status.")
    }
  }

  const handleRemindUnread = async (row) => {
    try {
      await apiRequest(`/announcements/${encodeURIComponent(row.id)}/remind-unread`, {
        method: "POST",
        body: { channels: row.channels?.length ? row.channels : ["App"] },
      })
      ui.notify?.("Queued reminder for unread recipients.")
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not remind unread recipients.")
    }
  }

  const publishedCount = rows.filter((r) => String(r.status || "").toLowerCase() === "published").length
  const scheduledCount = rows.filter((r) => String(r.status || "").toLowerCase() === "scheduled").length
  const draftCount = rows.filter((r) => String(r.status || "draft").toLowerCase() === "draft").length
  const visibleRows = rows
    .filter((r) => {
      if (statusFilter === "all") return true
      return String(r.status || "draft").toLowerCase() === statusFilter
    })
    .slice()
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
  const empById = new Map(employees.map((e) => [e.id, e.fullName || e.name]))

  return (
    <div className={ui.className("announcements-166", "wrap")} id={"view"} data-native-key="announcements-166">
      <div className={ui.className("announcements-167", "hd")} data-native-key="announcements-167">
        <div data-native-key="announcements-168">
          <h1 data-native-key="announcements-169">
            {ui.heading("announcements-170", "Announce")}
            <em data-native-key="announcements-171">{ui.text("announcements-172", "ments.")}</em>
          </h1>
          <div className={ui.className("announcements-173", "sub")} data-native-key="announcements-173">
            {ui.text(
              "announcements-174",
              "Post once — it goes to the Grid app, email and WhatsApp together. Only admins can create announcements.",
            )}
          </div>
        </div>
        {isAdmin && (
          <div className={ui.className("announcements-175", "r")} data-native-key="announcements-175">
            <button
              className={ui.className("announcements-176", "btn pri")}
              id={"annnew"}
              type={"button"}
              data-native-key="announcements-176"
              onClick={() => setShowForm((s) => !s)}
            >
              {showForm ? "Close form" : "New announcement"}
            </button>
          </div>
        )}
      </div>

      <div className={ui.className("announcements-180", "kpis dk")} data-native-key="announcements-180">
        <div className="kpi">
          <div className="v">{rows.length}</div>
          <div className="l">Total announcements</div>
        </div>
        <div className="kpi good">
          <div className="v">{publishedCount}</div>
          <div className="l">Published</div>
        </div>
        <div className="kpi">
          <div className="v">{scheduledCount}</div>
          <div className="l">Scheduled</div>
        </div>
        <div className="kpi">
          <div className="v">{draftCount}</div>
          <div className="l">Drafts</div>
        </div>
      </div>

      {showForm && isAdmin && (
        <div className="panel v4p" style={{ marginBottom: 14 }}>
          <h3 style={{ marginTop: 0 }}>Create announcement</h3>
          <form onSubmit={handleCreate} style={{ display: "grid", gap: 10 }}>
            <div className="fl">
              <label>Title *</label>
              <input className="inp" placeholder="Announcement headline" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="fl">
              <label>Message *</label>
              <textarea className="inp" rows={3} style={{ height: "auto", padding: "8px 10px" }} placeholder="Write the announcement..." value={content} onChange={(e) => setContent(e.target.value)} />
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
              <div className="fl" style={{ minWidth: 180 }}>
                <label>Audience</label>
                <select className="sel" value={audienceType} onChange={(e) => setAudienceType(e.target.value)}>
                  <option value="all">Everyone</option>
                  <option value="roles">By role</option>
                  <option value="offices">By office</option>
                  <option value="users">Specific people</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 13 }}>
                <span className="muted" style={{ fontWeight: 600 }}>Channels:</span>
                {["App", "Email", "WhatsApp"].map((ch) => (
                  <label key={ch} style={{ display: "inline-flex", alignItems: "center", gap: 5, cursor: "pointer" }}>
                    <input type="checkbox" checked={channels.includes(ch)} onChange={() => toggleChannel(ch)} />
                    {ch}
                  </label>
                ))}
              </div>
            </div>
            {audienceType === "roles" && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {roles.map((r) => (
                  <label key={r.id} style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5 }}>
                    <input type="checkbox" checked={audienceRoleIds.includes(r.id)} onChange={() => toggleId(setAudienceRoleIds, r.id)} />
                    {r.name || r.code}
                  </label>
                ))}
              </div>
            )}
            {audienceType === "offices" && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {offices.map((o) => (
                  <label key={o.id} style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5 }}>
                    <input type="checkbox" checked={audienceOfficeIds.includes(o.id)} onChange={() => toggleId(setAudienceOfficeIds, o.id)} />
                    {o.name}
                  </label>
                ))}
              </div>
            )}
            {audienceType === "users" && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", maxHeight: 110, overflow: "auto" }}>
                {employees.map((e) => (
                  <label key={e.id} style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5 }}>
                    <input type="checkbox" checked={audienceUserIds.includes(e.id)} onChange={() => toggleId(setAudienceUserIds, e.id)} />
                    {e.fullName}
                  </label>
                ))}
              </div>
            )}
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn pri sm" type="submit" disabled={saving}>{saving ? "Creating…" : "Save draft"}</button>
              <button className="btn sm" type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
            {(title.trim() || content.trim()) && (
              <div className="note" style={{ marginTop: 8, fontSize: 12.5 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Live preview · {(channels || []).join(" · ") || "No channel"}</div>
                <div><b>{title || "Untitled announcement"}</b></div>
                <div style={{ whiteSpace: "pre-wrap", marginTop: 2 }}>{content || "Message preview appears here…"}</div>
              </div>
            )}
          </form>
        </div>
      )}

      <div className={ui.className("announcements-209", "grp")} style={{ display: "flex", gap: "6px", marginBottom: "12px" }}>
        {[
          ["all", `All (${rows.length})`],
          ["published", `Published (${publishedCount})`],
          ["scheduled", `Scheduled (${scheduledCount})`],
          ["draft", `Draft (${draftCount})`],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={statusFilter === key ? "btn pri sm" : "btn sm"}
            onClick={() => setStatusFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading && !rows.length ? (
        <div className="panel v4p muted" style={{ textAlign: "center", padding: 24 }}>Loading announcements…</div>
      ) : visibleRows.length === 0 ? (
        <div className="panel v4p muted" style={{ textAlign: "center", padding: 24 }}>
          No announcements in this view yet.
        </div>
      ) : (
        visibleRows.map((row) => {
          const st = String(row.status || "draft")
          const stLow = st.toLowerCase()
          const stCap = st.charAt(0).toUpperCase() + st.slice(1)
          const recipients = readStatusById[row.id]
          const deliveries = deliveriesById[row.id] || []
          const readCount = Array.isArray(recipients) ? recipients.filter((r) => r.readAt).length : null
          const channelStats = ["App", "Email", "WhatsApp"].map((ch) => {
            const list = deliveries.filter((d) => d.channel === ch)
            if (!list.length) return null
            const ok = list.filter((d) => ["delivered", "accepted", "read"].includes(d.status)).length
            return `${ch}: ${ok}/${list.length}`
          }).filter(Boolean)
          return (
            <div key={row.id} className="anc">
              <div style={{ width: "100%" }}>
                <h4>
                  {row.pinned && <span className="lockb" style={{ marginRight: 6 }}>Pinned</span>}
                  {row.title}
                  <span className={`ast ${stCap}`} style={{ marginLeft: 8 }}>{stCap}</span>
                </h4>
                <p>{row.content}</p>
                <div className="mm" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <span>{row.scheduledAt ? `Scheduled: ${new Date(row.scheduledAt).toLocaleString()}` : (row.publishedAt ? `Published: ${new Date(row.publishedAt).toLocaleString()}` : (row.createdAt ? new Date(row.createdAt).toLocaleString() : ""))}</span>
                  <span>· Audience: {row.audienceType || "all"}</span>
                  {(row.channels || []).map((ch) => (
                    <span key={ch} className={`chn ${ch}`}>{ch}</span>
                  ))}
                  <span style={{ marginLeft: "auto", display: "inline-flex", gap: 6, flexWrap: "wrap" }}>
                    {isAdmin && (
                      <button type="button" className="btn sm" onClick={() => handleTogglePin(row)}>
                        {row.pinned ? "Unpin" : "Pin"}
                      </button>
                    )}
                    {isAdmin && stLow === "draft" && (
                      <>
                        <button type="button" className="btn pri sm" onClick={() => handlePublish(row)}>Publish now</button>
                        <button type="button" className="btn sm" onClick={() => setScheduleTargetId((cur) => cur === row.id ? "" : row.id)}>Schedule</button>
                      </>
                    )}
                    {isAdmin && stLow === "scheduled" && (
                      <>
                        <button type="button" className="btn pri sm" onClick={() => handlePublish(row)}>Publish now</button>
                        <button type="button" className="btn sm" onClick={() => handleCancelSchedule(row)}>Cancel schedule</button>
                      </>
                    )}
                    {stLow === "published" && (
                      <>
                        <button type="button" className="btn sm" onClick={() => handleMarkRead(row)}>Acknowledge</button>
                        {isAdmin && (
                          <>
                            <button type="button" className="btn sm" onClick={() => handleToggleReadStatus(row)}>
                              {recipients ? "Hide tracking" : "Read & channel status"}
                            </button>
                            <button type="button" className="btn sm" onClick={() => handleRemindUnread(row)}>Remind unread</button>
                          </>
                        )}
                      </>
                    )}
                  </span>
                </div>
                {scheduleTargetId === row.id && (
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
                    <input className="inp" type="datetime-local" value={scheduleAt} onChange={(e) => setScheduleAt(e.target.value)} />
                    <button type="button" className="btn pri sm" onClick={() => handleSchedule(row)}>Confirm schedule</button>
                    <button type="button" className="btn sm" onClick={() => setScheduleTargetId("")}>Cancel</button>
                  </div>
                )}
                {Array.isArray(recipients) && (
                  <div className="note" style={{ marginTop: 8, fontSize: 12 }}>
                    <div>
                      <b>Acknowledged:</b> {readCount} of {recipients.length}
                      {channelStats.length ? ` · Delivery: ${channelStats.join(" · ")}` : ""}
                    </div>
                    <div style={{ marginTop: 3 }}>
                      {recipients.map((rec) => `${empById.get(rec.employeeId) || rec.employeeId} (${rec.readAt ? "Read" : "Unread"})`).join(", ") || "No recipients"}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}

export default function AnnouncementsScreen({ ui, shell = false }) {
  if (shell) return <AnnouncementsShellBody ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="announcements">
      <Side ui={ui} />
      {ui.text("announcements-137", "\n")}
      <Main ui={ui} />
    </div>
  )
}

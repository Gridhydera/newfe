import { useCallback, useEffect, useState } from "react"
import { apiRequest } from "../../lib/api"
import Side from "./announcements/Side"
import Main from "./announcements/Main"

function AnnouncementsShellBody({ ui }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState("all")
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [audienceType, setAudienceType] = useState("all")
  const [channels, setChannels] = useState(["app", "email"])
  const [saving, setSaving] = useState(false)

  const loadAnnouncements = useCallback(async () => {
    setLoading(true)
    try {
      const res = await apiRequest("/announcements?page=1&pageSize=100")
      const items = res?.data ?? res?.items ?? []
      setRows(Array.isArray(items) ? items : [])
    } catch {
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadAnnouncements()
  }, [loadAnnouncements])

  const toggleChannel = (ch) => {
    setChannels((prev) => (prev.includes(ch) ? prev.filter((x) => x !== ch) : [...prev, ch]))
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
          channels,
        },
      })
      setTitle("")
      setContent("")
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
      ui.notify?.("Announcement published.")
      await loadAnnouncements()
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not publish announcement.")
    }
  }

  const handleMarkRead = async (row) => {
    try {
      await apiRequest(`/announcements/${encodeURIComponent(row.id)}/read`, { method: "POST", body: {} })
      ui.notify?.("Marked as read.")
      await loadAnnouncements()
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not mark announcement read.")
    }
  }

  const publishedCount = rows.filter((r) => String(r.status || "").toLowerCase() === "published").length
  const scheduledCount = rows.filter((r) => String(r.status || "").toLowerCase() === "scheduled").length
  const draftCount = rows.filter((r) => String(r.status || "draft").toLowerCase() === "draft").length
  const visibleRows = rows.filter((r) => {
    if (statusFilter === "all") return true
    return String(r.status || "draft").toLowerCase() === statusFilter
  })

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

      {showForm && (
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
                </select>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 13 }}>
                <span className="muted" style={{ fontWeight: 600 }}>Channels:</span>
                {["app", "email", "whatsapp"].map((ch) => (
                  <label key={ch} style={{ display: "inline-flex", alignItems: "center", gap: 5, cursor: "pointer", textTransform: "capitalize" }}>
                    <input type="checkbox" checked={channels.includes(ch)} onChange={() => toggleChannel(ch)} />
                    {ch}
                  </label>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn pri sm" type="submit" disabled={saving}>{saving ? "Creating…" : "Save draft"}</button>
              <button className="btn sm" type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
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
          const stCap = st.charAt(0).toUpperCase() + st.slice(1)
          return (
            <div key={row.id} className="anc">
              <div>
                <h4>
                  {row.title}
                  <span className={`ast ${stCap}`} style={{ marginLeft: 8 }}>{stCap}</span>
                </h4>
                <p>{row.content}</p>
                <div className="mm" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <span>{row.createdAt ? new Date(row.createdAt).toLocaleString() : ""}</span>
                  <span>· Audience: {row.audienceType || "all"}</span>
                  {(row.channels || []).map((ch) => (
                    <span key={ch} className={`chn ${ch}`}>{ch}</span>
                  ))}
                  <span style={{ marginLeft: "auto", display: "inline-flex", gap: 6 }}>
                    {st.toLowerCase() === "draft" && (
                      <button type="button" className="btn pri sm" onClick={() => handlePublish(row)}>
                        Publish
                      </button>
                    )}
                    {st.toLowerCase() === "published" && (
                      <button type="button" className="btn sm" onClick={() => handleMarkRead(row)}>
                        Mark read
                      </button>
                    )}
                  </span>
                </div>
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

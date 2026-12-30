import { useEffect, useState } from "react"
import { apiRequest } from "../../../lib/api"
import V4cols from "./V4cols"
import { renderTableRow3 } from "./rows"
import data from "./data.json"

export default function DivBlock({ ui }) {
  const ch = ui.channelsState || {}
  const [metaTemplates, setMetaTemplates] = useState([])
  useEffect(() => {
    let active = true
    apiRequest("/api/v1/whatsapp/templates")
      .then((res) => {
        if (active && Array.isArray(res?.items)) setMetaTemplates(res.items)
      })
      .catch(() => {})
    return () => { active = false }
  }, [])
  const rawTemplates = Array.isArray(ch.templates) && ch.templates.length > 0 ? ch.templates : metaTemplates
  const templates = rawTemplates.map((tpl) => {
    if (tpl.components) {
      const bodyText = tpl.components.find((c) => c.type === "BODY")?.text || ""
      return {
        id: tpl.id || tpl.name,
        code: tpl.name,
        category: tpl.category || "UTILITY",
        language: tpl.language || "en",
        subject: bodyText.slice(0, 70) || tpl.name,
        active: tpl.status === "APPROVED",
        statusLabel: tpl.status || "PENDING",
      }
    }
    return tpl
  })
  const [code, setCode] = useState("")
  const [name, setName] = useState("")
  const [category, setCategory] = useState("Utility")
  const [language, setLanguage] = useState("English")
  const [subject, setSubject] = useState("")
  const [content, setContent] = useState("")
  const [creating, setCreating] = useState(false)

  const createTemplate = async (event) => {
    event.preventDefault()
    if (!code.trim() || !name.trim() || !content.trim()) {
      if (ui.notify) ui.notify("Template code, name and message content are required.")
      return
    }
    setCreating(true)
    try {
      const res = await apiRequest("/notification-templates", {
        method: "POST",
        body: {
          code: code.trim().toLowerCase().replace(/\s+/g, "_"),
          name: name.trim(),
          channel: "whatsapp",
          subject: subject.trim() || category,
          content: content.trim(),
          language: language.trim() || "English",
          active: true,
        },
      })
      const created = res?.data || res
      if (ui.setChannelsState && created) {
        ui.setChannelsState((prev) => ({
          ...prev,
          templates: [created, ...(prev.templates || [])],
          showNewTemplate: false,
        }))
      }
      setCode("")
      setName("")
      setSubject("")
      setContent("")
      if (ui.notify) ui.notify("Notification template created.")
    } catch (err) {
      if (ui.notify) ui.notify(err?.payload?.error?.message || err?.message || "Could not create template.")
    } finally {
      setCreating(false)
    }
  }

  return (
    <div
      data-v4set={"channels"}
      data-native-key="settings-channels-209"
    >
      <V4cols ui={ui} />
      <div className={ui.className("settings-channels-296", "panel v4p")} data-native-key="settings-channels-296">
        <h3 data-native-key="settings-channels-297" onClick={(event) => ui.fold("settings-channels-297", event)}>
          {ui.text("settings-channels-298", "WhatsApp templates")}
        </h3>
        <div
          className={ui.className("settings-channels-299", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-channels-299"
        >
          {ui.text(
            "settings-channels-300",
            "WhatsApp only allows pre-approved messages for business-started chats. New templates take up to a day to be reviewed.",
          )}
        </div>
        <div className={ui.className("settings-channels-301", "tw")} data-native-key="settings-channels-301">
          <table className={ui.className("settings-channels-302", "at")} data-native-key="settings-channels-302">
            <tbody data-native-key="settings-channels-303">
              {ch.loaded ? (
                <>
                  {renderTableRow3[0](ui, data.tableRow3[0])}
                  {templates.length > 0 ? (
                    templates.map((tpl) => (
                      <tr key={tpl.id || tpl.code}>
                        <td>
                          <b className="mono">{tpl.code || tpl.name}</b>
                        </td>
                        <td>{tpl.category || "Utility"}</td>
                        <td>{tpl.language || "English"}</td>
                        <td>{tpl.subject || tpl.name || tpl.content}</td>
                        <td>
                          <span className={tpl.active !== false ? "v4st ok" : "v4st pend"}>
                            {tpl.statusLabel || (tpl.active !== false ? "Approved" : "Pending review")}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} style={{ color: "var(--muted)", textAlign: "center", padding: "16px" }}>
                        No templates created yet. Click &ldquo;New template&rdquo; below to add one.
                      </td>
                    </tr>
                  )}
                </>
              ) : (
                ui.rows("settings-channels-303", <>{data.tableRow3.map((row) => renderTableRow3[row[0]](ui, row))}</>)
              )}
            </tbody>
          </table>
        </div>
        <button
          className={ui.className("settings-channels-380", "btn sm")}
          id={"v4tnew"}
          style={{ marginTop: "10px" }}
          type={"button"}
          data-native-key="settings-channels-380"
          onClick={(event) => ui.activate("settings-channels-380", event)}
        >
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="settings-channels-381"
          >
            <path d={"M12 5v14M5 12h14"} data-native-key="settings-channels-382"></path>
          </svg>
          {ui.text("settings-channels-383", "New template")}
        </button>
        {ch.showNewTemplate && (
          <form
            onSubmit={createTemplate}
            style={{
              marginTop: "12px",
              paddingTop: "12px",
              borderTop: "1px solid var(--border, rgba(16, 40, 29, 0.1))",
            }}
          >
            <div className="v4grid">
              <div className="fl">
                <label>Template code</label>
                <input
                  className="inp"
                  placeholder="e.g. lead_followup"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </div>
              <div className="fl">
                <label>Template name</label>
                <input
                  className="inp"
                  placeholder="e.g. Lead follow-up reminder"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="fl">
                <label>Category</label>
                <select className="sel" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="Utility">Utility</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Authentication">Authentication</option>
                </select>
              </div>
              <div className="fl">
                <label>Language</label>
                <input
                  className="inp"
                  placeholder="English"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                />
              </div>
              <div className="fl">
                <label>Used for / Subject</label>
                <input
                  className="inp"
                  placeholder="e.g. Follow-up alerts"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="fl" style={{ gridColumn: "1 / -1" }}>
                <label>Message body (use {"{{1}}"} for variables)</label>
                <textarea
                  className="inp"
                  rows={3}
                  style={{ height: "auto", padding: "8px 10px" }}
                  placeholder="Hi {{1}}, your follow-up with {{2}} is scheduled for today."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
              <button className="btn pri sm" type="submit" disabled={creating}>
                {creating ? "Creating…" : "Create template"}
              </button>
              <button
                className="btn sm"
                type="button"
                onClick={() => ui.setChannelsState && ui.setChannelsState((prev) => ({ ...prev, showNewTemplate: false }))}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
      <div className={ui.className("settings-channels-384", "panel v4p")} data-native-key="settings-channels-384">
        <h3 data-native-key="settings-channels-385" onClick={(event) => ui.fold("settings-channels-385", event)}>
          {ui.text("settings-channels-386", "Change history")}
        </h3>
        <div
          className={ui.className("settings-channels-387", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-channels-387"
        >
          {ui.text("settings-channels-388", "Every change here is also written to System Activity.")}
        </div>
        <div className={ui.className("settings-channels-389", "hist")} data-native-key="settings-channels-389">
          <div className={ui.className("settings-channels-390", "hi")} data-native-key="settings-channels-390">
            <span
              className={ui.className("settings-channels-391", "bi")}
              style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
              data-native-key="settings-channels-391"
            >
              <svg
                width={"12"}
                height={"12"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-channels-392"
              >
                <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-channels-393"></path>
              </svg>
            </span>
            <div data-native-key="settings-channels-394">
              <b data-native-key="settings-channels-395">{ui.text("settings-channels-396", "Naveen Kumar S")}</b>
              {ui.text("settings-channels-397", " · WhatsApp template announcement: approved (English, Telugu)")}
              <small data-native-key="settings-channels-398">
                {ui.text("settings-channels-399", "02 Nov 2026, 04:22 pm")}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

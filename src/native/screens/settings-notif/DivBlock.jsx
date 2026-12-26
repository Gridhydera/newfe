import { useEffect, useState } from "react"
import { apiRequest } from "../../../lib/api"

export default function DivBlock({ ui }) {
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(true)
  const [quietHoursStart, setQuietHoursStart] = useState("21:00")
  const [quietHoursEnd, setQuietHoursEnd] = useState("08:00")
  const [urgentBypass, setUrgentBypass] = useState(true)
  const [digestEnabled, setDigestEnabled] = useState(true)
  const [digestTime, setDigestTime] = useState("08:30")
  const [version, setVersion] = useState(1)
  const [saving, setSaving] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    apiRequest("/settings/notifications")
      .then((res) => {
        if (!active) return
        const s = res?.data ?? res ?? {}
        if (s.quietHoursEnabled !== undefined) setQuietHoursEnabled(Boolean(s.quietHoursEnabled))
        if (s.quietHoursStart) setQuietHoursStart(s.quietHoursStart)
        if (s.quietHoursEnd) setQuietHoursEnd(s.quietHoursEnd)
        if (s.urgentBypass !== undefined) setUrgentBypass(Boolean(s.urgentBypass))
        if (s.digestEnabled !== undefined) setDigestEnabled(Boolean(s.digestEnabled))
        if (s.digestTime) setDigestTime(s.digestTime)
        if (s.version) setVersion(Number(s.version))
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoaded(true)
      })
    return () => { active = false }
  }, [])

  const saveSettings = async () => {
    setSaving(true)
    try {
      const res = await apiRequest("/settings/notifications", {
        method: "PATCH",
        body: {
          quietHoursEnabled,
          quietHoursStart,
          quietHoursEnd,
          urgentBypass,
          digestEnabled,
          digestTime,
          version,
        },
      })
      const saved = res?.data ?? res ?? {}
      if (saved.version) setVersion(Number(saved.version))
      ui.notify?.("Notification settings saved.")
    } catch (err) {
      ui.notify?.(err?.payload?.error?.message || err?.message || "Could not save notification settings.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div data-v4set={"notif"} data-native-key="settings-notif-209">
      <div className="panel v4p">
        <h3>Quiet hours &amp; daily digest</h3>
        <div className="note" style={{ margin: "-4px 0 12px" }}>
          Control when Grid holds non-urgent notifications and when the daily summary digest is sent.
        </div>
        {!loaded ? (
          <div className="muted">Loading notification settings…</div>
        ) : (
          <div className="v4grid">
            <div className="fl">
              <label style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <input type="checkbox" checked={quietHoursEnabled} onChange={(e) => setQuietHoursEnabled(e.target.checked)} />
                Enable quiet hours
              </label>
            </div>
            <div className="fl">
              <label style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <input type="checkbox" checked={urgentBypass} onChange={(e) => setUrgentBypass(e.target.checked)} />
                Allow urgent alerts during quiet hours
              </label>
            </div>
            <div className="fl">
              <label>Quiet hours start</label>
              <input className="inp" type="time" value={quietHoursStart} onChange={(e) => setQuietHoursStart(e.target.value)} />
            </div>
            <div className="fl">
              <label>Quiet hours end</label>
              <input className="inp" type="time" value={quietHoursEnd} onChange={(e) => setQuietHoursEnd(e.target.value)} />
            </div>
            <div className="fl">
              <label style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <input type="checkbox" checked={digestEnabled} onChange={(e) => setDigestEnabled(e.target.checked)} />
                Enable daily digest email
              </label>
            </div>
            <div className="fl">
              <label>Daily digest time</label>
              <input className="inp" type="time" value={digestTime} onChange={(e) => setDigestTime(e.target.value)} />
            </div>
          </div>
        )}
        <div style={{ marginTop: 14 }}>
          <button className="btn pri sm" type="button" disabled={saving || !loaded} onClick={saveSettings}>
            {saving ? "Saving…" : "Save notification settings"}
          </button>
        </div>
      </div>
    </div>
  )
}

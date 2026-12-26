import { useEffect, useState } from "react"
import { apiRequest } from "../../../lib/api"
import V4p from "./V4p"
import { renderDivItem1 } from "./rows"
import data from "./data.json"

export default function V4cols({ ui }) {
  const ch = ui.channelsState || {}
  const [provider, setProvider] = useState(ch.emailProvider === "zoho_mail" ? "zoho_mail" : "smtp")
  const [host, setHost] = useState(ch.emailHost || "")
  const [port, setPort] = useState(String(ch.emailPort || 587))
  const [secure, setSecure] = useState(Boolean(ch.emailSecure))
  const [user, setUser] = useState(ch.emailUser || "")
  const [password, setPassword] = useState("")
  const [saving, setSaving] = useState(false)
  const [testRecipient, setTestRecipient] = useState(ui.userEmail || "")
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState(null)

  useEffect(() => {
    if (!testRecipient && ui.userEmail) setTestRecipient(ui.userEmail)
  }, [ui.userEmail, testRecipient])

  useEffect(() => {
    if (!ch.loaded) return
    const nextProv = ch.emailProvider === "zoho_mail" || ch.emailProvider === "zoho" ? "zoho_mail" : "smtp"
    setProvider(nextProv)
    if (ch.emailHost) setHost(ch.emailHost)
    if (ch.emailPort) setPort(String(ch.emailPort))
    setSecure(Boolean(ch.emailSecure))
    if (ch.emailUser) setUser(ch.emailUser)
  }, [ch.loaded, ch.emailProvider, ch.emailHost, ch.emailPort, ch.emailSecure, ch.emailUser])

  const selectProvider = (next) => {
    setProvider(next)
    if (next === "zoho_mail") {
      if (!host || !host.includes("zoho")) setHost("smtp.zoho.in")
      setPort("465")
      setSecure(true)
    } else {
      if (host === "smtp.zoho.in" || host === "smtp.zoho.com") setHost("")
      setPort("587")
      setSecure(false)
    }
  }

  const saveEmailConnection = async () => {
    setSaving(true)
    try {
      const fromEmail = String(ui.value("settings-channels-234", "") || user).trim()
      const res = await apiRequest("/settings/channels/email/credentials", {
        method: "PUT",
        body: {
          provider,
          credentialValues: {
            host: host.trim(),
            port: Number(port || (provider === "zoho_mail" ? 465 : 587)),
            secure: Boolean(secure),
            user: user.trim(),
            ...(password ? { password } : {}),
            ...(fromEmail ? { from: fromEmail } : {}),
          },
        },
      })
      const saved = res?.data || res || {}
      setPassword("")
      if (ui.setChannelsState) {
        ui.setChannelsState((prev) => ({
          ...prev,
          emailConfigured: true,
          emailProvider: saved.provider || provider,
          emailHost: saved.host || host.trim(),
          emailPort: saved.port || Number(port),
          emailSecure: saved.secure ?? secure,
          emailUser: saved.user || user.trim(),
        }))
      }
      if (ui.notify) ui.notify(provider === "zoho_mail" ? "Zoho Mail SMTP connected." : "SMTP connection saved.")
    } catch (err) {
      if (ui.notify) ui.notify(err?.payload?.error?.message || err?.message || "Could not save email credentials.")
    } finally {
      setSaving(false)
    }
  }

  const sendTestEmail = async (e) => {
    e?.stopPropagation?.()
    const recipient = String(testRecipient || ui.userEmail || user || "").trim()
    if (!recipient) {
      setTestResult({ ok: false, message: "Enter a recipient email address to send a test mail." })
      return
    }
    setTesting(true)
    setTestResult(null)
    try {
      const res = await apiRequest("/settings/channels/email/test", {
        method: "POST",
        body: { recipient },
      })
      const out = res?.data || res || {}
      const msg = `Test email sent to ${out.recipient || recipient}.`
      setTestResult({ ok: true, message: msg })
      if (ui.notify) ui.notify(msg)
    } catch (err) {
      const msg = err?.payload?.error?.message || err?.message || "Could not send test email."
      setTestResult({ ok: false, message: msg })
      if (ui.notify) ui.notify(msg)
    } finally {
      setTesting(false)
    }
  }

  const emailStatusLabel = ch.emailConfigured
    ? (ch.emailProvider === "zoho_mail" || ch.emailProvider === "zoho" ? "Connected · Zoho Mail" : "Connected · SMTP")
    : "Not configured"

  return (
    <div className={ui.className("settings-channels-210", "v4cols")} data-native-key="settings-channels-210">
      <div className={ui.className("settings-channels-211", "panel v4p")} data-native-key="settings-channels-211">
        <h3 data-native-key="settings-channels-212" onClick={(event) => ui.fold("settings-channels-212", event)}>
          <svg
            width={"15"}
            height={"15"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="settings-channels-213"
          >
            <rect x={"3"} y={"5"} width={"18"} height={"14"} rx={"2"} data-native-key="settings-channels-214"></rect>
            <path d={"m3 7 9 6 9-6"} data-native-key="settings-channels-215"></path>
          </svg>
          {ui.text("settings-channels-216", " Email")}
        </h3>
        <div
          className={ui.className("settings-channels-217", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-channels-217"
        >
          {ui.text(
            "settings-channels-218",
            "Grid’s emails — reminders, leave decisions, announcements and the digest.",
          )}
        </div>
        <div className={ui.className("settings-channels-219", "v4chips")} data-native-key="settings-channels-219">
          <span
            className={ui.className("settings-channels-220", ch.emailConfigured ? "v4st ok" : "v4st pend")}
            data-native-key="settings-channels-220"
          >
            {ch.loaded ? emailStatusLabel : ui.text("settings-channels-221", "Connected")}
          </span>
          {ch.emailUser && (
            <span className="v4st" style={{ background: "var(--surface-2, #f5f3ef)" }}>
              {ch.emailUser}
            </span>
          )}
        </div>
        <div className={ui.className("settings-channels-226", "v4grid")} data-native-key="settings-channels-226">
          {data.divItem1.map((row) => renderDivItem1[row[0]](ui, row))}
        </div>
        <div
          style={{
            marginTop: "14px",
            paddingTop: "14px",
            borderTop: "1px solid var(--border, rgba(16, 40, 29, 0.1))",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
            <b style={{ fontSize: "12.5px" }}>Mail server connection</b>
            <div style={{ display: "flex", gap: "6px" }}>
              <button
                type="button"
                className={provider === "smtp" ? "btn pri sm" : "btn sm"}
                onClick={() => selectProvider("smtp")}
              >
                SMTP
              </button>
              <button
                type="button"
                className={provider === "zoho_mail" ? "btn pri sm" : "btn sm"}
                onClick={() => selectProvider("zoho_mail")}
              >
                Zoho Mail
              </button>
            </div>
          </div>
          {provider === "zoho_mail" && (
            <div className="note" style={{ marginBottom: "10px" }}>
              Connect your Zoho Mail account via SMTP (<code>smtp.zoho.in</code> or <code>smtp.zoho.com</code>). Use a Zoho App Password if 2FA is enabled.
            </div>
          )}
          <div className="v4grid">
            <div className="fl">
              <label>SMTP Host</label>
              <input
                className="inp"
                placeholder={provider === "zoho_mail" ? "smtp.zoho.in" : "smtp.example.com"}
                value={host}
                onChange={(e) => setHost(e.target.value)}
              />
            </div>
            <div className="fl">
              <label>Port &amp; Security</label>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <input
                  className="inp"
                  type="number"
                  style={{ width: "90px" }}
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                />
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", textTransform: "none", letterSpacing: 0, cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={secure}
                    onChange={(e) => setSecure(e.target.checked)}
                  />
                  SSL / TLS
                </label>
              </div>
            </div>
            <div className="fl">
              <label>{provider === "zoho_mail" ? "Zoho Mail Address" : "SMTP Username"}</label>
              <input
                className="inp"
                type="email"
                placeholder="grid@clearenergy.ai"
                value={user}
                onChange={(e) => setUser(e.target.value)}
              />
            </div>
            <div className="fl">
              <label>{provider === "zoho_mail" ? "Zoho App Password" : "SMTP Password"}</label>
              <input
                className="inp"
                type="password"
                placeholder={ch.emailConfigured ? "•••••••• (saved — leave blank to keep)" : "Enter password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" }}>
            <button
              className="btn pri sm"
              type="button"
              disabled={saving}
              onClick={saveEmailConnection}
            >
              {saving ? "Saving…" : provider === "zoho_mail" ? "Connect Zoho Mail" : "Save SMTP connection"}
            </button>
          </div>
          <div
            style={{
              marginTop: "12px",
              paddingTop: "12px",
              borderTop: "1px dashed var(--border, rgba(16, 40, 29, 0.12))",
            }}
          >
            <label style={{ display: "block", fontSize: "11px", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "6px" }}>
              Send a test email
            </label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
              <input
                className="inp"
                type="email"
                style={{ flex: "1 1 200px" }}
                placeholder="recipient@clearenergy.ai"
                value={testRecipient}
                onChange={(e) => setTestRecipient(e.target.value)}
              />
              <button
                className={ui.className("settings-channels-243", "btn sm")}
                data-v4test={"email"}
                type={"button"}
                disabled={testing}
                data-native-key="settings-channels-243"
                onClick={sendTestEmail}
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
                  data-native-key="settings-channels-244"
                >
                  <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="settings-channels-245"></path>
                </svg>
                {testing ? "Sending…" : "Send test email"}
              </button>
            </div>
            {testResult && (
              <div
                style={{
                  marginTop: "8px",
                  fontSize: "12px",
                  color: testResult.ok ? "var(--primary, #1b5e3f)" : "var(--danger, #b42318)",
                }}
              >
                {testResult.message}
              </div>
            )}
          </div>
        </div>
      </div>
      <V4p ui={ui} />
    </div>
  )
}

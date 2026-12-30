import { useEffect, useState } from "react"
import { apiRequest } from "../../../lib/api"

export function useWhatsappChannelLive() {
  const [waSettings, setWaSettings] = useState(null)
  const [optedOut, setOptedOut] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    Promise.allSettled([
      apiRequest("/api/v1/whatsapp/settings"),
      apiRequest("/api/v1/whatsapp/contacts?consentStatus=opted_out"),
    ]).then(([settingsRes, optedRes]) => {
      if (!active) return
      if (settingsRes.status === "fulfilled" && settingsRes.value) {
        setWaSettings(settingsRes.value)
      }
      if (optedRes.status === "fulfilled" && Array.isArray(optedRes.value?.items)) {
        setOptedOut(optedRes.value.items)
      }
      setLoaded(true)
    })
    return () => {
      active = false
    }
  }, [])

  const optedOutSummary = !loaded
    ? "Loading…"
    : optedOut.length === 0
      ? "0 people"
      : optedOut.length === 1
        ? `1 person · ${optedOut[0].displayName || optedOut[0].phoneNumber || "Contact"}`
        : `${optedOut.length} people · ${optedOut
            .slice(0, 2)
            .map((c) => c.displayName || c.phoneNumber)
            .join(", ")}${optedOut.length > 2 ? ` +${optedOut.length - 2} more` : ""}`

  return { waSettings, optedOutSummary, loaded }
}

export function WhatsappBusinessLiveHeader({ ui }) {
  const { waSettings, optedOutSummary, loaded } = useWhatsappChannelLive()
  const configured = Boolean(waSettings?.configured)
  const numberLabel = !loaded
    ? "Loading…"
    : waSettings?.registeredNumber || (waSettings?.phoneNumberId ? `Phone ID ${waSettings.phoneNumberId}` : "Not configured")
  const displayName = !loaded ? "Loading…" : waSettings?.verifiedName || "Clear Energy"

  return (
    <>
      <div className={ui.className("settings-channels-255", "v4chips")} data-native-key="settings-channels-255">
        <span
          className={ui.className("settings-channels-256", configured ? "v4st ok" : "v4st pend")}
          data-native-key="settings-channels-256"
        >
          {!loaded ? "Checking…" : configured ? "Connected" : "Setup needed"}
        </span>
        <span className={ui.className("settings-channels-258", "v4st ok")} data-native-key="settings-channels-258">
          API {waSettings?.apiVersion || "v25.0"}
        </span>
        {waSettings?.businessAccountId && (
          <span className={ui.className("settings-channels-260", "v4st")} data-native-key="settings-channels-260">
            WABA: {waSettings.businessAccountId}
          </span>
        )}
      </div>
      <dl className={ui.className("settings-channels-262", "kv")} style={{ margin: "4px 0 8px" }} data-native-key="settings-channels-262">
        <dt>Number</dt>
        <dd>{numberLabel}</dd>
        <dt>Display name</dt>
        <dd>{displayName}</dd>
        <dt>Opted out</dt>
        <dd>{optedOutSummary}</dd>
      </dl>
    </>
  )
}

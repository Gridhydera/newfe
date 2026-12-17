import VmMap from "./VmMap"

export default function DivBlock({ ui }) {
  return (
    <div
      data-native-key="lead-detail-404"
      hidden={ui.hasLiveLead}
      style={{ display: ui.hasLiveLead ? "none" : undefined }}
    >
      <VmMap ui={ui} />
      {ui.text("lead-detail-446", "\n      ")}
      <div className={ui.className("lead-detail-447", "vm-meta")} data-native-key="lead-detail-447">
        <span data-native-key="lead-detail-448">
          {ui.text("lead-detail-449", "Site pin ")}
          <b className={ui.className("lead-detail-450", "mono")} data-native-key="lead-detail-450">
            {ui.text("lead-detail-451", "17.0575, 79.2684")}
          </b>
        </span>
        <a
          href={"https://www.google.com/maps?q=17.0575,79.2684"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="lead-detail-452"
          onClick={(event) => ui.activate("lead-detail-452", event)}
        >
          {ui.text("lead-detail-453", "Open in Google Maps ↗")}
        </a>
      </div>
    </div>
  )
}

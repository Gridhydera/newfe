export default function Toolbar({ ui }) {
  return (
    <div
      className={ui.className("leads-teaas-504", "toolbar")}
      style={{ marginTop: "-4px", display: "none" }}
      data-native-key="leads-teaas-504"
    >
      {ui.text("leads-teaas-505", "\n    ")}
      <span
        className={ui.className("leads-teaas-506", `chip${ui.leadScopeActive("mine") ? " on" : ""}`)}
        id={"ldMineChip"}
        style={{ cursor: "pointer" }}
        data-native-key="leads-teaas-506"
        onClick={(event) => {
          event.preventDefault()
          ui.toggleLeadScope("mine")
        }}
      >
        {ui.text("leads-teaas-507", "My leads")}
      </span>
      {ui.text("leads-teaas-508", "\n    ")}
      <span
        className={ui.className("leads-teaas-509", `chip${ui.leadScopeActive("due") ? " on" : ""}`)}
        id={"ldDueChip"}
        style={{ cursor: "pointer" }}
        data-native-key="leads-teaas-509"
        onClick={(event) => {
          event.preventDefault()
          ui.toggleLeadScope("due")
        }}
      >
        {ui.text("leads-teaas-510", "Follow-ups due ")}
        <span className={ui.className("leads-teaas-511", "cnt")} data-native-key="leads-teaas-511">
          {ui.text("leads-teaas-512", "9")}
        </span>
      </span>
      {ui.text("leads-teaas-513", "\n    ")}
      <span
        className={ui.className("leads-teaas-514", `chip${ui.leadScopeActive("open") ? " on" : ""}`)}
        id={"ldOpenChip"}
        style={{ cursor: "pointer" }}
        data-native-key="leads-teaas-514"
        onClick={(event) => {
          event.preventDefault()
          ui.toggleLeadScope("open")
        }}
      >
        {ui.text("leads-teaas-515", "Open only")}
      </span>
      {ui.text("leads-teaas-516", "\n    ")}
      <a
        href={"#"}
        id={"ldClear"}
        hidden={true}
        style={{ fontSize: "12px", fontWeight: "600", color: "var(--primary)" }}
        data-native-key="leads-teaas-517"
        onClick={(event) => ui.activate("leads-teaas-517", event)}
      >
        {ui.text("leads-teaas-518", "Clear filters")}
      </a>
      {ui.text("leads-teaas-519", "\n    ")}
      <span id={"ldScope"} style={{ fontSize: "12px", color: "var(--muted)" }} data-native-key="leads-teaas-520"></span>
      {ui.text("leads-teaas-521", "\n    ")}
      <span style={{ flex: "1" }} data-native-key="leads-teaas-522"></span>
      {ui.text("leads-teaas-523", "\n    ")}
      <span className={ui.className("leads-teaas-524", "count")} id={"ldCount"} data-native-key="leads-teaas-524">
        {ui.text("leads-teaas-525", "29 of 29")}
      </span>
      {ui.text("leads-teaas-526", "\n    ")}
      <button
        className={ui.className("leads-teaas-527", "btn")}
        type={"button"}
        data-native-key="leads-teaas-527"
        onClick={(event) => ui.activate("leads-teaas-527", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="leads-teaas-528"
        >
          <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="leads-teaas-529"></path>
        </svg>
        {ui.text("leads-teaas-530", " Import")}
      </button>
      {ui.text("leads-teaas-531", "\n    ")}
      <button
        className={ui.className("leads-teaas-532", "btn")}
        type={"button"}
        data-native-key="leads-teaas-532"
        onClick={(event) => ui.activate("leads-teaas-532", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="leads-teaas-533"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="leads-teaas-534"></path>
        </svg>
        {ui.text("leads-teaas-535", " Download ")}
        <span className={ui.className("leads-teaas-536", "muted")} data-native-key="leads-teaas-536">
          {ui.text("leads-teaas-537", "CSV · Excel")}
        </span>
      </button>
      <span className={ui.className("leads-teaas-538", "mk")} data-native-key="leads-teaas-538">
        {ui.text("leads-teaas-539", "9")}
      </span>
      {ui.text("leads-teaas-540", "\n    ")}
      <button
        className={ui.className("leads-teaas-541", "btn primary")}
        type={"button"}
        data-native-key="leads-teaas-541"
        onClick={(event) => ui.activate("leads-teaas-541", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="leads-teaas-542"
        >
          <path d={"M12 5v14M5 12h14"} data-native-key="leads-teaas-543"></path>
        </svg>
        {ui.text("leads-teaas-544", " New lead")}
      </button>
      {ui.text("leads-teaas-545", "\n  ")}
    </div>
  )
}

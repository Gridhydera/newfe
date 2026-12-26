export default function Toolbar({ ui }) {
  return (
    <div className={ui.className("leads-504", "toolbar")} style={{ marginTop: "-4px" }} data-native-key="leads-504">
      {ui.text("leads-505", "\n    ")}
      <span
        className={ui.className("leads-506", `chip${ui.leadScopeActive("mine") ? " on" : ""}`)}
        id={"ldMineChip"}
        style={{ cursor: "pointer" }}
        data-native-key="leads-506"
        onClick={(event) => {
          event.preventDefault()
          ui.toggleLeadScope("mine")
        }}
      >
        {ui.text("leads-507", "My leads")}
      </span>
      {ui.text("leads-508", "\n    ")}
      <span
        className={ui.className("leads-509", `chip${ui.leadScopeActive("due") ? " on" : ""}`)}
        id={"ldDueChip"}
        style={{ cursor: "pointer" }}
        data-native-key="leads-509"
        onClick={(event) => {
          event.preventDefault()
          ui.toggleLeadScope("due")
        }}
      >
        {ui.text("leads-510", "Follow-ups due ")}
        <span className={ui.className("leads-511", "cnt")} data-native-key="leads-511">
          {ui.text("leads-512", "9")}
        </span>
      </span>
      {ui.text("leads-513", "\n    ")}
      <span
        className={ui.className("leads-514", `chip${ui.leadScopeActive("open") ? " on" : ""}`)}
        id={"ldOpenChip"}
        style={{ cursor: "pointer" }}
        data-native-key="leads-514"
        onClick={(event) => {
          event.preventDefault()
          ui.toggleLeadScope("open")
        }}
      >
        {ui.text("leads-515", "Open only")}
      </span>
      {ui.text("leads-516", "\n    ")}
      <a
        href={"#"}
        id={"ldClear"}
        hidden={!ui.hasActiveLeadFilters?.()}
        style={{ fontSize: "12px", fontWeight: "600", color: "var(--primary)" }}
        data-native-key="leads-517"
        onClick={(event) => {
          event.preventDefault()
          ui.clearLeadFilters?.()
        }}
      >
        {ui.text("leads-518", "Clear filters")}
      </a>
      {ui.text("leads-519", "\n    ")}
      <span id={"ldScope"} style={{ fontSize: "12px", color: "var(--muted)" }} data-native-key="leads-520"></span>
      {ui.text("leads-521", "\n    ")}
      <span style={{ flex: "1" }} data-native-key="leads-522"></span>
      {ui.text("leads-523", "\n    ")}
      <span className={ui.className("leads-524", "count")} id={"ldCount"} data-native-key="leads-524">
        {ui.text("leads-525", "29 of 29")}
      </span>
      {ui.text("leads-526", "\n    ")}
      <button
        className={ui.className("leads-527", "btn")}
        type={"button"}
        data-native-key="leads-527"
        onClick={(event) => ui.activate("leads-527", event)}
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
          data-native-key="leads-528"
        >
          <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="leads-529"></path>
        </svg>
        {ui.text("leads-530", " Import")}
      </button>
      {ui.text("leads-531", "\n    ")}
      <button
        className={ui.className("leads-532", "btn")}
        type={"button"}
        data-native-key="leads-532"
        onClick={(event) => ui.activate("leads-532", event)}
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
          data-native-key="leads-533"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="leads-534"></path>
        </svg>
        {ui.text("leads-535", " Download ")}
        <span className={ui.className("leads-536", "muted")} data-native-key="leads-536">
          {ui.text("leads-537", "CSV · Excel")}
        </span>
      </button>
      <span className={ui.className("leads-538", "mk")} data-native-key="leads-538">
        {ui.text("leads-539", "9")}
      </span>
      {ui.text("leads-540", "\n    ")}
      <button
        className={ui.className("leads-541", "btn primary")}
        type={"button"}
        data-native-key="leads-541"
        onClick={(event) => ui.activate("leads-541", event)}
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
          data-native-key="leads-542"
        >
          <path d={"M12 5v14M5 12h14"} data-native-key="leads-543"></path>
        </svg>
        {ui.text("leads-544", " New lead")}
      </button>
      {ui.text("leads-545", "\n  ")}
    </div>
  )
}

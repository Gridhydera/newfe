export default function Toolbar({ ui }) {
  return (
    <div
      className={ui.className("leads-retail-504", "toolbar")}
      style={{ marginTop: "-4px", display: "none" }}
      data-native-key="leads-retail-504"
    >
      {ui.text("leads-retail-505", "\n    ")}
      <span
        className={ui.className("leads-retail-506", `chip${ui.leadScopeActive("mine") ? " on" : ""}`)}
        id={"ldMineChip"}
        style={{ cursor: "pointer" }}
        data-native-key="leads-retail-506"
        onClick={(event) => {
          event.preventDefault()
          ui.toggleLeadScope("mine")
        }}
      >
        {ui.text("leads-retail-507", "My leads")}
      </span>
      {ui.text("leads-retail-508", "\n    ")}
      <span
        className={ui.className("leads-retail-509", `chip${ui.leadScopeActive("due") ? " on" : ""}`)}
        id={"ldDueChip"}
        style={{ cursor: "pointer" }}
        data-native-key="leads-retail-509"
        onClick={(event) => {
          event.preventDefault()
          ui.toggleLeadScope("due")
        }}
      >
        {ui.text("leads-retail-510", "Follow-ups due ")}
        <span className={ui.className("leads-retail-511", "cnt")} data-native-key="leads-retail-511">
          {ui.text("leads-retail-512", "9")}
        </span>
      </span>
      {ui.text("leads-retail-513", "\n    ")}
      <span
        className={ui.className("leads-retail-514", `chip${ui.leadScopeActive("open") ? " on" : ""}`)}
        id={"ldOpenChip"}
        style={{ cursor: "pointer" }}
        data-native-key="leads-retail-514"
        onClick={(event) => {
          event.preventDefault()
          ui.toggleLeadScope("open")
        }}
      >
        {ui.text("leads-retail-515", "Open only")}
      </span>
      {ui.text("leads-retail-516", "\n    ")}
      <a
        href={"#"}
        id={"ldClear"}
        hidden={true}
        style={{ fontSize: "12px", fontWeight: "600", color: "var(--primary)" }}
        data-native-key="leads-retail-517"
        onClick={(event) => ui.activate("leads-retail-517", event)}
      >
        {ui.text("leads-retail-518", "Clear filters")}
      </a>
      {ui.text("leads-retail-519", "\n    ")}
      <span
        id={"ldScope"}
        style={{ fontSize: "12px", color: "var(--muted)" }}
        data-native-key="leads-retail-520"
      ></span>
      {ui.text("leads-retail-521", "\n    ")}
      <span style={{ flex: "1" }} data-native-key="leads-retail-522"></span>
      {ui.text("leads-retail-523", "\n    ")}
      <span className={ui.className("leads-retail-524", "count")} id={"ldCount"} data-native-key="leads-retail-524">
        {ui.text("leads-retail-525", "29 of 29")}
      </span>
      {ui.text("leads-retail-526", "\n    ")}
      <button
        className={ui.className("leads-retail-527", "btn")}
        type={"button"}
        data-native-key="leads-retail-527"
        onClick={(event) => ui.activate("leads-retail-527", event)}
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
          data-native-key="leads-retail-528"
        >
          <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="leads-retail-529"></path>
        </svg>
        {ui.text("leads-retail-530", " Import")}
      </button>
      {ui.text("leads-retail-531", "\n    ")}
      <button
        className={ui.className("leads-retail-532", "btn")}
        type={"button"}
        data-native-key="leads-retail-532"
        onClick={(event) => ui.activate("leads-retail-532", event)}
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
          data-native-key="leads-retail-533"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="leads-retail-534"></path>
        </svg>
        {ui.text("leads-retail-535", " Download ")}
        <span className={ui.className("leads-retail-536", "muted")} data-native-key="leads-retail-536">
          {ui.text("leads-retail-537", "CSV · Excel")}
        </span>
      </button>
      <span className={ui.className("leads-retail-538", "mk")} data-native-key="leads-retail-538">
        {ui.text("leads-retail-539", "9")}
      </span>
      {ui.text("leads-retail-540", "\n    ")}
      <button
        className={ui.className("leads-retail-541", "btn primary")}
        type={"button"}
        data-native-key="leads-retail-541"
        onClick={(event) => ui.activate("leads-retail-541", event)}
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
          data-native-key="leads-retail-542"
        >
          <path d={"M12 5v14M5 12h14"} data-native-key="leads-retail-543"></path>
        </svg>
        {ui.text("leads-retail-544", " New lead")}
      </button>
      {ui.text("leads-retail-545", "\n  ")}
    </div>
  )
}

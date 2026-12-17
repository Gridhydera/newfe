import AppSide from "./proposal/AppSide"
import Form from "./proposal/Form"
import ViewPrices from "./proposal/ViewPrices"
import { renderDivItem10 } from "./proposal/rows"
import data from "./proposal/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ProposalScreen({ ui }) {
  return (
    <div className="native-document native-proposal" data-native-screen="proposal">
      <div className={ui.className("proposal-1", "app-shell")} id={"shell"} data-native-key="proposal-1">
        {ui.text("proposal-2", "\n  ")}
        <AppSide ui={ui} />
        {ui.text("proposal-42", "\n\n  ")}
        <div className={ui.className("proposal-43", "app-main")} data-native-key="proposal-43">
          {ui.text("proposal-44", "\n    ")}
          <header className={ui.className("proposal-45", "topbar")} data-native-key="proposal-45">
            {ui.text("proposal-46", "\n      ")}
            <span
              className={ui.className("proposal-47", "brand-mark")}
              role={"img"}
              aria-label={"Clear Energy"}
              id={"topMark"}
              hidden={true}
              data-native-key="proposal-47"
              onClick={(event) => ui.activate("proposal-47", event)}
            ></span>
            {ui.text("proposal-48", "\n      ")}
            <div data-native-key="proposal-49">
              <div className={ui.className("proposal-50", "crumb")} id={"crumb"} data-native-key="proposal-50">
                {ui.text("proposal-51", "Workspace › ")}
                <b data-native-key="proposal-52">{ui.text("proposal-53", "Proposals")}</b>
              </div>
              <h1 id={"pageTitle"} data-native-key="proposal-54">
                {ui.heading("proposal-55", "Proposal builder")}
              </h1>
            </div>
            {ui.text("proposal-56", "\n      ")}
            <div className={ui.className("proposal-57", "t-right")} data-native-key="proposal-57">
              <div
                className="cmdk"
                role="button"
                tabIndex={0}
                title="Search · ⌘K"
                data-native-key="proposal-cmdk"
                onClick={() => ui.openSearch?.()}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    ui.openSearch?.()
                  }
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                Search CRM…
                <kbd>⌘K</kbd>
              </div>
              {ui.text("proposal-58", "\n        ")}
              <div
                className={ui.className("proposal-59", "seg")}
                role={"tablist"}
                aria-label={"Sections"}
                id={"topTabs"}
                hidden={true}
                data-native-key="proposal-59"
                onClick={(event) => ui.activate("proposal-59", event)}
              >
                {ui.text("proposal-60", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"new"}
                  aria-selected={"true"}
                  data-native-key="proposal-61"
                  onClick={(event) => ui.activate("proposal-61", event)}
                >
                  {ui.text("proposal-62", "New proposal")}
                </button>
                {ui.text("proposal-63", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"saved"}
                  aria-selected={"false"}
                  data-native-key="proposal-64"
                  onClick={(event) => ui.activate("proposal-64", event)}
                >
                  {ui.text("proposal-65", "Saved ")}
                  <span
                    className={ui.className("proposal-66", "cnt")}
                    data-saved-count={""}
                    data-native-key="proposal-66"
                    onClick={(event) => ui.activate("proposal-66", event)}
                  >
                    {ui.text("proposal-67", "0")}
                  </span>
                </button>
                {ui.text("proposal-68", "\n          ")}
                <button
                  role={"tab"}
                  type={"button"}
                  data-tab={"prices"}
                  aria-selected={"false"}
                  data-native-key="proposal-69"
                  onClick={(event) => ui.activate("proposal-69", event)}
                >
                  {ui.text("proposal-70", "Monthly prices")}
                </button>
                {ui.text("proposal-71", "\n        ")}
              </div>
              {ui.text("proposal-72", "\n      ")}
            </div>
            {ui.text("proposal-73", "\n    ")}
          </header>
          {ui.text("proposal-74", "\n\n    ")}
          <div className={ui.className("proposal-75", "content")} data-native-key="proposal-75">
            {ui.text("proposal-76", "\n      ")}
            {ui.text("proposal-78", "\n      ")}
            <section
              id={"view-new"}
              role={"tabpanel"}
              data-native-key="proposal-79"
              onClick={(event) => ui.activate("proposal-79", event)}
            >
              {ui.text("proposal-80", "\n        ")}
              <div
                className={ui.className("proposal-81", "callout info")}
                id={"leadBar"}
                hidden={true}
                style={{ marginBottom: "14px" }}
                data-native-key="proposal-81"
              >
                <span id={"leadBarText"} data-native-key="proposal-82"></span>
                <button
                  className={ui.className("proposal-83", "btn small")}
                  id={"leadBarClose"}
                  type={"button"}
                  data-native-key="proposal-83"
                  onClick={(event) => ui.activate("proposal-83", event)}
                >
                  {ui.text("proposal-84", "Dismiss")}
                </button>
              </div>
              {ui.text("proposal-85", "\n        ")}
              <div
                className={ui.className("proposal-86", "callout")}
                id={"exampleBar"}
                style={{ marginBottom: "14px" }}
                data-native-key="proposal-86"
              >
                <span id={"exampleText"} data-native-key="proposal-87">
                  {ui.text(
                    "proposal-88",
                    "Example filled in: KNR Constructions Limited. Replace with your customer’s details.",
                  )}
                </span>
                <button
                  className={ui.className("proposal-89", "btn small")}
                  id={"clearForm"}
                  type={"button"}
                  data-native-key="proposal-89"
                  onClick={(event) => ui.activate("proposal-89", event)}
                >
                  {ui.text("proposal-90", "Start blank")}
                </button>
              </div>
              {ui.text("proposal-91", "\n        ")}
              <div className={ui.className("proposal-92", "grid")} data-native-key="proposal-92">
                {ui.text("proposal-93", "\n          ")}
                <Form ui={ui} />
                {ui.text("proposal-978", "\n\n          ")}
                <aside
                  className={ui.className("proposal-979", "panel")}
                  aria-label={"Summary and download"}
                  data-native-key="proposal-979"
                >
                  {ui.text("proposal-980", "\n            ")}
                  <div className={ui.className("proposal-981", "card v11box")} data-native-key="proposal-981">
                    {ui.text("proposal-982", "\n              ")}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "10px",
                      }}
                      className={ui.className("proposal-983", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="proposal-983"
                    >
                      <h2 data-native-key="proposal-984" onClick={(event) => ui.fold("proposal-984", event)}>
                        {ui.text("proposal-985", "Proposal summary")}
                      </h2>
                      <span
                        className={ui.className("proposal-986", "chip ok")}
                        id={"readyChip"}
                        style={{ cursor: "pointer" }}
                        role={"button"}
                        tabIndex={"0"}
                        title={"Show what needs fixing, or the downloads"}
                        data-native-key="proposal-986"
                        onClick={(event) => ui.activate("proposal-986", event)}
                      >
                        {ui.text("proposal-987", "Ready")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("proposal-988", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="proposal-988"
                        onClick={(event) => ui.activate("proposal-988", event)}
                      ></button>
                    </div>
                    {ui.text("proposal-989", "\n              ")}
                    <p className={ui.className("proposal-990", "sub")} id={"sumSub"} data-native-key="proposal-990">
                      {ui.text(
                        "proposal-991",
                        "Asphalt plant · Light Diesel Oil → LPG · zero capex · March 2025 to September 2026",
                      )}
                    </p>
                    {ui.text("proposal-992", "\n              ")}
                    <div className={ui.className("proposal-993", "kpis")} id={"kpis"} data-native-key="proposal-993">
                      {data.divItem10.map((row) => renderDivItem10[row[0]](ui, row))}
                    </div>
                    {ui.text("proposal-1039", "\n              ")}
                    <div className={ui.className("proposal-1040", "bars")} id={"bars"} data-native-key="proposal-1040">
                      <svg
                        viewBox={"0 0 320 84"}
                        role={"img"}
                        aria-label={"Monthly savings across available historical price periods"}
                        data-native-key="proposal-1041"
                        onClick={(event) => ui.activate("proposal-1041", event)}
                      >
                        <line
                          x1={"0"}
                          x2={"320"}
                          y1={"43.4"}
                          y2={"43.4"}
                          stroke={"var(--line)"}
                          strokeWidth={"1"}
                          data-native-key="proposal-1042"
                        ></line>
                        {ui.proposalRows().map((row, index, rows) => {
                          const amount = Number(row.saveMonth || 0)
                          const limit = Math.max(1, ...rows.map((item) => Math.abs(Number(item.saveMonth || 0))))
                          const slot = 320 / Math.max(rows.length, 1)
                          const width = Math.max(2, Math.min(13.8, slot - 3))
                          const height = Math.max(1, (Math.abs(amount) / limit) * 39.4)
                          return (
                            <rect
                              key={row.month || index}
                              x={index * slot + (slot - width) / 2}
                              y={amount >= 0 ? 43.4 - height : 43.4}
                              width={width}
                              height={height}
                              rx={1.5}
                              fill={amount >= 0 ? "var(--accent)" : "var(--red)"}
                              data-native-key={"proposal-bar-" + index}
                            ></rect>
                          )
                        })}
                        <text x={"0"} y={"82"} fontSize={"10"} fill={"var(--faint)"} data-native-key="proposal-1062">
                          {ui.text("proposal-1063", "Mar-25")}
                        </text>
                        <text
                          x={"320"}
                          y={"82"}
                          fontSize={"10"}
                          fill={"var(--faint)"}
                          textAnchor={"end"}
                          data-native-key="proposal-1064"
                        >
                          {ui.text("proposal-1065", "Sep-26")}
                        </text>
                      </svg>
                      <p data-native-key="proposal-1066">
                        {ui.text("proposal-1067", "Monthly savings across the available historical price periods.")}
                      </p>
                    </div>
                    {ui.text("proposal-1068", "\n              ")}
                    <ul
                      className={ui.className("proposal-1069", "msgs")}
                      id={"msgs"}
                      data-native-key="proposal-1069"
                    ></ul>
                    {ui.text("proposal-1070", "\n              ")}
                    <div className={ui.className("proposal-1071", "gen")} data-native-key="proposal-1071">
                      {ui.text("proposal-1072", "\n                ")}
                      <button
                        className={ui.className("proposal-1073", "btn primary wide")}
                        type={"button"}
                        id={"genZip"}
                        data-native-key="proposal-1073"
                        onClick={(event) => ui.activate("proposal-1073", event)}
                      >
                        {ui.text("proposal-1074", "Download all three (.zip)")}
                      </button>
                      {ui.text("proposal-1075", "\n                ")}
                      <button
                        className={ui.className("proposal-1076", "btn")}
                        type={"button"}
                        id={"genDocx"}
                        data-native-key="proposal-1076"
                        onClick={(event) => ui.activate("proposal-1076", event)}
                      >
                        {ui.text("proposal-1077", "Word")}
                      </button>
                      {ui.text("proposal-1078", "\n                ")}
                      <button
                        className={ui.className("proposal-1079", "btn")}
                        type={"button"}
                        id={"genPdf"}
                        data-native-key="proposal-1079"
                        onClick={(event) => ui.activate("proposal-1079", event)}
                      >
                        {ui.text("proposal-1080", "PDF")}
                      </button>
                      {ui.text("proposal-1081", "\n                ")}
                      <button
                        className={ui.className("proposal-1082", "btn wide")}
                        type={"button"}
                        id={"genXlsx"}
                        data-native-key="proposal-1082"
                        onClick={(event) => ui.activate("proposal-1082", event)}
                      >
                        {ui.text("proposal-1083", "Excel comparison sheet")}
                      </button>
                      {ui.text("proposal-1084", "\n              ")}
                    </div>
                    {ui.text("proposal-1085", "\n              ")}
                    <div
                      className={ui.className("proposal-1086", "status")}
                      id={"status"}
                      role={"status"}
                      aria-live={"polite"}
                      data-native-key="proposal-1086"
                      onClick={(event) => ui.activate("proposal-1086", event)}
                    ></div>
                    {ui.text("proposal-1087", "\n              ")}
                    <div className={ui.className("proposal-1088", "meta")} id={"meta"} data-native-key="proposal-1088">
                      {ui.text(
                        "proposal-1089",
                        "Using prices built into the Proposal Builder, latest month September 2026. Update them under Monthly prices.",
                      )}
                    </div>
                    {ui.text("proposal-1090", "\n            ")}
                  </div>
                  {ui.text("proposal-1091", "\n          ")}
                </aside>
                {ui.text("proposal-1092", "\n        ")}
              </div>
              {ui.text("proposal-1093", "\n      ")}
            </section>
            {ui.text("proposal-1094", "\n\n      ")}
            {ui.text("proposal-1096", "\n      ")}
            <section
              id={"view-saved"}
              role={"tabpanel"}
              hidden={true}
              data-native-key="proposal-1097"
              onClick={(event) => ui.activate("proposal-1097", event)}
            >
              {ui.text("proposal-1098", "\n        ")}
              <div
                className={ui.className("proposal-1099", "section-head")}
                style={{ marginBottom: "12px" }}
                data-native-key="proposal-1099"
              >
                <div data-native-key="proposal-1100">
                  <h2 data-native-key="proposal-1101" onClick={(event) => ui.fold("proposal-1101", event)}>
                    {ui.text("proposal-1102", "Saved proposals")}
                  </h2>
                  <p id={"savedNote"} data-native-key="proposal-1103">
                    {ui.text(
                      "proposal-1104",
                      "Saved on this device. Open one to make it again with this month’s prices, or copy it for a new customer.",
                    )}
                  </p>
                </div>
              </div>
              {ui.text("proposal-1105", "\n        ")}
              <div className={ui.className("proposal-1106", "saved")} id={"savedList"} data-native-key="proposal-1106">
                <div className={ui.className("proposal-1107", "card empty")} data-native-key="proposal-1107">
                  {ui.text("proposal-1108", "No saved proposals yet. Use Save proposal on the New proposal tab.")}
                </div>
              </div>
              {ui.text("proposal-1109", "\n      ")}
            </section>
            {ui.text("proposal-1110", "\n\n      ")}
            {ui.text("proposal-1112", "\n      ")}
            <ViewPrices ui={ui} />
            {ui.text("proposal-1535", "\n    ")}
          </div>
          {ui.text("proposal-1536", "\n  ")}
        </div>
        {ui.text("proposal-1537", "\n")}
      </div>
      {ui.text("proposal-1538", "\n")}
      <div
        className={ui.className("proposal-1539", "pick-wrap")}
        id={"itemPick"}
        hidden={true}
        data-native-key="proposal-1539"
      >
        {ui.text("proposal-1540", "\n  ")}
        <div
          className={ui.className("proposal-1541", "pick")}
          role={"dialog"}
          aria-label={"Items master"}
          data-native-key="proposal-1541"
          onClick={(event) => ui.activate("proposal-1541", event)}
        >
          {ui.text("proposal-1542", "\n    ")}
          <div className={ui.className("proposal-1543", "pick-head")} data-native-key="proposal-1543">
            <div data-native-key="proposal-1544">
              <b data-native-key="proposal-1545">{ui.text("proposal-1546", "Items master")}</b>
              <span className={ui.className("proposal-1547", "hint")} id={"pickMeta"} data-native-key="proposal-1547">
                {ui.text("proposal-1548", "Zoho item master with vendor quotes, from Grid › Vendors › Items")}
              </span>
            </div>
            <button
              className={ui.className("proposal-1549", "btn small ghost")}
              type={"button"}
              id={"pickClose"}
              data-native-key="proposal-1549"
              onClick={(event) => ui.activate("proposal-1549", event)}
            >
              {ui.text("proposal-1550", "✕")}
            </button>
          </div>
          {ui.text("proposal-1551", "\n    ")}
          <input
            type={"search"}
            id={"pickQ"}
            placeholder={"Search item, SKU, category or vendor…"}
            autoComplete={"off"}
            data-native-key="proposal-1552"
            value={ui.value("proposal-1552", "")}
            onChange={(event) => ui.change("proposal-1552", event.target.value, event)}
          />
          {ui.text("proposal-1553", "\n    ")}
          <div
            className={ui.className("proposal-1554", "pick-list")}
            id={"pickList"}
            data-native-key="proposal-1554"
          ></div>
          {ui.text("proposal-1555", "\n    ")}
          <p
            className={ui.className("proposal-1556", "hint")}
            style={{ margin: "8px 0 0" }}
            data-native-key="proposal-1556"
          >
            {ui.text(
              "proposal-1557",
              "Picking an item adds a line to the equipment list at the vendor's L1 quote. Vendor names stay inside Grid — the customer's proposal shows only the item and the amount.",
            )}
          </p>
          {ui.text("proposal-1558", "\n  ")}
        </div>
        {ui.text("proposal-1559", "\n")}
      </div>
      {ui.text("proposal-1560", "\n")}
      <div
        className={ui.className("proposal-1561", "toast")}
        id={"toast"}
        hidden={true}
        data-native-key="proposal-1561"
      ></div>
      {ui.text("proposal-1562", "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n")}
    </div>
  )
}

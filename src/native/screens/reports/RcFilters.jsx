import DateTimeFilterInput from "../../../components/DateTimeFilterInput"

export default function RcFilters({ ui }) {
  const rawRange = String(ui.value("reports-359", "6") || "6").trim()
  const rangeVal = ["today", "yesterday", "lastweek", "3", "6", "12", "all", "custom"].includes(rawRange.toLowerCase())
    ? rawRange.toLowerCase()
    : "6"
  const selectedState = ui.value("reports-386", "All states")
  const stateOptions = Array.isArray(ui.reportsMeta?.states) ? ui.reportsMeta.states : []
  const allEmployees = Array.isArray(ui.reportsMeta?.employees) ? ui.reportsMeta.employees : []
  const stateObj = stateOptions.find((s) => (s.name || s.code) === selectedState)
  const filteredEmployees = stateObj
    ? allEmployees.filter((e) => !e.stateId || e.stateId === stateObj.id)
    : allEmployees

  return (
    <div className={ui.className("reports-355", "rc-filters")} data-native-key="reports-355">
      {ui.text("reports-356", "\n    ")}
      <label data-native-key="reports-357">
        {ui.text("reports-358", "Date range")}
        <select
          className={ui.className("reports-359", "select")}
          id={"rptRange"}
          data-native-key="reports-359"
          value={rangeVal}
          onChange={(event) => ui.change("reports-359", event.target.value, event)}
        >
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="lastweek">Last 7 days</option>
          <option value="3">Last 3 months</option>
          <option value="6">Last 6 months</option>
          <option value="12">Last 12 months</option>
          <option value="all">All time</option>
          <option value="custom">Custom range</option>
        </select>
      </label>
      <span
        className={ui.className("reports-374", "rc-custom")}
        id={"rptCustom"}
        hidden={rangeVal !== "custom"}
        data-native-key="reports-374"
      >
        <label data-native-key="reports-375">
          {ui.text("reports-376", "From")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            className={ui.className("reports-377", "select")}
            id={"rptFrom"}
            data-native-key="reports-377"
            value={ui.value("reports-377", "")}
            onChange={(event) => ui.change("reports-377", event.target.value, event)}
          />
        </label>
        <label data-native-key="reports-378">
          {ui.text("reports-379", "To")}
          <DateTimeFilterInput
            defaultTime={"23:59"}
            className={ui.className("reports-380", "select")}
            id={"rptTo"}
            data-native-key="reports-380"
            value={ui.value("reports-380", "")}
            onChange={(event) => ui.change("reports-380", event.target.value, event)}
          />
        </label>
        <button
          type={"button"}
          className={ui.className("reports-381", "btn")}
          id={"rptApply"}
          data-native-key="reports-381"
          onClick={(event) => ui.activate("reports-381", event)}
        >
          {ui.text("reports-382", "Apply")}
        </button>
      </span>
      {ui.text("reports-383", "\n    ")}
      <label data-native-key="reports-384">
        {ui.text("reports-385", "State")}
        <select
          className={ui.className("reports-386", "select")}
          id={"rptState"}
          data-native-key="reports-386"
          value={selectedState}
          onChange={(event) => ui.change("reports-386", event.target.value, event)}
        >
          <option value="All states">All states</option>
          {stateOptions.map((st) => (
            <option key={st.id || st.code} value={st.name || st.code}>
              {st.name || st.code}
            </option>
          ))}
        </select>
      </label>
      {ui.text("reports-399", "\n    ")}
      <label data-native-key="reports-400">
        {ui.text("reports-401", "Sales engineer")}
        <select
          className={ui.className("reports-402", "select")}
          id={"rptOwner"}
          style={{ minWidth: "210px" }}
          data-native-key="reports-402"
          value={ui.value("reports-402", "All engineers")}
          onChange={(event) => ui.change("reports-402", event.target.value, event)}
        >
          <option value="All engineers">All engineers</option>
          {filteredEmployees.map((emp) => (
            <option key={emp.id} value={emp.fullName}>
              {emp.fullName}
            </option>
          ))}
        </select>
      </label>
      {ui.text("reports-425", "\n    ")}
      <span className={ui.className("reports-426", "rc-scope")} id={"rptScope"} data-native-key="reports-426">
        {ui.text("reports-427", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
      </span>
      <span style={{ flex: "1" }} data-native-key="reports-428"></span>
      {ui.text("reports-429", "\n    ")}
      <button
        type={"button"}
        className={ui.className("reports-430", "btn")}
        data-export={"xlsx"}
        data-native-key="reports-430"
        onClick={(event) => ui.activate("reports-430", event)}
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
          data-native-key="reports-431"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="reports-432"></path>
        </svg>
        {ui.text("reports-433", " Download Excel")}
      </button>
      <button
        type={"button"}
        className={ui.className("reports-434", "btn")}
        data-export={"pdf"}
        data-native-key="reports-434"
        onClick={(event) => ui.activate("reports-434", event)}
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
          data-native-key="reports-435"
        >
          <path d={"M6 2h8l6 6v14H6z"} data-native-key="reports-436"></path>
          <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="reports-437"></path>
        </svg>
        {ui.text("reports-438", " Download PDF")}
      </button>
      <span className={ui.className("reports-439", "mk")} data-native-key="reports-439">
        {ui.text("reports-440", "1")}
      </span>
      {ui.text("reports-441", "\n  ")}
    </div>
  )
}

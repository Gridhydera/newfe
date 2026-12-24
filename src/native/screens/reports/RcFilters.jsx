import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
import { renderOption4, renderOption5, renderOption6 } from "./rows"
import data from "./data.json"

export default function RcFilters({ ui }) {
  return (
    <div className={ui.className("reports-355", "rc-filters")} data-native-key="reports-355">
      {ui.text("reports-356", "\n    ")}
      <label data-native-key="reports-357">
        {ui.text("reports-358", "Date range")}
        <select
          className={ui.className("reports-359", "select")}
          id={"rptRange"}
          data-native-key="reports-359"
          value={ui.value("reports-359", "6")}
          onChange={(event) => ui.change("reports-359", event.target.value, event)}
        >
          {data.option4.map((row) => renderOption4[row[0]](ui, row))}
        </select>
      </label>
      <span
        className={ui.className("reports-374", "rc-custom")}
        id={"rptCustom"}
        hidden={true}
        data-native-key="reports-374"
      >
        <label data-native-key="reports-375">
          {ui.text("reports-376", "From")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            className={ui.className("reports-377", "select")}
            id={"rptFrom"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="reports-377"
            value={ui.value("reports-377", "2026-11-01")}
            onChange={(event) => ui.change("reports-377", event.target.value, event)}
          />
        </label>
        <label data-native-key="reports-378">
          {ui.text("reports-379", "To")}
          <DateTimeFilterInput
            defaultTime={"23:59"}
            className={ui.className("reports-380", "select")}
            id={"rptTo"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="reports-380"
            value={ui.value("reports-380", "2026-12-03")}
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
          value={ui.value("reports-386", "all")}
          onChange={(event) => ui.change("reports-386", event.target.value, event)}
        >
          {data.option5.map((row) => renderOption5[row[0]](ui, row))}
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
          value={ui.value("reports-402", "all")}
          onChange={(event) => ui.change("reports-402", event.target.value, event)}
        >
          {data.option6.map((row) => renderOption6[row[0]](ui, row))}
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

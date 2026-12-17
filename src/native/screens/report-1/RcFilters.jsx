import { renderOption4, renderOption5, renderOption6 } from "./rows"
import data from "./data.json"

export default function RcFilters({ ui }) {
  return (
    <div
      className={ui.className("report-1-352", "rc-filters")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-1-352"
      onClick={(event) => ui.activate("report-1-352", event)}
    >
      {ui.text("report-1-353", "\n    ")}
      <label data-native-key="report-1-354">
        {ui.text("report-1-355", "Date range")}
        <select
          className={ui.className("report-1-356", "select")}
          id={"rptRange"}
          data-native-key="report-1-356"
          value={ui.value("report-1-356", "6")}
          onChange={(event) => ui.change("report-1-356", event.target.value, event)}
        >
          {data.option4.map((row) => renderOption4[row[0]](ui, row))}
        </select>
      </label>
      <span
        className={ui.className("report-1-371", "rc-custom")}
        id={"rptCustom"}
        hidden={true}
        data-native-key="report-1-371"
      >
        <label data-native-key="report-1-372">
          {ui.text("report-1-373", "From")}
          <input
            type={"date"}
            className={ui.className("report-1-374", "select")}
            id={"rptFrom"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-1-374"
            value={ui.value("report-1-374", "2026-11-01")}
            onChange={(event) => ui.change("report-1-374", event.target.value, event)}
          />
        </label>
        <label data-native-key="report-1-375">
          {ui.text("report-1-376", "To")}
          <input
            type={"date"}
            className={ui.className("report-1-377", "select")}
            id={"rptTo"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-1-377"
            value={ui.value("report-1-377", "2026-12-03")}
            onChange={(event) => ui.change("report-1-377", event.target.value, event)}
          />
        </label>
        <button
          type={"button"}
          className={ui.className("report-1-378", "btn")}
          id={"rptApply"}
          data-native-key="report-1-378"
          onClick={(event) => ui.activate("report-1-378", event)}
        >
          {ui.text("report-1-379", "Apply")}
        </button>
      </span>
      {ui.text("report-1-380", "\n    ")}
      <label data-native-key="report-1-381">
        {ui.text("report-1-382", "State")}
        <select
          className={ui.className("report-1-383", "select")}
          id={"rptState"}
          data-native-key="report-1-383"
          value={ui.value("report-1-383", "all")}
          onChange={(event) => ui.change("report-1-383", event.target.value, event)}
        >
          {data.option5.map((row) => renderOption5[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-1-396", "\n    ")}
      <label data-native-key="report-1-397">
        {ui.text("report-1-398", "Sales engineer")}
        <select
          className={ui.className("report-1-399", "select")}
          id={"rptOwner"}
          style={{ minWidth: "210px" }}
          data-native-key="report-1-399"
          value={ui.value("report-1-399", "all")}
          onChange={(event) => ui.change("report-1-399", event.target.value, event)}
        >
          {data.option6.map((row) => renderOption6[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-1-422", "\n    ")}
      <span className={ui.className("report-1-423", "rc-scope")} id={"rptScope"} data-native-key="report-1-423">
        {ui.text("report-1-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
      </span>
      <span style={{ flex: "1" }} data-native-key="report-1-425"></span>
      {ui.text("report-1-426", "\n    ")}
      <button
        type={"button"}
        className={ui.className("report-1-427", "btn")}
        data-export={"xlsx"}
        data-native-key="report-1-427"
        onClick={(event) => ui.activate("report-1-427", event)}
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
          data-native-key="report-1-428"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-1-429"></path>
        </svg>
        {ui.text("report-1-430", " Download Excel")}
      </button>
      <button
        type={"button"}
        className={ui.className("report-1-431", "btn")}
        data-export={"pdf"}
        data-native-key="report-1-431"
        onClick={(event) => ui.activate("report-1-431", event)}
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
          data-native-key="report-1-432"
        >
          <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-1-433"></path>
          <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-1-434"></path>
        </svg>
        {ui.text("report-1-435", " Download PDF")}
      </button>
      <span className={ui.className("report-1-436", "mk")} data-native-key="report-1-436">
        {ui.text("report-1-437", "1")}
      </span>
      {ui.text("report-1-438", "\n  ")}
    </div>
  )
}

import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
import { renderOption4, renderOption5, renderOption6 } from "./rows"
import data from "./data.json"

export default function RcFilters({ ui }) {
  return (
    <div
      className={ui.className("report-9-352", "rc-filters")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-9-352"
      onClick={(event) => ui.activate("report-9-352", event)}
    >
      {ui.text("report-9-353", "\n    ")}
      <label data-native-key="report-9-354">
        {ui.text("report-9-355", "Date range")}
        <select
          className={ui.className("report-9-356", "select")}
          id={"rptRange"}
          data-native-key="report-9-356"
          value={ui.value("report-9-356", "6")}
          onChange={(event) => ui.change("report-9-356", event.target.value, event)}
        >
          {data.option4.map((row) => renderOption4[row[0]](ui, row))}
        </select>
      </label>
      <span
        className={ui.className("report-9-371", "rc-custom")}
        id={"rptCustom"}
        hidden={true}
        data-native-key="report-9-371"
      >
        <label data-native-key="report-9-372">
          {ui.text("report-9-373", "From")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            className={ui.className("report-9-374", "select")}
            id={"rptFrom"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-9-374"
            value={ui.value("report-9-374", "2026-11-01")}
            onChange={(event) => ui.change("report-9-374", event.target.value, event)}
          />
        </label>
        <label data-native-key="report-9-375">
          {ui.text("report-9-376", "To")}
          <DateTimeFilterInput
            defaultTime={"23:59"}
            className={ui.className("report-9-377", "select")}
            id={"rptTo"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-9-377"
            value={ui.value("report-9-377", "2026-12-03")}
            onChange={(event) => ui.change("report-9-377", event.target.value, event)}
          />
        </label>
        <button
          type={"button"}
          className={ui.className("report-9-378", "btn")}
          id={"rptApply"}
          data-native-key="report-9-378"
          onClick={(event) => ui.activate("report-9-378", event)}
        >
          {ui.text("report-9-379", "Apply")}
        </button>
      </span>
      {ui.text("report-9-380", "\n    ")}
      <label data-native-key="report-9-381">
        {ui.text("report-9-382", "State")}
        <select
          className={ui.className("report-9-383", "select")}
          id={"rptState"}
          data-native-key="report-9-383"
          value={ui.value("report-9-383", "all")}
          onChange={(event) => ui.change("report-9-383", event.target.value, event)}
        >
          {data.option5.map((row) => renderOption5[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-9-396", "\n    ")}
      <label data-native-key="report-9-397">
        {ui.text("report-9-398", "Sales engineer")}
        <select
          className={ui.className("report-9-399", "select")}
          id={"rptOwner"}
          style={{ minWidth: "210px" }}
          data-native-key="report-9-399"
          value={ui.value("report-9-399", "all")}
          onChange={(event) => ui.change("report-9-399", event.target.value, event)}
        >
          {data.option6.map((row) => renderOption6[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-9-422", "\n    ")}
      <span className={ui.className("report-9-423", "rc-scope")} id={"rptScope"} data-native-key="report-9-423">
        {ui.text("report-9-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
      </span>
      <span style={{ flex: "1" }} data-native-key="report-9-425"></span>
      {ui.text("report-9-426", "\n    ")}
      <button
        type={"button"}
        className={ui.className("report-9-427", "btn")}
        data-export={"xlsx"}
        data-native-key="report-9-427"
        onClick={(event) => ui.activate("report-9-427", event)}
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
          data-native-key="report-9-428"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-9-429"></path>
        </svg>
        {ui.text("report-9-430", " Download Excel")}
      </button>
      <button
        type={"button"}
        className={ui.className("report-9-431", "btn")}
        data-export={"pdf"}
        data-native-key="report-9-431"
        onClick={(event) => ui.activate("report-9-431", event)}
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
          data-native-key="report-9-432"
        >
          <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-9-433"></path>
          <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-9-434"></path>
        </svg>
        {ui.text("report-9-435", " Download PDF")}
      </button>
      <span className={ui.className("report-9-436", "mk")} data-native-key="report-9-436">
        {ui.text("report-9-437", "1")}
      </span>
      {ui.text("report-9-438", "\n  ")}
    </div>
  )
}

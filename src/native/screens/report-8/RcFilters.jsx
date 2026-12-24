import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
import { renderOption4, renderOption5, renderOption6 } from "./rows"
import data from "./data.json"

export default function RcFilters({ ui }) {
  return (
    <div
      className={ui.className("report-8-352", "rc-filters")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-8-352"
      onClick={(event) => ui.activate("report-8-352", event)}
    >
      {ui.text("report-8-353", "\n    ")}
      <label data-native-key="report-8-354">
        {ui.text("report-8-355", "Date range")}
        <select
          className={ui.className("report-8-356", "select")}
          id={"rptRange"}
          data-native-key="report-8-356"
          value={ui.value("report-8-356", "6")}
          onChange={(event) => ui.change("report-8-356", event.target.value, event)}
        >
          {data.option4.map((row) => renderOption4[row[0]](ui, row))}
        </select>
      </label>
      <span
        className={ui.className("report-8-371", "rc-custom")}
        id={"rptCustom"}
        hidden={true}
        data-native-key="report-8-371"
      >
        <label data-native-key="report-8-372">
          {ui.text("report-8-373", "From")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            className={ui.className("report-8-374", "select")}
            id={"rptFrom"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-8-374"
            value={ui.value("report-8-374", "2026-11-01")}
            onChange={(event) => ui.change("report-8-374", event.target.value, event)}
          />
        </label>
        <label data-native-key="report-8-375">
          {ui.text("report-8-376", "To")}
          <DateTimeFilterInput
            defaultTime={"23:59"}
            className={ui.className("report-8-377", "select")}
            id={"rptTo"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-8-377"
            value={ui.value("report-8-377", "2026-12-03")}
            onChange={(event) => ui.change("report-8-377", event.target.value, event)}
          />
        </label>
        <button
          type={"button"}
          className={ui.className("report-8-378", "btn")}
          id={"rptApply"}
          data-native-key="report-8-378"
          onClick={(event) => ui.activate("report-8-378", event)}
        >
          {ui.text("report-8-379", "Apply")}
        </button>
      </span>
      {ui.text("report-8-380", "\n    ")}
      <label data-native-key="report-8-381">
        {ui.text("report-8-382", "State")}
        <select
          className={ui.className("report-8-383", "select")}
          id={"rptState"}
          data-native-key="report-8-383"
          value={ui.value("report-8-383", "all")}
          onChange={(event) => ui.change("report-8-383", event.target.value, event)}
        >
          {data.option5.map((row) => renderOption5[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-8-396", "\n    ")}
      <label data-native-key="report-8-397">
        {ui.text("report-8-398", "Sales engineer")}
        <select
          className={ui.className("report-8-399", "select")}
          id={"rptOwner"}
          style={{ minWidth: "210px" }}
          data-native-key="report-8-399"
          value={ui.value("report-8-399", "all")}
          onChange={(event) => ui.change("report-8-399", event.target.value, event)}
        >
          {data.option6.map((row) => renderOption6[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-8-422", "\n    ")}
      <span className={ui.className("report-8-423", "rc-scope")} id={"rptScope"} data-native-key="report-8-423">
        {ui.text("report-8-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
      </span>
      <span style={{ flex: "1" }} data-native-key="report-8-425"></span>
      {ui.text("report-8-426", "\n    ")}
      <button
        type={"button"}
        className={ui.className("report-8-427", "btn")}
        data-export={"xlsx"}
        data-native-key="report-8-427"
        onClick={(event) => ui.activate("report-8-427", event)}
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
          data-native-key="report-8-428"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-8-429"></path>
        </svg>
        {ui.text("report-8-430", " Download Excel")}
      </button>
      <button
        type={"button"}
        className={ui.className("report-8-431", "btn")}
        data-export={"pdf"}
        data-native-key="report-8-431"
        onClick={(event) => ui.activate("report-8-431", event)}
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
          data-native-key="report-8-432"
        >
          <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-8-433"></path>
          <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-8-434"></path>
        </svg>
        {ui.text("report-8-435", " Download PDF")}
      </button>
      <span className={ui.className("report-8-436", "mk")} data-native-key="report-8-436">
        {ui.text("report-8-437", "1")}
      </span>
      {ui.text("report-8-438", "\n  ")}
    </div>
  )
}

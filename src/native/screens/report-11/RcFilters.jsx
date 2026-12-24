import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
import { renderOption4, renderOption5, renderOption6 } from "./rows"
import data from "./data.json"

export default function RcFilters({ ui }) {
  return (
    <div
      className={ui.className("report-11-352", "rc-filters")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-11-352"
      onClick={(event) => ui.activate("report-11-352", event)}
    >
      {ui.text("report-11-353", "\n    ")}
      <label data-native-key="report-11-354">
        {ui.text("report-11-355", "Date range")}
        <select
          className={ui.className("report-11-356", "select")}
          id={"rptRange"}
          data-native-key="report-11-356"
          value={ui.value("report-11-356", "6")}
          onChange={(event) => ui.change("report-11-356", event.target.value, event)}
        >
          {data.option4.map((row) => renderOption4[row[0]](ui, row))}
        </select>
      </label>
      <span
        className={ui.className("report-11-371", "rc-custom")}
        id={"rptCustom"}
        hidden={true}
        data-native-key="report-11-371"
      >
        <label data-native-key="report-11-372">
          {ui.text("report-11-373", "From")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            className={ui.className("report-11-374", "select")}
            id={"rptFrom"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-11-374"
            value={ui.value("report-11-374", "2026-11-01")}
            onChange={(event) => ui.change("report-11-374", event.target.value, event)}
          />
        </label>
        <label data-native-key="report-11-375">
          {ui.text("report-11-376", "To")}
          <DateTimeFilterInput
            defaultTime={"23:59"}
            className={ui.className("report-11-377", "select")}
            id={"rptTo"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-11-377"
            value={ui.value("report-11-377", "2026-12-03")}
            onChange={(event) => ui.change("report-11-377", event.target.value, event)}
          />
        </label>
        <button
          type={"button"}
          className={ui.className("report-11-378", "btn")}
          id={"rptApply"}
          data-native-key="report-11-378"
          onClick={(event) => ui.activate("report-11-378", event)}
        >
          {ui.text("report-11-379", "Apply")}
        </button>
      </span>
      {ui.text("report-11-380", "\n    ")}
      <label data-native-key="report-11-381">
        {ui.text("report-11-382", "State")}
        <select
          className={ui.className("report-11-383", "select")}
          id={"rptState"}
          data-native-key="report-11-383"
          value={ui.value("report-11-383", "all")}
          onChange={(event) => ui.change("report-11-383", event.target.value, event)}
        >
          {data.option5.map((row) => renderOption5[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-11-396", "\n    ")}
      <label data-native-key="report-11-397">
        {ui.text("report-11-398", "Sales engineer")}
        <select
          className={ui.className("report-11-399", "select")}
          id={"rptOwner"}
          style={{ minWidth: "210px" }}
          data-native-key="report-11-399"
          value={ui.value("report-11-399", "all")}
          onChange={(event) => ui.change("report-11-399", event.target.value, event)}
        >
          {data.option6.map((row) => renderOption6[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-11-422", "\n    ")}
      <span className={ui.className("report-11-423", "rc-scope")} id={"rptScope"} data-native-key="report-11-423">
        {ui.text("report-11-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
      </span>
      <span style={{ flex: "1" }} data-native-key="report-11-425"></span>
      {ui.text("report-11-426", "\n    ")}
      <button
        type={"button"}
        className={ui.className("report-11-427", "btn")}
        data-export={"xlsx"}
        data-native-key="report-11-427"
        onClick={(event) => ui.activate("report-11-427", event)}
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
          data-native-key="report-11-428"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-11-429"></path>
        </svg>
        {ui.text("report-11-430", " Download Excel")}
      </button>
      <button
        type={"button"}
        className={ui.className("report-11-431", "btn")}
        data-export={"pdf"}
        data-native-key="report-11-431"
        onClick={(event) => ui.activate("report-11-431", event)}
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
          data-native-key="report-11-432"
        >
          <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-11-433"></path>
          <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-11-434"></path>
        </svg>
        {ui.text("report-11-435", " Download PDF")}
      </button>
      <span className={ui.className("report-11-436", "mk")} data-native-key="report-11-436">
        {ui.text("report-11-437", "1")}
      </span>
      {ui.text("report-11-438", "\n  ")}
    </div>
  )
}

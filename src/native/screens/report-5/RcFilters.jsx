import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
import { renderOption4, renderOption5, renderOption6 } from "./rows"
import data from "./data.json"

export default function RcFilters({ ui }) {
  return (
    <div
      className={ui.className("report-5-352", "rc-filters")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-5-352"
      onClick={(event) => ui.activate("report-5-352", event)}
    >
      {ui.text("report-5-353", "\n    ")}
      <label data-native-key="report-5-354">
        {ui.text("report-5-355", "Date range")}
        <select
          className={ui.className("report-5-356", "select")}
          id={"rptRange"}
          data-native-key="report-5-356"
          value={ui.value("report-5-356", "6")}
          onChange={(event) => ui.change("report-5-356", event.target.value, event)}
        >
          {data.option4.map((row) => renderOption4[row[0]](ui, row))}
        </select>
      </label>
      <span
        className={ui.className("report-5-371", "rc-custom")}
        id={"rptCustom"}
        hidden={true}
        data-native-key="report-5-371"
      >
        <label data-native-key="report-5-372">
          {ui.text("report-5-373", "From")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            className={ui.className("report-5-374", "select")}
            id={"rptFrom"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-5-374"
            value={ui.value("report-5-374", "2026-11-01")}
            onChange={(event) => ui.change("report-5-374", event.target.value, event)}
          />
        </label>
        <label data-native-key="report-5-375">
          {ui.text("report-5-376", "To")}
          <DateTimeFilterInput
            defaultTime={"23:59"}
            className={ui.className("report-5-377", "select")}
            id={"rptTo"}
            min={"2026-06-01"}
            max={"2026-12-03"}
            data-native-key="report-5-377"
            value={ui.value("report-5-377", "2026-12-03")}
            onChange={(event) => ui.change("report-5-377", event.target.value, event)}
          />
        </label>
        <button
          type={"button"}
          className={ui.className("report-5-378", "btn")}
          id={"rptApply"}
          data-native-key="report-5-378"
          onClick={(event) => ui.activate("report-5-378", event)}
        >
          {ui.text("report-5-379", "Apply")}
        </button>
      </span>
      {ui.text("report-5-380", "\n    ")}
      <label data-native-key="report-5-381">
        {ui.text("report-5-382", "State")}
        <select
          className={ui.className("report-5-383", "select")}
          id={"rptState"}
          data-native-key="report-5-383"
          value={ui.value("report-5-383", "all")}
          onChange={(event) => ui.change("report-5-383", event.target.value, event)}
        >
          {data.option5.map((row) => renderOption5[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-5-396", "\n    ")}
      <label data-native-key="report-5-397">
        {ui.text("report-5-398", "Sales engineer")}
        <select
          className={ui.className("report-5-399", "select")}
          id={"rptOwner"}
          style={{ minWidth: "210px" }}
          data-native-key="report-5-399"
          value={ui.value("report-5-399", "all")}
          onChange={(event) => ui.change("report-5-399", event.target.value, event)}
        >
          {data.option6.map((row) => renderOption6[row[0]](ui, row))}
        </select>
      </label>
      {ui.text("report-5-422", "\n    ")}
      <span className={ui.className("report-5-423", "rc-scope")} id={"rptScope"} data-native-key="report-5-423">
        {ui.text("report-5-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
      </span>
      <span style={{ flex: "1" }} data-native-key="report-5-425"></span>
      {ui.text("report-5-426", "\n    ")}
      <button
        type={"button"}
        className={ui.className("report-5-427", "btn")}
        data-export={"xlsx"}
        data-native-key="report-5-427"
        onClick={(event) => ui.activate("report-5-427", event)}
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
          data-native-key="report-5-428"
        >
          <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-5-429"></path>
        </svg>
        {ui.text("report-5-430", " Download Excel")}
      </button>
      <button
        type={"button"}
        className={ui.className("report-5-431", "btn")}
        data-export={"pdf"}
        data-native-key="report-5-431"
        onClick={(event) => ui.activate("report-5-431", event)}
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
          data-native-key="report-5-432"
        >
          <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-5-433"></path>
          <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-5-434"></path>
        </svg>
        {ui.text("report-5-435", " Download PDF")}
      </button>
      <span className={ui.className("report-5-436", "mk")} data-native-key="report-5-436">
        {ui.text("report-5-437", "1")}
      </span>
      {ui.text("report-5-438", "\n  ")}
    </div>
  )
}

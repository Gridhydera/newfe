import Content4 from "./Content4"
import { renderButtonItem17 } from "./rows"
import data from "./data.json"

export default function Pane4({ ui }) {
  return (
    <div
      className={ui.className("field-activity-report-1678", "pane")}
      id={"p-perf"}
      data-native-key="field-activity-report-1678"
    >
      <header
        className={ui.className("field-activity-report-1679", "topbar")}
        data-native-key="field-activity-report-1679"
      >
        <div data-native-key="field-activity-report-1680">
          <div
            className={ui.className("field-activity-report-1681", "crumb")}
            data-native-key="field-activity-report-1681"
          >
            {ui.text("field-activity-report-1682", "Workspace › ")}
            <b data-native-key="field-activity-report-1683">
              {ui.text("field-activity-report-1684", "Field Activity")}
            </b>
            {ui.text("field-activity-report-1685", " › Daily performance")}
          </div>
          <div
            className={ui.className("field-activity-report-1686", "hrow")}
            data-native-key="field-activity-report-1686"
          >
            <h1
              className={ui.className("field-activity-report-1687", "h1")}
              data-native-key="field-activity-report-1687"
            >
              {ui.heading("field-activity-report-1688", "Daily ")}
              <em data-native-key="field-activity-report-1689">
                {ui.text("field-activity-report-1690", "performance")}
              </em>
              {ui.heading("field-activity-report-1691", " · ")}
              <span id={"pfTitle"} data-native-key="field-activity-report-1692">
                {ui.text("field-activity-report-1693", "Thu 3 Dec")}
              </span>
            </h1>
            <span
              className={ui.className("field-activity-report-1694", "badge sample")}
              id={"pfBadge"}
              data-native-key="field-activity-report-1694"
            >
              {ui.text("field-activity-report-1695", "Sample data · up to 1:15 PM")}
            </span>
          </div>
        </div>
        <div
          className={ui.className("field-activity-report-1696", "seg")}
          role={"group"}
          aria-label={"Field Activity views"}
          data-native-key="field-activity-report-1696"
          onClick={(event) => ui.activate("field-activity-report-1696", event)}
        >
          {data.buttonItem17.map((row) => renderButtonItem17[row[0]](ui, row))}
        </div>
        {ui.text("field-activity-report-1705", "\n    ")}
        <div
          className={ui.className("field-activity-report-1706", "hright")}
          data-native-key="field-activity-report-1706"
        >
          <button
            className={ui.className("field-activity-report-1707", "btn")}
            data-pfdl={"xls"}
            type={"button"}
            data-native-key="field-activity-report-1707"
            onClick={(event) => ui.activate("field-activity-report-1707", event)}
          >
            {ui.text("field-activity-report-1708", "Download Excel")}
          </button>
          <button
            className={ui.className("field-activity-report-1709", "btn")}
            data-pfdl={"pdf"}
            type={"button"}
            data-native-key="field-activity-report-1709"
            onClick={(event) => ui.activate("field-activity-report-1709", event)}
          >
            {ui.text("field-activity-report-1710", "Download PDF")}
          </button>
        </div>
      </header>
      {ui.text("field-activity-report-1711", "\n    ")}
      <Content4 ui={ui} />
    </div>
  )
}

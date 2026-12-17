import Snav from "./reporting-timings/Snav"
import DivBlock from "./reporting-timings/DivBlock"
import Panel2 from "./reporting-timings/Panel2"
import Side from "./reporting-timings/Side"
import Main from "./reporting-timings/Main"
import { renderButtonItem1, renderTableRow2 } from "./reporting-timings/rows"
import data from "./reporting-timings/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ReportingTimingsScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div
        className={ui.className("reporting-timings-166", "wrap")}
        id={"view"}
        data-native-key="reporting-timings-166"
      >
        <div className={ui.className("reporting-timings-167", "hd")} data-native-key="reporting-timings-167">
          <div data-native-key="reporting-timings-168">
            <h1 data-native-key="reporting-timings-169">
              {ui.heading("reporting-timings-170", "Set")}
              <em data-native-key="reporting-timings-171">{ui.text("reporting-timings-172", "tings.")}</em>
            </h1>
            <div className={ui.className("reporting-timings-173", "sub")} data-native-key="reporting-timings-173">
              {ui.text(
                "reporting-timings-174",
                "Company-wide settings for Grid. Changes are recorded in System Activity.",
              )}
            </div>
          </div>
        </div>
        <Snav ui={ui} />
        <div
          className={ui.className("reporting-timings-209", "panel")}
          style={{ padding: "18px 20px" }}
          data-native-key="reporting-timings-209"
        >
          <h3
            style={{ marginBottom: "4px" }}
            data-native-key="reporting-timings-210"
            onClick={(event) => ui.fold("reporting-timings-210", event)}
          >
            {ui.text("reporting-timings-211", "Reporting timings for each person")}
          </h3>
          <div
            className={ui.className("reporting-timings-212", "note")}
            style={{ marginBottom: "12px" }}
            data-native-key="reporting-timings-212"
          >
            {ui.text(
              "reporting-timings-213",
              "Every user has their own reporting time, end time and grace period — not tied to their position. Attendance and Field Activity use these to mark ",
            )}
            <b data-native-key="reporting-timings-214">{ui.text("reporting-timings-215", "Late")}</b>
            {ui.text("reporting-timings-216", " (check-in after the grace period) and ")}
            <b data-native-key="reporting-timings-217">{ui.text("reporting-timings-218", "Early leave")}</b>
            {ui.text(
              "reporting-timings-219",
              " (check-out before the end time). A new user starts at 09:30 am – 06:30 pm with 15 min grace until you set their own timing.",
            )}
          </div>
          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              flexWrap: "wrap",
              marginBottom: "10px",
            }}
            data-native-key="reporting-timings-220"
          >
            <label
              className={ui.className("reporting-timings-221", "pill")}
              style={{ padding: "6px 12px" }}
              data-native-key="reporting-timings-221"
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-222"
              >
                <circle cx={"11"} cy={"11"} r={"7"} data-native-key="reporting-timings-223"></circle>
                <path d={"m20 20-3.5-3.5"} data-native-key="reporting-timings-224"></path>
              </svg>
              <input
                id={"sq"}
                placeholder={"Search name or office"}
                style={{ width: "170px" }}
                data-native-key="reporting-timings-225"
                value={ui.value("reporting-timings-225", "")}
                onChange={(event) => ui.change("reporting-timings-225", event.target.value, event)}
              />
            </label>
            <div
              className={ui.className("reporting-timings-226", "grp")}
              style={{ display: "flex", gap: "6px" }}
              data-native-key="reporting-timings-226"
            >
              {data.buttonItem1.map((row) => renderButtonItem1[row[0]](ui, row))}
            </div>
            <span style={{ flex: "1" }} data-native-key="reporting-timings-235"></span>
            <span className={ui.className("reporting-timings-236", "note")} data-native-key="reporting-timings-236">
              {ui.text("reporting-timings-237", "12 of 12 people")}
            </span>
          </div>
          <div className={ui.className("reporting-timings-238", "tw")} data-native-key="reporting-timings-238">
            <table className={ui.className("reporting-timings-239", "at rt")} data-native-key="reporting-timings-239">
              <tbody data-native-key="reporting-timings-240">
                {ui.rows("reporting-timings-240", <>{data.tableRow2.map((row) => renderTableRow2[row[0]](ui, row))}</>)}
              </tbody>
            </table>
          </div>
        </div>
        <DivBlock ui={ui} />
        <Panel2 ui={ui} />
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="reporting-timings">
      <Side ui={ui} />
      {ui.text("reporting-timings-137", "\n")}
      <Main ui={ui} />
      {ui.text("reporting-timings-1044", "\n")}
      <div
        className={ui.className("reporting-timings-1045", "toast")}
        id={"toast"}
        data-native-key="reporting-timings-1045"
      ></div>
      {ui.text("reporting-timings-1046", "\n\n\n\n")}
    </div>
  )
}

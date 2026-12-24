import DateTimeFilterInput from "../../components/DateTimeFilterInput"
import Side from "./dashboard/Side"
import V4kp4V4ops from "./dashboard/V4kp4V4ops"
import V4grid2Wide from "./dashboard/V4grid2Wide"
import { renderOption3, renderAItem4 } from "./dashboard/rows"
import data from "./dashboard/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function DashboardScreen({ ui, shell = false }) {
  if (shell) return <DashboardContent ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="dashboard">
      <Side ui={ui} />
      {ui.text("dashboard-137", "\n")}
      <div className={ui.className("dashboard-138", "main")} data-native-key="dashboard-138">
        {ui.text("dashboard-139", "\n  ")}
        <header className={ui.className("dashboard-140", "top")} data-native-key="dashboard-140">
          {ui.text("dashboard-141", "\n    ")}
          <div className={ui.className("dashboard-142", "crumb")} id={"crumb"} data-native-key="dashboard-142">
            {ui.text("dashboard-143", "Workspace › ")}
            <b data-native-key="dashboard-144">{ui.text("dashboard-145", "Dashboard")}</b>
          </div>
          {ui.text("dashboard-146", "\n    ")}
          <div
            className={ui.className("dashboard-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="dashboard-147"
            onClick={(event) => ui.activate("dashboard-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="dashboard-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="dashboard-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="dashboard-150"></path>
            </svg>
            {ui.text("dashboard-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("dashboard-152", "\n    ")}
          {ui.text("dashboard-153", "\n    ")}
          <div
            className={ui.className("dashboard-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="dashboard-154"
            onClick={(event) => ui.account(event)}
          >
            <svg
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#B5472B"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="dashboard-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="dashboard-156"
              ></path>
            </svg>
            <span
              className={ui.className("dashboard-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="dashboard-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="dashboard-159">
              <b data-native-key="dashboard-160">{ui.identity("name")}</b>
              <small data-native-key="dashboard-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("dashboard-164", "\n  ")}
        </header>
        {ui.text("dashboard-165", "\n  ")}
        <DashboardContent ui={ui} />
        {ui.text("dashboard-604", "\n")}
      </div>
      {ui.text("dashboard-605", "\n")}
      <div className={ui.className("dashboard-606", "toast")} id={"toast"} data-native-key="dashboard-606"></div>
      {ui.text("dashboard-607", "\n\n\n\n")}
    </div>
  )
}
function DashboardContent({ ui }) {
  return (
    <div className={ui.className("dashboard-166", "wrap")} id={"view"} data-native-key="dashboard-166">
      <div className={ui.className("dashboard-167", "v4pg")} data-native-key="dashboard-167">
        <div className={ui.className("dashboard-168", "hd")} data-native-key="dashboard-168">
          <div data-native-key="dashboard-169">
            <h1 data-native-key="dashboard-170">
              {ui.heading("dashboard-171", "Workspace ")}
              <em data-native-key="dashboard-172">{ui.text("dashboard-173", "pulse.")}</em>
            </h1>
            <div className={ui.className("dashboard-174", "sub")} data-native-key="dashboard-174">
              {ui.text(
                "dashboard-175",
                "Sales and operations at a glance · as of Thu 03 Dec 2026, 08:05 pm · sales tiles compare with the previous period",
              )}
            </div>
          </div>
          <div className={ui.className("dashboard-176", "r v4rng")} data-native-key="dashboard-176">
            <select
              className={ui.className("dashboard-office", "sel")}
              aria-label="Filter by office"
              value={ui.value("dashboard-office", "")}
              onChange={(event) => ui.change("dashboard-office", event.target.value, event)}
            >
              <option value="">All offices</option>
              {(ui.dashboardFilterOptions?.offices || []).map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}
            </select>
            <select
              className={ui.className("dashboard-owner", "sel")}
              aria-label="Filter by owner"
              value={ui.value("dashboard-owner", "")}
              onChange={(event) => ui.change("dashboard-owner", event.target.value, event)}
            >
              <option value="">All owners</option>
              {(ui.dashboardFilterOptions?.owners || []).map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}
            </select>
            <select
              className={ui.className("dashboard-state", "sel")}
              aria-label="Filter by state"
              value={ui.value("dashboard-state", "")}
              onChange={(event) => ui.change("dashboard-state", event.target.value, event)}
            >
              <option value="">All states</option>
              {(ui.dashboardFilterOptions?.states || []).map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}
            </select>
            <select
              className={ui.className("dashboard-lead-type", "sel")}
              aria-label="Filter by lead type"
              value={ui.value("dashboard-lead-type", "")}
              onChange={(event) => ui.change("dashboard-lead-type", event.target.value, event)}
            >
              <option value="">All types</option>
              {(ui.dashboardFilterOptions?.leadTypes || []).map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}
            </select>
            <select
              className={ui.className("dashboard-177", "sel")}
              id={"dbr"}
              data-native-key="dashboard-177"
              value={ui.value("dashboard-177", "6")}
              onChange={(event) => ui.change("dashboard-177", event.target.value, event)}
            >
              {data.option3.map((row) => renderOption3[row[0]](ui, row))}
            </select>
            <span
              className={ui.className("dashboard-192", "v4cust")}
              hidden={ui.hidden("dashboard-192", true)}
              data-native-key="dashboard-192"
            >
              <DateTimeFilterInput
                defaultTime={"00:00"}
                className={ui.className("dashboard-193", "inp")}
                id={"dbf"}
                min={ui.dashboardDateLimits().min}
                max={ui.dashboardDateLimits().max}
                data-native-key="dashboard-193"
                value={ui.value("dashboard-193", "2026-11-01")}
                onChange={(event) => ui.change("dashboard-193", event.target.value, event)}
              />
              <DateTimeFilterInput
                defaultTime={"23:59"}
                className={ui.className("dashboard-194", "inp")}
                id={"dbt"}
                min={ui.dashboardDateLimits().min}
                max={ui.dashboardDateLimits().max}
                data-native-key="dashboard-194"
                value={ui.value("dashboard-194", "2026-12-03")}
                onChange={(event) => ui.change("dashboard-194", event.target.value, event)}
              />
              <button
                className={ui.className("dashboard-195", "btn sm")}
                id={"dbapply"}
                type={"button"}
                data-native-key="dashboard-195"
                onClick={(event) => ui.activate("dashboard-195", event)}
              >
                {ui.text("dashboard-196", "Apply")}
              </button>
            </span>
            <button
              className={ui.className("dashboard-197", "btn")}
              id={"dbcsv"}
              type={"button"}
              data-native-key="dashboard-197"
              onClick={(event) => ui.activate("dashboard-197", event)}
            >
              <svg
                width={"14"}
                height={"14"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="dashboard-198"
              >
                <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="dashboard-199"></path>
              </svg>
              {ui.text("dashboard-200", "Download")}
            </button>
            <button
              className={ui.className("dashboard-201", "btn pri")}
              data-dbopen={"reports"}
              type={"button"}
              data-native-key="dashboard-201"
              onClick={(event) => ui.activate("dashboard-201", event)}
            >
              <svg
                width={"14"}
                height={"14"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="dashboard-202"
              >
                <path d={"M5 20V10M12 20V4M19 20v-7"} data-native-key="dashboard-203"></path>
              </svg>
              {ui.text("dashboard-204", "Open Reports")}
            </button>
          </div>
        </div>
        <div className={ui.className("dashboard-205", "v4lab")} data-native-key="dashboard-205">
          {ui.text("dashboard-206", "Sales · Jun 26 – Nov 26 (last 6 full months)")}
        </div>
        <div className={ui.className("dashboard-207", "v4kp4")} data-native-key="dashboard-207">
          {data.aItem4.map((row) => renderAItem4[row[0]](ui, row))}
        </div>
        <div className={ui.className("dashboard-264", "v4lab")} data-native-key="dashboard-264">
          {ui.text("dashboard-265", "Today · operations")}
        </div>
        <V4kp4V4ops ui={ui} />
        <V4grid2Wide ui={ui} />
      </div>
    </div>
  )
}

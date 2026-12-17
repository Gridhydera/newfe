import DivBlock from "./DivBlock"
import { renderLineItem5, renderTableRow6 } from "./rows"
import data from "./data.json"

export default function V4grid2Wide({ ui }) {
  return (
    <div className={ui.className("dashboard-308", "v4grid2 wide")} data-native-key="dashboard-308">
      <div data-native-key="dashboard-309">
        <section className={ui.className("dashboard-310", "v4card")} id={"db-trend"} data-native-key="dashboard-310">
          <div className={ui.className("dashboard-311", "v4ch")} data-native-key="dashboard-311">
            <h3 data-native-key="dashboard-312" onClick={(event) => ui.fold("dashboard-312", event)}>
              {ui.text("dashboard-313", "Leads created and won")}
            </h3>
            <a
              href={"#"}
              className={ui.className("dashboard-314", "v4l")}
              data-dbopen={"reports"}
              data-native-key="dashboard-314"
              onClick={(event) => ui.activate("dashboard-314", event)}
            >
              {ui.text("dashboard-315", "Reports →")}
            </a>
          </div>
          <svg
            className={ui.className("dashboard-316", "v4ln")}
            viewBox={"0 0 560 174"}
            role={"img"}
            aria-label={"Leads created and won"}
            data-native-key="dashboard-316"
            onClick={(event) => ui.activate("dashboard-316", event)}
          >
            {data.lineItem5.map((row) => renderLineItem5[row[0]](ui, row))}
          </svg>
          <div className={ui.className("dashboard-340", "v4leg")} data-native-key="dashboard-340">
            <span data-native-key="dashboard-341">
              <i style={{ background: "#1B5E3F" }} data-native-key="dashboard-342"></i>
              {ui.text("dashboard-343", "Created")}
            </span>
            <span data-native-key="dashboard-344">
              <i style={{ background: "#C9A14A" }} data-native-key="dashboard-345"></i>
              {ui.text("dashboard-346", "Won")}
            </span>
            <span className={ui.className("dashboard-347", "note")} data-native-key="dashboard-347">
              {ui.text("dashboard-348", "by month")}
            </span>
          </div>
        </section>
        <section className={ui.className("dashboard-349", "v4card")} id={"db-team"} data-native-key="dashboard-349">
          <div className={ui.className("dashboard-350", "v4ch")} data-native-key="dashboard-350">
            <h3 data-native-key="dashboard-351" onClick={(event) => ui.fold("dashboard-351", event)}>
              {ui.text("dashboard-352", "Sales engineers")}
            </h3>
            <a
              href={"#"}
              className={ui.className("dashboard-353", "v4l")}
              data-dbopen={"people"}
              data-native-key="dashboard-353"
              onClick={(event) => ui.activate("dashboard-353", event)}
            >
              {ui.text("dashboard-354", "People →")}
            </a>
          </div>
          <table className={ui.className("dashboard-355", "at v4tbl")} data-native-key="dashboard-355">
            <tbody data-native-key="dashboard-356">
              {ui.rows("dashboard-356", <>{data.tableRow6.map((row) => renderTableRow6[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </section>
      </div>
      <DivBlock ui={ui} />
    </div>
  )
}

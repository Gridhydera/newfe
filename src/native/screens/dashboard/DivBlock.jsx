import V4card from "./V4card"
import { renderDivItem7 } from "./rows"
import data from "./data.json"

export default function DivBlock({ ui }) {
  return (
    <div data-native-key="dashboard-467">
      <section className={ui.className("dashboard-468", "v4card")} id={"db-fun"} data-native-key="dashboard-468">
        <div className={ui.className("dashboard-469", "v4ch")} data-native-key="dashboard-469">
          <h3 data-native-key="dashboard-470" onClick={(event) => ui.fold("dashboard-470", event)}>
            {ui.text("dashboard-471", "Pipeline by stage")}
          </h3>
          <a
            href={"#"}
            className={ui.className("dashboard-472", "v4l")}
            data-dbopen={"reports"}
            data-native-key="dashboard-472"
            onClick={(event) => ui.activate("dashboard-472", event)}
          >
            {ui.text("dashboard-473", "Reports →")}
          </a>
        </div>
        <div className={ui.className("dashboard-474", "v4fun")} data-native-key="dashboard-474">
          {ui.dashboardPipelineRows()}
          <div hidden>{data.divItem7.map((row) => renderDivItem7[row[0]](ui, row))}</div>
        </div>
      </section>
      <V4card ui={ui} />
      <section className={ui.className("dashboard-572", "v4card")} id={"db-out"} data-native-key="dashboard-572">
        <div className={ui.className("dashboard-573", "v4ch")} data-native-key="dashboard-573">
          <h3 data-native-key="dashboard-574" onClick={(event) => ui.fold("dashboard-574", event)}>
            {ui.text("dashboard-575", "Who’s out · next 2 weeks")}
          </h3>
          <a
            href={"#"}
            className={ui.className("dashboard-576", "v4l")}
            data-dbopen={"people:leave"}
            data-native-key="dashboard-576"
            onClick={(event) => ui.activate("dashboard-576", event)}
          >
            {ui.text("dashboard-577", "Leaves →")}
          </a>
        </div>
        {ui.dashboardUpcomingLeaves()}
        <div hidden>
          <a
            href={"#"}
            className={ui.className("dashboard-578", "v4wk")}
            data-dblv={"LV-0396"}
            data-native-key="dashboard-578"
            onClick={(event) => ui.activate("dashboard-578", event)}
          >
            <span className={ui.className("dashboard-579", "v4wd")} data-native-key="dashboard-579">
              <b data-native-key="dashboard-580">{ui.text("dashboard-581", "3")}</b>
              {ui.text("dashboard-582", "Dec")}
            </span>
            <span data-native-key="dashboard-583">
              <span
                className={ui.className("dashboard-584", "avt")}
                title={"Naveen Kumar S"}
                style={{ background: "#6B5BD6", width: "20px", height: "20px", fontSize: "8px" }}
                data-native-key="dashboard-584"
              >
                {ui.text("dashboard-585", "NK")}
              </span>
              {ui.text("dashboard-586", " ")}
              <b data-native-key="dashboard-587">{ui.text("dashboard-588", "Naveen Kumar S")}</b>
              {ui.text("dashboard-589", " · Casual Leave · 2 days · ")}
              <span className={ui.className("dashboard-590", "v4att b")} data-native-key="dashboard-590">
                {ui.text("dashboard-591", "out today")}
              </span>
            </span>
          </a>
          <a
            href={"#"}
            className={ui.className("dashboard-592", "v4wk")}
            data-dblv={"LV-0381"}
            data-native-key="dashboard-592"
            onClick={(event) => ui.activate("dashboard-592", event)}
          >
            <span className={ui.className("dashboard-593", "v4wd")} data-native-key="dashboard-593">
              <b data-native-key="dashboard-594">{ui.text("dashboard-595", "5")}</b>
              {ui.text("dashboard-596", "Dec")}
            </span>
            <span data-native-key="dashboard-597">
              <span
                className={ui.className("dashboard-598", "avt")}
                title={"Akshay"}
                style={{ background: "#A855F7", width: "20px", height: "20px", fontSize: "8px" }}
                data-native-key="dashboard-598"
              >
                {ui.text("dashboard-599", "A")}
              </span>
              {ui.text("dashboard-600", " ")}
              <b data-native-key="dashboard-601">{ui.text("dashboard-602", "Akshay")}</b>
              {ui.text("dashboard-603", " · Casual Leave · 1 day")}
            </span>
          </a>
        </div>
      </section>
    </div>
  )
}

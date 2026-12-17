export default function V4card({ ui }) {
  return (
    <section className={ui.className("dashboard-528", "v4card")} id={"db-tasks"} data-native-key="dashboard-528">
      <div className={ui.className("dashboard-529", "v4ch")} data-native-key="dashboard-529">
        <h3 data-native-key="dashboard-530" onClick={(event) => ui.fold("dashboard-530", event)}>
          {ui.text("dashboard-531", "Team tasks by status")}
        </h3>
        <a
          href={"#"}
          className={ui.className("dashboard-532", "v4l")}
          data-dbopen={"task-filters"}
          data-native-key="dashboard-532"
          onClick={(event) => ui.activate("dashboard-532", event)}
        >
          {ui.text("dashboard-533", "Tasks →")}
        </a>
      </div>
      <div className={ui.className("dashboard-534", "v4bars")} data-native-key="dashboard-534">
        {ui.dashboardTaskBars()}
        <div hidden>
          <a
            href={"#"}
            className={ui.className("dashboard-535", "v4bc")}
            data-dbopen={"task-filters"}
            title={"To-Do · 23 · 7 overdue"}
            data-native-key="dashboard-535"
            onClick={(event) => ui.activate("dashboard-535", event)}
          >
            <div className={ui.className("dashboard-536", "v4bp")} data-native-key="dashboard-536">
              <i style={{ height: "95.83333333333334%", background: "#6E7470" }} data-native-key="dashboard-537"></i>
              <i
                className={ui.className("dashboard-538", "ov")}
                style={{ height: "29.166666666666668%" }}
                data-native-key="dashboard-538"
              ></i>
            </div>
            <b data-native-key="dashboard-539">{ui.text("dashboard-540", "23")}</b>
            <small data-native-key="dashboard-541">{ui.text("dashboard-542", "To-Do")}</small>
          </a>
          <a
            href={"#"}
            className={ui.className("dashboard-543", "v4bc")}
            data-dbopen={"task-filters"}
            title={"This Week · 24"}
            data-native-key="dashboard-543"
            onClick={(event) => ui.activate("dashboard-543", event)}
          >
            <div className={ui.className("dashboard-544", "v4bp")} data-native-key="dashboard-544">
              <i style={{ height: "100%", background: "#C9A14A" }} data-native-key="dashboard-545"></i>
            </div>
            <b data-native-key="dashboard-546">{ui.text("dashboard-547", "24")}</b>
            <small data-native-key="dashboard-548">{ui.text("dashboard-549", "This Week")}</small>
          </a>
          <a
            href={"#"}
            className={ui.className("dashboard-550", "v4bc")}
            data-dbopen={"task-filters"}
            title={"In Progress · 3 · 1 overdue"}
            data-native-key="dashboard-550"
            onClick={(event) => ui.activate("dashboard-550", event)}
          >
            <div className={ui.className("dashboard-551", "v4bp")} data-native-key="dashboard-551">
              <i style={{ height: "12.5%", background: "#0F4A3A" }} data-native-key="dashboard-552"></i>
              <i
                className={ui.className("dashboard-553", "ov")}
                style={{ height: "4.166666666666666%" }}
                data-native-key="dashboard-553"
              ></i>
            </div>
            <b data-native-key="dashboard-554">{ui.text("dashboard-555", "3")}</b>
            <small data-native-key="dashboard-556">{ui.text("dashboard-557", "In Progress")}</small>
          </a>
          <a
            href={"#"}
            className={ui.className("dashboard-558", "v4bc")}
            data-dbopen={"task-filters"}
            title={"Done this week · 1"}
            data-native-key="dashboard-558"
            onClick={(event) => ui.activate("dashboard-558", event)}
          >
            <div className={ui.className("dashboard-559", "v4bp")} data-native-key="dashboard-559">
              <i style={{ height: "4.166666666666666%", background: "#2E7D4F" }} data-native-key="dashboard-560"></i>
            </div>
            <b data-native-key="dashboard-561">{ui.text("dashboard-562", "1")}</b>
            <small data-native-key="dashboard-563">{ui.text("dashboard-564", "Done this week")}</small>
          </a>
        </div>
      </div>
      <div className={ui.className("dashboard-565", "v4leg")} data-native-key="dashboard-565">
        <span data-native-key="dashboard-566">
          <i style={{ background: "#1B5E3F" }} data-native-key="dashboard-567"></i>
          {ui.text("dashboard-568", "Tasks")}
        </span>
        <span data-native-key="dashboard-569">
          <i style={{ background: "#C8183A" }} data-native-key="dashboard-570"></i>
          {ui.text("dashboard-571", "of which overdue")}
        </span>
      </div>
    </section>
  )
}

import Tth from "./Tth"

export default function DivBlock({ ui }) {
  return (
    <div data-native-key="tasks-detail-215">
      <div id={"trem"} data-native-key="tasks-detail-216"></div>
      <div
        className={ui.className("tasks-detail-217", "panel")}
        style={{ padding: "16px 18px" }}
        data-native-key="tasks-detail-217"
      >
        <h3 data-native-key="tasks-detail-218" onClick={(event) => ui.fold("tasks-detail-218", event)}>
          {ui.text("tasks-detail-219", "Details")}
        </h3>
        <dl className={ui.className("tasks-detail-220", "kv2")} data-native-key="tasks-detail-220">
          <dt data-native-key="tasks-detail-221">{ui.text("tasks-detail-222", "Assigned to")}</dt>
          <dd data-native-key="tasks-detail-223">
            <span
              style={{ display: "inline-flex", gap: "7px", alignItems: "center", flexWrap: "wrap" }}
              data-native-key="tasks-detail-224"
            >
              {ui.taskAssignees().length
                ? ui.taskAssignees().map((employee) => (
                    <span key={employee.id} style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <span className={ui.className("tasks-detail-225", "avs")} title={employee.fullName}>
                        <span
                          className={ui.className("tasks-detail-227", "avt")}
                          title={employee.fullName}
                          style={{ background: "#3B82F6", width: "22px", height: "22px", fontSize: "8px" }}
                        >
                          {employee.fullName
                            .split(/\s+/)
                            .filter(Boolean)
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </span>
                      </span>
                      <span>{employee.fullName}</span>
                    </span>
                  ))
                : ui.taskLoading()
                  ? "Loading…"
                  : "Unassigned"}
            </span>
          </dd>
          <dt data-native-key="tasks-detail-231">{ui.text("tasks-detail-232", "Created by")}</dt>
          <dd data-native-key="tasks-detail-233">
            {ui.taskCreatorName()} · {ui.taskDateLabel(ui.taskRecord()?.createdAt)}
          </dd>
          <dt data-native-key="tasks-detail-235">{ui.text("tasks-detail-236", "Status")}</dt>
          <dd data-native-key="tasks-detail-237">{ui.taskStatusLabel()}</dd>
          <dt data-native-key="tasks-detail-239">{ui.text("tasks-detail-240", "Customer / lead")}</dt>
          <dd data-native-key="tasks-detail-241">
            <a
              className={ui.className("tasks-detail-242", "lk")}
              id={"tlead"}
              style={{ color: "var(--primary)", fontWeight: "600" }}
              data-native-key="tasks-detail-242"
              onClick={(event) => {
                event.preventDefault()
                ui.openTaskLead()
              }}
            >
              {ui.taskLeadName()}
            </a>
          </dd>
          <dt data-native-key="tasks-detail-244">{ui.text("tasks-detail-245", "Description")}</dt>
          <dd style={{ fontWeight: "400", lineHeight: "1.55" }} data-native-key="tasks-detail-246">
            {ui.taskDescription()}
          </dd>
        </dl>
      </div>
      <Tth ui={ui} />
    </div>
  )
}

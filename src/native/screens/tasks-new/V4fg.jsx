import { renderOption3 } from "./rows"
import data from "./data.json"

export default function V4fg({ ui }) {
  return (
    <div className={ui.className("tasks-new-187", "v4fg")} data-native-key="tasks-new-187">
      <div
        className={ui.className("tasks-new-188", "fl")}
        style={{ gridColumn: "span 2" }}
        data-native-key="tasks-new-188"
      >
        <label data-native-key="tasks-new-189">{ui.text("tasks-new-190", "What needs doing")}</label>
        <input
          className={ui.className("tasks-new-191", "inp")}
          data-nt={"t"}
          placeholder={"e.g. Send revised quote to MRK Castings"}
          data-native-key="tasks-new-191"
          value={ui.value("tasks-new-191", "")}
          onChange={(event) => ui.change("tasks-new-191", event.target.value, event)}
        />
      </div>
      <div
        className={ui.className("tasks-new-192", "fl")}
        style={{ gridColumn: "span 2" }}
        data-native-key="tasks-new-192"
      >
        <label data-native-key="tasks-new-193">
          {ui.text("tasks-new-194", "Assign to ")}
          <small style={{ fontWeight: "500", color: "var(--muted)" }} data-native-key="tasks-new-195">
            {ui.text("tasks-new-196", "· one or more people — done when any one of them marks it done")}
          </small>
        </label>
        <div className={ui.className("tasks-new-197", "v7as")} data-native-key="tasks-new-197">
          {ui.taskAssignees().map((person) => (
            <span className={ui.className("tasks-new-198", "v7chip")} key={person.id}>
              <span
                className={ui.className("tasks-new-199", "avt")}
                title={person.fullName}
                style={{ background: "#3B82F6", width: "18px", height: "18px", fontSize: "8px" }}
              >
                {person.fullName
                  .split(/\s+/)
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
              {person.fullName}
              <button
                type={"button"}
                data-asx={person.id}
                aria-label={`Remove ${person.fullName}`}
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  ui.removeTaskAssignee(person.id)
                }}
              >
                ×
              </button>
            </span>
          ))}
          <select
            className={ui.className("tasks-new-204", "sel")}
            data-asadd={""}
            data-native-key="tasks-new-204"
            value={ui.value("tasks-new-204", "")}
            onChange={(event) => ui.change("tasks-new-204", event.target.value, event)}
          >
            <option value="">+ Add a person…</option>
            {ui.taskAssigneeOptions().map((person) => (
              <option key={person.id} value={person.id}>
                {person.fullName}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className={ui.className("tasks-new-229", "fl")} data-native-key="tasks-new-229">
        <label data-native-key="tasks-new-230">{ui.text("tasks-new-231", "Priority")}</label>
        <select
          className={ui.className("tasks-new-232", "sel")}
          data-nt={"p"}
          data-native-key="tasks-new-232"
          value={ui.value("tasks-new-232", "Medium")}
          onChange={(event) => ui.change("tasks-new-232", event.target.value, event)}
        >
          {data.option3.map((row) => renderOption3[row[0]](ui, row))}
        </select>
      </div>
      <div className={ui.className("tasks-new-241", "fl")} data-native-key="tasks-new-241">
        <label data-native-key="tasks-new-242">{ui.text("tasks-new-243", "Due")}</label>
        <input
          type={"date"}
          className={ui.className("tasks-new-244", "inp")}
          data-nt={"due"}
          min={ui.taskDateMinimum()}
          data-native-key="tasks-new-244"
          value={ui.value("tasks-new-244", "2026-12-05")}
          onChange={(event) => ui.change("tasks-new-244", event.target.value, event)}
        />
      </div>
      <div className={ui.className("tasks-new-245", "fl")} data-native-key="tasks-new-245">
        <label data-native-key="tasks-new-246">{ui.text("tasks-new-247", "Customer / lead")}</label>
        <select
          className={ui.className("tasks-new-248", "sel")}
          data-nt={"lead"}
          data-native-key="tasks-new-248"
          value={ui.value("tasks-new-248", "")}
          onChange={(event) => ui.change("tasks-new-248", event.target.value, event)}
        >
          <option value="">None</option>
          {ui.taskLeadOptions().map((lead) => (
            <option key={lead.id} value={lead.id}>
              {lead.companyName}
            </option>
          ))}
        </select>
      </div>
      {ui.taskIsEditing() ? (
        <div className={ui.className("tasks-new-245", "fl")}>
          <label>Status</label>
          <select
            className={ui.className("tasks-new-232", "sel")}
            value={ui.taskEditStatusValue()}
            onChange={(event) => ui.change("tasks-edit-status", event.target.value, event)}
          >
            {ui.taskStatusOptions().map((status) => (
              <option key={status.id} value={ui.taskStatusOptionValue(status)}>
                {status.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      <div
        className={ui.className("tasks-new-357", "fl")}
        style={{ gridColumn: "1/-1" }}
        data-native-key="tasks-new-357"
      >
        <label data-native-key="tasks-new-358">{ui.text("tasks-new-359", "Details")}</label>
        <textarea
          className={ui.className("tasks-new-360", "inp")}
          rows={"3"}
          data-nt={"d"}
          data-native-key="tasks-new-360"
          value={ui.value("tasks-new-360", "")}
          onChange={(event) => ui.change("tasks-new-360", event.target.value, event)}
        ></textarea>
      </div>
    </div>
  )
}

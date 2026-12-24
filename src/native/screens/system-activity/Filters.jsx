import DateTimeFilterInput from "../../../components/DateTimeFilterInput"

export default function Filters({ ui }) {
  const opts = ui.sysActivityModel?.filterOptions || { actors: [], modules: [], actions: [], offices: [] }

  return (
    <div className={ui.className("system-activity-284", "filters")} data-native-key="system-activity-284">
      <div className={ui.className("system-activity-286", "fl")} data-native-key="system-activity-286">
        <label data-native-key="system-activity-287">{ui.text("system-activity-288", "Date")}</label>
        <DateTimeFilterInput
          defaultTime={"00:00"}
          id={"fdate"}
          data-native-key="system-activity-289"
          value={ui.value("system-activity-289", "")}
          onChange={(event) => ui.change("system-activity-289", event.target.value, event)}
        />
      </div>
      <div className={ui.className("system-activity-305", "fl")} data-native-key="system-activity-305">
        <label data-native-key="system-activity-306">{ui.text("system-activity-307", "Person")}</label>
        <select
          id={"fuser"}
          data-native-key="system-activity-308"
          value={ui.value("system-activity-308", "All")}
          onChange={(event) => ui.change("system-activity-308", event.target.value, event)}
        >
          <option value="All">All people</option>
          {opts.actors.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </div>
      <div className={ui.className("system-activity-328", "fl")} data-native-key="system-activity-328">
        <label data-native-key="system-activity-329">{ui.text("system-activity-330", "Module")}</label>
        <select
          id={"fmod"}
          data-native-key="system-activity-331"
          value={ui.value("system-activity-331", "All")}
          onChange={(event) => ui.change("system-activity-331", event.target.value, event)}
        >
          <option value="All">All modules</option>
          {opts.modules.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>
      <div className={ui.className("system-activity-355", "fl")} data-native-key="system-activity-355">
        <label data-native-key="system-activity-356">{ui.text("system-activity-357", "Action")}</label>
        <select
          id={"fact"}
          data-native-key="system-activity-358"
          value={ui.value("system-activity-358", "All")}
          onChange={(event) => ui.change("system-activity-358", event.target.value, event)}
        >
          <option value="All">All actions</option>
          {opts.actions.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>
      <div className="fl">
        <label>Office</label>
        <select
          value={ui.value("system-activity-office", "All")}
          onChange={(event) => ui.change("system-activity-office", event.target.value, event)}
        >
          <option value="All">All offices</option>
          {opts.offices.map((o) => (
            <option key={o.id} value={o.id}>{o.name}</option>
          ))}
        </select>
      </div>
      <div className={ui.className("system-activity-401", "fspace")} data-native-key="system-activity-401">
        <button
          className={ui.className("system-activity-402", "btn")}
          id={"reset"}
          type={"button"}
          data-native-key="system-activity-402"
          onClick={(event) => ui.activate("system-activity-402", event)}
        >
          {ui.text("system-activity-403", "Reset filters")}
        </button>
      </div>
    </div>
  )
}

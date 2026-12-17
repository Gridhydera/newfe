import Nav from "./Nav"

export default function Side({ ui }) {
  return (
    <aside className={ui.className("field-activity-checkins-3", "side")} data-native-key="field-activity-checkins-3">
      {ui.text("field-activity-checkins-4", "\n    ")}
      <div className={ui.className("field-activity-checkins-5", "brand")} data-native-key="field-activity-checkins-5">
        <img
          className={ui.className("field-activity-checkins-6", "v11lock")}
          alt={"Clear Energy · Grid"}
          src={"/assets/89cf749235ef1a9bbc.png"}
          data-native-key="field-activity-checkins-6"
        />
      </div>
      {ui.text("field-activity-checkins-7", "\n    ")}
      <Nav ui={ui} />
      {ui.text("field-activity-checkins-152", "\n    ")}
      <div
        className={ui.className("field-activity-checkins-153", "side-foot")}
        data-native-key="field-activity-checkins-153"
      >
        <div
          className={ui.className("field-activity-checkins-154", "avatar")}
          data-native-key="field-activity-checkins-154"
        >
          {ui.identity("initials")}
        </div>
        <div data-native-key="field-activity-checkins-156">
          <div
            className={ui.className("field-activity-checkins-157", "ws-name")}
            data-native-key="field-activity-checkins-157"
          >
            {ui.identity("name")}
          </div>
          <div
            className={ui.className("field-activity-checkins-159", "ws-meta")}
            data-native-key="field-activity-checkins-159"
          >
            {ui.identity("meta")}
          </div>
        </div>
      </div>
      {ui.text("field-activity-checkins-161", "\n  ")}
    </aside>
  )
}

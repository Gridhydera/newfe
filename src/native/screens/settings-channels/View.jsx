import Snav from "./Snav"
import DivBlock2 from "./DivBlock2"

export default function View({ ui }) {
  return (
    <div className={ui.className("settings-channels-166", "wrap")} id={"view"} data-native-key="settings-channels-166">
      <div className={ui.className("settings-channels-167", "hd")} data-native-key="settings-channels-167">
        <div data-native-key="settings-channels-168">
          <h1 data-native-key="settings-channels-169">
            {ui.heading("settings-channels-170", "Set")}
            <em data-native-key="settings-channels-171">{ui.text("settings-channels-172", "tings.")}</em>
          </h1>
          <div className={ui.className("settings-channels-173", "sub")} data-native-key="settings-channels-173">
            {ui.text(
              "settings-channels-174",
              "Company-wide settings for Grid. Changes are recorded in System Activity.",
            )}
          </div>
        </div>
      </div>
      <Snav ui={ui} />
      <DivBlock2 ui={ui} />
      <div
        className={ui.className("settings-channels-400", "v4bar")}
        id={"v4bar"}
        data-native-key="settings-channels-400"
      >
        <span data-native-key="settings-channels-401">{ui.text("settings-channels-402", "All changes saved")}</span>
        <span
          className={ui.className("settings-channels-403", "err")}
          id={"v4err"}
          data-native-key="settings-channels-403"
        ></span>
        <span style={{ flex: "1" }} data-native-key="settings-channels-404"></span>
        <button
          className={ui.className("settings-channels-405", "btn sm")}
          id={"v4disc"}
          disabled={ui.disabled("settings-channels-405", true)}
          type={"button"}
          data-native-key="settings-channels-405"
          onClick={(event) => ui.activate("settings-channels-405", event)}
        >
          {ui.text("settings-channels-406", "Discard")}
        </button>
        <button
          className={ui.className("settings-channels-407", "btn pri sm")}
          id={"v4save"}
          disabled={ui.disabled("settings-channels-407", true)}
          type={"button"}
          data-native-key="settings-channels-407"
          onClick={(event) => ui.activate("settings-channels-407", event)}
        >
          {ui.text("settings-channels-408", "Save changes")}
        </button>
      </div>
    </div>
  )
}

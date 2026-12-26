import Snav from "./settings-channels/Snav"
import DivBlock from "./settings-channels/DivBlock"
import Side from "./settings-channels/Side"
import Main from "./settings-channels/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SettingsChannelsScreen({ ui, shell = false , contentOnly = false }) {
  if (shell)
    return (
      <div
        className={ui.className("settings-channels-166", "wrap")}
        id={"view"}
        data-native-key="settings-channels-166"
      >
        {!contentOnly && (<div className={ui.className("settings-channels-167", "hd")} data-native-key="settings-channels-167">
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
        </div>)}
        {!contentOnly && (<Snav ui={ui} />)}
        <DivBlock ui={ui} />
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
            disabled={ui.disabled("settings-channels-405", false)}
            type={"button"}
            data-native-key="settings-channels-405"
            onClick={(event) => ui.activate("settings-channels-405", event)}
          >
            {ui.text("settings-channels-406", "Discard")}
          </button>
          <button
            className={ui.className("settings-channels-407", "btn pri sm")}
            id={"v4save"}
            disabled={ui.disabled("settings-channels-407", false)}
            type={"button"}
            data-native-key="settings-channels-407"
            onClick={(event) => ui.activate("settings-channels-407", event)}
          >
            {ui.text("settings-channels-408", "Save changes")}
          </button>
        </div>
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="settings-channels">
      <Side ui={ui} />
      {ui.text("settings-channels-137", "\n")}
      <Main ui={ui} />
      {ui.text("settings-channels-410", "\n")}
      <div
        className={ui.className("settings-channels-411", "toast")}
        id={"toast"}
        data-native-key="settings-channels-411"
      ></div>
      {ui.text("settings-channels-412", "\n\n\n\n")}
    </div>
  )
}

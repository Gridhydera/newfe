import Snav from "./settings-notif/Snav"
import DivBlock from "./settings-notif/DivBlock"
import Side from "./settings-notif/Side"
import Main from "./settings-notif/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SettingsNotifScreen({ ui, shell = false , contentOnly = false }) {
  if (shell)
    return (
      <div className={ui.className("settings-notif-166", "wrap")} id={"view"} data-native-key="settings-notif-166">
        {!contentOnly && (<div className={ui.className("settings-notif-167", "hd")} data-native-key="settings-notif-167">
          <div data-native-key="settings-notif-168">
            <h1 data-native-key="settings-notif-169">
              {ui.heading("settings-notif-170", "Set")}
              <em data-native-key="settings-notif-171">{ui.text("settings-notif-172", "tings.")}</em>
            </h1>
            <div className={ui.className("settings-notif-173", "sub")} data-native-key="settings-notif-173">
              {ui.text(
                "settings-notif-174",
                "Company-wide settings for Grid. Changes are recorded in System Activity.",
              )}
            </div>
          </div>
        </div>)}
        {!contentOnly && (<Snav ui={ui} />)}
        <DivBlock ui={ui} />
        <div className={ui.className("settings-notif-553", "v4bar")} id={"v4bar"} data-native-key="settings-notif-553">
          <span data-native-key="settings-notif-554">{ui.text("settings-notif-555", "All changes saved")}</span>
          <span
            className={ui.className("settings-notif-556", "err")}
            id={"v4err"}
            data-native-key="settings-notif-556"
          ></span>
          <span style={{ flex: "1" }} data-native-key="settings-notif-557"></span>
          <button
            className={ui.className("settings-notif-558", "btn sm")}
            id={"v4disc"}
            disabled={ui.disabled("settings-notif-558", true)}
            type={"button"}
            data-native-key="settings-notif-558"
            onClick={(event) => ui.activate("settings-notif-558", event)}
          >
            {ui.text("settings-notif-559", "Discard")}
          </button>
          <button
            className={ui.className("settings-notif-560", "btn pri sm")}
            id={"v4save"}
            disabled={ui.disabled("settings-notif-560", true)}
            type={"button"}
            data-native-key="settings-notif-560"
            onClick={(event) => ui.activate("settings-notif-560", event)}
          >
            {ui.text("settings-notif-561", "Save changes")}
          </button>
        </div>
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="settings-notif">
      <Side ui={ui} />
      {ui.text("settings-notif-137", "\n")}
      <Main ui={ui} />
      {ui.text("settings-notif-563", "\n")}
      <div
        className={ui.className("settings-notif-564", "toast")}
        id={"toast"}
        data-native-key="settings-notif-564"
      ></div>
      {ui.text("settings-notif-565", "\n\n\n\n")}
    </div>
  )
}

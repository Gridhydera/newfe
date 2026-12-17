import Snav from "./Snav"
import DivBlock2 from "./DivBlock2"

export default function View({ ui }) {
  return (
    <div className={ui.className("settings-notif-166", "wrap")} id={"view"} data-native-key="settings-notif-166">
      <div className={ui.className("settings-notif-167", "hd")} data-native-key="settings-notif-167">
        <div data-native-key="settings-notif-168">
          <h1 data-native-key="settings-notif-169">
            {ui.heading("settings-notif-170", "Set")}
            <em data-native-key="settings-notif-171">{ui.text("settings-notif-172", "tings.")}</em>
          </h1>
          <div className={ui.className("settings-notif-173", "sub")} data-native-key="settings-notif-173">
            {ui.text("settings-notif-174", "Company-wide settings for Grid. Changes are recorded in System Activity.")}
          </div>
        </div>
      </div>
      <Snav ui={ui} />
      <DivBlock2 ui={ui} />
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
}

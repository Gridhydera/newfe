import Snav from "./Snav"
import DivBlock2 from "./DivBlock2"

export default function View({ ui }) {
  return (
    <div className={ui.className("settings-leave-166", "wrap")} id={"view"} data-native-key="settings-leave-166">
      <div className={ui.className("settings-leave-167", "hd")} data-native-key="settings-leave-167">
        <div data-native-key="settings-leave-168">
          <h1 data-native-key="settings-leave-169">
            {ui.heading("settings-leave-170", "Set")}
            <em data-native-key="settings-leave-171">{ui.text("settings-leave-172", "tings.")}</em>
          </h1>
          <div className={ui.className("settings-leave-173", "sub")} data-native-key="settings-leave-173">
            {ui.text("settings-leave-174", "Company-wide settings for Grid. Changes are recorded in System Activity.")}
          </div>
        </div>
      </div>
      <Snav ui={ui} />
      <DivBlock2 ui={ui} />
      <div className={ui.className("settings-leave-567", "v4bar")} id={"v4bar"} data-native-key="settings-leave-567">
        <span data-native-key="settings-leave-568">{ui.text("settings-leave-569", "All changes saved")}</span>
        <span
          className={ui.className("settings-leave-570", "err")}
          id={"v4err"}
          data-native-key="settings-leave-570"
        ></span>
        <span style={{ flex: "1" }} data-native-key="settings-leave-571"></span>
        <button
          className={ui.className("settings-leave-572", "btn sm")}
          id={"v4disc"}
          disabled={ui.disabled("settings-leave-572", true)}
          type={"button"}
          data-native-key="settings-leave-572"
          onClick={(event) => ui.activate("settings-leave-572", event)}
        >
          {ui.text("settings-leave-573", "Discard")}
        </button>
        <button
          className={ui.className("settings-leave-574", "btn pri sm")}
          id={"v4save"}
          disabled={ui.disabled("settings-leave-574", true)}
          type={"button"}
          data-native-key="settings-leave-574"
          onClick={(event) => ui.activate("settings-leave-574", event)}
        >
          {ui.text("settings-leave-575", "Save changes")}
        </button>
      </div>
    </div>
  )
}

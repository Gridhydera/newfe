import V4p2 from "./V4p2"
import { renderDivItem6 } from "./rows"
import data from "./data.json"

export default function V4cols2({ ui }) {
  return (
    <div className={ui.className("settings-channels-210", "v4cols")} data-native-key="settings-channels-210">
      <div className={ui.className("settings-channels-211", "panel v4p")} data-native-key="settings-channels-211">
        <h3 data-native-key="settings-channels-212" onClick={(event) => ui.fold("settings-channels-212", event)}>
          <svg
            width={"15"}
            height={"15"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="settings-channels-213"
          >
            <rect x={"3"} y={"5"} width={"18"} height={"14"} rx={"2"} data-native-key="settings-channels-214"></rect>
            <path d={"m3 7 9 6 9-6"} data-native-key="settings-channels-215"></path>
          </svg>
          {ui.text("settings-channels-216", " Email")}
        </h3>
        <div
          className={ui.className("settings-channels-217", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-channels-217"
        >
          {ui.text(
            "settings-channels-218",
            "Grid’s emails — reminders, leave decisions, announcements and the digest.",
          )}
        </div>
        <div className={ui.className("settings-channels-219", "v4chips")} data-native-key="settings-channels-219">
          <span className={ui.className("settings-channels-220", "v4st ok")} data-native-key="settings-channels-220">
            {ui.text("settings-channels-221", "Connected")}
          </span>
          <span className={ui.className("settings-channels-222", "v4st ok")} data-native-key="settings-channels-222">
            {ui.text("settings-channels-223", "SPF verified")}
          </span>
          <span className={ui.className("settings-channels-224", "v4st ok")} data-native-key="settings-channels-224">
            {ui.text("settings-channels-225", "DKIM verified")}
          </span>
        </div>
        <div className={ui.className("settings-channels-226", "v4grid")} data-native-key="settings-channels-226">
          {data.divItem6.map((row) => renderDivItem6[row[0]](ui, row))}
        </div>
        <button
          className={ui.className("settings-channels-243", "btn sm")}
          data-v4test={"email"}
          style={{ marginTop: "10px" }}
          type={"button"}
          data-native-key="settings-channels-243"
          onClick={(event) => ui.activate("settings-channels-243", event)}
        >
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="settings-channels-244"
          >
            <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="settings-channels-245"></path>
          </svg>
          {ui.text("settings-channels-246", "Send a test email to me")}
        </button>
      </div>
      <V4p2 ui={ui} />
    </div>
  )
}

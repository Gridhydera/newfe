import V4cols from "./V4cols"
import { renderTableRow4 } from "./rows"
import data from "./data.json"

export default function DivBlock2({ ui }) {
  return (
    <div
      data-v4set={"notif"}
      data-native-key="settings-notif-209"
      onClick={(event) => ui.activate("settings-notif-209", event)}
    >
      <div className={ui.className("settings-notif-210", "panel v4p")} data-native-key="settings-notif-210">
        <h3 data-native-key="settings-notif-211" onClick={(event) => ui.fold("settings-notif-211", event)}>
          {ui.text("settings-notif-212", "Who gets what, and where")}
        </h3>
        <div
          className={ui.className("settings-notif-213", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-notif-213"
        >
          {ui.text(
            "settings-notif-214",
            "Tick the channels for each event. WhatsApp goes only to people who haven’t opted out, using the approved templates in Email & WhatsApp.",
          )}
        </div>
        <div className={ui.className("settings-notif-215", "tw")} data-native-key="settings-notif-215">
          <table className={ui.className("settings-notif-216", "at v4mx")} data-native-key="settings-notif-216">
            <tbody data-native-key="settings-notif-217">
              {ui.rows("settings-notif-217", <>{data.tableRow4.map((row) => renderTableRow4[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <V4cols ui={ui} />
      <div className={ui.className("settings-notif-537", "panel v4p")} data-native-key="settings-notif-537">
        <h3 data-native-key="settings-notif-538" onClick={(event) => ui.fold("settings-notif-538", event)}>
          {ui.text("settings-notif-539", "Change history")}
        </h3>
        <div
          className={ui.className("settings-notif-540", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-notif-540"
        >
          {ui.text("settings-notif-541", "Every change here is also written to System Activity.")}
        </div>
        <div className={ui.className("settings-notif-542", "hist")} data-native-key="settings-notif-542">
          <div className={ui.className("settings-notif-543", "hi")} data-native-key="settings-notif-543">
            <span
              className={ui.className("settings-notif-544", "bi")}
              style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
              data-native-key="settings-notif-544"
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
                data-native-key="settings-notif-545"
              >
                <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-notif-546"></path>
              </svg>
            </span>
            <div data-native-key="settings-notif-547">
              <b data-native-key="settings-notif-548">{ui.text("settings-notif-549", "Rajender Reddy")}</b>
              {ui.text("settings-notif-550", " · Follow-up due · WhatsApp: Off → On")}
              <small data-native-key="settings-notif-551">
                {ui.text("settings-notif-552", "14 Nov 2026, 09:05 am")}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

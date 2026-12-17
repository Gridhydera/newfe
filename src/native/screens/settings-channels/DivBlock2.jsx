import V4cols2 from "./V4cols2"
import { renderTableRow8 } from "./rows"
import data from "./data.json"

export default function DivBlock2({ ui }) {
  return (
    <div
      data-v4set={"channels"}
      data-native-key="settings-channels-209"
      onClick={(event) => ui.activate("settings-channels-209", event)}
    >
      <V4cols2 ui={ui} />
      <div className={ui.className("settings-channels-296", "panel v4p")} data-native-key="settings-channels-296">
        <h3 data-native-key="settings-channels-297" onClick={(event) => ui.fold("settings-channels-297", event)}>
          {ui.text("settings-channels-298", "WhatsApp templates")}
        </h3>
        <div
          className={ui.className("settings-channels-299", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-channels-299"
        >
          {ui.text(
            "settings-channels-300",
            "WhatsApp only allows pre-approved messages for business-started chats. New templates take up to a day to be reviewed.",
          )}
        </div>
        <div className={ui.className("settings-channels-301", "tw")} data-native-key="settings-channels-301">
          <table className={ui.className("settings-channels-302", "at")} data-native-key="settings-channels-302">
            <tbody data-native-key="settings-channels-303">
              {ui.rows("settings-channels-303", <>{data.tableRow8.map((row) => renderTableRow8[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
        <button
          className={ui.className("settings-channels-380", "btn sm")}
          id={"v4tnew"}
          style={{ marginTop: "10px" }}
          type={"button"}
          data-native-key="settings-channels-380"
          onClick={(event) => ui.activate("settings-channels-380", event)}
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
            data-native-key="settings-channels-381"
          >
            <path d={"M12 5v14M5 12h14"} data-native-key="settings-channels-382"></path>
          </svg>
          {ui.text("settings-channels-383", "New template")}
        </button>
      </div>
      <div className={ui.className("settings-channels-384", "panel v4p")} data-native-key="settings-channels-384">
        <h3 data-native-key="settings-channels-385" onClick={(event) => ui.fold("settings-channels-385", event)}>
          {ui.text("settings-channels-386", "Change history")}
        </h3>
        <div
          className={ui.className("settings-channels-387", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-channels-387"
        >
          {ui.text("settings-channels-388", "Every change here is also written to System Activity.")}
        </div>
        <div className={ui.className("settings-channels-389", "hist")} data-native-key="settings-channels-389">
          <div className={ui.className("settings-channels-390", "hi")} data-native-key="settings-channels-390">
            <span
              className={ui.className("settings-channels-391", "bi")}
              style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
              data-native-key="settings-channels-391"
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
                data-native-key="settings-channels-392"
              >
                <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-channels-393"></path>
              </svg>
            </span>
            <div data-native-key="settings-channels-394">
              <b data-native-key="settings-channels-395">{ui.text("settings-channels-396", "Naveen Kumar S")}</b>
              {ui.text("settings-channels-397", " · WhatsApp template announcement: approved (English, Telugu)")}
              <small data-native-key="settings-channels-398">
                {ui.text("settings-channels-399", "02 Nov 2026, 04:22 pm")}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

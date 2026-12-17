import V4cols from "./V4cols"
import { renderTableRow5, renderTableRow6 } from "./rows"
import data from "./data.json"

export default function DivBlock2({ ui }) {
  return (
    <div
      data-v4set={"leave"}
      data-native-key="settings-leave-209"
      onClick={(event) => ui.activate("settings-leave-209", event)}
    >
      <div className={ui.className("settings-leave-210", "panel v4p")} data-native-key="settings-leave-210">
        <h3 data-native-key="settings-leave-211" onClick={(event) => ui.fold("settings-leave-211", event)}>
          {ui.text("settings-leave-212", "Leave types")}
        </h3>
        <div
          className={ui.className("settings-leave-213", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-leave-213"
        >
          {ui.text(
            "settings-leave-214",
            "Balances on the Leave page use these numbers from the next leave year. Sick leave needs a doctor’s note after the days set here.",
          )}
        </div>
        <div className={ui.className("settings-leave-215", "tw")} data-native-key="settings-leave-215">
          <table className={ui.className("settings-leave-216", "at")} data-native-key="settings-leave-216">
            <tbody data-native-key="settings-leave-217">
              {ui.rows("settings-leave-217", <>{data.tableRow5.map((row) => renderTableRow5[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <V4cols ui={ui} />
      <div className={ui.className("settings-leave-441", "panel v4p")} data-native-key="settings-leave-441">
        <h3 data-native-key="settings-leave-442" onClick={(event) => ui.fold("settings-leave-442", event)}>
          {ui.text("settings-leave-443", "Holidays · 2027")}
        </h3>
        <div
          className={ui.className("settings-leave-444", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-leave-444"
        >
          {ui.text("settings-leave-445", "Holidays don’t count as leave days and nobody is marked absent.")}
        </div>
        <div className={ui.className("settings-leave-446", "tw")} data-native-key="settings-leave-446">
          <table className={ui.className("settings-leave-447", "at")} data-native-key="settings-leave-447">
            <tbody data-native-key="settings-leave-448">
              {ui.rows("settings-leave-448", <>{data.tableRow6.map((row) => renderTableRow6[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
        <button
          className={ui.className("settings-leave-547", "btn sm")}
          id={"v4hnew"}
          style={{ marginTop: "10px" }}
          type={"button"}
          data-native-key="settings-leave-547"
          onClick={(event) => ui.activate("settings-leave-547", event)}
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
            data-native-key="settings-leave-548"
          >
            <path d={"M12 5v14M5 12h14"} data-native-key="settings-leave-549"></path>
          </svg>
          {ui.text("settings-leave-550", "Add a holiday")}
        </button>
      </div>
      <div className={ui.className("settings-leave-551", "panel v4p")} data-native-key="settings-leave-551">
        <h3 data-native-key="settings-leave-552" onClick={(event) => ui.fold("settings-leave-552", event)}>
          {ui.text("settings-leave-553", "Change history")}
        </h3>
        <div
          className={ui.className("settings-leave-554", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-leave-554"
        >
          {ui.text("settings-leave-555", "Every change here is also written to System Activity.")}
        </div>
        <div className={ui.className("settings-leave-556", "hist")} data-native-key="settings-leave-556">
          <div className={ui.className("settings-leave-557", "hi")} data-native-key="settings-leave-557">
            <span
              className={ui.className("settings-leave-558", "bi")}
              style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
              data-native-key="settings-leave-558"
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
                data-native-key="settings-leave-559"
              >
                <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-leave-560"></path>
              </svg>
            </span>
            <div data-native-key="settings-leave-561">
              <b data-native-key="settings-leave-562">{ui.text("settings-leave-563", "Naveen Kumar S")}</b>
              {ui.text("settings-leave-564", " · Appeal window: 5 → 7 days")}
              <small data-native-key="settings-leave-565">
                {ui.text("settings-leave-566", "20 Nov 2026, 11:40 am")}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

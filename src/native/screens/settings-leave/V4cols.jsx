import V4p from "./V4p"

export default function V4cols({ ui }) {
  return (
    <div className={ui.className("settings-leave-379", "v4cols")} data-native-key="settings-leave-379">
      <V4p ui={ui} />
      <div className={ui.className("settings-leave-415", "panel v4p")} data-native-key="settings-leave-415">
        <h3 data-native-key="settings-leave-416" onClick={(event) => ui.fold("settings-leave-416", event)}>
          {ui.text("settings-leave-417", "Appeals")}
        </h3>
        <div
          className={ui.className("settings-leave-418", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-leave-418"
        >
          {ui.text("settings-leave-419", "A rejected leave can be appealed and re-approved — tab 18 · Leave appeals.")}
        </div>
        <div className={ui.className("settings-leave-420", "v4tg")} data-native-key="settings-leave-420">
          <div data-native-key="settings-leave-421">
            <b data-native-key="settings-leave-422">
              {ui.text("settings-leave-423", "Allow appeals against a rejected leave")}
            </b>
            <small data-native-key="settings-leave-424">
              {ui.text("settings-leave-425", "The approver, their manager or an admin decides")}
            </small>
          </div>
          <button
            type={"button"}
            className={ui.className("settings-leave-426", "v4sw on")}
            data-k={"leave.appeal"}
            data-sw={"1"}
            role={"switch"}
            aria-checked={"true"}
            aria-label={"Allow appeals against a rejected leave"}
            data-native-key="settings-leave-426"
            onClick={(event) => ui.activate("settings-leave-426", event)}
          ></button>
        </div>
        <div className={ui.className("settings-leave-427", "fl")} data-native-key="settings-leave-427">
          <label data-native-key="settings-leave-428">{ui.text("settings-leave-429", "Appeal within")}</label>
          <span className={ui.className("settings-leave-430", "v4num")} data-native-key="settings-leave-430">
            <input
              className={ui.className("settings-leave-431", "inp")}
              type={"number"}
              data-k={"leave.adays"}
              data-num={"1"}
              min={"1"}
              max={"30"}
              data-native-key="settings-leave-431"
              value={ui.value("settings-leave-431", "7")}
              onChange={(event) => ui.change("settings-leave-431", event.target.value, event)}
            />
            <small data-native-key="settings-leave-432">{ui.text("settings-leave-433", "days of the rejection")}</small>
          </span>
        </div>
        <div className={ui.className("settings-leave-434", "fl")} data-native-key="settings-leave-434">
          <label data-native-key="settings-leave-435">{ui.text("settings-leave-436", "Appeals per leave")}</label>
          <span className={ui.className("settings-leave-437", "v4num")} data-native-key="settings-leave-437">
            <input
              className={ui.className("settings-leave-438", "inp")}
              type={"number"}
              data-k={"leave.atimes"}
              data-num={"1"}
              min={"1"}
              max={"3"}
              data-native-key="settings-leave-438"
              value={ui.value("settings-leave-438", "1")}
              onChange={(event) => ui.change("settings-leave-438", event.target.value, event)}
            />
            <small data-native-key="settings-leave-439">{ui.text("settings-leave-440", "times")}</small>
          </span>
        </div>
      </div>
    </div>
  )
}

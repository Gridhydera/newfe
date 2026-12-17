export default function V4p({ ui }) {
  return (
    <div className={ui.className("settings-leave-380", "panel v4p")} data-native-key="settings-leave-380">
      <h3 data-native-key="settings-leave-381" onClick={(event) => ui.fold("settings-leave-381", event)}>
        {ui.text("settings-leave-382", "Approvals")}
      </h3>
      <div className={ui.className("settings-leave-383", "fl")} data-native-key="settings-leave-383">
        <label data-native-key="settings-leave-384">{ui.text("settings-leave-385", "Leave year")}</label>
        <select
          className={ui.className("settings-leave-386", "sel")}
          data-k={"leave.year"}
          data-native-key="settings-leave-386"
          value={ui.value("settings-leave-386", "January – December")}
          onChange={(event) => ui.change("settings-leave-386", event.target.value, event)}
        >
          <option data-native-key="settings-leave-387">{ui.text("settings-leave-388", "January – December")}</option>
          <option data-native-key="settings-leave-389">{ui.text("settings-leave-390", "April – March")}</option>
        </select>
      </div>
      <div className={ui.className("settings-leave-391", "fl")} data-native-key="settings-leave-391">
        <label data-native-key="settings-leave-392">{ui.text("settings-leave-393", "Who approves")}</label>
        <select
          className={ui.className("settings-leave-394", "sel")}
          data-k={"leave.appr"}
          data-native-key="settings-leave-394"
          value={ui.value("settings-leave-394", "Reporting manager")}
          onChange={(event) => ui.change("settings-leave-394", event.target.value, event)}
        >
          <option data-native-key="settings-leave-395">{ui.text("settings-leave-396", "Reporting manager")}</option>
          <option data-native-key="settings-leave-397">
            {ui.text("settings-leave-398", "Reporting manager, then an admin")}
          </option>
          <option data-native-key="settings-leave-399">{ui.text("settings-leave-400", "Any admin")}</option>
        </select>
      </div>
      <div className={ui.className("settings-leave-401", "fl")} data-native-key="settings-leave-401">
        <label data-native-key="settings-leave-402">{ui.text("settings-leave-403", "Remind the approver after")}</label>
        <span className={ui.className("settings-leave-404", "v4num")} data-native-key="settings-leave-404">
          <input
            className={ui.className("settings-leave-405", "inp")}
            type={"number"}
            data-k={"leave.esc"}
            data-num={"1"}
            min={"1"}
            max={"10"}
            data-native-key="settings-leave-405"
            value={ui.value("settings-leave-405", "2")}
            onChange={(event) => ui.change("settings-leave-405", event.target.value, event)}
          />
          <small data-native-key="settings-leave-406">{ui.text("settings-leave-407", "days without a decision")}</small>
        </span>
      </div>
      <div className={ui.className("settings-leave-408", "v4tg")} data-native-key="settings-leave-408">
        <div data-native-key="settings-leave-409">
          <b data-native-key="settings-leave-410">
            {ui.text("settings-leave-411", "Approve one-day Work From Home automatically")}
          </b>
          <small data-native-key="settings-leave-412">
            {ui.text("settings-leave-413", "The manager is told; no approval needed")}
          </small>
        </div>
        <button
          type={"button"}
          className={ui.className("settings-leave-414", "v4sw on")}
          data-k={"leave.wfh"}
          data-sw={"1"}
          role={"switch"}
          aria-checked={"true"}
          aria-label={"Approve one-day Work From Home automatically"}
          data-native-key="settings-leave-414"
          onClick={(event) => ui.activate("settings-leave-414", event)}
        ></button>
      </div>
    </div>
  )
}

export default function V4cols({ ui }) {
  return (
    <div className={ui.className("settings-notif-496", "v4cols")} data-native-key="settings-notif-496">
      <div className={ui.className("settings-notif-497", "panel v4p")} data-native-key="settings-notif-497">
        <h3 data-native-key="settings-notif-498" onClick={(event) => ui.fold("settings-notif-498", event)}>
          {ui.text("settings-notif-499", "Quiet hours")}
        </h3>
        <div
          className={ui.className("settings-notif-500", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-notif-500"
        >
          {ui.text("settings-notif-501", "No app pushes or WhatsApp messages in these hours. Emails still arrive.")}
        </div>
        <div className={ui.className("settings-notif-502", "v4tg")} data-native-key="settings-notif-502">
          <div data-native-key="settings-notif-503">
            <b data-native-key="settings-notif-504">{ui.text("settings-notif-505", "Quiet hours on")}</b>
          </div>
          <button
            type={"button"}
            className={ui.className("settings-notif-506", "v4sw on")}
            data-k={"notif.quiet"}
            data-sw={"1"}
            role={"switch"}
            aria-checked={"true"}
            aria-label={"Quiet hours on"}
            data-native-key="settings-notif-506"
            onClick={(event) => ui.activate("settings-notif-506", event)}
          ></button>
        </div>
        <div className={ui.className("settings-notif-507", "v4grid")} data-native-key="settings-notif-507">
          <div className={ui.className("settings-notif-508", "fl")} data-native-key="settings-notif-508">
            <label data-native-key="settings-notif-509">{ui.text("settings-notif-510", "From")}</label>
            <input
              type={"time"}
              className={ui.className("settings-notif-511", "inp")}
              data-k={"notif.qf"}
              data-native-key="settings-notif-511"
              value={ui.value("settings-notif-511", "21:00")}
              onChange={(event) => ui.change("settings-notif-511", event.target.value, event)}
            />
          </div>
          <div className={ui.className("settings-notif-512", "fl")} data-native-key="settings-notif-512">
            <label data-native-key="settings-notif-513">{ui.text("settings-notif-514", "To")}</label>
            <input
              type={"time"}
              className={ui.className("settings-notif-515", "inp")}
              data-k={"notif.qt"}
              data-native-key="settings-notif-515"
              value={ui.value("settings-notif-515", "08:00")}
              onChange={(event) => ui.change("settings-notif-515", event.target.value, event)}
            />
          </div>
        </div>
        <div className={ui.className("settings-notif-516", "v4tg")} data-native-key="settings-notif-516">
          <div data-native-key="settings-notif-517">
            <b data-native-key="settings-notif-518">{ui.text("settings-notif-519", "Let urgent tasks through")}</b>
            <small data-native-key="settings-notif-520">
              {ui.text("settings-notif-521", "Tasks marked Urgent are still pushed")}
            </small>
          </div>
          <button
            type={"button"}
            className={ui.className("settings-notif-522", "v4sw on")}
            data-k={"notif.urgent"}
            data-sw={"1"}
            role={"switch"}
            aria-checked={"true"}
            aria-label={"Let urgent tasks through"}
            data-native-key="settings-notif-522"
            onClick={(event) => ui.activate("settings-notif-522", event)}
          ></button>
        </div>
      </div>
      <div className={ui.className("settings-notif-523", "panel v4p")} data-native-key="settings-notif-523">
        <h3 data-native-key="settings-notif-524" onClick={(event) => ui.fold("settings-notif-524", event)}>
          {ui.text("settings-notif-525", "Morning digest")}
        </h3>
        <div
          className={ui.className("settings-notif-526", "note")}
          style={{ margin: "-4px 0 12px" }}
          data-native-key="settings-notif-526"
        >
          {ui.text("settings-notif-527", "One message with the day’s tasks, follow-ups and leave decisions.")}
        </div>
        <div className={ui.className("settings-notif-528", "v4tg")} data-native-key="settings-notif-528">
          <div data-native-key="settings-notif-529">
            <b data-native-key="settings-notif-530">{ui.text("settings-notif-531", "Send the morning digest")}</b>
          </div>
          <button
            type={"button"}
            className={ui.className("settings-notif-532", "v4sw on")}
            data-k={"notif.dig"}
            data-sw={"1"}
            role={"switch"}
            aria-checked={"true"}
            aria-label={"Send the morning digest"}
            data-native-key="settings-notif-532"
            onClick={(event) => ui.activate("settings-notif-532", event)}
          ></button>
        </div>
        <div
          className={ui.className("settings-notif-533", "fl")}
          style={{ maxWidth: "180px" }}
          data-native-key="settings-notif-533"
        >
          <label data-native-key="settings-notif-534">{ui.text("settings-notif-535", "Send at")}</label>
          <input
            type={"time"}
            className={ui.className("settings-notif-536", "inp")}
            data-k={"notif.dt"}
            data-native-key="settings-notif-536"
            value={ui.value("settings-notif-536", "08:30")}
            onChange={(event) => ui.change("settings-notif-536", event.target.value, event)}
          />
        </div>
      </div>
    </div>
  )
}

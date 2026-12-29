import { renderDtItem2 } from "./rows"
import data from "./data.json"
import { WhatsappSidebarToggleRow } from "../../WhatsappSidebarTogglePanel"

export default function V4p({ ui }) {
  return (
    <div className={ui.className("settings-channels-247", "panel v4p")} data-native-key="settings-channels-247">
      <h3 data-native-key="settings-channels-248" onClick={(event) => ui.fold("settings-channels-248", event)}>
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="settings-channels-249"
        >
          <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-channels-250"></path>
          <path
            d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
            data-native-key="settings-channels-251"
          ></path>
        </svg>
        {ui.text("settings-channels-252", " WhatsApp Business")}
      </h3>
      <div
        className={ui.className("settings-channels-253", "note")}
        style={{ margin: "-4px 0 12px" }}
        data-native-key="settings-channels-253"
      >
        {ui.text("settings-channels-254", "The business number people see when Grid messages them.")}
      </div>
      <div className={ui.className("settings-channels-255", "v4chips")} data-native-key="settings-channels-255">
        <span className={ui.className("settings-channels-256", "v4st ok")} data-native-key="settings-channels-256">
          {ui.text("settings-channels-257", "Connected")}
        </span>
        <span className={ui.className("settings-channels-258", "v4st ok")} data-native-key="settings-channels-258">
          {ui.text("settings-channels-259", "Quality: High")}
        </span>
        <span className={ui.className("settings-channels-260", "v4st")} data-native-key="settings-channels-260">
          {ui.text("settings-channels-261", "1,000 conversations / day")}
        </span>
      </div>
      <dl
        className={ui.className("settings-channels-262", "kv")}
        style={{ margin: "4px 0 8px" }}
        data-native-key="settings-channels-262"
      >
        {data.dtItem2.map((row) => renderDtItem2[row[0]](ui, row))}
      </dl>
      <div className={ui.className("settings-channels-275", "v4tg")} data-native-key="settings-channels-275">
        <div data-native-key="settings-channels-276">
          <b data-native-key="settings-channels-277">{ui.text("settings-channels-278", "Send WhatsApp messages")}</b>
          <small data-native-key="settings-channels-279">
            {ui.text("settings-channels-280", "Off pauses every WhatsApp message from Grid")}
          </small>
        </div>
        <button
          type={"button"}
          className={ui.className("settings-channels-281", ui.channelsState?.whatsappEnabled !== false ? "v4sw on" : "v4sw")}
          data-k={"channels.wa"}
          data-sw={ui.channelsState?.whatsappEnabled !== false ? "1" : "0"}
          role={"switch"}
          aria-checked={ui.channelsState?.whatsappEnabled !== false ? "true" : "false"}
          aria-label={"Send WhatsApp messages"}
          data-native-key="settings-channels-281"
          onClick={(event) => ui.activate("settings-channels-281", event)}
        ></button>
      </div>
      <WhatsappSidebarToggleRow />
      <div className={ui.className("settings-channels-282", "fl")} data-native-key="settings-channels-282">
        <label data-native-key="settings-channels-283">
          {ui.text("settings-channels-284", "Send WhatsApp between")}
        </label>
        <select
          className={ui.className("settings-channels-285", "sel")}
          data-k={"channels.wahrs"}
          data-native-key="settings-channels-285"
          value={ui.value("settings-channels-285", "08:00 am – 09:00 pm")}
          onChange={(event) => ui.change("settings-channels-285", event.target.value, event)}
        >
          <option data-native-key="settings-channels-286">
            {ui.text("settings-channels-287", "08:00 am – 09:00 pm")}
          </option>
          <option data-native-key="settings-channels-288">
            {ui.text("settings-channels-289", "09:00 am – 07:00 pm")}
          </option>
          <option data-native-key="settings-channels-290">{ui.text("settings-channels-291", "Any time")}</option>
        </select>
      </div>
      <button
        className={ui.className("settings-channels-292", "btn sm")}
        data-v4test={"wa"}
        style={{ marginTop: "10px" }}
        type={"button"}
        data-native-key="settings-channels-292"
        onClick={(event) => ui.activate("settings-channels-292", event)}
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
          data-native-key="settings-channels-293"
        >
          <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="settings-channels-294"></path>
        </svg>
        {ui.text("settings-channels-295", "Send a test WhatsApp to me")}
      </button>
    </div>
  )
}

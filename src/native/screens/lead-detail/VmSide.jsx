import VmOutW from "./VmOutW"
import { renderDtItem7, renderOption8 } from "./rows"
import data from "./data.json"

export default function VmSide({ ui }) {
  return (
    <div
      className={ui.className("lead-detail-455", "vm-side")}
      hidden={ui.hasLiveLead}
      style={{ display: ui.hasLiveLead ? "none" : undefined }}
      data-native-key="lead-detail-455"
    >
      {ui.text("lead-detail-456", "\n      ")}
      <div
        className={ui.className("lead-detail-457", "vm-demo")}
        hidden={ui.hasLiveLead}
        data-native-key="lead-detail-457"
      >
        <label data-native-key="lead-detail-458">
          {ui.text("lead-detail-459", "Mockup only — simulate the phone's location")}
        </label>
        <select
          className={ui.className("lead-detail-460", "select")}
          id={"vmMode"}
          data-native-key="lead-detail-460"
          value={ui.value("lead-detail-460", "at")}
          onChange={(event) => ui.change("lead-detail-460", event.target.value, event)}
        >
          <option data-native-key="lead-detail-461">
            {ui.text("lead-detail-462", "At the site (38 m from the pin)")}
          </option>
          <option data-native-key="lead-detail-463">{ui.text("lead-detail-464", "Off site (2.4 km away)")}</option>
          <option data-native-key="lead-detail-465">{ui.text("lead-detail-466", "Location permission blocked")}</option>
        </select>
      </div>
      {ui.text("lead-detail-467", "\n      ")}
      <div
        className={ui.className("lead-detail-468", "vm-state")}
        hidden={ui.hasLiveLead}
        id={"vmState"}
        data-native-key="lead-detail-468"
      >
        {ui.text("lead-detail-469", "Not checked in")}
      </div>
      {ui.text("lead-detail-470", "\n      ")}
      <button
        type={"button"}
        className={ui.className("lead-detail-471", "btn")}
        hidden={ui.hasLiveLead}
        id={"vmDetect"}
        data-native-key="lead-detail-471"
        onClick={(event) => ui.activate("lead-detail-471", event)}
      >
        {ui.text("lead-detail-472", "📍 Detect my location")}
      </button>
      {ui.text("lead-detail-473", "\n      ")}
      <div
        className={ui.className("lead-detail-474", "vm-read")}
        id={"vmRead"}
        hidden={true}
        data-native-key="lead-detail-474"
      >
        {ui.text("lead-detail-475", "\n        ")}
        <dl className={ui.className("lead-detail-476", "kv")} style={{ margin: "0" }} data-native-key="lead-detail-476">
          {data.dtItem7.map((row) => renderDtItem7[row[0]](ui, row))}
        </dl>
        {ui.text("lead-detail-493", "\n        ")}
        <div
          className={ui.className("lead-detail-494", "vm-flag")}
          id={"vmFlag"}
          data-native-key="lead-detail-494"
        ></div>
        {ui.text("lead-detail-495", "\n        ")}
        <div id={"vmReasonW"} hidden={true} data-native-key="lead-detail-496">
          <label className={ui.className("lead-detail-497", "vm-l")} data-native-key="lead-detail-497">
            {ui.text("lead-detail-498", "Reason for checking in away from the site")}
          </label>
          <select
            className={ui.className("lead-detail-499", "select")}
            id={"vmReason"}
            data-native-key="lead-detail-499"
            value={ui.value("lead-detail-499", "")}
            onChange={(event) => ui.change("lead-detail-499", event.target.value, event)}
          >
            {data.option8.map((row) => renderOption8[row[0]](ui, row))}
          </select>
          <input
            className={ui.className("lead-detail-510", "input")}
            id={"vmReasonTxt"}
            placeholder={"Add a short note"}
            style={{ marginTop: "6px" }}
            data-native-key="lead-detail-510"
            value={ui.value("lead-detail-510", "")}
            onChange={(event) => ui.change("lead-detail-510", event.target.value, event)}
          />
        </div>
        {ui.text("lead-detail-511", "\n      ")}
      </div>
      {ui.text("lead-detail-512", "\n      ")}
      <div
        className={ui.className("lead-detail-513", "vm-blocked")}
        id={"vmBlocked"}
        hidden={true}
        data-native-key="lead-detail-513"
      >
        <b data-native-key="lead-detail-514">{ui.text("lead-detail-515", "Location is blocked.")}</b>
        {ui.text(
          "lead-detail-516",
          " Allow location for Grid in the browser / phone settings and tap Detect again. Or check in by pinning the spot on the map and giving a reason — the visit is then marked ",
        )}
        <i data-native-key="lead-detail-517">{ui.text("lead-detail-518", "manual")}</i>
        {ui.text("lead-detail-519", " for the manager.")}
      </div>
      {ui.text("lead-detail-520", "\n      ")}
      <div className={ui.className("lead-detail-521", "vm-actions")} data-native-key="lead-detail-521">
        <button
          type={"button"}
          className={ui.className("lead-detail-522", "btn primary")}
          id={"vmIn"}
          disabled={ui.disabled("lead-detail-522", true)}
          data-native-key="lead-detail-522"
          onClick={(event) => ui.activate("lead-detail-522", event)}
        >
          {ui.text("lead-detail-523", "Check in")}
        </button>
        <span
          className={ui.className("lead-detail-524", "vm-timer")}
          id={"vmTimer"}
          hidden={true}
          data-native-key="lead-detail-524"
        >
          {ui.text("lead-detail-525", "● ")}
          <b id={"vmClock"} data-native-key="lead-detail-526">
            {ui.text("lead-detail-527", "00:00:00")}
          </b>
          {ui.text("lead-detail-528", " on site")}
        </span>
      </div>
      {ui.text("lead-detail-529", "\n      ")}
      <VmOutW ui={ui} />
      {ui.text("lead-detail-647", "\n    ")}
    </div>
  )
}

import { renderOption9 } from "./rows"
import data from "./data.json"

export default function VfSteps({ ui }) {
  return (
    <div className={ui.className("lead-detail-538", "vf-steps")} data-native-key="lead-detail-538">
      {ui.text("lead-detail-539", "\n          ")}
      <div className={ui.className("lead-detail-540", "vf-s")} data-native-key="lead-detail-540">
        <span className={ui.className("lead-detail-541", "n done")} data-native-key="lead-detail-541">
          {ui.text("lead-detail-542", "1")}
        </span>
        <div className={ui.className("lead-detail-543", "vf-b")} data-native-key="lead-detail-543">
          <div className={ui.className("lead-detail-544", "vf-t")} data-native-key="lead-detail-544">
            {ui.text("lead-detail-545", "Check in")}
          </div>
          <div className={ui.className("lead-detail-546", "vf-ok")} id={"vfInTxt"} data-native-key="lead-detail-546">
            {ui.text("lead-detail-547", "Done")}
          </div>
        </div>
      </div>
      {ui.text("lead-detail-548", "\n          ")}
      <div className={ui.className("lead-detail-549", "vf-s")} data-native-key="lead-detail-549">
        <span className={ui.className("lead-detail-550", "n")} data-native-key="lead-detail-550">
          {ui.text("lead-detail-551", "2")}
        </span>
        <div className={ui.className("lead-detail-552", "vf-b")} data-native-key="lead-detail-552">
          <div className={ui.className("lead-detail-553", "vf-t")} data-native-key="lead-detail-553">
            {ui.text("lead-detail-554", "Outcome")}
          </div>
          {ui.text("lead-detail-555", "\n            ")}
          <select
            className={ui.className("lead-detail-556", "select")}
            id={"vmOutcome"}
            data-native-key="lead-detail-556"
            value={ui.leadOptionValue("visit-outcomes", ui.value("lead-detail-556", ""))}
            onChange={(event) => ui.change("lead-detail-556", event.target.value, event)}
          >
            {ui.leadOptions("visit-outcomes", "Select an outcome")}
          </select>
          {ui.text("lead-detail-567", "\n            ")}
          <div className={ui.className("lead-detail-568", "vf-seg")} id={"vfMet"} data-native-key="lead-detail-568">
            <button
              type={"button"}
              data-v={"Met"}
              className={ui.className("lead-detail-569", "on")}
              data-native-key="lead-detail-569"
              onClick={(event) => ui.activate("lead-detail-569", event)}
            >
              {ui.text("lead-detail-570", "Met")}
            </button>
            <button
              type={"button"}
              data-v={"Partly met"}
              data-native-key="lead-detail-571"
              onClick={(event) => ui.activate("lead-detail-571", event)}
            >
              {ui.text("lead-detail-572", "Partly met")}
            </button>
            <button
              type={"button"}
              data-v={"Not met"}
              data-native-key="lead-detail-573"
              onClick={(event) => ui.activate("lead-detail-573", event)}
            >
              {ui.text("lead-detail-574", "Not met")}
            </button>
          </div>
          {ui.text("lead-detail-575", "\n            ")}
          <div className={ui.className("lead-detail-576", "vf-hint")} data-native-key="lead-detail-576">
            {ui.text("lead-detail-577", "Met = the objective set for this visit was achieved.")}
          </div>
        </div>
      </div>
      {ui.text("lead-detail-578", "\n          ")}
      <div className={ui.className("lead-detail-579", "vf-s")} data-native-key="lead-detail-579">
        <span className={ui.className("lead-detail-580", "n")} data-native-key="lead-detail-580">
          {ui.text("lead-detail-581", "3")}
        </span>
        <div className={ui.className("lead-detail-582", "vf-b")} data-native-key="lead-detail-582">
          <div className={ui.className("lead-detail-583", "vf-t")} data-native-key="lead-detail-583">
            {ui.text("lead-detail-584", "Next step")}
          </div>
          {ui.text("lead-detail-585", "\n            ")}
          <select
            className={ui.className("lead-detail-586", "select")}
            id={"vmNext"}
            data-native-key="lead-detail-586"
            value={ui.leadOptionValue("next-step-types", ui.value("lead-detail-586", ""))}
            onChange={(event) => ui.change("lead-detail-586", event.target.value, event)}
          >
            {ui.leadOptions("next-step-types", "Select the next step…")}
            {data.option9.map((row) => renderOption9[row[0]](ui, row))}
          </select>
          {ui.text("lead-detail-605", "\n            ")}
          <input
            className={ui.className("lead-detail-606", "input")}
            id={"vmNextTxt"}
            placeholder={"Describe the next step"}
            style={{ marginTop: "6px" }}
            hidden={true}
            data-native-key="lead-detail-606"
            value={ui.value("lead-detail-606", "")}
            onChange={(event) => ui.change("lead-detail-606", event.target.value, event)}
          />
          {ui.text("lead-detail-607", "\n            ")}
          <div className={ui.className("lead-detail-608", "vf-due")} data-native-key="lead-detail-608">
            <div data-native-key="lead-detail-609">
              <span className={ui.className("lead-detail-610", "vf-sm")} data-native-key="lead-detail-610">
                {ui.text("lead-detail-611", "Next follow-up")}
              </span>
              <input
                type={"date"}
                className={ui.className("lead-detail-612", "input")}
                id={"vmDue"}
                data-auto={"1"}
                data-native-key="lead-detail-612"
                value={ui.value("lead-detail-612", "")}
                onChange={(event) => ui.change("lead-detail-612", event.target.value, event)}
              />
            </div>
            <span
              className={ui.className("lead-detail-613", "vf-sm")}
              id={"vmDueWhy"}
              data-native-key="lead-detail-613"
            >
              {ui.text("lead-detail-614", "auto · Negotiation +2 days")}
            </span>
          </div>
        </div>
      </div>
      {ui.text("lead-detail-615", "\n          ")}
      <div className={ui.className("lead-detail-616", "vf-s")} data-native-key="lead-detail-616">
        <span className={ui.className("lead-detail-617", "n")} data-native-key="lead-detail-617">
          {ui.text("lead-detail-618", "4")}
        </span>
        <div className={ui.className("lead-detail-619", "vf-b")} data-native-key="lead-detail-619">
          <div className={ui.className("lead-detail-620", "vf-t")} data-native-key="lead-detail-620">
            {ui.text("lead-detail-621", "Notes, photos and voice")}
          </div>
          {ui.text("lead-detail-622", "\n            ")}
          <textarea
            className={ui.className("lead-detail-623", "input")}
            id={"vmNote"}
            placeholder={
              "What happened on this visit — e.g. burner spec accepted, customer asked for a 12-month LPG price lock"
            }
            style={{ minHeight: "58px" }}
            data-native-key="lead-detail-623"
            value={ui.value("lead-detail-623", "")}
            onChange={(event) => ui.change("lead-detail-623", event.target.value, event)}
          ></textarea>
          {ui.text("lead-detail-624", "\n            ")}
          <div className={ui.className("lead-detail-625", "vf-att")} data-native-key="lead-detail-625">
            <button
              type={"button"}
              className={ui.className("lead-detail-626", "btn")}
              id={"vmPhoto"}
              data-native-key="lead-detail-626"
              onClick={(event) => ui.activate("lead-detail-626", event)}
            >
              {ui.text("lead-detail-627", "📷 Add photo")}
            </button>
            <button
              type={"button"}
              className={ui.className("lead-detail-628", "btn")}
              id={"vmVoice"}
              data-native-key="lead-detail-628"
              onClick={(event) => ui.activate("lead-detail-628", event)}
            >
              {ui.text("lead-detail-629", "🎙 Record voice note")}
            </button>
          </div>
          {ui.text("lead-detail-630", "\n            ")}
          <div
            className={ui.className("lead-detail-631", "vf-chips")}
            id={"vmAtt"}
            data-native-key="lead-detail-631"
          ></div>
        </div>
      </div>
      {ui.text("lead-detail-632", "\n          ")}
      <div className={ui.className("lead-detail-633", "vf-s last")} data-native-key="lead-detail-633">
        <span className={ui.className("lead-detail-634", "n")} data-native-key="lead-detail-634">
          {ui.text("lead-detail-635", "5")}
        </span>
        <div className={ui.className("lead-detail-636", "vf-b")} data-native-key="lead-detail-636">
          <div className={ui.className("lead-detail-637", "vf-t")} data-native-key="lead-detail-637">
            {ui.text("lead-detail-638", "Check out")}
          </div>
          {ui.text("lead-detail-639", "\n            ")}
          <div
            className={ui.className("lead-detail-640", "vf-hint")}
            id={"vmOutHint"}
            data-native-key="lead-detail-640"
          >
            {ui.text("lead-detail-641", "Choose the next step to enable check-out. Check-out works from anywhere.")}
          </div>
          {ui.text("lead-detail-642", "\n            ")}
          <button
            type={"button"}
            className={ui.className("lead-detail-643", "btn danger")}
            id={"vmOut"}
            style={{ marginTop: "6px" }}
            disabled={ui.disabled("lead-detail-643", true)}
            data-native-key="lead-detail-643"
            onClick={(event) => ui.activate("lead-detail-643", event)}
          >
            {ui.text("lead-detail-644", "📍 Detect location & check out")}
          </button>
        </div>
      </div>
      {ui.text("lead-detail-645", "\n        ")}
    </div>
  )
}

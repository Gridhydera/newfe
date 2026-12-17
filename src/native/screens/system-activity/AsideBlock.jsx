import { renderIItem10, renderSpanItem11, renderDivItem12, renderDivItem13, renderListItem14 } from "./rows"
import data from "./data.json"

export default function AsideBlock({ ui }) {
  return (
    <aside data-native-key="system-activity-720">
      {ui.text("system-activity-721", "\n          ")}
      <div className={ui.className("system-activity-722", "panel v11box")} data-native-key="system-activity-722">
        <h3
          className={ui.className("system-activity-723", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="system-activity-723"
          onClick={(event) => ui.fold("system-activity-723", event)}
        >
          {ui.text("system-activity-724", "Activity by hour")}
          <button
            type={"button"}
            className={ui.className("system-activity-725", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="system-activity-725"
            onClick={(event) => ui.activate("system-activity-725", event)}
          ></button>
        </h3>
        <div
          className={ui.className("system-activity-726", "spark")}
          id={"spark"}
          data-native-key="system-activity-726"
        >
          {data.iItem10.map((row) => renderIItem10[row[0]](ui, row))}
        </div>
        <div className={ui.className("system-activity-741", "axis")} data-native-key="system-activity-741">
          {data.spanItem11.map((row) => renderSpanItem11[row[0]](ui, row))}
        </div>
      </div>
      {ui.text("system-activity-750", "\n          ")}
      <div className={ui.className("system-activity-751", "panel v11box")} data-native-key="system-activity-751">
        <h3
          className={ui.className("system-activity-752", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="system-activity-752"
          onClick={(event) => ui.fold("system-activity-752", event)}
        >
          {ui.text("system-activity-753", "Most active today")}
          <button
            type={"button"}
            className={ui.className("system-activity-754", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="system-activity-754"
            onClick={(event) => ui.activate("system-activity-754", event)}
          ></button>
        </h3>
        <div id={"top"} data-native-key="system-activity-755">
          {data.divItem12.map((row) => renderDivItem12[row[0]](ui, row))}
        </div>
      </div>
      {ui.text("system-activity-791", "\n          ")}
      <div className={ui.className("system-activity-792", "panel v11box")} data-native-key="system-activity-792">
        <h3
          className={ui.className("system-activity-793", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="system-activity-793"
          onClick={(event) => ui.fold("system-activity-793", event)}
        >
          {ui.text("system-activity-794", "By module")}
          <button
            type={"button"}
            className={ui.className("system-activity-795", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="system-activity-795"
            onClick={(event) => ui.activate("system-activity-795", event)}
          ></button>
        </h3>
        <div id={"bymod"} data-native-key="system-activity-796">
          {data.divItem13.map((row) => renderDivItem13[row[0]](ui, row))}
        </div>
      </div>
      {ui.text("system-activity-867", "\n          ")}
      <div className={ui.className("system-activity-868", "panel simp v11box")} data-native-key="system-activity-868">
        <h3
          className={ui.className("system-activity-869", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="system-activity-869"
          onClick={(event) => ui.fold("system-activity-869", event)}
        >
          {ui.text("system-activity-870", "Try it · act as a field member")}
          <button
            type={"button"}
            className={ui.className("system-activity-871", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="system-activity-871"
            onClick={(event) => ui.activate("system-activity-871", event)}
          ></button>
        </h3>
        {ui.text("system-activity-872", "\n            ")}
        <p
          className={ui.className("system-activity-873", "pol")}
          style={{ padding: "0", margin: "0 0 10px" }}
          data-native-key="system-activity-873"
        >
          {ui.text(
            "system-activity-874",
            "The log updates only when someone does something. Pick a person and check in, check out or complete the day.",
          )}
        </p>
        {ui.text("system-activity-875", "\n            ")}
        <select
          id={"simu"}
          style={{ width: "100%", marginBottom: "8px" }}
          data-native-key="system-activity-876"
          value={ui.value("system-activity-876", "Akshay")}
          onChange={(event) => ui.change("system-activity-876", event.target.value, event)}
        >
          <option data-native-key="system-activity-877">{ui.text("system-activity-878", "Akshay")}</option>
          <option data-native-key="system-activity-879">{ui.text("system-activity-880", "Sneha Verma")}</option>
        </select>
        {ui.text("system-activity-881", "\n            ")}
        <div
          className={ui.className("system-activity-882", "simst")}
          id={"simst"}
          data-native-key="system-activity-882"
        >
          {ui.text("system-activity-883", "Off duty. Checking in will also start the day.")}
        </div>
        {ui.text("system-activity-884", "\n            ")}
        <div style={{ display: "grid", gap: "7px", marginTop: "10px" }} data-native-key="system-activity-885">
          <button
            className={ui.className("system-activity-886", "btn")}
            id={"simin"}
            type={"button"}
            data-native-key="system-activity-886"
            onClick={(event) => ui.activate("system-activity-886", event)}
          >
            {ui.text("system-activity-887", "Check in at next site")}
          </button>
          <button
            className={ui.className("system-activity-888", "btn")}
            id={"simout"}
            disabled={ui.disabled("system-activity-888", true)}
            type={"button"}
            data-native-key="system-activity-888"
            onClick={(event) => ui.activate("system-activity-888", event)}
          >
            {ui.text("system-activity-889", "Check out of site")}
          </button>
          <button
            className={ui.className("system-activity-890", "btn pri")}
            id={"simend"}
            disabled={ui.disabled("system-activity-890", true)}
            type={"button"}
            data-native-key="system-activity-890"
            onClick={(event) => ui.activate("system-activity-890", event)}
          >
            {ui.text("system-activity-891", "Complete my day")}
          </button>
        </div>
      </div>
      {ui.text("system-activity-892", "\n          ")}
      <div className={ui.className("system-activity-893", "panel v11box")} data-native-key="system-activity-893">
        <h3
          className={ui.className("system-activity-894", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="system-activity-894"
          onClick={(event) => ui.fold("system-activity-894", event)}
        >
          {ui.text("system-activity-895", "What gets recorded")}
          <button
            type={"button"}
            className={ui.className("system-activity-896", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="system-activity-896"
            onClick={(event) => ui.activate("system-activity-896", event)}
          ></button>
        </h3>
        {ui.text("system-activity-897", "\n            ")}
        <ul className={ui.className("system-activity-898", "pol")} data-native-key="system-activity-898">
          {data.listItem14.map((row) => renderListItem14[row[0]](ui, row))}
        </ul>
      </div>
      {ui.text("system-activity-911", "\n        ")}
    </aside>
  )
}

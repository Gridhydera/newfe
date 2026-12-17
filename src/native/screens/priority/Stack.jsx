import V11box from "./V11box"
import { renderDivItem6 } from "./rows"
import data from "./data.json"

export default function Stack({ ui }) {
  return (
    <div className={ui.className("priority-267", "stack")} data-native-key="priority-267">
      {ui.text("priority-268", "\n      ")}
      <V11box ui={ui} />
      {ui.text("priority-802", "\n      ")}
      <div className={ui.className("priority-803", "card v11box")} data-native-key="priority-803">
        <h3
          className={ui.className("priority-804", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="priority-804"
          onClick={(event) => ui.fold("priority-804", event)}
        >
          {ui.text("priority-805", "Follow-up cadence ")}
          <small data-native-key="priority-806">{ui.text("priority-807", "auto-suggested dates")}</small>
          <span className={ui.className("priority-808", "mk")} data-native-key="priority-808">
            {ui.text("priority-809", "5")}
          </span>
          <button
            type={"button"}
            className={ui.className("priority-810", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="priority-810"
            onClick={(event) => ui.activate("priority-810", event)}
          ></button>
        </h3>
        {ui.text("priority-811", "\n        ")}
        <div
          className={ui.className("priority-812", "checks")}
          style={{ gridTemplateColumns: "1fr 1fr 1fr" }}
          data-native-key="priority-812"
        >
          {data.divItem6.map((row) => renderDivItem6[row[0]](ui, row))}
        </div>
        {ui.text("priority-841", "\n      ")}
      </div>
      {ui.text("priority-842", "\n      ")}
      <div className={ui.className("priority-843", "toolbar")} data-native-key="priority-843">
        <button
          className={ui.className("priority-844", "btn primary")}
          type={"button"}
          data-native-key="priority-844"
          onClick={(event) => ui.activate("priority-844", event)}
        >
          {ui.text("priority-845", "Save parameters")}
        </button>
        <button
          className={ui.className("priority-846", "btn")}
          type={"button"}
          data-native-key="priority-846"
          onClick={(event) => ui.activate("priority-846", event)}
        >
          {ui.text("priority-847", "Reset to proposal defaults")}
        </button>
        <span className={ui.className("priority-848", "count")} data-native-key="priority-848">
          {ui.text("priority-849", "Saved by Admin · re-scores 8 leads")}
        </span>
      </div>
      {ui.text("priority-850", "\n    ")}
    </div>
  )
}

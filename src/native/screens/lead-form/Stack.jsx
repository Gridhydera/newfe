import V11box5 from "./V11box5"
import { renderSpanItem5 } from "./rows"
import data from "./data.json"

export default function Stack({ ui }) {
  return (
    <div className={ui.className("lead-form-870", "stack")} data-native-key="lead-form-870">
      <div className={ui.className("lead-form-871", "card v12sum")} hidden={true} data-native-key="lead-form-871"></div>
      {ui.text("lead-form-872", "\n    ")}
      <V11box5 ui={ui} />
      {ui.text("lead-form-950", "\n    ")}
      <div className={ui.className("lead-form-951", "card v11box")} data-native-key="lead-form-951">
        <h3
          className={ui.className("lead-form-952", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="lead-form-952"
          onClick={(event) => ui.fold("lead-form-952", event)}
        >
          {ui.text("lead-form-953", "Score & priority")}
          <button
            type={"button"}
            className={ui.className("lead-form-954", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="lead-form-954"
            onClick={(event) => ui.activate("lead-form-954", event)}
          ></button>
        </h3>
        {ui.text("lead-form-955", "\n      ")}
        <div className={ui.className("lead-form-956", "big-score")} data-native-key="lead-form-956">
          <span className={ui.className("lead-form-957", "n")} data-native-key="lead-form-957">
            {ui.text("lead-form-958", "66")}
          </span>
          <span className={ui.className("lead-form-959", "pill warm")} data-native-key="lead-form-959">
            {ui.text("lead-form-960", "Medium priority")}
          </span>
          <span className={ui.className("lead-form-961", "note")} data-native-key="lead-form-961">
            {ui.text("lead-form-962", "High ≥ 70 · Medium 45–69 · Low < 45")}
          </span>
        </div>
        {ui.text("lead-form-963", "\n      ")}
        <div className={ui.className("lead-form-964", "breakdown")} data-native-key="lead-form-964">
          {(ui.leadFormScoreRows?.() || []).map((row) => (
            <span key={row.key} style={{ display: "contents" }}>
              <span>{row.label}</span>
              <span className="bar">
                <i style={{ width: row.width }}></i>
              </span>
              <span className="num">{row.value == null ? `— / ${row.maximum}` : `${row.value} / ${row.maximum}`}</span>
            </span>
          ))}
        </div>
        {ui.text("lead-form-995", "\n      ")}
        <div
          className={ui.className("lead-form-996", "note")}
          style={{ marginTop: "8px" }}
          data-native-key="lead-form-996"
        >
          {ui.text("lead-form-997", "Rubric lives in ")}
          <b data-native-key="lead-form-998">{ui.text("lead-form-999", "Admin › Priority parameters")}</b>
          {ui.text("lead-form-1000", "; the page shows why the lead scores what it does.")}
        </div>
        {ui.text("lead-form-1001", "\n    ")}
      </div>
      {ui.text("lead-form-1002", "\n  ")}
    </div>
  )
}

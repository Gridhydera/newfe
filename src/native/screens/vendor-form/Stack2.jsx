import { renderDivItem9, renderDtItem10 } from "./rows"
import data from "./data.json"

export default function Stack2({ ui }) {
  return (
    <div className={ui.className("vendor-form-639", "stack")} data-native-key="vendor-form-639">
      {ui.text("vendor-form-640", "\n    ")}
      <div className={ui.className("vendor-form-641", "card v11box")} data-native-key="vendor-form-641">
        <h3
          className={ui.className("vendor-form-642", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="vendor-form-642"
          onClick={(event) => ui.fold("vendor-form-642", event)}
        >
          {ui.text("vendor-form-643", "Documents")}
          <span className={ui.className("vendor-form-644", "mk")} data-native-key="vendor-form-644">
            {ui.text("vendor-form-645", "10")}
          </span>
          <button
            type={"button"}
            className={ui.className("vendor-form-646", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="vendor-form-646"
            onClick={(event) => ui.activate("vendor-form-646", event)}
          ></button>
        </h3>
        <div
          className={ui.className("vendor-form-647", "checks")}
          style={{ gridTemplateColumns: "1fr" }}
          data-native-key="vendor-form-647"
        >
          {data.divItem9.map((row) => renderDivItem9[row[0]](ui, row))}
        </div>
        <div className={ui.className("vendor-form-724", "v8docadd")} data-native-key="vendor-form-724">
          <input
            className={ui.className("vendor-form-725", "input")}
            placeholder={"Other document — e.g. Factory licence, Test report"}
            style={{ flex: "1" }}
            data-native-key="vendor-form-725"
            value={ui.value("vendor-form-725", "")}
            onChange={(event) => ui.change("vendor-form-725", event.target.value, event)}
          />
          <button
            type={"button"}
            className={ui.className("vendor-form-726", "btn sm")}
            data-native-key="vendor-form-726"
            onClick={(event) => ui.activate("vendor-form-726", event)}
          >
            {ui.text("vendor-form-727", "+ Add document")}
          </button>
        </div>
      </div>
      {ui.text("vendor-form-728", "\n    ")}
      <div className={ui.className("vendor-form-729", "card v11box")} data-native-key="vendor-form-729">
        <h3
          className={ui.className("vendor-form-730", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="vendor-form-730"
          onClick={(event) => ui.fold("vendor-form-730", event)}
        >
          {ui.text("vendor-form-731", "Used on projects")}
          <button
            type={"button"}
            className={ui.className("vendor-form-732", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="vendor-form-732"
            onClick={(event) => ui.activate("vendor-form-732", event)}
          ></button>
        </h3>
        <div className={ui.className("vendor-form-733", "timeline")} data-native-key="vendor-form-733">
          <div className={ui.className("vendor-form-734", "tl")} data-native-key="vendor-form-734">
            <div className={ui.className("vendor-form-735", "dot done")} data-native-key="vendor-form-735"></div>
            <div data-native-key="vendor-form-736">
              <div className={ui.className("vendor-form-737", "t")} data-native-key="vendor-form-737">
                <b data-native-key="vendor-form-738">{ui.text("vendor-form-739", "K2 Infragen")}</b>
                {ui.text("vendor-form-740", " — pipeline 140 m · PO-2026-041")}
              </div>
              <div className={ui.className("vendor-form-741", "m")} data-native-key="vendor-form-741">
                {ui.text("vendor-form-742", "Sep-2026 · ₹4,90,000 · rated 4★")}
              </div>
            </div>
          </div>
          <div className={ui.className("vendor-form-743", "tl")} data-native-key="vendor-form-743">
            <div className={ui.className("vendor-form-744", "dot")} data-native-key="vendor-form-744"></div>
            <div data-native-key="vendor-form-745">
              <div className={ui.className("vendor-form-746", "t")} data-native-key="vendor-form-746">
                <b data-native-key="vendor-form-747">{ui.text("vendor-form-748", "Tripura Bio-Tech")}</b>
                {ui.text("vendor-form-749", " — pipeline 90 m")}
              </div>
              <div className={ui.className("vendor-form-750", "m")} data-native-key="vendor-form-750">
                {ui.text("vendor-form-751", "Mar-2026 · rated 4★")}
              </div>
            </div>
          </div>
        </div>
        <div
          className={ui.className("vendor-form-752", "note")}
          style={{ marginTop: "8px" }}
          data-native-key="vendor-form-752"
        >
          {ui.text(
            "vendor-form-753",
            "Links to Tasks: each PO creates a delivery task with the due date = PO date + lead time.",
          )}
          <span className={ui.className("vendor-form-754", "mk")} data-native-key="vendor-form-754">
            {ui.text("vendor-form-755", "12")}
          </span>
        </div>
      </div>
      {ui.text("vendor-form-756", "\n    ")}
      <div className={ui.className("vendor-form-757", "card v11box")} data-native-key="vendor-form-757">
        <h3
          className={ui.className("vendor-form-758", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="vendor-form-758"
          onClick={(event) => ui.fold("vendor-form-758", event)}
        >
          {ui.text("vendor-form-759", "Access")}
          <button
            type={"button"}
            className={ui.className("vendor-form-760", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="vendor-form-760"
            onClick={(event) => ui.activate("vendor-form-760", event)}
          ></button>
        </h3>
        <dl
          className={ui.className("vendor-form-761", "kv")}
          style={{ marginTop: "0" }}
          data-native-key="vendor-form-761"
        >
          {data.dtItem10.map((row) => renderDtItem10[row[0]](ui, row))}
        </dl>
        <span className={ui.className("vendor-form-782", "mk")} data-native-key="vendor-form-782">
          {ui.text("vendor-form-783", "13")}
        </span>
      </div>
      {ui.text("vendor-form-784", "\n  ")}
    </div>
  )
}

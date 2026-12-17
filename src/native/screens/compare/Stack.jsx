import V11box2 from "./V11box2"
import { renderDtItem6 } from "./rows"
import data from "./data.json"

export default function Stack({ ui }) {
  return (
    <div className={ui.className("compare-410", "stack")} data-native-key="compare-410">
      {ui.text("compare-411", "\n      ")}
      <div className={ui.className("compare-412", "card v11box")} data-native-key="compare-412">
        <h3
          className={ui.className("compare-413", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="compare-413"
          onClick={(event) => ui.fold("compare-413", event)}
        >
          {ui.text("compare-414", "Item")}
          <button
            type={"button"}
            className={ui.className("compare-415", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="compare-415"
            onClick={(event) => ui.activate("compare-415", event)}
          ></button>
        </h3>
        <dl className={ui.className("compare-416", "kv")} style={{ marginTop: "0" }} data-native-key="compare-416">
          {data.dtItem6.map((row) => renderDtItem6[row[0]](ui, row))}
        </dl>
      </div>
      {ui.text("compare-445", "\n      ")}
      <V11box2 ui={ui} />
      {ui.text("compare-512", "\n    ")}
    </div>
  )
}

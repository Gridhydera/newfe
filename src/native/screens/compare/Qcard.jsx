import Toolbar from "./Toolbar"
import { renderDtItem4 } from "./rows"
import data from "./data.json"

export default function Qcard({ ui }) {
  return (
    <div className={ui.className("compare-267", "card qcard ")} data-native-key="compare-267">
      {ui.text("compare-268", "\n  ")}
      <div
        className={ui.className("compare-269", "mrow")}
        style={{ alignItems: "flex-start" }}
        data-native-key="compare-269"
      >
        <b style={{ fontSize: "13px" }} data-native-key="compare-270">
          {ui.text("compare-271", "Valves & instrumentation stockist (Secunderabad)")}
        </b>
      </div>
      {ui.text("compare-272", "\n  ")}
      <div
        className={ui.className("compare-273", "stars")}
        style={{ margin: "2px 0 6px" }}
        data-native-key="compare-273"
      >
        {ui.text("compare-274", "★★★")}
        <span className={ui.className("compare-275", "off")} data-native-key="compare-275">
          {ui.text("compare-276", "★★")}
        </span>
      </div>
      {ui.text("compare-277", "\n  ")}
      <div className={ui.className("compare-278", "qprice")} data-native-key="compare-278">
        {ui.text("compare-279", "₹3,180.00")}
        <small data-native-key="compare-280">{ui.text("compare-281", " / No.")}</small>
      </div>
      {ui.text("compare-282", "\n  ")}
      <dl className={ui.className("compare-283", "kv")} style={{ marginTop: "6px" }} data-native-key="compare-283">
        {data.dtItem4.map((row) => renderDtItem4[row[0]](ui, row))}
      </dl>
      {ui.text("compare-321", "\n  ")}
      <Toolbar ui={ui} />
      {ui.text("compare-334", "\n")}
    </div>
  )
}

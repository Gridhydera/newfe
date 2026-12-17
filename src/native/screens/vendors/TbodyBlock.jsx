import {
  renderSel,
  renderSub,
  renderSub2,
  renderSelHidden,
  renderHidden,
  renderTrBlock,
  renderTrBlock2,
  renderTrBlock3,
  renderTrBlock4,
  renderTrBlock5,
  renderTrBlock6,
  renderV4gone,
  renderV4gone2,
} from "./blocks"
import { renderCell7 } from "./rows"
import data from "./data.json"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="vendors-342">
      {ui.rows(
        "vendors-342",
        <>
          {ui.text("vendors-343", "\n    ")}
          {ui.visible("vendors-344") && (
            <tr
              className={ui.className("vendors-344", "addrow")}
              data-native-key="vendors-344"
              onClick={(event) => ui.activate("vendors-344", event)}
            >
              {data.cell7.map((row) => renderCell7[row[0]](ui, row))}
            </tr>
          )}
          {ui.text("vendors-2414", "\n    ")}
          {ui.visible("vendors-2415") && (
            <tr
              className={ui.className("vendors-2415", "grouprow")}
              data-native-key="vendors-2415"
              onClick={(event) => ui.activate("vendors-2415", event)}
            >
              <td data-native-key="vendors-2416">
                <b data-native-key="vendors-2417">
                  {ui.text("vendors-2418", "Gas filter Madas FM060000-D20 (DN20, 6 bar)")}
                </b>
                <span className={ui.className("vendors-2419", "sub")} data-native-key="vendors-2419">
                  {ui.text("vendors-2420", "Filters & strainers · per No.")}
                </span>
              </td>
              <td data-native-key="vendors-2421">{ui.text("vendors-2422", "Filters & strainers")}</td>
              <td data-native-key="vendors-2423">
                <button
                  className={ui.className("vendors-2424", "btn sm ddbtn open")}
                  data-g={"g1"}
                  type={"button"}
                  data-native-key="vendors-2424"
                  onClick={(event) => ui.activate("vendors-2424", event)}
                >
                  <span className={ui.className("vendors-2425", "caret")} data-native-key="vendors-2425">
                    {ui.text("vendors-2426", "▼")}
                  </span>
                  {ui.text("vendors-2427", " 3 vendors — compare")}
                </button>
                <span className={ui.className("vendors-2428", "mk")} data-native-key="vendors-2428">
                  {ui.text("vendors-2429", "7")}
                </span>
              </td>
              <td
                colSpan={"5"}
                className={ui.className("vendors-2430", "muted")}
                style={{ fontSize: "11.5px" }}
                data-native-key="vendors-2430"
              >
                {ui.text(
                  "vendors-2431",
                  "Same item quoted by 3 vendors · open the dropdown to see each vendor's line · spread ₹350.35 (11.5 %)",
                )}
              </td>
              <td className={ui.className("vendors-2432", "r mono l1cell")} data-native-key="vendors-2432">
                <b style={{ color: "var(--primary)" }} data-native-key="vendors-2433">
                  {ui.text("vendors-2434", "₹3,049.65")}
                </b>
                <span className={ui.className("vendors-2435", "sub")} data-native-key="vendors-2435">
                  {ui.text("vendors-2436", "L1 · Gas-train dealer – Madas (Mumbai)")}
                </span>
              </td>
              <td colSpan={"6"} data-native-key="vendors-2437">
                <a
                  href={"#compare"}
                  style={{ fontSize: "12px" }}
                  data-v4tab={"compare"}
                  title={"Opens web tab 8 · Price comparison"}
                  data-native-key="vendors-2438"
                  onClick={(event) => ui.activate("vendors-2438", event)}
                >
                  {ui.text("vendors-2439", "Open full comparison ›")}
                </a>
              </td>
            </tr>
          )}
          {ui.visible("vendors-2440") && renderSel(ui)}
          {ui.visible("vendors-2500") && renderSub(ui)}
          {ui.visible("vendors-2558") && renderSub2(ui)}
          {ui.visible("vendors-2616") && (
            <tr
              className={ui.className("vendors-2616", "grouprow")}
              data-native-key="vendors-2616"
              onClick={(event) => ui.activate("vendors-2616", event)}
            >
              <td data-native-key="vendors-2617">
                <b data-native-key="vendors-2618">{ui.text("vendors-2619", '1" ASA300 Fire Safe Ball Valve')}</b>
                <span className={ui.className("vendors-2620", "sub")} data-native-key="vendors-2620">
                  {ui.text("vendors-2621", "Valves · per No.")}
                </span>
              </td>
              <td data-native-key="vendors-2622">{ui.text("vendors-2623", "Valves")}</td>
              <td data-native-key="vendors-2624">
                <button
                  className={ui.className("vendors-2625", "btn sm ddbtn ")}
                  data-g={"g2"}
                  type={"button"}
                  data-native-key="vendors-2625"
                  onClick={(event) => ui.activate("vendors-2625", event)}
                >
                  <span className={ui.className("vendors-2626", "caret")} data-native-key="vendors-2626">
                    {ui.text("vendors-2627", "▼")}
                  </span>
                  {ui.text("vendors-2628", " 2 vendors — compare")}
                </button>
                <span className={ui.className("vendors-2629", "mk")} data-native-key="vendors-2629">
                  {ui.text("vendors-2630", "7")}
                </span>
              </td>
              <td
                colSpan={"5"}
                className={ui.className("vendors-2631", "muted")}
                style={{ fontSize: "11.5px" }}
                data-native-key="vendors-2631"
              >
                {ui.text(
                  "vendors-2632",
                  "Same item quoted by 2 vendors · open the dropdown to see each vendor's line · spread ₹100.00 (2.0 %)",
                )}
              </td>
              <td className={ui.className("vendors-2633", "r mono l1cell")} data-native-key="vendors-2633">
                <b style={{ color: "var(--primary)" }} data-native-key="vendors-2634">
                  {ui.text("vendors-2635", "₹5,100.00")}
                </b>
                <span className={ui.className("vendors-2636", "sub")} data-native-key="vendors-2636">
                  {ui.text("vendors-2637", "L1 · Valves & instrumentation stockist (Secunderabad)")}
                </span>
              </td>
              <td colSpan={"6"} data-native-key="vendors-2638">
                <a
                  href={"#compare"}
                  style={{ fontSize: "12px" }}
                  data-v4tab={"compare"}
                  title={"Opens web tab 8 · Price comparison"}
                  data-native-key="vendors-2639"
                  onClick={(event) => ui.activate("vendors-2639", event)}
                >
                  {ui.text("vendors-2640", "Open full comparison ›")}
                </a>
              </td>
            </tr>
          )}
          {ui.visible("vendors-2641") && renderSelHidden(ui)}
          {ui.visible("vendors-2701") && renderHidden(ui)}
          {ui.visible("vendors-2759") && renderTrBlock(ui)}
          {ui.visible("vendors-2815") && renderTrBlock2(ui)}
          {ui.visible("vendors-2871") && renderTrBlock3(ui)}
          {ui.visible("vendors-2925") && renderTrBlock4(ui)}
          {ui.visible("vendors-2981") && renderTrBlock5(ui)}
          {ui.visible("vendors-3038") && renderTrBlock6(ui)}
          {ui.text("vendors-3092", "\n    ")}
          {ui.visible("vendors-3093") && renderV4gone(ui)}
          {ui.visible("vendors-3149") && renderV4gone2(ui)}
        </>,
      )}
    </tbody>
  )
}

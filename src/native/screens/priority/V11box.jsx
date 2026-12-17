import Grid22 from "./Grid22"
import { renderHeaderCell4, renderTableRow5 } from "./rows"
import data from "./data.json"

export default function V11box({ ui }) {
  return (
    <div className={ui.className("priority-269", "card v11box")} data-native-key="priority-269">
      <h3
        className={ui.className("priority-270", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="priority-270"
        onClick={(event) => ui.fold("priority-270", event)}
      >
        {ui.text("priority-271", "Price basis ")}
        <small data-native-key="priority-272">{ui.text("priority-273", "drives every estimate")}</small>
        <span className={ui.className("priority-274", "mk")} data-native-key="priority-274">
          {ui.text("priority-275", "3")}
        </span>
        <button
          type={"button"}
          className={ui.className("priority-276", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="priority-276"
          onClick={(event) => ui.activate("priority-276", event)}
        ></button>
      </h3>
      {ui.text("priority-277", "\n        ")}
      <Grid22 ui={ui} />
      {ui.text("priority-316", "\n        ")}
      <div
        className={ui.className("priority-317", "tablewrap")}
        style={{ border: "0", marginTop: "12px" }}
        data-native-key="priority-317"
      >
        <table
          className={ui.className("priority-318", "pricetable")}
          style={{ minWidth: "0" }}
          data-native-key="priority-318"
        >
          <thead data-native-key="priority-319">
            <tr data-native-key="priority-320" onClick={(event) => ui.activate("priority-320", event)}>
              {data.headerCell4.map((row) => renderHeaderCell4[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody data-native-key="priority-333">
            {ui.rows("priority-333", <>{data.tableRow5.map((row) => renderTableRow5[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
      {ui.text("priority-795", "\n        ")}
      <div className={ui.className("priority-796", "note")} style={{ marginTop: "8px" }} data-native-key="priority-796">
        {ui.text(
          "priority-797",
          "Liquids per litre, solids per kg, electricity per kWh. FO ₹73.30 and tyre oil ₹58 are the Sep-2026 proposal figures; LDO ₹107 reproduces the KNR / K2 per-tonne numbers; every other benchmark is a placeholder for Admin to confirm from supplier invoices. Factors and NCVs are maintained in ",
        )}
        <b data-native-key="priority-798">{ui.text("priority-799", "Masters")}</b>
        {ui.text("priority-800", ". LPG CO₂ 2.9816 kg/kg (GHG Protocol / IPCC 2006).")}
      </div>
      {ui.text("priority-801", "\n      ")}
    </div>
  )
}

import { renderTableRow9 } from "./rows"
import data from "./data.json"

export default function V11box3({ ui }) {
  return (
    <div className={ui.className("priority-948", "card v11box")} data-native-key="priority-948">
      <h3
        className={ui.className("priority-949", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="priority-949"
        onClick={(event) => ui.fold("priority-949", event)}
      >
        {ui.text("priority-950", "SAAS / TEaaS — score rubric ")}
        <small data-native-key="priority-951">
          {ui.text("priority-952", "100 points · Industrial rubric on the heat load")}
        </small>
        <button
          type={"button"}
          className={ui.className("priority-953", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="priority-953"
          onClick={(event) => ui.activate("priority-953", event)}
        ></button>
      </h3>
      <div className={ui.className("priority-954", "tablewrap")} style={{ border: "0" }} data-native-key="priority-954">
        <table
          className={ui.className("priority-955", "rubric")}
          style={{ minWidth: "0" }}
          data-native-key="priority-955"
        >
          <thead data-native-key="priority-956">
            <tr data-native-key="priority-957" onClick={(event) => ui.activate("priority-957", event)}>
              <th
                className={ui.className("priority-958", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Factor"}
                aria-sort={"none"}
                data-native-key="priority-958"
                onClick={(event) => ui.activate("priority-958", event)}
              >
                {ui.text("priority-959", "Factor")}
              </th>
              <th
                className={ui.className("priority-960", "r gs-h")}
                tabIndex={"0"}
                title={"Sort by Max"}
                aria-sort={"none"}
                data-native-key="priority-960"
                onClick={(event) => ui.activate("priority-960", event)}
              >
                {ui.text("priority-961", "Max")}
              </th>
              <th
                className={ui.className("priority-962", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Rule"}
                aria-sort={"none"}
                data-native-key="priority-962"
                onClick={(event) => ui.activate("priority-962", event)}
              >
                {ui.text("priority-963", "Rule")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="priority-964">
            {ui.rows(
              "priority-964",
              <>
                {ui.visible("priority-965") && (
                  <tr data-native-key="priority-965" onClick={(event) => ui.activate("priority-965", event)}>
                    <td data-native-key="priority-966">{ui.text("priority-967", "Heat load")}</td>
                    <td className={ui.className("priority-968", "r")} data-native-key="priority-968">
                      {ui.text("priority-969", "30")}
                    </td>
                    <td data-native-key="priority-970">
                      {ui.text(
                        "priority-971",
                        "kcal/hr (boiler = steam kg/hr × 600): ≥ 30 L = 30 · ≥ 15 L = 25 · ≥ 7.5 L = 18 · ≥ 3 L = 10 · any = 4 · unknown = 0",
                      )}
                    </td>
                  </tr>
                )}
                {data.tableRow9.map((row) => renderTableRow9[row[0]](ui, row))}
              </>,
            )}
          </tbody>
        </table>
      </div>
      <div
        className={ui.className("priority-1000", "note")}
        style={{ marginTop: "8px" }}
        data-native-key="priority-1000"
      >
        {ui.text(
          "priority-1001",
          "Tariffs (₹ per tonne of steam, ₹ per 1,000 kcal) and the contract tenure are entered on each lead.",
        )}
      </div>
    </div>
  )
}

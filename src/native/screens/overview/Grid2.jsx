import Stack from "./Stack"
import { renderHeaderCell1, renderTableRow2, renderHeaderCell3, renderTableRow4 } from "./rows"
import data from "./data.json"

export default function Grid2({ ui }) {
  return (
    <div className={ui.className("overview-3", "grid2")} style={{ alignItems: "start" }} data-native-key="overview-3">
      {ui.text("overview-4", "\n    ")}
      <Stack ui={ui} />
      {ui.text("overview-205", "\n    ")}
      <div className={ui.className("overview-206", "stack")} data-native-key="overview-206">
        {ui.text("overview-207", "\n      ")}
        <div className={ui.className("overview-208", "card")} data-native-key="overview-208">
          <h3 data-native-key="overview-209" onClick={(event) => ui.fold("overview-209", event)}>
            {ui.text("overview-210", "Industrial lead — fields")}
          </h3>
          <div
            className={ui.className("overview-211", "tablewrap")}
            style={{ marginTop: "8px" }}
            data-native-key="overview-211"
          >
            <table style={{ minWidth: "0" }} data-native-key="overview-212">
              <thead data-native-key="overview-213">
                <tr data-native-key="overview-214" onClick={(event) => ui.activate("overview-214", event)}>
                  {data.headerCell1.map((row) => renderHeaderCell1[row[0]](ui, row))}
                </tr>
              </thead>
              <tbody data-native-key="overview-223">
                {ui.rows("overview-223", <>{data.tableRow2.map((row) => renderTableRow2[row[0]](ui, row))}</>)}
              </tbody>
            </table>
          </div>
        </div>
        {ui.text("overview-494", "\n      ")}
        <div className={ui.className("overview-495", "card")} data-native-key="overview-495">
          <h3 data-native-key="overview-496" onClick={(event) => ui.fold("overview-496", event)}>
            {ui.text("overview-497", "Vendor — fields")}
          </h3>
          <div
            className={ui.className("overview-498", "tablewrap")}
            style={{ marginTop: "8px" }}
            data-native-key="overview-498"
          >
            <table style={{ minWidth: "0" }} data-native-key="overview-499">
              <thead data-native-key="overview-500">
                <tr data-native-key="overview-501" onClick={(event) => ui.activate("overview-501", event)}>
                  {data.headerCell3.map((row) => renderHeaderCell3[row[0]](ui, row))}
                </tr>
              </thead>
              <tbody data-native-key="overview-510">
                {ui.rows("overview-510", <>{data.tableRow4.map((row) => renderTableRow4[row[0]](ui, row))}</>)}
              </tbody>
            </table>
          </div>
        </div>
        {ui.text("overview-659", "\n    ")}
      </div>
      {ui.text("overview-660", "\n  ")}
    </div>
  )
}

import {
  renderHeaderCell47,
  renderCell48,
  renderCell49,
  renderCell50,
  renderCell51,
  renderCell52,
  renderCell53,
} from "./rows"
import data from "./data.json"

export default function RvCardRvRows({ ui }) {
  return (
    <div
      className={ui.className("report-16-2930", "rv-card rv-rows")}
      style={{ "--a": "#2F5D8A" }}
      data-native-key="report-16-2930"
    >
      <h4 data-native-key="report-16-2931" onClick={(event) => ui.fold("report-16-2931", event)}>
        {ui.text("report-16-2932", "All rows")}
      </h4>
      <div className={ui.className("report-16-2933", "sub")} data-native-key="report-16-2933">
        {ui.text(
          "report-16-2934",
          "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leads › SAAS / TEaaS tab and the TEaaS lead form (equipment, fuel, tariff, tenure)",
        )}
      </div>
      <div className={ui.className("report-16-2935", "rv-tbl")} data-native-key="report-16-2935">
        <table className={ui.className("report-16-2936", "rv-t")} data-native-key="report-16-2936">
          <thead data-native-key="report-16-2937">
            <tr data-native-key="report-16-2938" onClick={(event) => ui.activate("report-16-2938", event)}>
              {data.headerCell47.map((row) => renderHeaderCell47[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody data-native-key="report-16-2991">
            {ui.rows(
              "report-16-2991",
              <>
                {ui.visible("report-16-2992") && (
                  <tr
                    data-lead={"L-0545"}
                    title={"Open L-0545"}
                    data-native-key="report-16-2992"
                    onClick={(event) => ui.activate("report-16-2992", event)}
                  >
                    {data.cell48.map((row) => renderCell48[row[0]](ui, row))}
                  </tr>
                )}
                {ui.visible("report-16-3047") && (
                  <tr
                    data-lead={"L-0546"}
                    title={"Open L-0546"}
                    data-native-key="report-16-3047"
                    onClick={(event) => ui.activate("report-16-3047", event)}
                  >
                    {data.cell49.map((row) => renderCell49[row[0]](ui, row))}
                  </tr>
                )}
                {ui.visible("report-16-3102") && (
                  <tr
                    data-lead={"L-0547"}
                    title={"Open L-0547"}
                    data-native-key="report-16-3102"
                    onClick={(event) => ui.activate("report-16-3102", event)}
                  >
                    {data.cell50.map((row) => renderCell50[row[0]](ui, row))}
                  </tr>
                )}
                {ui.visible("report-16-3156") && (
                  <tr
                    data-lead={"L-0548"}
                    title={"Open L-0548"}
                    data-native-key="report-16-3156"
                    onClick={(event) => ui.activate("report-16-3156", event)}
                  >
                    {data.cell51.map((row) => renderCell51[row[0]](ui, row))}
                  </tr>
                )}
                {ui.visible("report-16-3211") && (
                  <tr
                    data-lead={"L-0549"}
                    title={"Open L-0549"}
                    data-native-key="report-16-3211"
                    onClick={(event) => ui.activate("report-16-3211", event)}
                  >
                    {data.cell52.map((row) => renderCell52[row[0]](ui, row))}
                  </tr>
                )}
                {ui.visible("report-16-3265") && (
                  <tr
                    data-lead={"L-0550"}
                    title={"Open L-0550"}
                    data-native-key="report-16-3265"
                    onClick={(event) => ui.activate("report-16-3265", event)}
                  >
                    {data.cell53.map((row) => renderCell53[row[0]](ui, row))}
                  </tr>
                )}
              </>,
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

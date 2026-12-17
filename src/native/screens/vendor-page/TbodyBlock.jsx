import { renderTrBlock } from "./blocks"
import { renderCell6 } from "./rows"
import data from "./data.json"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="vendor-page-378">
      {ui.rows(
        "vendor-page-378",
        <>
          {ui.text("vendor-page-379", "\n          ")}
          {ui.visible("vendor-page-380") && renderTrBlock(ui)}
          {ui.text("vendor-page-399", "\n          ")}
          {ui.visible("vendor-page-400") && (
            <tr data-native-key="vendor-page-400" onClick={(event) => ui.activate("vendor-page-400", event)}>
              {data.cell6.map((row) => renderCell6[row[0]](ui, row))}
            </tr>
          )}
          {ui.text("vendor-page-418", "\n          ")}
          {ui.visible("vendor-page-419") && (
            <tr data-native-key="vendor-page-419" onClick={(event) => ui.activate("vendor-page-419", event)}>
              <td data-native-key="vendor-page-420">{ui.text("vendor-page-421", "Proprietor")}</td>
              <td data-native-key="vendor-page-422">{ui.text("vendor-page-423", "Escalation")}</td>
              <td className={ui.className("vendor-page-424", "mono")} data-native-key="vendor-page-424">
                {ui.text("vendor-page-425", "+91 98XXX XXXXX")}
              </td>
              <td data-native-key="vendor-page-426">{ui.text("vendor-page-427", "—")}</td>
              <td data-native-key="vendor-page-428">{ui.text("vendor-page-429", "Delays, disputes")}</td>
              <td data-native-key="vendor-page-430">
                <a
                  className={ui.className("vendor-page-431", "ico")}
                  href={"tel:+919000030231"}
                  title={"Call +91 90000 30231"}
                  data-native-key="vendor-page-431"
                  onClick={(event) => ui.activate("vendor-page-431", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="vendor-page-432"
                  >
                    <path
                      d={
                        "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                      }
                      data-native-key="vendor-page-433"
                    ></path>
                  </svg>
                </a>
              </td>
            </tr>
          )}
          {ui.text("vendor-page-434", "\n        ")}
        </>,
      )}
    </tbody>
  )
}

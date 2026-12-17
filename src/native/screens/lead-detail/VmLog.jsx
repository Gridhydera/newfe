export default function VmLog({ ui }) {
  return (
    <tbody id={"vmLog"} data-native-key="lead-detail-664">
      {ui.rows(
        "lead-detail-664",
        <>
          {ui.text("lead-detail-665", "\n    ")}
          {ui.visible("lead-detail-666") && (
            <tr data-native-key="lead-detail-666" onClick={(event) => ui.activate("lead-detail-666", event)}>
              <td className={ui.className("lead-detail-667", "nowrap")} data-native-key="lead-detail-667">
                <b data-native-key="lead-detail-668">{ui.text("lead-detail-669", "27-Nov-2026")}</b>
                <span className={ui.className("lead-detail-670", "sub")} data-native-key="lead-detail-670">
                  {ui.text("lead-detail-671", "Sneha Verma")}
                </span>
              </td>
              <td className={ui.className("lead-detail-672", "mono nowrap")} data-native-key="lead-detail-672">
                {ui.text("lead-detail-673", "11:20")}
                <span className={ui.className("lead-detail-674", "sub")} data-native-key="lead-detail-674">
                  {ui.text("lead-detail-675", "17.0577, 79.2681")}
                </span>
              </td>
              <td className={ui.className("lead-detail-676", "mono nowrap")} data-native-key="lead-detail-676">
                {ui.text("lead-detail-677", "13:05")}
                <span className={ui.className("lead-detail-678", "sub")} data-native-key="lead-detail-678">
                  {ui.text("lead-detail-679", "17.0576, 79.2683")}
                </span>
              </td>
              <td data-native-key="lead-detail-680">
                <span className={ui.className("lead-detail-681", "mono")} data-native-key="lead-detail-681">
                  {ui.text("lead-detail-682", "1 h 45 m")}
                </span>
                <span className={ui.className("lead-detail-683", "sub")} data-native-key="lead-detail-683">
                  <span className={ui.className("lead-detail-684", "pill active")} data-native-key="lead-detail-684">
                    {ui.text("lead-detail-685", "21 m · on site")}
                  </span>
                </span>
              </td>
              <td data-native-key="lead-detail-686">
                {ui.text("lead-detail-687", "Survey completed — gas-bank area confirmed")}
                <span className={ui.className("lead-detail-688", "sub")} data-native-key="lead-detail-688">
                  <a
                    href={"https://www.google.com/maps?q=17.0577,79.2681"}
                    target={"_blank"}
                    rel={"noopener"}
                    data-native-key="lead-detail-689"
                    onClick={(event) => ui.activate("lead-detail-689", event)}
                  >
                    {ui.text("lead-detail-690", "Open in Google Maps ↗")}
                  </a>
                </span>
              </td>
            </tr>
          )}
          {ui.text("lead-detail-691", "\n  ")}
        </>,
      )}
    </tbody>
  )
}

import { renderHeaderCell11, renderTableRow12, renderLabelItem13 } from "./rows"
import data from "./data.json"

export default function ViewPrices({ ui }) {
  return (
    <section
      id={"view-prices"}
      role={"tabpanel"}
      hidden={true}
      data-native-key="proposal-saved-1113"
      onClick={(event) => ui.activate("proposal-saved-1113", event)}
    >
      {ui.text("proposal-saved-1114", "\n        ")}
      <div
        className={ui.className("proposal-saved-1115", "section-head")}
        style={{ marginBottom: "12px" }}
        data-native-key="proposal-saved-1115"
      >
        {ui.text("proposal-saved-1116", "\n          ")}
        <div data-native-key="proposal-saved-1117">
          <h2 data-native-key="proposal-saved-1118" onClick={(event) => ui.fold("proposal-saved-1118", event)}>
            {ui.text("proposal-saved-1119", "Monthly prices")}
          </h2>
          <p data-native-key="proposal-saved-1120">
            {ui.text(
              "proposal-saved-1121",
              "HPCL prices before GST, with the date each price took effect. Every proposal uses the latest months here, so add the new month when HPCL notifies it.",
            )}
          </p>
        </div>
        {ui.text("proposal-saved-1122", "\n          ")}
        <div className={ui.className("proposal-saved-1123", "actions")} data-native-key="proposal-saved-1123">
          <button
            className={ui.className("proposal-saved-1124", "btn")}
            type={"button"}
            id={"addMonth"}
            data-native-key="proposal-saved-1124"
            onClick={(event) => ui.activate("proposal-saved-1124", event)}
          >
            {ui.text("proposal-saved-1125", "Add next month")}
          </button>
          <button
            className={ui.className("proposal-saved-1126", "btn primary")}
            type={"button"}
            id={"savePrices"}
            data-native-key="proposal-saved-1126"
            onClick={(event) => ui.activate("proposal-saved-1126", event)}
          >
            {ui.text("proposal-saved-1127", "Save prices")}
          </button>
        </div>
        {ui.text("proposal-saved-1128", "\n        ")}
      </div>
      {ui.text("proposal-saved-1129", "\n        ")}
      <div className={ui.className("proposal-saved-1130", "tablewrap")} data-native-key="proposal-saved-1130">
        {ui.text("proposal-saved-1131", "\n          ")}
        <table
          className={ui.className("proposal-saved-1132", "grid-t")}
          id={"priceTable"}
          data-native-key="proposal-saved-1132"
        >
          {ui.text("proposal-saved-1133", "\n            ")}
          <thead data-native-key="proposal-saved-1134">
            <tr data-native-key="proposal-saved-1135" onClick={(event) => ui.activate("proposal-saved-1135", event)}>
              {data.headerCell11.map((row) => renderHeaderCell11[row[0]](ui, row))}
            </tr>
          </thead>
          {ui.text("proposal-saved-1149", "\n            ")}
          <tbody data-native-key="proposal-saved-1150">
            {ui.rows("proposal-saved-1150", <>{data.tableRow12.map((row) => renderTableRow12[row[0]](ui, row))}</>)}
          </tbody>
          {ui.text("proposal-saved-1455", "\n          ")}
        </table>
        {ui.text("proposal-saved-1456", "\n        ")}
      </div>
      {ui.text("proposal-saved-1457", "\n        ")}
      <p
        className={ui.className("proposal-saved-1458", "hint")}
        id={"priceNote"}
        style={{ margin: "8px 2px 0" }}
        data-native-key="proposal-saved-1458"
      >
        {ui.text(
          "proposal-saved-1459",
          "DEMO-PRICE sample data copied from the original HTML. Confirm the current effective prices before relying on an estimate.",
        )}
      </p>
      {ui.text("proposal-saved-1460", "\n        ")}
      <div
        className={ui.className("proposal-saved-1461", "section-head")}
        style={{ margin: "26px 0 12px" }}
        data-native-key="proposal-saved-1461"
      >
        {ui.text("proposal-saved-1462", "\n          ")}
        <div data-native-key="proposal-saved-1463">
          <h2 data-native-key="proposal-saved-1464" onClick={(event) => ui.fold("proposal-saved-1464", event)}>
            {ui.text("proposal-saved-1465", "Calculation settings")}
          </h2>
          <p data-native-key="proposal-saved-1466">
            {ui.text(
              "proposal-saved-1467",
              "Used by every proposal. Conversion factor = kg of LPG that replaces one litre of the fuel.",
            )}
          </p>
        </div>
        {ui.text("proposal-saved-1468", "\n          ")}
        <div className={ui.className("proposal-saved-1469", "actions")} data-native-key="proposal-saved-1469">
          <button
            className={ui.className("proposal-saved-1470", "btn")}
            type={"button"}
            id={"resetSettings"}
            data-native-key="proposal-saved-1470"
            onClick={(event) => ui.activate("proposal-saved-1470", event)}
          >
            {ui.text("proposal-saved-1471", "Reset to defaults")}
          </button>
          <button
            className={ui.className("proposal-saved-1472", "btn primary")}
            type={"button"}
            id={"saveSettings"}
            data-native-key="proposal-saved-1472"
            onClick={(event) => ui.activate("proposal-saved-1472", event)}
          >
            {ui.text("proposal-saved-1473", "Save settings")}
          </button>
        </div>
        {ui.text("proposal-saved-1474", "\n        ")}
      </div>
      {ui.text("proposal-saved-1475", "\n        ")}
      <div
        className={ui.className("proposal-saved-1476", "card")}
        style={{ padding: "16px 18px" }}
        data-native-key="proposal-saved-1476"
      >
        <div
          className={ui.className("proposal-saved-1477", "settings")}
          id={"settingsGrid"}
          data-native-key="proposal-saved-1477"
        >
          {data.labelItem13.map((row) => renderLabelItem13[row[0]](ui, row))}
        </div>
      </div>
      {ui.text("proposal-saved-1534", "\n      ")}
    </section>
  )
}

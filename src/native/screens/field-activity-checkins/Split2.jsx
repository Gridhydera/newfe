import { renderHeaderCell16, renderTableRow17, renderDivItem18 } from "./rows"
import data from "./data.json"

export default function Split2({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-1446", "split")}
      data-native-key="field-activity-checkins-1446"
    >
      {ui.text("field-activity-checkins-1447", "\n      ")}
      <section
        className={ui.className("field-activity-checkins-1448", "card v11box")}
        style={{ flex: "999 1 640px", minWidth: "0" }}
        data-native-key="field-activity-checkins-1448"
      >
        <div
          className={ui.className("field-activity-checkins-1449", "cardhead v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="field-activity-checkins-1449"
        >
          <h2
            data-native-key="field-activity-checkins-1450"
            onClick={(event) => ui.fold("field-activity-checkins-1450", event)}
          >
            {ui.text("field-activity-checkins-1451", "Visit log · every customer stop")}
          </h2>
          <span style={{ fontSize: "11.5px", color: "var(--muted)" }} data-native-key="field-activity-checkins-1452">
            {ui.text("field-activity-checkins-1453", "10 visits · sorted by arrival")}
          </span>
          <button
            type={"button"}
            className={ui.className("field-activity-checkins-1454", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="field-activity-checkins-1454"
            onClick={(event) => ui.activate("field-activity-checkins-1454", event)}
          ></button>
        </div>
        {ui.text("field-activity-checkins-1455", "\n        ")}
        <div
          className={ui.className("field-activity-checkins-1456", "scroll")}
          data-native-key="field-activity-checkins-1456"
        >
          <table style={{ minWidth: "760px" }} data-native-key="field-activity-checkins-1457">
            <thead data-native-key="field-activity-checkins-1458">
              <tr
                data-native-key="field-activity-checkins-1459"
                onClick={(event) => ui.activate("field-activity-checkins-1459", event)}
              >
                {data.headerCell16.map((row) => renderHeaderCell16[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="field-activity-checkins-1472">
              {ui.rows(
                "field-activity-checkins-1472",
                <>{data.tableRow17.map((row) => renderTableRow17[row[0]](ui, row))}</>,
              )}
            </tbody>
          </table>
        </div>
      </section>
      {ui.text("field-activity-checkins-1603", "\n      ")}
      <div
        style={{
          flex: "1 1 300px",
          minWidth: "0",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
        data-native-key="field-activity-checkins-1604"
      >
        {ui.text("field-activity-checkins-1605", "\n        ")}
        <section
          className={ui.className("field-activity-checkins-1606", "flags")}
          data-native-key="field-activity-checkins-1606"
        >
          <h2
            style={{ fontSize: "14px", color: "var(--amber)", marginBottom: "10px" }}
            data-native-key="field-activity-checkins-1607"
            onClick={(event) => ui.fold("field-activity-checkins-1607", event)}
          >
            {ui.text("field-activity-checkins-1608", "Flags to check · 4")}
          </h2>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            data-native-key="field-activity-checkins-1609"
          >
            {data.divItem18.map((row) => renderDivItem18[row[0]](ui, row))}
          </div>
        </section>
        {ui.text("field-activity-checkins-1650", "\n        ")}
        <section
          className={ui.className("field-activity-checkins-1651", "rules")}
          data-native-key="field-activity-checkins-1651"
        >
          <h2
            style={{ fontSize: "14px", color: "var(--charcoal)" }}
            data-native-key="field-activity-checkins-1652"
            onClick={(event) => ui.fold("field-activity-checkins-1652", event)}
          >
            {ui.text("field-activity-checkins-1653", "How the times are worked out")}
          </h2>
          {ui.text("field-activity-checkins-1654", "\n          ")}
          <div data-native-key="field-activity-checkins-1655">
            <b style={{ color: "var(--primary)" }} data-native-key="field-activity-checkins-1656">
              {ui.text("field-activity-checkins-1657", "Time on site:")}
            </b>
            {ui.text(
              "field-activity-checkins-1658",
              " from entering a customer's 200 m radius (or tapping Check in) to leaving it (or tapping Check out).",
            )}
          </div>
          {ui.text("field-activity-checkins-1659", "\n          ")}
          <div data-native-key="field-activity-checkins-1660">
            <b style={{ color: "var(--blue)" }} data-native-key="field-activity-checkins-1661">
              {ui.text("field-activity-checkins-1662", "Travel time:")}
            </b>
            {ui.text(
              "field-activity-checkins-1663",
              " from leaving one stop to arriving at the next, with distance measured along the GPS trail.",
            )}
          </div>
          {ui.text("field-activity-checkins-1664", "\n          ")}
          <div data-native-key="field-activity-checkins-1665">
            <b style={{ color: "var(--amber)" }} data-native-key="field-activity-checkins-1666">
              {ui.text("field-activity-checkins-1667", "Unplanned stop:")}
            </b>
            {ui.text(
              "field-activity-checkins-1668",
              " stayed in one place for 10 minutes or more with no customer within 200 m.",
            )}
          </div>
          {ui.text("field-activity-checkins-1669", "\n          ")}
          <div data-native-key="field-activity-checkins-1670">
            <b style={{ color: "var(--grey)" }} data-native-key="field-activity-checkins-1671">
              {ui.text("field-activity-checkins-1672", "No signal:")}
            </b>
            {ui.text("field-activity-checkins-1673", " no location from the phone for 15 minutes while on duty.")}
          </div>
          {ui.text("field-activity-checkins-1674", "\n        ")}
        </section>
        {ui.text("field-activity-checkins-1675", "\n      ")}
      </div>
      {ui.text("field-activity-checkins-1676", "\n    ")}
    </div>
  )
}

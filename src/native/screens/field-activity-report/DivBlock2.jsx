import Flags from "./Flags"

export default function DivBlock2({ ui }) {
  return (
    <div
      style={{
        flex: "1 1 300px",
        minWidth: "0",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
      data-native-key="field-activity-report-1604"
    >
      {ui.text("field-activity-report-1605", "\n        ")}
      <Flags ui={ui} />
      {ui.text("field-activity-report-1650", "\n        ")}
      <section
        className={ui.className("field-activity-report-1651", "rules")}
        data-native-key="field-activity-report-1651"
      >
        <h2
          style={{ fontSize: "14px", color: "var(--charcoal)" }}
          data-native-key="field-activity-report-1652"
          onClick={(event) => ui.fold("field-activity-report-1652", event)}
        >
          {ui.text("field-activity-report-1653", "How the times are worked out")}
        </h2>
        {ui.text("field-activity-report-1654", "\n          ")}
        <div data-native-key="field-activity-report-1655">
          <b style={{ color: "var(--primary)" }} data-native-key="field-activity-report-1656">
            {ui.text("field-activity-report-1657", "Time on site:")}
          </b>
          {ui.text(
            "field-activity-report-1658",
            " from entering a customer's 200 m radius (or tapping Check in) to leaving it (or tapping Check out).",
          )}
        </div>
        {ui.text("field-activity-report-1659", "\n          ")}
        <div data-native-key="field-activity-report-1660">
          <b style={{ color: "var(--blue)" }} data-native-key="field-activity-report-1661">
            {ui.text("field-activity-report-1662", "Travel time:")}
          </b>
          {ui.text(
            "field-activity-report-1663",
            " from leaving one stop to arriving at the next, with distance measured along the GPS trail.",
          )}
        </div>
        {ui.text("field-activity-report-1664", "\n          ")}
        <div data-native-key="field-activity-report-1665">
          <b style={{ color: "var(--amber)" }} data-native-key="field-activity-report-1666">
            {ui.text("field-activity-report-1667", "Unplanned stop:")}
          </b>
          {ui.text(
            "field-activity-report-1668",
            " stayed in one place for 10 minutes or more with no customer within 200 m.",
          )}
        </div>
        {ui.text("field-activity-report-1669", "\n          ")}
        <div data-native-key="field-activity-report-1670">
          <b style={{ color: "var(--grey)" }} data-native-key="field-activity-report-1671">
            {ui.text("field-activity-report-1672", "No signal:")}
          </b>
          {ui.text("field-activity-report-1673", " no location from the phone for 15 minutes while on duty.")}
        </div>
        {ui.text("field-activity-report-1674", "\n        ")}
      </section>
      {ui.text("field-activity-report-1675", "\n      ")}
    </div>
  )
}

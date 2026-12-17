import OlBlock from "./OlBlock"

export default function Card({ ui }) {
  return (
    <div className={ui.className("overview-7", "card")} data-native-key="overview-7">
      <h3 data-native-key="overview-8" onClick={(event) => ui.fold("overview-8", event)}>
        {ui.text("overview-9", "What this plan covers")}
      </h3>
      {ui.text("overview-10", "\n        ")}
      <p style={{ margin: "0 0 8px" }} data-native-key="overview-11">
        {ui.text(
          "overview-12",
          "Grid's Leads module today is built around retail LPG (cylinders per month, cylinder type, deal value at ₹100 per cylinder). Clear Energy's industrial business — converting asphalt plants, boilers, furnaces and dryers from furnace oil, LDO, HSD or tyre oil to LPG — needs a second lead type with fuel and consumption fields, an estimate of the customer's saving, and a score that sets priority. It also needs the Vendor module raised as ",
        )}
        <span className={ui.className("overview-13", "cr-ref")} data-native-key="overview-13">
          {ui.text("overview-14", "CR-14")}
        </span>
        {ui.text("overview-15", ".")}
      </p>
      {ui.text("overview-16", "\n        ")}
      <OlBlock ui={ui} />
      {ui.text("overview-160", "\n        ")}
      <p className={ui.className("overview-161", "note")} style={{ marginTop: "10px" }} data-native-key="overview-161">
        {ui.text(
          "overview-162",
          'Numbered gold markers on each screen match the "What changes" list below it. Change-request references are to the CR document of 24-Sep-2026. Figures on the screens are computed with the same formula as the customer proposals (SLMI: ₹1,342.88/hr saving, 75,000 kg LPG/month).',
        )}
      </p>
      {ui.text("overview-163", "\n      ")}
    </div>
  )
}

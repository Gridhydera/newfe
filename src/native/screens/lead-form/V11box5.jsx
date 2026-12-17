export default function V11box5({ ui }) {
  return (
    <div className={ui.className("lead-form-873", "card v11box")} data-native-key="lead-form-873">
      <h3
        className={ui.className("lead-form-874", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="lead-form-874"
        onClick={(event) => ui.fold("lead-form-874", event)}
      >
        {ui.text("lead-form-875", "Estimate ")}
        <small data-native-key="lead-form-876">{ui.text("lead-form-877", "Dec-2026 prices")}</small>
        <span className={ui.className("lead-form-878", "mk")} data-native-key="lead-form-878">
          {ui.text("lead-form-879", "4")}
        </span>
        <button
          type={"button"}
          className={ui.className("lead-form-880", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="lead-form-880"
          onClick={(event) => ui.activate("lead-form-880", event)}
        ></button>
      </h3>
      {ui.text("lead-form-881", "\n      ")}
      <div className={ui.className("lead-form-882", "est")} data-native-key="lead-form-882">
        {ui.text("lead-form-883", "\n        ")}
        <div className={ui.className("lead-form-884", "tile pos")} data-native-key="lead-form-884">
          <div className={ui.className("lead-form-885", "v")} data-native-key="lead-form-885">
            {ui.text("lead-form-886", "₹2,82,807")}
          </div>
          <div className={ui.className("lead-form-887", "l")} data-native-key="lead-form-887">
            {ui.text("lead-form-888", "saving / month")}
          </div>
        </div>
        {ui.text("lead-form-889", "\n        ")}
        <div className={ui.className("lead-form-890", "tile pos")} data-native-key="lead-form-890">
          <div className={ui.className("lead-form-891", "v")} data-native-key="lead-form-891">
            {ui.text("lead-form-892", "₹33.94 L")}
          </div>
          <div className={ui.className("lead-form-893", "l")} data-native-key="lead-form-893">
            {ui.text("lead-form-894", "saving / year")}
          </div>
        </div>
        {ui.text("lead-form-895", "\n        ")}
        <div className={ui.className("lead-form-896", "tile")} data-native-key="lead-form-896">
          <div className={ui.className("lead-form-897", "v")} data-native-key="lead-form-897">
            {ui.text("lead-form-898", "₹1,088")}
          </div>
          <div className={ui.className("lead-form-899", "l")} data-native-key="lead-form-899">
            {ui.text("lead-form-900", "saving / hour")}
          </div>
        </div>
        {ui.text("lead-form-901", "\n        ")}
        <div className={ui.className("lead-form-902", "tile")} data-native-key="lead-form-902">
          <div className={ui.className("lead-form-903", "v")} data-native-key="lead-form-903">
            {ui.text("lead-form-904", "31,200 kg")}
          </div>
          <div className={ui.className("lead-form-905", "l")} data-native-key="lead-form-905">
            {ui.text("lead-form-906", "LPG / month")}
          </div>
        </div>
        {ui.text("lead-form-907", "\n      ")}
      </div>
      {ui.text("lead-form-908", "\n      ")}
      <dl className={ui.className("lead-form-909", "kv")} data-native-key="lead-form-909">
        {ui.text("lead-form-910", "\n        ")}
        <dt data-native-key="lead-form-911">{ui.text("lead-form-912", "Liquid fuel")}</dt>
        <dd data-native-key="lead-form-913">{ui.text("lead-form-914", "200 L/hr · 2,000 L/day")}</dd>
        {ui.text("lead-form-915", "\n        ")}
        <dt data-native-key="lead-form-916">{ui.text("lead-form-917", "LPG at 0.6 kg/L")}</dt>
        <dd data-native-key="lead-form-918">{ui.text("lead-form-919", "120 kg/hr · 1,200 kg/day")}</dd>
        {ui.text("lead-form-920", "\n        ")}
        <dt data-native-key="lead-form-921">{ui.text("lead-form-922", "Cylinders (425 kg) / day")}</dt>
        <dd data-native-key="lead-form-923">{ui.text("lead-form-924", "2.8")}</dd>
        {ui.text("lead-form-925", "\n        ")}
        <dt data-native-key="lead-form-926">{ui.text("lead-form-927", "FO all-in cost")}</dt>
        <dd data-native-key="lead-form-928">{ui.text("lead-form-929", "₹78.42 /L")}</dd>
        {ui.text("lead-form-930", "\n        ")}
        <dt data-native-key="lead-form-931">{ui.text("lead-form-932", "LPG per litre displaced")}</dt>
        <dd data-native-key="lead-form-933">{ui.text("lead-form-934", "₹72.98 /L")}</dd>
        {ui.text("lead-form-935", "\n        ")}
        <dt data-native-key="lead-form-936">{ui.text("lead-form-937", "Saving per litre")}</dt>
        <dd data-native-key="lead-form-938">{ui.text("lead-form-939", "₹5.44 · 6.9 %")}</dd>
        {ui.text("lead-form-940", "\n        ")}
        <dt data-native-key="lead-form-941">{ui.text("lead-form-942", "CO₂ avoided")}</dt>
        <dd data-native-key="lead-form-943">{ui.text("lead-form-944", "68,173 kg/mo · 818 t/yr")}</dd>
        {ui.text("lead-form-945", "\n      ")}
      </dl>
      {ui.text("lead-form-946", "\n      ")}
      <div
        className={ui.className("lead-form-947", "callout info")}
        style={{ marginTop: "10px" }}
        data-native-key="lead-form-947"
      >
        {ui.text(
          "lead-form-948",
          "Re-calculates as you type. Shown to the sales engineer only; the customer proposal is generated from the Proposal Builder.",
        )}
      </div>
      {ui.text("lead-form-949", "\n    ")}
    </div>
  )
}

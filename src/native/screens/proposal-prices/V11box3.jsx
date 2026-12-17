export default function V11box3({ ui }) {
  return (
    <fieldset className={ui.className("proposal-prices-426", "card v11box")} data-native-key="proposal-prices-426">
      {ui.text("proposal-prices-427", "\n              ")}
      <legend
        className={ui.className("proposal-prices-428", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-prices-428"
      >
        <b data-native-key="proposal-prices-429">{ui.text("proposal-prices-430", "Operation")}</b>
        <small data-native-key="proposal-prices-431">
          {ui.text("proposal-prices-432", "litres of the present fuel")}
        </small>
        <button
          type={"button"}
          className={ui.className("proposal-prices-433", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-prices-433"
          onClick={(event) => ui.activate("proposal-prices-433", event)}
        ></button>
      </legend>
      {ui.text("proposal-prices-434", "\n              ")}
      <div className={ui.className("proposal-prices-435", "row three")} data-native-key="proposal-prices-435">
        {ui.text("proposal-prices-436", "\n                ")}
        <label className={ui.className("proposal-prices-437", "f")} data-native-key="proposal-prices-437">
          <span data-native-key="proposal-prices-438">{ui.text("proposal-prices-439", "Operating hours per day")}</span>
          <input
            type={"number"}
            id={"hours"}
            min={"1"}
            max={"24"}
            step={"0.5"}
            inputMode={"decimal"}
            data-native-key="proposal-prices-440"
            value={ui.value("proposal-prices-440", "")}
            onChange={(event) => ui.change("proposal-prices-440", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-441", "\n                ")}
        <label className={ui.className("proposal-prices-442", "f")} data-native-key="proposal-prices-442">
          <span data-native-key="proposal-prices-443">
            {ui.text("proposal-prices-444", "Daily consumption (litres)")}
          </span>
          <input
            type={"number"}
            id={"dailyL"}
            min={"1"}
            step={"1"}
            inputMode={"decimal"}
            data-native-key="proposal-prices-445"
            value={ui.value("proposal-prices-445", "")}
            onChange={(event) => ui.change("proposal-prices-445", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-446", "\n                ")}
        <label className={ui.className("proposal-prices-447", "f")} data-native-key="proposal-prices-447">
          <span data-native-key="proposal-prices-448">
            {ui.text("proposal-prices-449", "Monthly consumption (litres)")}
          </span>
          <input
            type={"number"}
            id={"monthlyL"}
            min={"1"}
            step={"1"}
            inputMode={"decimal"}
            data-native-key="proposal-prices-450"
            value={ui.value("proposal-prices-450", "")}
            onChange={(event) => ui.change("proposal-prices-450", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-451", "\n              ")}
      </div>
      {ui.text("proposal-prices-452", "\n              ")}
      <div
        className={ui.className("proposal-prices-453", "derived")}
        id={"derived"}
        data-native-key="proposal-prices-453"
      >
        <b data-native-key="proposal-prices-454">{ui.text("proposal-prices-455", "700")}</b>
        {ui.text("proposal-prices-456", " L/hr  ·  ")}
        <b data-native-key="proposal-prices-457">{ui.text("proposal-prices-458", "30")}</b>
        {ui.text("proposal-prices-459", " days a month  ·  LPG ")}
        <b data-native-key="proposal-prices-460">{ui.text("proposal-prices-461", "476")}</b>
        {ui.text("proposal-prices-462", " kg/hr at 0.68 kg per litre")}
      </div>
      {ui.text("proposal-prices-463", "\n            ")}
    </fieldset>
  )
}

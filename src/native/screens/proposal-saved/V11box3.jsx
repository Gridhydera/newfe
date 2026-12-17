export default function V11box3({ ui }) {
  return (
    <fieldset className={ui.className("proposal-saved-426", "card v11box")} data-native-key="proposal-saved-426">
      {ui.text("proposal-saved-427", "\n              ")}
      <legend
        className={ui.className("proposal-saved-428", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-saved-428"
      >
        <b data-native-key="proposal-saved-429">{ui.text("proposal-saved-430", "Operation")}</b>
        <small data-native-key="proposal-saved-431">
          {ui.text("proposal-saved-432", "litres of the present fuel")}
        </small>
        <button
          type={"button"}
          className={ui.className("proposal-saved-433", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-saved-433"
          onClick={(event) => ui.activate("proposal-saved-433", event)}
        ></button>
      </legend>
      {ui.text("proposal-saved-434", "\n              ")}
      <div className={ui.className("proposal-saved-435", "row three")} data-native-key="proposal-saved-435">
        {ui.text("proposal-saved-436", "\n                ")}
        <label className={ui.className("proposal-saved-437", "f")} data-native-key="proposal-saved-437">
          <span data-native-key="proposal-saved-438">{ui.text("proposal-saved-439", "Operating hours per day")}</span>
          <input
            type={"number"}
            id={"hours"}
            min={"1"}
            max={"24"}
            step={"0.5"}
            inputMode={"decimal"}
            data-native-key="proposal-saved-440"
            value={ui.value("proposal-saved-440", "")}
            onChange={(event) => ui.change("proposal-saved-440", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-441", "\n                ")}
        <label className={ui.className("proposal-saved-442", "f")} data-native-key="proposal-saved-442">
          <span data-native-key="proposal-saved-443">
            {ui.text("proposal-saved-444", "Daily consumption (litres)")}
          </span>
          <input
            type={"number"}
            id={"dailyL"}
            min={"1"}
            step={"1"}
            inputMode={"decimal"}
            data-native-key="proposal-saved-445"
            value={ui.value("proposal-saved-445", "")}
            onChange={(event) => ui.change("proposal-saved-445", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-446", "\n                ")}
        <label className={ui.className("proposal-saved-447", "f")} data-native-key="proposal-saved-447">
          <span data-native-key="proposal-saved-448">
            {ui.text("proposal-saved-449", "Monthly consumption (litres)")}
          </span>
          <input
            type={"number"}
            id={"monthlyL"}
            min={"1"}
            step={"1"}
            inputMode={"decimal"}
            data-native-key="proposal-saved-450"
            value={ui.value("proposal-saved-450", "")}
            onChange={(event) => ui.change("proposal-saved-450", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-451", "\n              ")}
      </div>
      {ui.text("proposal-saved-452", "\n              ")}
      <div
        className={ui.className("proposal-saved-453", "derived")}
        id={"derived"}
        data-native-key="proposal-saved-453"
      >
        <b data-native-key="proposal-saved-454">{ui.text("proposal-saved-455", "700")}</b>
        {ui.text("proposal-saved-456", " L/hr  ·  ")}
        <b data-native-key="proposal-saved-457">{ui.text("proposal-saved-458", "30")}</b>
        {ui.text("proposal-saved-459", " days a month  ·  LPG ")}
        <b data-native-key="proposal-saved-460">{ui.text("proposal-saved-461", "476")}</b>
        {ui.text("proposal-saved-462", " kg/hr at 0.68 kg per litre")}
      </div>
      {ui.text("proposal-saved-463", "\n            ")}
    </fieldset>
  )
}

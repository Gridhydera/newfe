export default function V11box3({ ui }) {
  return (
    <fieldset className={ui.className("proposal-426", "card v11box")} data-native-key="proposal-426">
      {ui.text("proposal-427", "\n              ")}
      <legend
        className={ui.className("proposal-428", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-428"
      >
        <b data-native-key="proposal-429">{ui.text("proposal-430", "Operation")}</b>
        <small data-native-key="proposal-431">{ui.text("proposal-432", "litres of the present fuel")}</small>
        <button
          type={"button"}
          className={ui.className("proposal-433", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-433"
          onClick={(event) => ui.activate("proposal-433", event)}
        ></button>
      </legend>
      {ui.text("proposal-434", "\n              ")}
      <div className={ui.className("proposal-435", "row three")} data-native-key="proposal-435">
        {ui.text("proposal-436", "\n                ")}
        <label className={ui.className("proposal-437", "f")} data-native-key="proposal-437">
          <span data-native-key="proposal-438">{ui.text("proposal-439", "Operating hours per day")}</span>
          <input
            type={"number"}
            id={"hours"}
            min={"1"}
            max={"24"}
            step={"0.5"}
            inputMode={"decimal"}
            data-native-key="proposal-440"
            value={ui.value("proposal-440", "")}
            onChange={(event) => ui.change("proposal-440", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-441", "\n                ")}
        <label className={ui.className("proposal-442", "f")} data-native-key="proposal-442">
          <span data-native-key="proposal-443">{ui.text("proposal-444", "Daily consumption (litres)")}</span>
          <input
            type={"number"}
            id={"dailyL"}
            min={"1"}
            step={"1"}
            inputMode={"decimal"}
            data-native-key="proposal-445"
            value={ui.value("proposal-445", "")}
            onChange={(event) => ui.change("proposal-445", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-446", "\n                ")}
        <label className={ui.className("proposal-447", "f")} data-native-key="proposal-447">
          <span data-native-key="proposal-448">{ui.text("proposal-449", "Monthly consumption (litres)")}</span>
          <input
            type={"number"}
            id={"monthlyL"}
            min={"1"}
            step={"1"}
            inputMode={"decimal"}
            data-native-key="proposal-450"
            value={ui.value("proposal-450", "")}
            onChange={(event) => ui.change("proposal-450", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-451", "\n              ")}
      </div>
      {ui.text("proposal-452", "\n              ")}
      <div className={ui.className("proposal-453", "derived")} id={"derived"} data-native-key="proposal-453">
        <b data-native-key="proposal-454">{ui.text("proposal-455", "700")}</b>
        {ui.text("proposal-456", " L/hr  ·  ")}
        <b data-native-key="proposal-457">{ui.text("proposal-458", "30")}</b>
        {ui.text("proposal-459", " days a month  ·  LPG ")}
        <b data-native-key="proposal-460">{ui.text("proposal-461", "476")}</b>
        {ui.text("proposal-462", " kg/hr at 0.68 kg per litre")}
      </div>
      {ui.text("proposal-463", "\n            ")}
    </fieldset>
  )
}

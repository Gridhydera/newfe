export default function Three({ ui }) {
  return (
    <div className={ui.className("proposal-prices-551", "row three")} data-native-key="proposal-prices-551">
      {ui.text("proposal-prices-552", "\n                ")}
      <label className={ui.className("proposal-prices-553", "f")} data-native-key="proposal-prices-553">
        <span data-native-key="proposal-prices-554">
          {ui.text("proposal-prices-555", "Cylinders in the gas bank ")}
          <i data-native-key="proposal-prices-556">
            {ui.text("proposal-prices-557", "(425 kg · blank = from capacity)")}
          </i>
        </span>
        <input
          type={"number"}
          id={"cylinders"}
          min={"1"}
          max={"40"}
          step={"1"}
          inputMode={"numeric"}
          placeholder={"18"}
          data-native-key="proposal-prices-558"
          value={ui.value("proposal-prices-558", "")}
          onChange={(event) => ui.change("proposal-prices-558", event.target.value, event)}
        />
      </label>
      {ui.text("proposal-prices-559", "\n                ")}
      <label className={ui.className("proposal-prices-560", "f")} data-native-key="proposal-prices-560">
        <span data-native-key="proposal-prices-561">
          {ui.text("proposal-prices-562", "Vaporisers ")}
          <i data-native-key="proposal-prices-563">
            {ui.text("proposal-prices-564", "(250 kg/hr each · blank = from capacity)")}
          </i>
        </span>
        <input
          type={"number"}
          id={"vaporisers"}
          min={"0"}
          max={"12"}
          step={"1"}
          inputMode={"numeric"}
          placeholder={"3"}
          data-native-key="proposal-prices-565"
          value={ui.value("proposal-prices-565", "")}
          onChange={(event) => ui.change("proposal-prices-565", event.target.value, event)}
        />
      </label>
      {ui.text("proposal-prices-566", "\n                ")}
      <label className={ui.className("proposal-prices-567", "f")} data-native-key="proposal-prices-567">
        <span data-native-key="proposal-prices-568">
          {ui.text("proposal-prices-569", "Area to be provided ")}
          <i data-native-key="proposal-prices-570">{ui.text("proposal-prices-571", "(blank = from capacity)")}</i>
        </span>
        <input
          type={"text"}
          id={"area"}
          placeholder={"—"}
          data-native-key="proposal-prices-572"
          value={ui.value("proposal-prices-572", "")}
          onChange={(event) => ui.change("proposal-prices-572", event.target.value, event)}
        />
      </label>
      {ui.text("proposal-prices-573", "\n                ")}
      <label
        className={ui.className("proposal-prices-574", "f span2")}
        style={{ gridColumn: "1/-1" }}
        data-native-key="proposal-prices-574"
      >
        <span data-native-key="proposal-prices-575">
          {ui.text("proposal-prices-576", "Burner description for the scope ")}
          <i data-native-key="proposal-prices-577">{ui.text("proposal-prices-578", "(blank = standard text)")}</i>
        </span>
        <textarea
          id={"burnerText"}
          rows={"2"}
          placeholder={"TBR FGR 16 A.C.250 with flue gas recirculation… (standard asphalt text)"}
          data-native-key="proposal-prices-579"
          value={ui.value("proposal-prices-579", "")}
          onChange={(event) => ui.change("proposal-prices-579", event.target.value, event)}
        ></textarea>
      </label>
      {ui.text("proposal-prices-580", "\n              ")}
    </div>
  )
}

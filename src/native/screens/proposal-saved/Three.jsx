export default function Three({ ui }) {
  return (
    <div className={ui.className("proposal-saved-551", "row three")} data-native-key="proposal-saved-551">
      {ui.text("proposal-saved-552", "\n                ")}
      <label className={ui.className("proposal-saved-553", "f")} data-native-key="proposal-saved-553">
        <span data-native-key="proposal-saved-554">
          {ui.text("proposal-saved-555", "Cylinders in the gas bank ")}
          <i data-native-key="proposal-saved-556">
            {ui.text("proposal-saved-557", "(425 kg · blank = from capacity)")}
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
          data-native-key="proposal-saved-558"
          value={ui.value("proposal-saved-558", "")}
          onChange={(event) => ui.change("proposal-saved-558", event.target.value, event)}
        />
      </label>
      {ui.text("proposal-saved-559", "\n                ")}
      <label className={ui.className("proposal-saved-560", "f")} data-native-key="proposal-saved-560">
        <span data-native-key="proposal-saved-561">
          {ui.text("proposal-saved-562", "Vaporisers ")}
          <i data-native-key="proposal-saved-563">
            {ui.text("proposal-saved-564", "(250 kg/hr each · blank = from capacity)")}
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
          data-native-key="proposal-saved-565"
          value={ui.value("proposal-saved-565", "")}
          onChange={(event) => ui.change("proposal-saved-565", event.target.value, event)}
        />
      </label>
      {ui.text("proposal-saved-566", "\n                ")}
      <label className={ui.className("proposal-saved-567", "f")} data-native-key="proposal-saved-567">
        <span data-native-key="proposal-saved-568">
          {ui.text("proposal-saved-569", "Area to be provided ")}
          <i data-native-key="proposal-saved-570">{ui.text("proposal-saved-571", "(blank = from capacity)")}</i>
        </span>
        <input
          type={"text"}
          id={"area"}
          placeholder={"—"}
          data-native-key="proposal-saved-572"
          value={ui.value("proposal-saved-572", "")}
          onChange={(event) => ui.change("proposal-saved-572", event.target.value, event)}
        />
      </label>
      {ui.text("proposal-saved-573", "\n                ")}
      <label
        className={ui.className("proposal-saved-574", "f span2")}
        style={{ gridColumn: "1/-1" }}
        data-native-key="proposal-saved-574"
      >
        <span data-native-key="proposal-saved-575">
          {ui.text("proposal-saved-576", "Burner description for the scope ")}
          <i data-native-key="proposal-saved-577">{ui.text("proposal-saved-578", "(blank = standard text)")}</i>
        </span>
        <textarea
          id={"burnerText"}
          rows={"2"}
          placeholder={"TBR FGR 16 A.C.250 with flue gas recirculation… (standard asphalt text)"}
          data-native-key="proposal-saved-579"
          value={ui.value("proposal-saved-579", "")}
          onChange={(event) => ui.change("proposal-saved-579", event.target.value, event)}
        ></textarea>
      </label>
      {ui.text("proposal-saved-580", "\n              ")}
    </div>
  )
}

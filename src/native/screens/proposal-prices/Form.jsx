import V11box from "./V11box"
import V11box2 from "./V11box2"
import V11box3 from "./V11box3"
import V11box4 from "./V11box4"
import V11box5 from "./V11box5"

export default function Form({ ui }) {
  return (
    <form
      id={"form"}
      autoComplete={"off"}
      noValidate={true}
      data-native-key="proposal-prices-94"
      onSubmit={(event) => ui.submit("proposal-prices-94", event)}
    >
      {ui.text("proposal-prices-95", "\n            ")}
      <V11box ui={ui} />
      {ui.text("proposal-prices-155", "\n\n            ")}
      <V11box2 ui={ui} />
      {ui.text("proposal-prices-425", "\n\n            ")}
      <V11box3 ui={ui} />
      {ui.text("proposal-prices-464", "\n\n            ")}
      <V11box4 ui={ui} />
      {ui.text("proposal-prices-541", "\n\n            ")}
      <V11box5 ui={ui} />
      {ui.text("proposal-prices-935", "\n\n            ")}
      <fieldset className={ui.className("proposal-prices-936", "card v11box")} data-native-key="proposal-prices-936">
        {ui.text("proposal-prices-937", "\n              ")}
        <legend
          className={ui.className("proposal-prices-938", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="proposal-prices-938"
        >
          <b data-native-key="proposal-prices-939">{ui.text("proposal-prices-940", "Document")}</b>
          <button
            type={"button"}
            className={ui.className("proposal-prices-941", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="proposal-prices-941"
            onClick={(event) => ui.activate("proposal-prices-941", event)}
          ></button>
        </legend>
        {ui.text("proposal-prices-942", "\n              ")}
        <div className={ui.className("proposal-prices-943", "row")} data-native-key="proposal-prices-943">
          {ui.text("proposal-prices-944", "\n                ")}
          <label className={ui.className("proposal-prices-945", "f")} data-native-key="proposal-prices-945">
            <span data-native-key="proposal-prices-946">{ui.text("proposal-prices-947", "Reference number")}</span>
            <input
              type={"text"}
              id={"ref"}
              placeholder={"CE/KNR/LPG/2026-01"}
              data-native-key="proposal-prices-948"
              value={ui.value("proposal-prices-948", "")}
              onChange={(event) => ui.change("proposal-prices-948", event.target.value, event)}
            />
          </label>
          {ui.text("proposal-prices-949", "\n                ")}
          <label className={ui.className("proposal-prices-950", "f")} data-native-key="proposal-prices-950">
            <span data-native-key="proposal-prices-951">{ui.text("proposal-prices-952", "Date on the cover")}</span>
            <input
              type={"date"}
              id={"date"}
              data-native-key="proposal-prices-953"
              value={ui.value("proposal-prices-953", "")}
              onChange={(event) => ui.change("proposal-prices-953", event.target.value, event)}
            />
          </label>
          {ui.text("proposal-prices-954", "\n                ")}
          <label className={ui.className("proposal-prices-955", "f span2")} data-native-key="proposal-prices-955">
            <span data-native-key="proposal-prices-956">
              {ui.text("proposal-prices-957", "Site note for the Introduction ")}
              <i data-native-key="proposal-prices-958">{ui.text("proposal-prices-959", "(optional paragraph)")}</i>
            </span>
            <textarea
              id={"siteNote"}
              placeholder={"e.g. The plant reports soot on the kettle walls with furnace oil."}
              data-native-key="proposal-prices-960"
              value={ui.value("proposal-prices-960", "")}
              onChange={(event) => ui.change("proposal-prices-960", event.target.value, event)}
            ></textarea>
          </label>
          {ui.text("proposal-prices-961", "\n              ")}
        </div>
        {ui.text("proposal-prices-962", "\n            ")}
      </fieldset>
      {ui.text("proposal-prices-963", "\n\n            ")}
      <div className={ui.className("proposal-prices-964", "actions")} data-native-key="proposal-prices-964">
        {ui.text("proposal-prices-965", "\n              ")}
        <button
          className={ui.className("proposal-prices-966", "btn")}
          type={"button"}
          id={"saveProposal"}
          data-native-key="proposal-prices-966"
          onClick={(event) => ui.activate("proposal-prices-966", event)}
        >
          {ui.text("proposal-prices-967", "Save proposal")}
        </button>
        {ui.text("proposal-prices-968", "\n              ")}
        <select
          id={"exampleSel"}
          aria-label={"Load an example"}
          style={{ width: "auto" }}
          data-native-key="proposal-prices-969"
          value={ui.value("proposal-prices-969", "")}
          onChange={(event) => ui.change("proposal-prices-969", event.target.value, event)}
        >
          <option data-native-key="proposal-prices-970">{ui.text("proposal-prices-971", "Load an example…")}</option>
          <option data-native-key="proposal-prices-972">
            {ui.text("proposal-prices-973", "KNR Constructions (LDO)")}
          </option>
          <option data-native-key="proposal-prices-974">
            {ui.text("proposal-prices-975", "SLMI Infra (tyre oil)")}
          </option>
        </select>
        {ui.text("proposal-prices-976", "\n            ")}
      </div>
      {ui.text("proposal-prices-977", "\n          ")}
    </form>
  )
}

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
      data-native-key="proposal-saved-94"
      onSubmit={(event) => ui.submit("proposal-saved-94", event)}
    >
      {ui.text("proposal-saved-95", "\n            ")}
      <V11box ui={ui} />
      {ui.text("proposal-saved-155", "\n\n            ")}
      <V11box2 ui={ui} />
      {ui.text("proposal-saved-425", "\n\n            ")}
      <V11box3 ui={ui} />
      {ui.text("proposal-saved-464", "\n\n            ")}
      <V11box4 ui={ui} />
      {ui.text("proposal-saved-541", "\n\n            ")}
      <V11box5 ui={ui} />
      {ui.text("proposal-saved-935", "\n\n            ")}
      <fieldset className={ui.className("proposal-saved-936", "card v11box")} data-native-key="proposal-saved-936">
        {ui.text("proposal-saved-937", "\n              ")}
        <legend
          className={ui.className("proposal-saved-938", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="proposal-saved-938"
        >
          <b data-native-key="proposal-saved-939">{ui.text("proposal-saved-940", "Document")}</b>
          <button
            type={"button"}
            className={ui.className("proposal-saved-941", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="proposal-saved-941"
            onClick={(event) => ui.activate("proposal-saved-941", event)}
          ></button>
        </legend>
        {ui.text("proposal-saved-942", "\n              ")}
        <div className={ui.className("proposal-saved-943", "row")} data-native-key="proposal-saved-943">
          {ui.text("proposal-saved-944", "\n                ")}
          <label className={ui.className("proposal-saved-945", "f")} data-native-key="proposal-saved-945">
            <span data-native-key="proposal-saved-946">{ui.text("proposal-saved-947", "Reference number")}</span>
            <input
              type={"text"}
              id={"ref"}
              placeholder={"CE/KNR/LPG/2026-01"}
              data-native-key="proposal-saved-948"
              value={ui.value("proposal-saved-948", "")}
              onChange={(event) => ui.change("proposal-saved-948", event.target.value, event)}
            />
          </label>
          {ui.text("proposal-saved-949", "\n                ")}
          <label className={ui.className("proposal-saved-950", "f")} data-native-key="proposal-saved-950">
            <span data-native-key="proposal-saved-951">{ui.text("proposal-saved-952", "Date on the cover")}</span>
            <input
              type={"date"}
              id={"date"}
              data-native-key="proposal-saved-953"
              value={ui.value("proposal-saved-953", "")}
              onChange={(event) => ui.change("proposal-saved-953", event.target.value, event)}
            />
          </label>
          {ui.text("proposal-saved-954", "\n                ")}
          <label className={ui.className("proposal-saved-955", "f span2")} data-native-key="proposal-saved-955">
            <span data-native-key="proposal-saved-956">
              {ui.text("proposal-saved-957", "Site note for the Introduction ")}
              <i data-native-key="proposal-saved-958">{ui.text("proposal-saved-959", "(optional paragraph)")}</i>
            </span>
            <textarea
              id={"siteNote"}
              placeholder={"e.g. The plant reports soot on the kettle walls with furnace oil."}
              data-native-key="proposal-saved-960"
              value={ui.value("proposal-saved-960", "")}
              onChange={(event) => ui.change("proposal-saved-960", event.target.value, event)}
            ></textarea>
          </label>
          {ui.text("proposal-saved-961", "\n              ")}
        </div>
        {ui.text("proposal-saved-962", "\n            ")}
      </fieldset>
      {ui.text("proposal-saved-963", "\n\n            ")}
      <div className={ui.className("proposal-saved-964", "actions")} data-native-key="proposal-saved-964">
        {ui.text("proposal-saved-965", "\n              ")}
        <button
          className={ui.className("proposal-saved-966", "btn")}
          type={"button"}
          id={"saveProposal"}
          data-native-key="proposal-saved-966"
          onClick={(event) => ui.activate("proposal-saved-966", event)}
        >
          {ui.text("proposal-saved-967", "Save proposal")}
        </button>
        {ui.text("proposal-saved-968", "\n              ")}
        <select
          id={"exampleSel"}
          aria-label={"Load an example"}
          style={{ width: "auto" }}
          data-native-key="proposal-saved-969"
          value={ui.value("proposal-saved-969", "")}
          onChange={(event) => ui.change("proposal-saved-969", event.target.value, event)}
        >
          <option data-native-key="proposal-saved-970">{ui.text("proposal-saved-971", "Load an example…")}</option>
          <option data-native-key="proposal-saved-972">
            {ui.text("proposal-saved-973", "KNR Constructions (LDO)")}
          </option>
          <option data-native-key="proposal-saved-974">{ui.text("proposal-saved-975", "SLMI Infra (tyre oil)")}</option>
        </select>
        {ui.text("proposal-saved-976", "\n            ")}
      </div>
      {ui.text("proposal-saved-977", "\n          ")}
    </form>
  )
}

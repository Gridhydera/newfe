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
      data-native-key="proposal-94"
      onSubmit={(event) => ui.submit("proposal-94", event)}
    >
      {ui.text("proposal-95", "\n            ")}
      <V11box ui={ui} />
      {ui.text("proposal-155", "\n\n            ")}
      <V11box2 ui={ui} />
      {ui.text("proposal-425", "\n\n            ")}
      <V11box3 ui={ui} />
      {ui.text("proposal-464", "\n\n            ")}
      <V11box4 ui={ui} />
      {ui.text("proposal-541", "\n\n            ")}
      <V11box5 ui={ui} />
      {ui.text("proposal-935", "\n\n            ")}
      <fieldset className={ui.className("proposal-936", "card v11box")} data-native-key="proposal-936">
        {ui.text("proposal-937", "\n              ")}
        <legend
          className={ui.className("proposal-938", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="proposal-938"
        >
          <b data-native-key="proposal-939">{ui.text("proposal-940", "Document")}</b>
          <button
            type={"button"}
            className={ui.className("proposal-941", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="proposal-941"
            onClick={(event) => ui.activate("proposal-941", event)}
          ></button>
        </legend>
        {ui.text("proposal-942", "\n              ")}
        <div className={ui.className("proposal-943", "row")} data-native-key="proposal-943">
          {ui.text("proposal-944", "\n                ")}
          <label className={ui.className("proposal-945", "f")} data-native-key="proposal-945">
            <span data-native-key="proposal-946">{ui.text("proposal-947", "Reference number")}</span>
            <input
              type={"text"}
              id={"ref"}
              placeholder={(() => {
                const sn = String(ui.value("proposal-115", "") || ui.value("proposal-110", "") || "COMPANY").toUpperCase().replace(/[^A-Z0-9]/g, "") || "COMPANY"
                const yr = String(ui.value("proposal-953", "") || new Date().toISOString()).slice(0, 4)
                return `CE/${sn}/LPG/${yr}-01`
              })()}
              data-native-key="proposal-948"
              value={ui.value("proposal-948", "")}
              onChange={(event) => ui.change("proposal-948", event.target.value, event)}
            />
          </label>
          {ui.text("proposal-949", "\n                ")}
          <label className={ui.className("proposal-950", "f")} data-native-key="proposal-950">
            <span data-native-key="proposal-951">{ui.text("proposal-952", "Date on the cover")}</span>
            <input
              type={"date"}
              id={"date"}
              data-native-key="proposal-953"
              value={ui.value("proposal-953", "")}
              onChange={(event) => ui.change("proposal-953", event.target.value, event)}
            />
          </label>
          {ui.text("proposal-954", "\n                ")}
          <label className={ui.className("proposal-955", "f span2")} data-native-key="proposal-955">
            <span data-native-key="proposal-956">
              {ui.text("proposal-957", "Site note for the Introduction ")}
              <i data-native-key="proposal-958">{ui.text("proposal-959", "(optional paragraph)")}</i>
            </span>
            <textarea
              id={"siteNote"}
              placeholder={"e.g. The plant reports soot on the kettle walls with furnace oil."}
              data-native-key="proposal-960"
              value={ui.value("proposal-960", "")}
              onChange={(event) => ui.change("proposal-960", event.target.value, event)}
            ></textarea>
          </label>
          {ui.text("proposal-961", "\n              ")}
        </div>
        {ui.text("proposal-962", "\n            ")}
      </fieldset>
      {ui.text("proposal-963", "\n\n            ")}
      <div className={ui.className("proposal-964", "actions")} data-native-key="proposal-964">
        {ui.text("proposal-965", "\n              ")}
        <button
          className={ui.className("proposal-966", "btn")}
          type={"button"}
          id={"saveProposal"}
          data-native-key="proposal-966"
          onClick={(event) => ui.activate("proposal-966", event)}
        >
          {ui.text("proposal-967", "Save proposal")}
        </button>
        {ui.text("proposal-968", "\n              ")}
        <select
          id={"exampleSel"}
          aria-label={"Load an example"}
          style={{ width: "auto" }}
          data-native-key="proposal-969"
          value={ui.value("proposal-969", "")}
          onChange={(event) => {
            const val = event.target.value
            ui.change("proposal-969", val, event)
            if (val && !/Load an example/i.test(val)) {
              ui.proposalActions?.loadExample?.(val)
            }
          }}
        >
          <option data-native-key="proposal-970">{ui.text("proposal-971", "Load an example…")}</option>
          <option data-native-key="proposal-972">{ui.text("proposal-973", "KNR Constructions (LDO)")}</option>
          <option data-native-key="proposal-974">{ui.text("proposal-975", "SLMI Infra (tyre oil)")}</option>
        </select>
        {ui.text("proposal-976", "\n            ")}
      </div>
      {ui.text("proposal-977", "\n          ")}
    </form>
  )
}

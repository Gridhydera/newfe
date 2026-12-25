import { renderDivItem8, renderTableRow9 } from "./rows"
import data from "./data.json"

export default function V11box5({ ui }) {
  const sizing = ui.proposalCalculation?.sizing
  const industryText = String(ui.value("proposal-167", "") || ui.proposalLead?.industry || "").toLowerCase()
  const isAsphalt = /asphalt|road|hot\s*mix/.test(industryText)
  return (
    <fieldset className={ui.className("proposal-542", "card v11box")} data-native-key="proposal-542">
      {ui.text("proposal-543", "\n              ")}
      <legend
        className={ui.className("proposal-544", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-544"
      >
        <b data-native-key="proposal-545">{ui.text("proposal-546", "Equipment & cost")}</b>
        <small data-native-key="proposal-547">{ui.text("proposal-548", "scope, section 7 table, project value")}</small>
        <button
          type={"button"}
          className={ui.className("proposal-549", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-549"
          onClick={(event) => ui.activate("proposal-549", event)}
        ></button>
      </legend>
      {ui.text("proposal-550", "\n              ")}
      <div className={ui.className("proposal-551", "row three")} data-native-key="proposal-551">
        {ui.text("proposal-552", "\n                ")}
        <label className={ui.className("proposal-553", "f")} data-native-key="proposal-553">
          <span data-native-key="proposal-554">
            {ui.text("proposal-555", "Cylinders in the gas bank ")}
            <i data-native-key="proposal-556">{ui.text("proposal-557", "(425 kg · blank = from capacity)")}</i>
          </span>
          <input
            type={"number"}
            id={"cylinders"}
            min={"1"}
            max={"40"}
            step={"1"}
            inputMode={"numeric"}
            placeholder={sizing?.cylinders != null ? String(sizing.cylinders) : "Auto"}
            data-native-key="proposal-558"
            value={ui.value("proposal-558", "")}
            onChange={(event) => ui.change("proposal-558", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-559", "\n                ")}
        <label className={ui.className("proposal-560", "f")} data-native-key="proposal-560">
          <span data-native-key="proposal-561">
            {ui.text("proposal-562", "Vaporisers ")}
            <i data-native-key="proposal-563">{ui.text("proposal-564", "(250 kg/hr each · blank = from capacity)")}</i>
          </span>
          <input
            type={"number"}
            id={"vaporisers"}
            min={"0"}
            max={"12"}
            step={"1"}
            inputMode={"numeric"}
            placeholder={sizing?.vaporisers != null ? String(sizing.vaporisers) : "Auto"}
            data-native-key="proposal-565"
            value={ui.value("proposal-565", "")}
            onChange={(event) => ui.change("proposal-565", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-566", "\n                ")}
        <label className={ui.className("proposal-567", "f")} data-native-key="proposal-567">
          <span data-native-key="proposal-568">
            {ui.text("proposal-569", "Area to be provided ")}
            <i data-native-key="proposal-570">{ui.text("proposal-571", "(blank = from capacity)")}</i>
          </span>
          <input
            type={"text"}
            id={"area"}
            placeholder={sizing?.areaText || "Auto from capacity"}
            data-native-key="proposal-572"
            value={ui.value("proposal-572", "")}
            onChange={(event) => ui.change("proposal-572", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-573", "\n                ")}
        <label
          className={ui.className("proposal-574", "f span2")}
          style={{ gridColumn: "1/-1" }}
          data-native-key="proposal-574"
        >
          <span data-native-key="proposal-575">
            {ui.text("proposal-576", "Burner description for the scope ")}
            <i data-native-key="proposal-577">{ui.text("proposal-578", "(blank = standard text)")}</i>
          </span>
          <textarea
            id={"burnerText"}
            rows={"2"}
            placeholder={
              isAsphalt
                ? "TBR FGR 16 A.C.250 with flue gas recirculation… (standard asphalt text)"
                : "Dual-fuel / LPG burner retrofit scope for existing thermal equipment (blank = standard text)"
            }
            data-native-key="proposal-579"
            value={ui.value("proposal-579", "")}
            onChange={(event) => ui.change("proposal-579", event.target.value, event)}
          ></textarea>
        </label>
        {ui.text("proposal-580", "\n              ")}
      </div>
      {ui.text("proposal-581", "\n              ")}
      <p
        className={ui.className("proposal-582", "hint")}
        id={"kitHint"}
        style={{ margin: "6px 0 10px" }}
        data-native-key="proposal-582"
      >
        {ui.text(
          "proposal-583",
          "Blank uses the sizing below: 18 cylinders in 9 manifolds and 3 vaporisers. The list below starts from these; fill in the amounts marked in amber.",
        )}
      </p>
      {ui.text("proposal-584", "\n              ")}
      <div
        className={ui.className("proposal-585", "sizing v11box")}
        id={"sizing"}
        aria-live={"polite"}
        data-native-key="proposal-585"
      >
        {ui.text("proposal-586", "\n                ")}
        <div
          className={ui.className("proposal-587", "sz-head v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="proposal-587"
        >
          <b data-native-key="proposal-588">{ui.text("proposal-589", "Installation sizing from plant capacity")}</b>
          <span className={ui.className("proposal-590", "hint")} id={"szBasis"} data-native-key="proposal-590">
            {ui.text(
              "proposal-591",
              "From the consumption entered: 476 kg/hr of LPG over 10 hours a day. Cylinders capped at 18 to stay under 8,000 kg connected storage (no explosives licence).",
            )}
          </span>
          <button
            className={ui.className("proposal-592", "btn small")}
            type={"button"}
            id={"szUse"}
            data-native-key="proposal-592"
            onClick={(event) => ui.activate("proposal-592", event)}
          >
            {ui.text("proposal-593", "Use these numbers")}
          </button>
          <button
            type={"button"}
            className={ui.className("proposal-594", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="proposal-594"
            onClick={(event) => ui.activate("proposal-594", event)}
          ></button>
        </div>
        {ui.text("proposal-595", "\n                ")}
        <div className={ui.className("proposal-596", "sz-tiles")} id={"szTiles"} data-native-key="proposal-596">
          {data.divItem8.map((row) => renderDivItem8[row[0]](ui, row))}
        </div>
        {ui.text("proposal-637", "\n              ")}
      </div>
      {ui.text("proposal-638", "\n              ")}
      <div className={ui.className("proposal-639", "tablewrap")} data-native-key="proposal-639">
        {ui.text("proposal-640", "\n                ")}
        <table className={ui.className("proposal-641", "grid-t boq")} id={"boqTable"} data-native-key="proposal-641">
          {ui.text("proposal-642", "\n                  ")}
          <thead data-native-key="proposal-643">
            <tr data-native-key="proposal-644" onClick={(event) => ui.activate("proposal-644", event)}>
              <th data-native-key="proposal-645" onClick={(event) => ui.activate("proposal-645", event)}>
                {ui.text("proposal-646", "Item and description")}
              </th>
              <th
                style={{ width: "96px" }}
                data-native-key="proposal-647"
                onClick={(event) => ui.activate("proposal-647", event)}
              >
                {ui.text("proposal-648", "Quantity")}
              </th>
              <th
                style={{ width: "128px" }}
                data-native-key="proposal-649"
                onClick={(event) => ui.activate("proposal-649", event)}
              >
                {ui.text("proposal-650", "Amount ₹ ")}
                <span style={{ textTransform: "none", letterSpacing: "0" }} data-native-key="proposal-651">
                  {ui.text("proposal-652", "(before GST)")}
                </span>
              </th>
              <th
                style={{ width: "78px" }}
                data-native-key="proposal-653"
                onClick={(event) => ui.activate("proposal-653", event)}
              >
                {ui.text("proposal-654", "GST")}
              </th>
              <th
                style={{ width: "40px" }}
                data-native-key="proposal-655"
                onClick={(event) => ui.activate("proposal-655", event)}
              ></th>
            </tr>
          </thead>
          {ui.text("proposal-656", "\n                  ")}
          <tbody data-native-key="proposal-657">
            {Array.isArray(ui.proposalActions?.boqRows) && ui.proposalActions.boqRows.length > 0
              ? ui.proposalActions.boqRows.map((row, idx) => (
                  <tr key={row.id || idx} className={!Number(row.amount) ? "zero" : ""} data-native-key={`proposal-boq-row-${idx}`}>
                    <td>
                      <textarea
                        rows={1}
                        aria-label={`Item ${idx + 1}`}
                        value={row.item || ""}
                        onChange={(e) => ui.proposalActions.updateBoqRow(idx, "item", e.target.value)}
                      />
                      {row.vendor ? (
                        <span className="srcchip">
                          <i>L1</i>
                          {row.vendor}
                          {row.sku ? ` · ${row.sku}` : ""}
                          {row.quotes ? ` · ${row.quotes}` : ""} · from Items master
                        </span>
                      ) : null}
                    </td>
                    <td>
                      <input
                        type="text"
                        aria-label={`Quantity ${idx + 1}`}
                        value={row.qty ?? ""}
                        onChange={(e) => ui.proposalActions.updateBoqRow(idx, "qty", e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        inputMode="decimal"
                        placeholder="0"
                        aria-label={`Amount ${idx + 1}`}
                        value={row.amount ? row.amount : ""}
                        onChange={(e) => ui.proposalActions.updateBoqRow(idx, "amount", e.target.value)}
                      />
                    </td>
                    <td>
                      <select
                        aria-label={`GST ${idx + 1}`}
                        value={String(Number(row.gst) === 5 ? 5 : 18)}
                        onChange={(e) => ui.proposalActions.updateBoqRow(idx, "gst", e.target.value)}
                      >
                        <option value="18">18%</option>
                        <option value="5">5%</option>
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn small ghost danger"
                        title="Remove line"
                        aria-label={`Remove line ${idx + 1}`}
                        onClick={() => ui.proposalActions.removeBoqRow(idx)}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))
              : ui.rows("proposal-657", <>{data.tableRow9.map((row) => renderTableRow9[row[0]](ui, row))}</>)}
          </tbody>
          {ui.text("proposal-914", "\n                ")}
        </table>
        {ui.text("proposal-915", "\n              ")}
      </div>
      {ui.text("proposal-916", "\n              ")}
      <div className={ui.className("proposal-917", "boq-foot")} data-native-key="proposal-917">
        {ui.text("proposal-918", "\n                ")}
        <div className={ui.className("proposal-919", "actions")} data-native-key="proposal-919">
          <button
            className={ui.className("proposal-920", "btn small")}
            type={"button"}
            id={"boqAdd"}
            data-native-key="proposal-920"
            onClick={(event) => ui.activate("proposal-920", event)}
          >
            {ui.text("proposal-921", "Add line")}
          </button>
          <button
            className={ui.className("proposal-922", "btn small")}
            type={"button"}
            id={"boqPick"}
            data-native-key="proposal-922"
            onClick={(event) => ui.activate("proposal-922", event)}
          >
            {ui.text("proposal-923", "Add from Items master")}
          </button>
          <button
            className={ui.className("proposal-924", "btn small ghost")}
            type={"button"}
            id={"boqReset"}
            data-native-key="proposal-924"
            onClick={(event) => ui.activate("proposal-924", event)}
          >
            {ui.text("proposal-925", "Reset to standard list")}
          </button>
        </div>
        {ui.text("proposal-926", "\n                ")}
        <div className={ui.className("proposal-927", "boq-total")} id={"boqTotal"} data-native-key="proposal-927">
          <span data-native-key="proposal-928">
            {ui.text("proposal-929", "Sub total ₹76,15,298.00 · GST ₹13,69,236.54 · ")}
            <b data-native-key="proposal-930">{ui.text("proposal-931", "Total ₹89,84,534.54")}</b>
            {ui.text("proposal-932", " (₹89.85 lakh)")}
          </span>
        </div>
        {ui.text("proposal-933", "\n              ")}
      </div>
      {ui.text("proposal-934", "\n            ")}
    </fieldset>
  )
}

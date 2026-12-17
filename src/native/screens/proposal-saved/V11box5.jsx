import Three from "./Three"
import { renderDivItem8, renderTableRow9 } from "./rows"
import data from "./data.json"

export default function V11box5({ ui }) {
  return (
    <fieldset className={ui.className("proposal-saved-542", "card v11box")} data-native-key="proposal-saved-542">
      {ui.text("proposal-saved-543", "\n              ")}
      <legend
        className={ui.className("proposal-saved-544", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-saved-544"
      >
        <b data-native-key="proposal-saved-545">{ui.text("proposal-saved-546", "Equipment & cost")}</b>
        <small data-native-key="proposal-saved-547">
          {ui.text("proposal-saved-548", "scope, section 7 table, project value")}
        </small>
        <button
          type={"button"}
          className={ui.className("proposal-saved-549", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-saved-549"
          onClick={(event) => ui.activate("proposal-saved-549", event)}
        ></button>
      </legend>
      {ui.text("proposal-saved-550", "\n              ")}
      <Three ui={ui} />
      {ui.text("proposal-saved-581", "\n              ")}
      <p
        className={ui.className("proposal-saved-582", "hint")}
        id={"kitHint"}
        style={{ margin: "6px 0 10px" }}
        data-native-key="proposal-saved-582"
      >
        {ui.text(
          "proposal-saved-583",
          "Blank uses the sizing below: 18 cylinders in 9 manifolds and 3 vaporisers. The list below starts from these; fill in the amounts marked in amber.",
        )}
      </p>
      {ui.text("proposal-saved-584", "\n              ")}
      <div
        className={ui.className("proposal-saved-585", "sizing v11box")}
        id={"sizing"}
        aria-live={"polite"}
        data-native-key="proposal-saved-585"
      >
        {ui.text("proposal-saved-586", "\n                ")}
        <div
          className={ui.className("proposal-saved-587", "sz-head v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="proposal-saved-587"
        >
          <b data-native-key="proposal-saved-588">
            {ui.text("proposal-saved-589", "Installation sizing from plant capacity")}
          </b>
          <span
            className={ui.className("proposal-saved-590", "hint")}
            id={"szBasis"}
            data-native-key="proposal-saved-590"
          >
            {ui.text(
              "proposal-saved-591",
              "From the consumption entered: — of LPG over 10 hours a day. Cylinders capped at 18 to stay under 8,000 kg connected storage (no explosives licence).",
            )}
          </span>
          <button
            className={ui.className("proposal-saved-592", "btn small")}
            type={"button"}
            id={"szUse"}
            data-native-key="proposal-saved-592"
            onClick={(event) => ui.activate("proposal-saved-592", event)}
          >
            {ui.text("proposal-saved-593", "Use these numbers")}
          </button>
          <button
            type={"button"}
            className={ui.className("proposal-saved-594", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="proposal-saved-594"
            onClick={(event) => ui.activate("proposal-saved-594", event)}
          ></button>
        </div>
        {ui.text("proposal-saved-595", "\n                ")}
        <div
          className={ui.className("proposal-saved-596", "sz-tiles")}
          id={"szTiles"}
          data-native-key="proposal-saved-596"
        >
          {data.divItem8.map((row) => renderDivItem8[row[0]](ui, row))}
        </div>
        {ui.text("proposal-saved-637", "\n              ")}
      </div>
      {ui.text("proposal-saved-638", "\n              ")}
      <div className={ui.className("proposal-saved-639", "tablewrap")} data-native-key="proposal-saved-639">
        {ui.text("proposal-saved-640", "\n                ")}
        <table
          className={ui.className("proposal-saved-641", "grid-t boq")}
          id={"boqTable"}
          data-native-key="proposal-saved-641"
        >
          {ui.text("proposal-saved-642", "\n                  ")}
          <thead data-native-key="proposal-saved-643">
            <tr data-native-key="proposal-saved-644" onClick={(event) => ui.activate("proposal-saved-644", event)}>
              <th data-native-key="proposal-saved-645" onClick={(event) => ui.activate("proposal-saved-645", event)}>
                {ui.text("proposal-saved-646", "Item and description")}
              </th>
              <th
                style={{ width: "96px" }}
                data-native-key="proposal-saved-647"
                onClick={(event) => ui.activate("proposal-saved-647", event)}
              >
                {ui.text("proposal-saved-648", "Quantity")}
              </th>
              <th
                style={{ width: "128px" }}
                data-native-key="proposal-saved-649"
                onClick={(event) => ui.activate("proposal-saved-649", event)}
              >
                {ui.text("proposal-saved-650", "Amount ₹ ")}
                <span style={{ textTransform: "none", letterSpacing: "0" }} data-native-key="proposal-saved-651">
                  {ui.text("proposal-saved-652", "(before GST)")}
                </span>
              </th>
              <th
                style={{ width: "78px" }}
                data-native-key="proposal-saved-653"
                onClick={(event) => ui.activate("proposal-saved-653", event)}
              >
                {ui.text("proposal-saved-654", "GST")}
              </th>
              <th
                style={{ width: "40px" }}
                data-native-key="proposal-saved-655"
                onClick={(event) => ui.activate("proposal-saved-655", event)}
              ></th>
            </tr>
          </thead>
          {ui.text("proposal-saved-656", "\n                  ")}
          <tbody data-native-key="proposal-saved-657">
            {ui.rows("proposal-saved-657", <>{data.tableRow9.map((row) => renderTableRow9[row[0]](ui, row))}</>)}
          </tbody>
          {ui.text("proposal-saved-914", "\n                ")}
        </table>
        {ui.text("proposal-saved-915", "\n              ")}
      </div>
      {ui.text("proposal-saved-916", "\n              ")}
      <div className={ui.className("proposal-saved-917", "boq-foot")} data-native-key="proposal-saved-917">
        {ui.text("proposal-saved-918", "\n                ")}
        <div className={ui.className("proposal-saved-919", "actions")} data-native-key="proposal-saved-919">
          <button
            className={ui.className("proposal-saved-920", "btn small")}
            type={"button"}
            id={"boqAdd"}
            data-native-key="proposal-saved-920"
            onClick={(event) => ui.activate("proposal-saved-920", event)}
          >
            {ui.text("proposal-saved-921", "Add line")}
          </button>
          <button
            className={ui.className("proposal-saved-922", "btn small")}
            type={"button"}
            id={"boqPick"}
            data-native-key="proposal-saved-922"
            onClick={(event) => ui.activate("proposal-saved-922", event)}
          >
            {ui.text("proposal-saved-923", "Add from Items master")}
          </button>
          <button
            className={ui.className("proposal-saved-924", "btn small ghost")}
            type={"button"}
            id={"boqReset"}
            data-native-key="proposal-saved-924"
            onClick={(event) => ui.activate("proposal-saved-924", event)}
          >
            {ui.text("proposal-saved-925", "Reset to standard list")}
          </button>
        </div>
        {ui.text("proposal-saved-926", "\n                ")}
        <div
          className={ui.className("proposal-saved-927", "boq-total")}
          id={"boqTotal"}
          data-native-key="proposal-saved-927"
        >
          <span data-native-key="proposal-saved-928">
            {ui.text("proposal-saved-929", "Sub total ₹76,15,298.00 · GST ₹13,69,236.54 · ")}
            <b data-native-key="proposal-saved-930">{ui.text("proposal-saved-931", "Total ₹89,84,534.54")}</b>
            {ui.text("proposal-saved-932", " (₹89.85 lakh)")}
          </span>
        </div>
        {ui.text("proposal-saved-933", "\n              ")}
      </div>
      {ui.text("proposal-saved-934", "\n            ")}
    </fieldset>
  )
}

import Three from "./Three"
import { renderDivItem8, renderTableRow9 } from "./rows"
import data from "./data.json"

export default function V11box5({ ui }) {
  return (
    <fieldset className={ui.className("proposal-prices-542", "card v11box")} data-native-key="proposal-prices-542">
      {ui.text("proposal-prices-543", "\n              ")}
      <legend
        className={ui.className("proposal-prices-544", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-prices-544"
      >
        <b data-native-key="proposal-prices-545">{ui.text("proposal-prices-546", "Equipment & cost")}</b>
        <small data-native-key="proposal-prices-547">
          {ui.text("proposal-prices-548", "scope, section 7 table, project value")}
        </small>
        <button
          type={"button"}
          className={ui.className("proposal-prices-549", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-prices-549"
          onClick={(event) => ui.activate("proposal-prices-549", event)}
        ></button>
      </legend>
      {ui.text("proposal-prices-550", "\n              ")}
      <Three ui={ui} />
      {ui.text("proposal-prices-581", "\n              ")}
      <p
        className={ui.className("proposal-prices-582", "hint")}
        id={"kitHint"}
        style={{ margin: "6px 0 10px" }}
        data-native-key="proposal-prices-582"
      >
        {ui.text(
          "proposal-prices-583",
          "Blank uses the sizing below: 18 cylinders in 9 manifolds and 3 vaporisers. The list below starts from these; fill in the amounts marked in amber.",
        )}
      </p>
      {ui.text("proposal-prices-584", "\n              ")}
      <div
        className={ui.className("proposal-prices-585", "sizing v11box")}
        id={"sizing"}
        aria-live={"polite"}
        data-native-key="proposal-prices-585"
      >
        {ui.text("proposal-prices-586", "\n                ")}
        <div
          className={ui.className("proposal-prices-587", "sz-head v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="proposal-prices-587"
        >
          <b data-native-key="proposal-prices-588">
            {ui.text("proposal-prices-589", "Installation sizing from plant capacity")}
          </b>
          <span
            className={ui.className("proposal-prices-590", "hint")}
            id={"szBasis"}
            data-native-key="proposal-prices-590"
          >
            {ui.text(
              "proposal-prices-591",
              "From the consumption entered: — of LPG over 10 hours a day. Cylinders capped at 18 to stay under 8,000 kg connected storage (no explosives licence).",
            )}
          </span>
          <button
            className={ui.className("proposal-prices-592", "btn small")}
            type={"button"}
            id={"szUse"}
            data-native-key="proposal-prices-592"
            onClick={(event) => ui.activate("proposal-prices-592", event)}
          >
            {ui.text("proposal-prices-593", "Use these numbers")}
          </button>
          <button
            type={"button"}
            className={ui.className("proposal-prices-594", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="proposal-prices-594"
            onClick={(event) => ui.activate("proposal-prices-594", event)}
          ></button>
        </div>
        {ui.text("proposal-prices-595", "\n                ")}
        <div
          className={ui.className("proposal-prices-596", "sz-tiles")}
          id={"szTiles"}
          data-native-key="proposal-prices-596"
        >
          {data.divItem8.map((row) => renderDivItem8[row[0]](ui, row))}
        </div>
        {ui.text("proposal-prices-637", "\n              ")}
      </div>
      {ui.text("proposal-prices-638", "\n              ")}
      <div className={ui.className("proposal-prices-639", "tablewrap")} data-native-key="proposal-prices-639">
        {ui.text("proposal-prices-640", "\n                ")}
        <table
          className={ui.className("proposal-prices-641", "grid-t boq")}
          id={"boqTable"}
          data-native-key="proposal-prices-641"
        >
          {ui.text("proposal-prices-642", "\n                  ")}
          <thead data-native-key="proposal-prices-643">
            <tr data-native-key="proposal-prices-644" onClick={(event) => ui.activate("proposal-prices-644", event)}>
              <th data-native-key="proposal-prices-645" onClick={(event) => ui.activate("proposal-prices-645", event)}>
                {ui.text("proposal-prices-646", "Item and description")}
              </th>
              <th
                style={{ width: "96px" }}
                data-native-key="proposal-prices-647"
                onClick={(event) => ui.activate("proposal-prices-647", event)}
              >
                {ui.text("proposal-prices-648", "Quantity")}
              </th>
              <th
                style={{ width: "128px" }}
                data-native-key="proposal-prices-649"
                onClick={(event) => ui.activate("proposal-prices-649", event)}
              >
                {ui.text("proposal-prices-650", "Amount ₹ ")}
                <span style={{ textTransform: "none", letterSpacing: "0" }} data-native-key="proposal-prices-651">
                  {ui.text("proposal-prices-652", "(before GST)")}
                </span>
              </th>
              <th
                style={{ width: "78px" }}
                data-native-key="proposal-prices-653"
                onClick={(event) => ui.activate("proposal-prices-653", event)}
              >
                {ui.text("proposal-prices-654", "GST")}
              </th>
              <th
                style={{ width: "40px" }}
                data-native-key="proposal-prices-655"
                onClick={(event) => ui.activate("proposal-prices-655", event)}
              ></th>
            </tr>
          </thead>
          {ui.text("proposal-prices-656", "\n                  ")}
          <tbody data-native-key="proposal-prices-657">
            {ui.rows("proposal-prices-657", <>{data.tableRow9.map((row) => renderTableRow9[row[0]](ui, row))}</>)}
          </tbody>
          {ui.text("proposal-prices-914", "\n                ")}
        </table>
        {ui.text("proposal-prices-915", "\n              ")}
      </div>
      {ui.text("proposal-prices-916", "\n              ")}
      <div className={ui.className("proposal-prices-917", "boq-foot")} data-native-key="proposal-prices-917">
        {ui.text("proposal-prices-918", "\n                ")}
        <div className={ui.className("proposal-prices-919", "actions")} data-native-key="proposal-prices-919">
          <button
            className={ui.className("proposal-prices-920", "btn small")}
            type={"button"}
            id={"boqAdd"}
            data-native-key="proposal-prices-920"
            onClick={(event) => ui.activate("proposal-prices-920", event)}
          >
            {ui.text("proposal-prices-921", "Add line")}
          </button>
          <button
            className={ui.className("proposal-prices-922", "btn small")}
            type={"button"}
            id={"boqPick"}
            data-native-key="proposal-prices-922"
            onClick={(event) => ui.activate("proposal-prices-922", event)}
          >
            {ui.text("proposal-prices-923", "Add from Items master")}
          </button>
          <button
            className={ui.className("proposal-prices-924", "btn small ghost")}
            type={"button"}
            id={"boqReset"}
            data-native-key="proposal-prices-924"
            onClick={(event) => ui.activate("proposal-prices-924", event)}
          >
            {ui.text("proposal-prices-925", "Reset to standard list")}
          </button>
        </div>
        {ui.text("proposal-prices-926", "\n                ")}
        <div
          className={ui.className("proposal-prices-927", "boq-total")}
          id={"boqTotal"}
          data-native-key="proposal-prices-927"
        >
          <span data-native-key="proposal-prices-928">
            {ui.text("proposal-prices-929", "Sub total ₹76,15,298.00 · GST ₹13,69,236.54 · ")}
            <b data-native-key="proposal-prices-930">{ui.text("proposal-prices-931", "Total ₹89,84,534.54")}</b>
            {ui.text("proposal-prices-932", " (₹89.85 lakh)")}
          </span>
        </div>
        {ui.text("proposal-prices-933", "\n              ")}
      </div>
      {ui.text("proposal-prices-934", "\n            ")}
    </fieldset>
  )
}

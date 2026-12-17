import RvBd from "./RvBd"
import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderOption43,
  renderDivItem44,
  renderHeaderCell49,
  renderTableRow50,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-10-2570", "rv")} data-native-key="report-10-2570">
      <div className={ui.className("report-10-2571", "rv-hero")} data-native-key="report-10-2571">
        <button
          type={"button"}
          className={ui.className("report-10-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-10-2572"
          onClick={(event) => ui.activate("report-10-2572", event)}
        >
          {ui.text("report-10-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-10-2574", "rv-hrow")} data-native-key="report-10-2574">
          <div className={ui.className("report-10-2575", "rv-htxt")} data-native-key="report-10-2575">
            <span className={ui.className("report-10-2576", "rv-no")} data-native-key="report-10-2576">
              {ui.text("report-10-2577", "REPORT 10")}
            </span>
            <h2 data-native-key="report-10-2578" onClick={(event) => ui.fold("report-10-2578", event)}>
              {ui.text("report-10-2579", "Purchase orders")}
            </h2>
            <p data-native-key="report-10-2580">
              {ui.text(
                "report-10-2581",
                "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
              )}
            </p>
          </div>
          <div className={ui.className("report-10-2582", "rv-dl")} data-native-key="report-10-2582">
            <button
              type={"button"}
              className={ui.className("report-10-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-10-2583"
              onClick={(event) => ui.activate("report-10-2583", event)}
            >
              {ui.text("report-10-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-10-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-10-2585"
              onClick={(event) => ui.activate("report-10-2585", event)}
            >
              {ui.text("report-10-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-10-2587", "card rv-ctl")} data-native-key="report-10-2587">
        <label data-native-key="report-10-2588">
          {ui.text("report-10-2589", "Period")}
          <select
            className={ui.className("report-10-2590", "select")}
            data-rv={"p"}
            data-native-key="report-10-2590"
            value={ui.value("report-10-2590", "all")}
            onChange={(event) => ui.change("report-10-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-10-2609">
          {ui.text("report-10-2610", "Category")}
          <select
            className={ui.className("report-10-2611", "select")}
            data-rvf={"cat"}
            data-native-key="report-10-2611"
            value={ui.value("report-10-2611", "")}
            onChange={(event) => ui.change("report-10-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-10-2638">
          {ui.text("report-10-2639", "Status")}
          <select
            className={ui.className("report-10-2640", "select")}
            data-rvf={"st"}
            data-native-key="report-10-2640"
            value={ui.value("report-10-2640", "")}
            onChange={(event) => ui.change("report-10-2640", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-10-2655">
          {ui.text("report-10-2656", "Month")}
          <select
            className={ui.className("report-10-2657", "select")}
            data-rvf={"m"}
            data-native-key="report-10-2657"
            value={ui.value("report-10-2657", "")}
            onChange={(event) => ui.change("report-10-2657", event.target.value, event)}
          >
            {data.option43.map((row) => renderOption43[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-10-2672", "btn")}
          data-rv={"reset"}
          data-native-key="report-10-2672"
          onClick={(event) => ui.activate("report-10-2672", event)}
        >
          {ui.text("report-10-2673", "Reset")}
        </button>
        <div className={ui.className("report-10-2674", "rv-scope")} data-native-key="report-10-2674">
          <b data-native-key="report-10-2675">{ui.text("report-10-2676", "POs raised 01-Jul-2026 to 03-Dec-2026")}</b>
          {ui.text("report-10-2677", " · No filters (everything) · 78 of 78 rows")}
          <span className={ui.className("report-10-2678", "rv-hint")} data-native-key="report-10-2678">
            {ui.text("report-10-2679", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-10-2680", "rv-tiles")} data-native-key="report-10-2680">
        {data.divItem44.map((row) => renderDivItem44[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <div
        className={ui.className("report-10-3073", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-10-3073"
      >
        <h4 data-native-key="report-10-3074" onClick={(event) => ui.fold("report-10-3074", event)}>
          {ui.text("report-10-3075", "All rows")}
        </h4>
        <div className={ui.className("report-10-3076", "sub")} data-native-key="report-10-3076">
          {ui.text(
            "report-10-3077",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Vendors › Raise PO to L1 (from the item row menu and the comparison screen)",
          )}
        </div>
        <div className={ui.className("report-10-3078", "rv-tbl")} data-native-key="report-10-3078">
          <table className={ui.className("report-10-3079", "rv-t")} data-native-key="report-10-3079">
            <thead data-native-key="report-10-3080">
              <tr data-native-key="report-10-3081" onClick={(event) => ui.activate("report-10-3081", event)}>
                {data.headerCell49.map((row) => renderHeaderCell49[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-10-3120">
              {ui.rows("report-10-3120", <>{data.tableRow50.map((row) => renderTableRow50[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

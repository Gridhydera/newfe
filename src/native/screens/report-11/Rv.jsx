import RvBd from "./RvBd"
import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderOption43,
  renderDivItem44,
  renderHeaderCell51,
  renderTableRow52,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-11-2570", "rv")} data-native-key="report-11-2570">
      <div className={ui.className("report-11-2571", "rv-hero")} data-native-key="report-11-2571">
        <button
          type={"button"}
          className={ui.className("report-11-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-11-2572"
          onClick={(event) => ui.activate("report-11-2572", event)}
        >
          {ui.text("report-11-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-11-2574", "rv-hrow")} data-native-key="report-11-2574">
          <div className={ui.className("report-11-2575", "rv-htxt")} data-native-key="report-11-2575">
            <span className={ui.className("report-11-2576", "rv-no")} data-native-key="report-11-2576">
              {ui.text("report-11-2577", "REPORT 11")}
            </span>
            <h2 data-native-key="report-11-2578" onClick={(event) => ui.fold("report-11-2578", event)}>
              {ui.text("report-11-2579", "Proposals")}
            </h2>
            <p data-native-key="report-11-2580">
              {ui.text(
                "report-11-2581",
                "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
              )}
            </p>
          </div>
          <div className={ui.className("report-11-2582", "rv-dl")} data-native-key="report-11-2582">
            <button
              type={"button"}
              className={ui.className("report-11-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-11-2583"
              onClick={(event) => ui.activate("report-11-2583", event)}
            >
              {ui.text("report-11-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-11-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-11-2585"
              onClick={(event) => ui.activate("report-11-2585", event)}
            >
              {ui.text("report-11-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-11-2587", "card rv-ctl")} data-native-key="report-11-2587">
        <label data-native-key="report-11-2588">
          {ui.text("report-11-2589", "Period")}
          <select
            className={ui.className("report-11-2590", "select")}
            data-rv={"p"}
            data-native-key="report-11-2590"
            value={ui.value("report-11-2590", "all")}
            onChange={(event) => ui.change("report-11-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-11-2609">
          {ui.text("report-11-2610", "Owner")}
          <select
            className={ui.className("report-11-2611", "select")}
            data-rvf={"owner"}
            data-native-key="report-11-2611"
            value={ui.value("report-11-2611", "")}
            onChange={(event) => ui.change("report-11-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-11-2626">
          {ui.text("report-11-2627", "Status")}
          <select
            className={ui.className("report-11-2628", "select")}
            data-rvf={"st"}
            data-native-key="report-11-2628"
            value={ui.value("report-11-2628", "")}
            onChange={(event) => ui.change("report-11-2628", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-11-2639">
          {ui.text("report-11-2640", "Month")}
          <select
            className={ui.className("report-11-2641", "select")}
            data-rvf={"m"}
            data-native-key="report-11-2641"
            value={ui.value("report-11-2641", "")}
            onChange={(event) => ui.change("report-11-2641", event.target.value, event)}
          >
            {data.option43.map((row) => renderOption43[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-11-2654", "btn")}
          data-rv={"reset"}
          data-native-key="report-11-2654"
          onClick={(event) => ui.activate("report-11-2654", event)}
        >
          {ui.text("report-11-2655", "Reset")}
        </button>
        <div className={ui.className("report-11-2656", "rv-scope")} data-native-key="report-11-2656">
          <b data-native-key="report-11-2657">
            {ui.text("report-11-2658", "Proposals sent 01-Jul-2026 to 03-Dec-2026")}
          </b>
          {ui.text("report-11-2659", " · No filters (everything) · 28 of 28 rows")}
          <span className={ui.className("report-11-2660", "rv-hint")} data-native-key="report-11-2660">
            {ui.text("report-11-2661", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-11-2662", "rv-tiles")} data-native-key="report-11-2662">
        {data.divItem44.map((row) => renderDivItem44[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <div
        className={ui.className("report-11-2995", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-11-2995"
      >
        <h4 data-native-key="report-11-2996" onClick={(event) => ui.fold("report-11-2996", event)}>
          {ui.text("report-11-2997", "All rows")}
        </h4>
        <div className={ui.className("report-11-2998", "sub")} data-native-key="report-11-2998">
          {ui.text(
            "report-11-2999",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Proposal Builder (Generate proposal from the lead page) and Priority parameters › Price basis history",
          )}
        </div>
        <div className={ui.className("report-11-3000", "rv-tbl")} data-native-key="report-11-3000">
          <table className={ui.className("report-11-3001", "rv-t")} data-native-key="report-11-3001">
            <thead data-native-key="report-11-3002">
              <tr data-native-key="report-11-3003" onClick={(event) => ui.activate("report-11-3003", event)}>
                {data.headerCell51.map((row) => renderHeaderCell51[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-11-3042">
              {ui.rows("report-11-3042", <>{data.tableRow52.map((row) => renderTableRow52[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

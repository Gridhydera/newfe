import RvCard from "./RvCard"
import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderDivItem43,
  renderPathItem44,
  renderSpanItem45,
  renderGItem46,
  renderLineItem47,
  renderLineItem48,
  renderHeaderCell49,
  renderTableRow50,
  renderHeaderCell59,
  renderTableRow60,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-8-2570", "rv")} data-native-key="report-8-2570">
      <div className={ui.className("report-8-2571", "rv-hero")} data-native-key="report-8-2571">
        <button
          type={"button"}
          className={ui.className("report-8-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-8-2572"
          onClick={(event) => ui.activate("report-8-2572", event)}
        >
          {ui.text("report-8-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-8-2574", "rv-hrow")} data-native-key="report-8-2574">
          <div className={ui.className("report-8-2575", "rv-htxt")} data-native-key="report-8-2575">
            <span className={ui.className("report-8-2576", "rv-no")} data-native-key="report-8-2576">
              {ui.text("report-8-2577", "REPORT 08")}
            </span>
            <h2 data-native-key="report-8-2578" onClick={(event) => ui.fold("report-8-2578", event)}>
              {ui.text("report-8-2579", "Leave & comp-off")}
            </h2>
            <p data-native-key="report-8-2580">
              {ui.text(
                "report-8-2581",
                "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
              )}
            </p>
          </div>
          <div className={ui.className("report-8-2582", "rv-dl")} data-native-key="report-8-2582">
            <button
              type={"button"}
              className={ui.className("report-8-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-8-2583"
              onClick={(event) => ui.activate("report-8-2583", event)}
            >
              {ui.text("report-8-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-8-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-8-2585"
              onClick={(event) => ui.activate("report-8-2585", event)}
            >
              {ui.text("report-8-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-8-2587", "card rv-ctl")} data-native-key="report-8-2587">
        <label data-native-key="report-8-2588">
          {ui.text("report-8-2589", "Period")}
          <select
            className={ui.className("report-8-2590", "select")}
            data-rv={"p"}
            data-native-key="report-8-2590"
            value={ui.value("report-8-2590", "all")}
            onChange={(event) => ui.change("report-8-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-8-2609">
          {ui.text("report-8-2610", "Member")}
          <select
            className={ui.className("report-8-2611", "select")}
            data-rvf={"p"}
            data-native-key="report-8-2611"
            value={ui.value("report-8-2611", "")}
            onChange={(event) => ui.change("report-8-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-8-2630">
          {ui.text("report-8-2631", "Type")}
          <select
            className={ui.className("report-8-2632", "select")}
            data-rvf={"ty"}
            data-native-key="report-8-2632"
            value={ui.value("report-8-2632", "")}
            onChange={(event) => ui.change("report-8-2632", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-8-2643">
          {ui.text("report-8-2644", "Status")}
          <select
            className={ui.className("report-8-2645", "select")}
            data-rvf={"st"}
            data-native-key="report-8-2645"
            value={ui.value("report-8-2645", "")}
            onChange={(event) => ui.change("report-8-2645", event.target.value, event)}
          >
            <option data-native-key="report-8-2646">{ui.text("report-8-2647", "All")}</option>
            <option data-native-key="report-8-2648">{ui.text("report-8-2649", "Approved")}</option>
            <option data-native-key="report-8-2650">{ui.text("report-8-2651", "Rejected")}</option>
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-8-2652", "btn")}
          data-rv={"reset"}
          data-native-key="report-8-2652"
          onClick={(event) => ui.activate("report-8-2652", event)}
        >
          {ui.text("report-8-2653", "Reset")}
        </button>
        <div className={ui.className("report-8-2654", "rv-scope")} data-native-key="report-8-2654">
          <b data-native-key="report-8-2655">
            {ui.text("report-8-2656", "Leave from 01-Jul-2026 to 03-Dec-2026 · balances as on 03-Dec-2026")}
          </b>
          {ui.text("report-8-2657", " · No filters (everything) · 46 of 46 rows")}
          <span className={ui.className("report-8-2658", "rv-hint")} data-native-key="report-8-2658">
            {ui.text("report-8-2659", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-8-2660", "rv-tiles")} data-native-key="report-8-2660">
        {data.divItem43.map((row) => renderDivItem43[row[0]](ui, row))}
      </div>
      <div className={ui.className("report-8-2691", "rv-bd")} data-native-key="report-8-2691">
        <div
          className={ui.className("report-8-2692", "rv-card")}
          style={{ "--a": "#1B5E3F" }}
          data-native-key="report-8-2692"
        >
          <h4 data-native-key="report-8-2693" onClick={(event) => ui.fold("report-8-2693", event)}>
            {ui.text("report-8-2694", "Days approved by type")}
          </h4>
          <div className={ui.className("report-8-2695", "sub")} data-native-key="report-8-2695">
            {ui.text("report-8-2696", "Total days")}
          </div>
          <svg
            viewBox={"0 0 540 190"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-8-2697"
            onClick={(event) => ui.activate("report-8-2697", event)}
          >
            {data.pathItem44.map((row) => renderPathItem44[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-8-2738", "rv-card")}
          style={{ "--a": "#C08A1E" }}
          data-native-key="report-8-2738"
        >
          <h4 data-native-key="report-8-2739" onClick={(event) => ui.fold("report-8-2739", event)}>
            {ui.text("report-8-2740", "Days by member and type")}
          </h4>
          <div className={ui.className("report-8-2741", "sub")} data-native-key="report-8-2741">
            {ui.text("report-8-2742", "Total days")}
          </div>
          <div className={ui.className("report-8-2743", "rvc-leg")} data-native-key="report-8-2743">
            {data.spanItem45.map((row) => renderSpanItem45[row[0]](ui, row))}
          </div>
          <svg
            viewBox={"0 0 560 212"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-8-2756"
            onClick={(event) => ui.activate("report-8-2756", event)}
          >
            {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-8-2865", "rv-card")}
          style={{ "--a": "#B5462B" }}
          data-native-key="report-8-2865"
        >
          <h4 data-native-key="report-8-2866" onClick={(event) => ui.fold("report-8-2866", event)}>
            {ui.text("report-8-2867", "Leave days per month")}
          </h4>
          <div className={ui.className("report-8-2868", "sub")} data-native-key="report-8-2868">
            {ui.text("report-8-2869", "Total days")}
          </div>
          <svg
            viewBox={"0 0 560 230"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-8-2870"
            onClick={(event) => ui.activate("report-8-2870", event)}
          >
            {data.lineItem47.map((row) => renderLineItem47[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-8-2931", "rv-card")}
          style={{ "--a": "#2F5D8A" }}
          data-native-key="report-8-2931"
        >
          <h4 data-native-key="report-8-2932" onClick={(event) => ui.fold("report-8-2932", event)}>
            {ui.text("report-8-2933", "Requests by status")}
          </h4>
          <div className={ui.className("report-8-2934", "sub")} data-native-key="report-8-2934">
            {ui.text("report-8-2935", "Count of rows")}
          </div>
          <svg
            viewBox={"0 0 560 230"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-8-2936"
            onClick={(event) => ui.activate("report-8-2936", event)}
          >
            {data.lineItem48.map((row) => renderLineItem48[row[0]](ui, row))}
          </svg>
        </div>
      </div>
      <div
        className={ui.className("report-8-2970", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-8-2970"
      >
        <h4 data-native-key="report-8-2971" onClick={(event) => ui.fold("report-8-2971", event)}>
          {ui.text("report-8-2972", "All rows")}
        </h4>
        <div className={ui.className("report-8-2973", "sub")} data-native-key="report-8-2973">
          {ui.text(
            "report-8-2974",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leave › Requests, Leave › Comp-off",
          )}
        </div>
        <div className={ui.className("report-8-2975", "rv-tbl")} data-native-key="report-8-2975">
          <table className={ui.className("report-8-2976", "rv-t")} data-native-key="report-8-2976">
            <thead data-native-key="report-8-2977">
              <tr data-native-key="report-8-2978" onClick={(event) => ui.activate("report-8-2978", event)}>
                {data.headerCell49.map((row) => renderHeaderCell49[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-8-3001">
              {ui.rows("report-8-3001", <>{data.tableRow50.map((row) => renderTableRow50[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <RvCard ui={ui} />
      <div
        className={ui.className("report-8-4324", "rv-card")}
        style={{ "--a": "#6B4E8C" }}
        data-native-key="report-8-4324"
      >
        <h4 data-native-key="report-8-4325" onClick={(event) => ui.fold("report-8-4325", event)}>
          {ui.text("report-8-4326", "Leave balances as on 03-Dec-2026")}
        </h4>
        <div className={ui.className("report-8-4327", "sub")} data-native-key="report-8-4327">
          {ui.text(
            "report-8-4328",
            "Entitlement for 2026. Comp-off balance carries forward with no expiry. · not tied to the period",
          )}
        </div>
        <div className={ui.className("report-8-4329", "rv-tbl")} data-native-key="report-8-4329">
          <table className={ui.className("report-8-4330", "rv-t")} data-native-key="report-8-4330">
            <thead data-native-key="report-8-4331">
              <tr data-native-key="report-8-4332" onClick={(event) => ui.activate("report-8-4332", event)}>
                {data.headerCell59.map((row) => renderHeaderCell59[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-8-4359">
              {ui.rows("report-8-4359", <>{data.tableRow60.map((row) => renderTableRow60[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

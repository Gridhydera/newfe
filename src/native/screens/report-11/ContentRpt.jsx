import RcFilters from "./RcFilters"
import RcGrid from "./RcGrid"
import RcGrid2 from "./RcGrid2"
import RcGridOne from "./RcGridOne"
import RcGrid3 from "./RcGrid3"
import RcGrid4 from "./RcGrid4"
import RcGrid5 from "./RcGrid5"
import RcGridOne2 from "./RcGridOne2"
import Rv from "./Rv"
import { renderDivItem3, renderDivItem7, renderHeaderCell23, renderTableRow24 } from "./rows"
import data from "./data.json"

export default function ContentRpt({ ui }) {
  return (
    <div className={ui.className("report-11-167", "content rpt")} data-native-key="report-11-167">
      {ui.text("report-11-168", "\n  ")}
      <div
        className={ui.className("report-11-169", "card v7lib")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-11-169"
        onClick={(event) => ui.activate("report-11-169", event)}
      >
        <div className={ui.className("report-11-170", "v7libh")} data-native-key="report-11-170">
          <div data-native-key="report-11-171">
            <h3 data-native-key="report-11-172" onClick={(event) => ui.fold("report-11-172", event)}>
              {ui.text("report-11-173", "Report library ")}
              <small data-native-key="report-11-174">
                <span className={ui.className("report-11-175", "v12rn")} data-native-key="report-11-175">
                  {ui.text("report-11-176", "16")}
                </span>
                {ui.text("report-11-177", " reports · open one, pick the period, download Excel or PDF")}
              </small>
            </h3>
            <div
              className={ui.className("report-11-178", "muted")}
              style={{ fontSize: "12px" }}
              data-native-key="report-11-178"
            >
              {ui.text(
                "report-11-179",
                "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
              )}
            </div>
          </div>
          <input
            type={"search"}
            className={ui.className("report-11-180", "v7libq")}
            placeholder={"Find a report…"}
            data-native-key="report-11-180"
            value={ui.value("report-11-180", "")}
            onChange={(event) => ui.change("report-11-180", event.target.value, event)}
          />
        </div>
        <div className={ui.className("report-11-181", "v7libg")} data-native-key="report-11-181">
          {data.divItem3.map((row) => renderDivItem3[row[0]](ui, row))}
        </div>
      </div>
      <RcFilters ui={ui} />
      {ui.text("report-11-439", "\n  ")}
      <div
        className={ui.className("report-11-440", "rc-toast")}
        id={"rptToast"}
        hidden={true}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-11-440"
        onClick={(event) => ui.activate("report-11-440", event)}
      ></div>
      {ui.text("report-11-441", "\n  ")}
      <div
        className={ui.className("report-11-442", "rc-kpis")}
        id={"rkRow"}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-11-442"
        onClick={(event) => ui.activate("report-11-442", event)}
      >
        {data.divItem7.map((row) => renderDivItem7[row[0]](ui, row))}
      </div>
      {ui.text("report-11-520", "\n\n  ")}
      <div
        className={ui.className("report-11-521", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-11-521"
        onClick={(event) => ui.activate("report-11-521", event)}
      >
        <h3
          className={ui.className("report-11-522", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-11-522"
          onClick={(event) => ui.fold("report-11-522", event)}
        >
          {ui.text("report-11-523", "Sales pipeline")}
          <button
            type={"button"}
            className={ui.className("report-11-524", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-11-524"
            onClick={(event) => ui.activate("report-11-524", event)}
          ></button>
        </h3>
        <span data-native-key="report-11-525">
          {ui.text("report-11-526", "From new lead to won — the Leads module")}
        </span>
      </div>
      {ui.text("report-11-527", "\n  ")}
      <RcGrid ui={ui} />
      {ui.text("report-11-765", "\n\n  ")}
      <div
        className={ui.className("report-11-766", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-11-766"
        onClick={(event) => ui.activate("report-11-766", event)}
      >
        <h3
          className={ui.className("report-11-767", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-11-767"
          onClick={(event) => ui.fold("report-11-767", event)}
        >
          {ui.text("report-11-768", "Where the leads come from")}
          <button
            type={"button"}
            className={ui.className("report-11-769", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-11-769"
            onClick={(event) => ui.activate("report-11-769", event)}
          ></button>
        </h3>
        <span data-native-key="report-11-770">{ui.text("report-11-771", "Fuel, plant type and source")}</span>
      </div>
      {ui.text("report-11-772", "\n  ")}
      <RcGrid2 ui={ui} />
      {ui.text("report-11-1031", "\n  ")}
      <RcGridOne ui={ui} />
      {ui.text("report-11-1143", "\n\n  ")}
      <div
        className={ui.className("report-11-1144", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-11-1144"
        onClick={(event) => ui.activate("report-11-1144", event)}
      >
        <h3
          className={ui.className("report-11-1145", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-11-1145"
          onClick={(event) => ui.fold("report-11-1145", event)}
        >
          {ui.text("report-11-1146", "Savings & impact")}
          <button
            type={"button"}
            className={ui.className("report-11-1147", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-11-1147"
            onClick={(event) => ui.activate("report-11-1147", event)}
          ></button>
        </h3>
        <span data-native-key="report-11-1148">
          {ui.text("report-11-1149", "What the pipeline is worth to the customer")}
        </span>
      </div>
      {ui.text("report-11-1150", "\n  ")}
      <RcGrid3 ui={ui} />
      <div
        className={ui.className("report-11-1361", "card v7pbr")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-11-1361"
        onClick={(event) => ui.activate("report-11-1361", event)}
      >
        <div
          className={ui.className("report-11-1362", "rc-h")}
          data-native-key="report-11-1362"
          onClick={(event) => ui.fold("report-11-1362", event)}
        >
          <div data-native-key="report-11-1363">
            <h4 data-native-key="report-11-1364" onClick={(event) => ui.fold("report-11-1364", event)}>
              {ui.text("report-11-1365", "Price basis used by these reports")}
              <span className={ui.className("report-11-1366", "mk")} data-native-key="report-11-1366">
                {ui.text("report-11-1367", "5")}
              </span>
            </h4>
            <div className={ui.className("report-11-1368", "sub")} data-native-key="report-11-1368">
              {ui.text(
                "report-11-1369",
                "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
              )}
            </div>
          </div>
          <div className={ui.className("report-11-1370", "rc-tools")} data-native-key="report-11-1370">
            <button
              type={"button"}
              className={ui.className("report-11-1371", "v7pbgo")}
              data-native-key="report-11-1371"
              onClick={(event) => ui.activate("report-11-1371", event)}
            >
              {ui.text("report-11-1372", "Open price history")}
            </button>
          </div>
        </div>
        <div className={ui.className("report-11-1373", "tablewrap")} data-native-key="report-11-1373">
          <table className={ui.className("report-11-1374", "v7pbt")} data-native-key="report-11-1374">
            <thead data-native-key="report-11-1375">
              <tr data-native-key="report-11-1376" onClick={(event) => ui.activate("report-11-1376", event)}>
                {data.headerCell23.map((row) => renderHeaderCell23[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-11-1390">
              {ui.rows("report-11-1390", <>{data.tableRow24.map((row) => renderTableRow24[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      {ui.text("report-11-1491", "\n\n  ")}
      <div
        className={ui.className("report-11-1492", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-11-1492"
        onClick={(event) => ui.activate("report-11-1492", event)}
      >
        <h3
          className={ui.className("report-11-1493", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-11-1493"
          onClick={(event) => ui.fold("report-11-1493", event)}
        >
          {ui.text("report-11-1494", "Field activity")}
          <button
            type={"button"}
            className={ui.className("report-11-1495", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-11-1495"
            onClick={(event) => ui.activate("report-11-1495", event)}
          ></button>
        </h3>
        <span data-native-key="report-11-1496">
          {ui.text("report-11-1497", "Site visits from check-in / check-out")}
        </span>
      </div>
      {ui.text("report-11-1498", "\n  ")}
      <RcGrid4 ui={ui} />
      {ui.text("report-11-2178", "\n\n  ")}
      <div
        className={ui.className("report-11-2179", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-11-2179"
        onClick={(event) => ui.activate("report-11-2179", event)}
      >
        <h3
          className={ui.className("report-11-2180", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-11-2180"
          onClick={(event) => ui.fold("report-11-2180", event)}
        >
          {ui.text("report-11-2181", "Vendors & procurement")}
          <button
            type={"button"}
            className={ui.className("report-11-2182", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-11-2182"
            onClick={(event) => ui.activate("report-11-2182", event)}
          ></button>
        </h3>
        <span data-native-key="report-11-2183">{ui.text("report-11-2184", "The Vendors module")}</span>
      </div>
      {ui.text("report-11-2185", "\n  ")}
      <RcGrid5 ui={ui} />
      {ui.text("report-11-2397", "\n  ")}
      <RcGridOne2 ui={ui} />
      {ui.text("report-11-2569", "\n")}
      <Rv ui={ui} />
    </div>
  )
}

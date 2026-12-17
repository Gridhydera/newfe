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
    <div className={ui.className("report-17-167", "content rpt")} data-native-key="report-17-167">
      {ui.text("report-17-168", "\n  ")}
      <div
        className={ui.className("report-17-169", "card v7lib")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-17-169"
        onClick={(event) => ui.activate("report-17-169", event)}
      >
        <div className={ui.className("report-17-170", "v7libh")} data-native-key="report-17-170">
          <div data-native-key="report-17-171">
            <h3 data-native-key="report-17-172" onClick={(event) => ui.fold("report-17-172", event)}>
              {ui.text("report-17-173", "Report library ")}
              <small data-native-key="report-17-174">
                <span className={ui.className("report-17-175", "v12rn")} data-native-key="report-17-175">
                  {ui.text("report-17-176", "16")}
                </span>
                {ui.text("report-17-177", " reports · open one, pick the period, download Excel or PDF")}
              </small>
            </h3>
            <div
              className={ui.className("report-17-178", "muted")}
              style={{ fontSize: "12px" }}
              data-native-key="report-17-178"
            >
              {ui.text(
                "report-17-179",
                "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
              )}
            </div>
          </div>
          <input
            type={"search"}
            className={ui.className("report-17-180", "v7libq")}
            placeholder={"Find a report…"}
            data-native-key="report-17-180"
            value={ui.value("report-17-180", "")}
            onChange={(event) => ui.change("report-17-180", event.target.value, event)}
          />
        </div>
        <div className={ui.className("report-17-181", "v7libg")} data-native-key="report-17-181">
          {data.divItem3.map((row) => renderDivItem3[row[0]](ui, row))}
        </div>
      </div>
      <RcFilters ui={ui} />
      {ui.text("report-17-439", "\n  ")}
      <div
        className={ui.className("report-17-440", "rc-toast")}
        id={"rptToast"}
        hidden={true}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-17-440"
        onClick={(event) => ui.activate("report-17-440", event)}
      ></div>
      {ui.text("report-17-441", "\n  ")}
      <div
        className={ui.className("report-17-442", "rc-kpis")}
        id={"rkRow"}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-17-442"
        onClick={(event) => ui.activate("report-17-442", event)}
      >
        {data.divItem7.map((row) => renderDivItem7[row[0]](ui, row))}
      </div>
      {ui.text("report-17-520", "\n\n  ")}
      <div
        className={ui.className("report-17-521", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-17-521"
        onClick={(event) => ui.activate("report-17-521", event)}
      >
        <h3
          className={ui.className("report-17-522", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-17-522"
          onClick={(event) => ui.fold("report-17-522", event)}
        >
          {ui.text("report-17-523", "Sales pipeline")}
          <button
            type={"button"}
            className={ui.className("report-17-524", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-17-524"
            onClick={(event) => ui.activate("report-17-524", event)}
          ></button>
        </h3>
        <span data-native-key="report-17-525">
          {ui.text("report-17-526", "From new lead to won — the Leads module")}
        </span>
      </div>
      {ui.text("report-17-527", "\n  ")}
      <RcGrid ui={ui} />
      {ui.text("report-17-765", "\n\n  ")}
      <div
        className={ui.className("report-17-766", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-17-766"
        onClick={(event) => ui.activate("report-17-766", event)}
      >
        <h3
          className={ui.className("report-17-767", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-17-767"
          onClick={(event) => ui.fold("report-17-767", event)}
        >
          {ui.text("report-17-768", "Where the leads come from")}
          <button
            type={"button"}
            className={ui.className("report-17-769", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-17-769"
            onClick={(event) => ui.activate("report-17-769", event)}
          ></button>
        </h3>
        <span data-native-key="report-17-770">{ui.text("report-17-771", "Fuel, plant type and source")}</span>
      </div>
      {ui.text("report-17-772", "\n  ")}
      <RcGrid2 ui={ui} />
      {ui.text("report-17-1031", "\n  ")}
      <RcGridOne ui={ui} />
      {ui.text("report-17-1143", "\n\n  ")}
      <div
        className={ui.className("report-17-1144", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-17-1144"
        onClick={(event) => ui.activate("report-17-1144", event)}
      >
        <h3
          className={ui.className("report-17-1145", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-17-1145"
          onClick={(event) => ui.fold("report-17-1145", event)}
        >
          {ui.text("report-17-1146", "Savings & impact")}
          <button
            type={"button"}
            className={ui.className("report-17-1147", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-17-1147"
            onClick={(event) => ui.activate("report-17-1147", event)}
          ></button>
        </h3>
        <span data-native-key="report-17-1148">
          {ui.text("report-17-1149", "What the pipeline is worth to the customer")}
        </span>
      </div>
      {ui.text("report-17-1150", "\n  ")}
      <RcGrid3 ui={ui} />
      <div
        className={ui.className("report-17-1361", "card v7pbr")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-17-1361"
        onClick={(event) => ui.activate("report-17-1361", event)}
      >
        <div
          className={ui.className("report-17-1362", "rc-h")}
          data-native-key="report-17-1362"
          onClick={(event) => ui.fold("report-17-1362", event)}
        >
          <div data-native-key="report-17-1363">
            <h4 data-native-key="report-17-1364" onClick={(event) => ui.fold("report-17-1364", event)}>
              {ui.text("report-17-1365", "Price basis used by these reports")}
              <span className={ui.className("report-17-1366", "mk")} data-native-key="report-17-1366">
                {ui.text("report-17-1367", "5")}
              </span>
            </h4>
            <div className={ui.className("report-17-1368", "sub")} data-native-key="report-17-1368">
              {ui.text(
                "report-17-1369",
                "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
              )}
            </div>
          </div>
          <div className={ui.className("report-17-1370", "rc-tools")} data-native-key="report-17-1370">
            <button
              type={"button"}
              className={ui.className("report-17-1371", "v7pbgo")}
              data-native-key="report-17-1371"
              onClick={(event) => ui.activate("report-17-1371", event)}
            >
              {ui.text("report-17-1372", "Open price history")}
            </button>
          </div>
        </div>
        <div className={ui.className("report-17-1373", "tablewrap")} data-native-key="report-17-1373">
          <table className={ui.className("report-17-1374", "v7pbt")} data-native-key="report-17-1374">
            <thead data-native-key="report-17-1375">
              <tr data-native-key="report-17-1376" onClick={(event) => ui.activate("report-17-1376", event)}>
                {data.headerCell23.map((row) => renderHeaderCell23[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-17-1390">
              {ui.rows("report-17-1390", <>{data.tableRow24.map((row) => renderTableRow24[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      {ui.text("report-17-1491", "\n\n  ")}
      <div
        className={ui.className("report-17-1492", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-17-1492"
        onClick={(event) => ui.activate("report-17-1492", event)}
      >
        <h3
          className={ui.className("report-17-1493", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-17-1493"
          onClick={(event) => ui.fold("report-17-1493", event)}
        >
          {ui.text("report-17-1494", "Field activity")}
          <button
            type={"button"}
            className={ui.className("report-17-1495", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-17-1495"
            onClick={(event) => ui.activate("report-17-1495", event)}
          ></button>
        </h3>
        <span data-native-key="report-17-1496">
          {ui.text("report-17-1497", "Site visits from check-in / check-out")}
        </span>
      </div>
      {ui.text("report-17-1498", "\n  ")}
      <RcGrid4 ui={ui} />
      {ui.text("report-17-2178", "\n\n  ")}
      <div
        className={ui.className("report-17-2179", "rc-sec v11box")}
        data-rvd={""}
        style={{ display: "none" }}
        data-native-key="report-17-2179"
        onClick={(event) => ui.activate("report-17-2179", event)}
      >
        <h3
          className={ui.className("report-17-2180", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="report-17-2180"
          onClick={(event) => ui.fold("report-17-2180", event)}
        >
          {ui.text("report-17-2181", "Vendors & procurement")}
          <button
            type={"button"}
            className={ui.className("report-17-2182", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="report-17-2182"
            onClick={(event) => ui.activate("report-17-2182", event)}
          ></button>
        </h3>
        <span data-native-key="report-17-2183">{ui.text("report-17-2184", "The Vendors module")}</span>
      </div>
      {ui.text("report-17-2185", "\n  ")}
      <RcGrid5 ui={ui} />
      {ui.text("report-17-2397", "\n  ")}
      <RcGridOne2 ui={ui} />
      {ui.text("report-17-2569", "\n")}
      <Rv ui={ui} />
    </div>
  )
}

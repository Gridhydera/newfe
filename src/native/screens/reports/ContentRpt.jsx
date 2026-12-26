import RcFilters from "./RcFilters"
import RcGrid from "./RcGrid"
import RcGrid2 from "./RcGrid2"
import RcGridOne from "./RcGridOne"
import RcGrid3 from "./RcGrid3"
import RcGrid4 from "./RcGrid4"
import RcGrid5 from "./RcGrid5"
import RcGridOne2 from "./RcGridOne2"
import ReportViewerModal from "../../../components/ReportViewerModal"
import { renderDivItem3, renderDivItem7, renderHeaderCell23, renderTableRow24 } from "./rows"
import data from "./data.json"

export default function ContentRpt({ ui }) {
  if (ui.reportViewer?.open) {
    return (
      <div className={ui.className("reports-170", "content rpt")} data-native-key="reports-170">
        <ReportViewerModal
          state={ui.reportViewer}
          onClose={ui.closeReportViewer}
          onChangePeriod={ui.changeReportViewerPeriod}
          onChangeFilter={ui.changeReportViewerFilter}
          onResetFilters={ui.resetReportViewerFilters}
          onExport={ui.exportReportViewer}
          onClearCriterion={ui.clearReportCriterion}
        />
      </div>
    )
  }

  return (
    <div className={ui.className("reports-170", "content rpt")} data-native-key="reports-170">
      {ui.text("reports-171", "\n  ")}
      <div className={ui.className("reports-172", "card v7lib")} data-native-key="reports-172">
        <div className={ui.className("reports-173", "v7libh")} data-native-key="reports-173">
          <div data-native-key="reports-174">
            <h3 data-native-key="reports-175" onClick={(event) => ui.fold("reports-175", event)}>
              {ui.text("reports-176", "Report library ")}
              <small data-native-key="reports-177">
                <span className={ui.className("reports-178", "v12rn")} data-native-key="reports-178">
                  {ui.text("reports-179", "16")}
                </span>
                {ui.text("reports-180", " reports · open one, pick the period, download Excel or PDF")}
              </small>
            </h3>
            <div
              className={ui.className("reports-181", "muted")}
              style={{ fontSize: "12px" }}
              data-native-key="reports-181"
            >
              {ui.text(
                "reports-182",
                "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
              )}
            </div>
          </div>
          <input
            type={"search"}
            className={ui.className("reports-183", "v7libq")}
            placeholder={"Find a report…"}
            data-native-key="reports-183"
            value={ui.value("reports-183", "")}
            onChange={(event) => ui.change("reports-183", event.target.value, event)}
          />
        </div>
        <div className={ui.className("reports-184", "v7libg")} data-native-key="reports-184">
          {Array.isArray(ui.reportsCatalog) && ui.reportsCatalog.length > 0
            ? ui.reportsCatalog
                .filter((r) => {
                  const q = String(ui.value("reports-183", "") || "").trim().toLowerCase()
                  if (!q) return true
                  return `${r.id} ${r.name} ${r.description}`.toLowerCase().includes(q)
                })
                .map((r) => (
                  <div
                    key={r.id}
                    className="v7libi"
                    role="button"
                    tabIndex={0}
                    onClick={() => ui.openReportViewer && ui.openReportViewer(r.id, r.name)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        ui.openReportViewer && ui.openReportViewer(r.id, r.name)
                      }
                    }}
                  >
                    <div className="n">{String(r.id).padStart(2, "0")}</div>
                    <div className="b">
                      <b>{r.name}</b>
                      <small>{r.description}</small>
                      <span className="rv-open">Open report ›</span>
                    </div>
                  </div>
                ))
            : data.divItem3.map((row) => renderDivItem3[row[0]](ui, row))}
        </div>
      </div>
      <RcFilters ui={ui} />
      {ui.text("reports-442", "\n  ")}
      <div
        className={ui.className("reports-443", "rc-toast")}
        id={"rptToast"}
        hidden={true}
        data-native-key="reports-443"
      ></div>
      {ui.text("reports-444", "\n  ")}
      <div className={ui.className("reports-445", "rc-kpis")} id={"rkRow"} data-native-key="reports-445">
        {data.divItem7.map((row) => renderDivItem7[row[0]](ui, row))}
      </div>
      {ui.text("reports-523", "\n\n  ")}
      <div className={ui.className("reports-524", "rc-sec v11box")} data-native-key="reports-524">
        <h3
          className={ui.className("reports-525", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="reports-525"
          onClick={(event) => ui.fold("reports-525", event)}
        >
          {ui.text("reports-526", "Sales pipeline")}
          <button
            type={"button"}
            className={ui.className("reports-527", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="reports-527"
            onClick={(event) => ui.activate("reports-527", event)}
          ></button>
        </h3>
        <span data-native-key="reports-528">{ui.text("reports-529", "From new lead to won — the Leads module")}</span>
      </div>
      {ui.text("reports-530", "\n  ")}
      <RcGrid ui={ui} />
      {ui.text("reports-768", "\n\n  ")}
      <div className={ui.className("reports-769", "rc-sec v11box")} data-native-key="reports-769">
        <h3
          className={ui.className("reports-770", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="reports-770"
          onClick={(event) => ui.fold("reports-770", event)}
        >
          {ui.text("reports-771", "Where the leads come from")}
          <button
            type={"button"}
            className={ui.className("reports-772", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="reports-772"
            onClick={(event) => ui.activate("reports-772", event)}
          ></button>
        </h3>
        <span data-native-key="reports-773">{ui.text("reports-774", "Fuel, plant type and source")}</span>
      </div>
      {ui.text("reports-775", "\n  ")}
      <RcGrid2 ui={ui} />
      {ui.text("reports-1034", "\n  ")}
      <RcGridOne ui={ui} />
      {ui.text("reports-1146", "\n\n  ")}
      <div className={ui.className("reports-1147", "rc-sec v11box")} data-native-key="reports-1147">
        <h3
          className={ui.className("reports-1148", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="reports-1148"
          onClick={(event) => ui.fold("reports-1148", event)}
        >
          {ui.text("reports-1149", "Savings & impact")}
          <button
            type={"button"}
            className={ui.className("reports-1150", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="reports-1150"
            onClick={(event) => ui.activate("reports-1150", event)}
          ></button>
        </h3>
        <span data-native-key="reports-1151">
          {ui.text("reports-1152", "What the pipeline is worth to the customer")}
        </span>
      </div>
      {ui.text("reports-1153", "\n  ")}
      <RcGrid3 ui={ui} />
      <div className={ui.className("reports-1364", "card v7pbr")} data-native-key="reports-1364">
        <div
          className={ui.className("reports-1365", "rc-h")}
          data-native-key="reports-1365"
          onClick={(event) => ui.fold("reports-1365", event)}
        >
          <div data-native-key="reports-1366">
            <h4 data-native-key="reports-1367" onClick={(event) => ui.fold("reports-1367", event)}>
              {ui.text("reports-1368", "Price basis used by these reports")}
              <span className={ui.className("reports-1369", "mk")} data-native-key="reports-1369">
                {ui.text("reports-1370", "5")}
              </span>
            </h4>
            <div className={ui.className("reports-1371", "sub")} data-native-key="reports-1371">
              {ui.text(
                "reports-1372",
                "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
              )}
            </div>
          </div>
          <div className={ui.className("reports-1373", "rc-tools")} data-native-key="reports-1373">
            <button
              type={"button"}
              className={ui.className("reports-1374", "v7pbgo")}
              data-native-key="reports-1374"
              onClick={(event) => ui.activate("reports-1374", event)}
            >
              {ui.text("reports-1375", "Open price history")}
            </button>
          </div>
        </div>
        <div className={ui.className("reports-1376", "tablewrap")} data-native-key="reports-1376">
          <table className={ui.className("reports-1377", "v7pbt")} data-native-key="reports-1377">
            <thead data-native-key="reports-1378">
              <tr data-native-key="reports-1379" onClick={(event) => ui.activate("reports-1379", event)}>
                {data.headerCell23.map((row) => renderHeaderCell23[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="reports-1393">
              {ui.reportsLive?.analytics ? (
                ui.reportsLive.analytics.priceBases.length > 0 ? (
                  ui.reportsLive.analytics.priceBases.map((pb, idx) => (
                    <tr key={pb.id || idx}>
                      <td>{pb.m || pb.eff || "—"}</td>
                      <td className="num">{pb.lpg != null ? `₹${Number(pb.lpg).toFixed(2)}` : "—"}</td>
                      <td className="num">{pb.FO != null ? `₹${Number(pb.FO).toFixed(2)}` : "—"}</td>
                      <td className="num">{pb.LDO != null ? `₹${Number(pb.LDO).toFixed(2)}` : "—"}</td>
                      <td className="num">{pb.HSD != null ? `₹${Number(pb.HSD).toFixed(2)}` : "—"}</td>
                      <td>{pb.kind || "Monthly"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center", color: "#6E7470", padding: "14px" }}>
                      No price-basis records found. Configure Priority parameters to add price bases.
                    </td>
                  </tr>
                )
              ) : (
                ui.rows("reports-1393", <>{data.tableRow24.map((row) => renderTableRow24[row[0]](ui, row))}</>)
              )}
            </tbody>
          </table>
        </div>
      </div>
      {ui.text("reports-1494", "\n\n  ")}
      <div className={ui.className("reports-1495", "rc-sec v11box")} data-native-key="reports-1495">
        <h3
          className={ui.className("reports-1496", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="reports-1496"
          onClick={(event) => ui.fold("reports-1496", event)}
        >
          {ui.text("reports-1497", "Field activity")}
          <button
            type={"button"}
            className={ui.className("reports-1498", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="reports-1498"
            onClick={(event) => ui.activate("reports-1498", event)}
          ></button>
        </h3>
        <span data-native-key="reports-1499">{ui.text("reports-1500", "Site visits from check-in / check-out")}</span>
      </div>
      {ui.text("reports-1501", "\n  ")}
      <RcGrid4 ui={ui} />
      {ui.text("reports-2181", "\n\n  ")}
      <div className={ui.className("reports-2182", "rc-sec v11box")} data-native-key="reports-2182">
        <h3
          className={ui.className("reports-2183", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="reports-2183"
          onClick={(event) => ui.fold("reports-2183", event)}
        >
          {ui.text("reports-2184", "Vendors & procurement")}
          <button
            type={"button"}
            className={ui.className("reports-2185", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="reports-2185"
            onClick={(event) => ui.activate("reports-2185", event)}
          ></button>
        </h3>
        <span data-native-key="reports-2186">{ui.text("reports-2187", "The Vendors module")}</span>
      </div>
      {ui.text("reports-2188", "\n  ")}
      <RcGrid5 ui={ui} />
      {ui.text("reports-2400", "\n  ")}
      <RcGridOne2 ui={ui} />
      {ui.text("reports-2572", "\n")}
      <div className={ui.className("reports-2573", "rv")} hidden={true} data-native-key="reports-2573"></div>
    </div>
  )
}

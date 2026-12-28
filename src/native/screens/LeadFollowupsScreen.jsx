import Side from "./lead-followups/Side"
import Main from "./lead-followups/Main"
import { renderDivItem1, renderButtonItem2, renderTableRow3 } from "./lead-followups/rows"
import data from "./lead-followups/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadFollowupsScreen({ ui, shell = false }) {
  if (shell)
    return (
      <div className={ui.className("lead-followups-166", "wrap")} id={"view"} data-native-key="lead-followups-166">
        {!ui.workspaceContentOnly && (<div className={ui.className("lead-followups-167", "hd")} data-native-key="lead-followups-167">
          <div data-native-key="lead-followups-168">
            <h1 data-native-key="lead-followups-169">
              {ui.heading("lead-followups-170", "Leads ")}
              <em data-native-key="lead-followups-171">{ui.text("lead-followups-172", "follow-ups.")}</em>
            </h1>
            <div className={ui.className("lead-followups-173", "sub")} data-native-key="lead-followups-173">
              {ui.text(
                "lead-followups-174",
                "Send a reminder for any lead and discuss it in the comment thread. Admins and managers can remind any owner.",
              )}
            </div>
          </div>
          <div className={ui.className("lead-followups-175", "r")} data-native-key="lead-followups-175">
            <button
              className={ui.className("lead-followups-176", "btn")}
              id={"lnew"}
              type={"button"}
              data-native-key="lead-followups-176"
              onClick={(event) => ui.activate("lead-followups-176", event)}
            >
              <svg
                width={"14"}
                height={"14"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="lead-followups-177"
              >
                <path d={"M12 5v14M5 12h14"} data-native-key="lead-followups-178"></path>
              </svg>
              {ui.text("lead-followups-179", "New lead")}
            </button>
          </div>
        </div>)}
        <div className={ui.className("lead-followups-180", "kpis dk")} data-native-key="lead-followups-180">
          {data.divItem1.map((row) => renderDivItem1[row[0]](ui, row))}
        </div>
        <div className={ui.className("lead-followups-209", "fbar")} data-native-key="lead-followups-209">
          <div className={ui.className("lead-followups-210", "fl")} data-native-key="lead-followups-210">
            <label data-native-key="lead-followups-211">{ui.text("lead-followups-212", "Search")}</label>
            <label
              className={ui.className("lead-followups-213", "pill")}
              style={{ padding: "6px 12px" }}
              data-native-key="lead-followups-213"
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="lead-followups-214"
              >
                <circle cx={"11"} cy={"11"} r={"7"} data-native-key="lead-followups-215"></circle>
                <path d={"m20 20-3.5-3.5"} data-native-key="lead-followups-216"></path>
              </svg>
              <input
                id={"lq"}
                placeholder={"Lead or area"}
                style={{ width: "150px" }}
                data-native-key="lead-followups-217"
                value={ui.value("lead-followups-217", "")}
                onChange={(event) => ui.change("lead-followups-217", event.target.value, event)}
              />
            </label>
          </div>
          <div className={ui.className("lead-followups-218", "fl")} data-native-key="lead-followups-218">
            <label data-native-key="lead-followups-219">{ui.text("lead-followups-220", "Owner")}</label>
            <select
              className={ui.className("lead-followups-221", "sel")}
              id={"lown"}
              data-native-key="lead-followups-221"
              value={ui.value("lead-followups-221", "All owners")}
              onChange={(event) => ui.change("lead-followups-221", event.target.value, event)}
            >
              <option data-native-key="lead-followups-222">{ui.text("lead-followups-223", "All owners")}</option>
              {ui.followUpOwners().map((owner) => (
                <option key={owner} value={owner}>
                  {owner}
                </option>
              ))}
            </select>
          </div>
          <div className={ui.className("lead-followups-243", "fl")} data-native-key="lead-followups-243">
            <label data-native-key="lead-followups-244">{ui.text("lead-followups-245", "Stage")}</label>
            <select
              className={ui.className("lead-followups-246", "sel")}
              id={"lst"}
              data-native-key="lead-followups-246"
              value={ui.value("lead-followups-246", "All stages")}
              onChange={(event) => ui.change("lead-followups-246", event.target.value, event)}
            >
              <option data-native-key="lead-followups-247">{ui.text("lead-followups-248", "All stages")}</option>
              {ui.followUpStages().map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>
          <div className={ui.className("lead-followups-267", "fl")} data-native-key="lead-followups-267">
            <label data-native-key="lead-followups-268">{ui.text("lead-followups-269", "Next follow-up")}</label>
            <div className={ui.className("lead-followups-270", "grp")} data-native-key="lead-followups-270">
              {data.buttonItem2.map((row) => renderButtonItem2[row[0]](ui, row))}
            </div>
          </div>
        </div>
        <div className={ui.className("lead-followups-279", "tw fu-table-wrap")} data-native-key="lead-followups-279">
          <table className={ui.className("lead-followups-280", "at")} data-native-key="lead-followups-280">
            <thead>
              {renderTableRow3[0](ui, data.tableRow3[0])}
            </thead>
            <tbody data-native-key="lead-followups-281">
              {ui.rows("lead-followups-281", <>{data.tableRow3.slice(1).map((row) => renderTableRow3[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
    )
  return (
    <div className="native-document native-shared" data-native-screen="lead-followups">
      <Side ui={ui} />
      {ui.text("lead-followups-137", "\n")}
      <Main ui={ui} />
      {ui.text("lead-followups-1645", "\n")}
      <div
        className={ui.className("lead-followups-1646", "toast")}
        id={"toast"}
        data-native-key="lead-followups-1646"
      ></div>
      {ui.text("lead-followups-1647", "\n\n\n\n")}
    </div>
  )
}

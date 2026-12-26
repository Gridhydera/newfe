import AppSide from "./lead-detail/AppSide"
import Quick from "./lead-detail/Quick"
import V11box from "./lead-detail/V11box"
import Stack from "./lead-detail/Stack"
import { renderDivItem3, renderDtItem4, renderDtItem5, renderDivItem11 } from "./lead-detail/rows"
import data from "./lead-detail/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadDetailScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="lead-detail">
      <section
        className={ui.className("lead-detail-1", "mockup-section active")}
        id={"lead-detail"}
        data-native-key="lead-detail-1"
      >
        {ui.text("lead-detail-2", "\n  \n  ")}
        <div className={ui.className("lead-detail-3", "app-shell")} data-native-key="lead-detail-3">
          <AppSide ui={ui} />
          <div className={ui.className("lead-detail-147", "app-main")} data-native-key="lead-detail-147">
            <div className={ui.className("lead-detail-148", "topbar")} data-native-key="lead-detail-148">
              <div data-native-key="lead-detail-149">
                <div className={ui.className("lead-detail-150", "crumb")} data-native-key="lead-detail-150">
                  <a
                    href={"#today"}
                    className={ui.className("lead-detail-151", "v7cl")}
                    data-native-key="lead-detail-151"
                    onClick={(event) => ui.activate("lead-detail-151", event)}
                  >
                    {ui.text("lead-detail-152", "Workspace")}
                  </a>
                  {ui.text("lead-detail-153", " ")}
                  <i className={ui.className("lead-detail-154", "v7cs")} data-native-key="lead-detail-154">
                    {ui.text("lead-detail-155", "›")}
                  </i>
                  {ui.text("lead-detail-156", " ")}
                  <a
                    href={"#leads"}
                    className={ui.className("lead-detail-157", "v7cl")}
                    data-native-key="lead-detail-157"
                    onClick={(event) => ui.activate("lead-detail-157", event)}
                  >
                    {ui.text("lead-detail-158", "Leads")}
                  </a>
                  {ui.text("lead-detail-159", " ")}
                  <i className={ui.className("lead-detail-160", "v7cs")} data-native-key="lead-detail-160">
                    {ui.text("lead-detail-161", "›")}
                  </i>
                  {ui.text("lead-detail-162", " ")}
                  <b data-native-key="lead-detail-163">{ui.text("lead-detail-164", "L-0421")}</b>
                </div>
                <h1 data-native-key="lead-detail-165">
                  {ui.heading("lead-detail-166", "SLMI Infra Projects Pvt Ltd")}
                </h1>
              </div>
              <span className={ui.className("lead-detail-167", "v6stgw")} data-native-key="lead-detail-167">
                <span
                  className={ui.className("lead-detail-168", "pill stage v6stg v4menu-b")}
                  style={{ marginLeft: "12px" }}
                  role={"button"}
                  tabIndex={"0"}
                  aria-haspopup={"menu"}
                  title={"Change the stage — the follow-up date and task follow"}
                  data-native-key="lead-detail-168"
                  onClick={(event) => ui.activate("lead-detail-168", event)}
                >
                  {ui.text("lead-detail-169", "Proposal Sent ▾")}
                </span>
              </span>
              <span className={ui.className("lead-detail-170", "pill hot")} data-native-key="lead-detail-170">
                {ui.text("lead-detail-171", "High · 85")}
              </span>
              <span
                className={ui.className("lead-detail-172", "pill v7ci")}
                role={"button"}
                tabIndex={"0"}
                title={"Site check-ins on this lead — open the visits"}
                data-native-key="lead-detail-172"
                onClick={(event) => ui.activate("lead-detail-172", event)}
              >
                {ui.text("lead-detail-173", "📍 0 check-ins")}
              </span>
              <div
                className={ui.className("lead-detail-174", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="lead-detail-174"
                onClick={(event) => ui.activate("lead-detail-174", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="lead-detail-175"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="lead-detail-176"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="lead-detail-177"></path>
                </svg>
                {ui.text("lead-detail-178", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="lead-detail-179">{ui.text("lead-detail-180", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("lead-detail-181", "\n")}
            <div className={ui.className("lead-detail-182", "content")} data-native-key="lead-detail-182">
              {ui.text("lead-detail-183", "\n  ")}
              <div className={ui.className("lead-detail-184", "stepper")} style={{ position: "relative" }} data-native-key="lead-detail-184">
                {ui.leadStageSteps().map((stage) => (
                  <div
                    key={stage.id}
                    className={`step ${stage.state}`.trim()}
                    title={`Move the lead to ${stage.name}`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={stage.state === "cur"}
                    onClick={() => ui.changeLeadStage(stage.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault()
                        ui.changeLeadStage(stage.id)
                      }
                    }}
                  >
                    {stage.name}
                    <span className="d">{stage.marker}</span>
                  </div>
                ))}
                {ui.leadClosedStages?.().length > 0 && (
                  <div style={{ position: "relative", display: "flex", alignItems: "stretch" }} onClick={(event) => event.stopPropagation()}>
                    <button
                      type="button"
                      className={`step${ui.leadClosedStages().some((s) => s.state === "cur") ? " cur" : ""}`}
                      style={{ flex: "0 0 auto", minWidth: "46px", padding: "8px 12px", cursor: "pointer", border: 0, background: "transparent" }}
                      title="Won / Lost / On Hold"
                      aria-haspopup="menu"
                      aria-expanded={Boolean(ui.stageOverflowOpen)}
                      onClick={() => ui.toggleStageOverflow?.()}
                    >
                      {ui.leadClosedStages().find((s) => s.state === "cur")?.name || "⋯"}
                      <span className="d">{ui.leadClosedStages().find((s) => s.state === "cur")?.marker || "more"}</span>
                    </button>
                    {ui.stageOverflowOpen && (
                      <div className="dropdown v4dd" role="menu" style={{ position: "absolute", right: 0, top: "100%", zIndex: 40, minWidth: 165 }}>
                        {ui.leadClosedStages().map((stage) => (
                          <button
                            key={stage.id}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              ui.closeStageOverflow?.()
                              ui.changeLeadStage(stage.id)
                            }}
                          >
                            {stage.name}{stage.state === "cur" ? " ✓" : ""}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
              {ui.text("lead-detail-213", "\n  ")}
              <Quick ui={ui} />
              {ui.text("lead-detail-265", "\n  ")}
              <div className={ui.className("lead-detail-266", "detail-layout")} data-native-key="lead-detail-266">
                {ui.text("lead-detail-267", "\n    ")}
                <div className={ui.className("lead-detail-268", "stack")} data-native-key="lead-detail-268">
                  {ui.text("lead-detail-269", "\n      ")}
                  <div
                    className={ui.className("lead-detail-270", "est")}
                    style={{ gridTemplateColumns: "repeat(4,1fr)" }}
                    data-native-key="lead-detail-270"
                  >
                    {data.divItem3.map((row) => renderDivItem3[row[0]](ui, row))}
                  </div>
                  {ui.text("lead-detail-291", "\n      ")}
                  <div className={ui.className("lead-detail-292", "grid2")} data-native-key="lead-detail-292">
                    {ui.text("lead-detail-293", "\n        ")}
                    <div className={ui.className("lead-detail-294", "card v11box")} data-native-key="lead-detail-294">
                      <h3
                        className={ui.className("lead-detail-295", "v11h")}
                        aria-expanded={"true"}
                        tabIndex={"0"}
                        data-native-key="lead-detail-295"
                        onClick={(event) => ui.fold("lead-detail-295", event)}
                      >
                        {ui.text("lead-detail-296", "Contact")}
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-297", "v11chev")}
                          aria-label={"Fold or open this box"}
                          tabIndex={"-1"}
                          data-native-key="lead-detail-297"
                          onClick={(event) => ui.activate("lead-detail-297", event)}
                        ></button>
                      </h3>
                      <dl
                        className={ui.className("lead-detail-298", "kv")}
                        style={{ marginTop: "0" }}
                        data-native-key="lead-detail-298"
                      >
                        {data.dtItem4.map((row) => renderDtItem4[row[0]](ui, row))}
                      </dl>
                    </div>
                    {ui.text("lead-detail-335", "\n        ")}
                    <div className={ui.className("lead-detail-336", "card v11box")} data-native-key="lead-detail-336">
                      <h3
                        className={ui.className("lead-detail-337", "v11h")}
                        aria-expanded={"true"}
                        tabIndex={"0"}
                        data-native-key="lead-detail-337"
                        onClick={(event) => ui.fold("lead-detail-337", event)}
                      >
                        {ui.text("lead-detail-338", "Plant & fuel")}
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-339", "v11chev")}
                          aria-label={"Fold or open this box"}
                          tabIndex={"-1"}
                          data-native-key="lead-detail-339"
                          onClick={(event) => ui.activate("lead-detail-339", event)}
                        ></button>
                      </h3>
                      <dl
                        className={ui.className("lead-detail-340", "kv")}
                        style={{ marginTop: "0" }}
                        data-native-key="lead-detail-340"
                      >
                        {data.dtItem5.map((row) => renderDtItem5[row[0]](ui, row))}
                        {ui.leadConsumptionNotesRow?.()}
                      </dl>
                    </div>
                    {ui.text("lead-detail-373", "\n      ")}
                  </div>
                  {ui.text("lead-detail-374", "\n      ")}
                  <V11box ui={ui} />
                  {ui.text("lead-detail-693", "\n      ")}
                  <div className={ui.className("lead-detail-694", "card v11box")} data-native-key="lead-detail-694">
                    <h3
                      className={ui.className("lead-detail-695", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-detail-695"
                      onClick={(event) => ui.fold("lead-detail-695", event)}
                    >
                      {ui.text("lead-detail-696", "Activity & follow-ups ")}
                      <small data-native-key="lead-detail-697">{ui.text("lead-detail-698", "synced with Tasks")}</small>
                      <span className={ui.className("lead-detail-699", "mk")} data-native-key="lead-detail-699">
                        {ui.text("lead-detail-700", "4")}
                      </span>
                      {ui.text("lead-detail-701", " ")}
                      <small className={ui.className("lead-detail-702", "v6n")} data-native-key="lead-detail-702">
                        {ui.text("lead-detail-703", "synced with Tasks and Follow-ups")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-704", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-detail-704"
                        onClick={(event) => ui.activate("lead-detail-704", event)}
                      ></button>
                    </h3>
                    {ui.text("lead-detail-705", "\n        ")}
                    <div className={ui.className("lead-detail-706", "v6fu")} data-native-key="lead-detail-706">
                      <span className={ui.className("lead-detail-707", "lbl")} data-native-key="lead-detail-707">
                        {ui.text("lead-detail-708", "Next follow-up")}
                      </span>
                      <input
                        type={"date"}
                        id={"v6fuDate"}
                        className={ui.className("lead-detail-709", "input")}
                        min={new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())}
                        data-native-key="lead-detail-709"
                        value={ui.value("lead-detail-709", "2026-12-03")}
                        onChange={(event) => ui.change("lead-detail-709", event.target.value, event)}
                      />
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-1015", "btn sm")}
                        data-native-key="lead-detail-1015"
                        disabled={!ui.followUpDateDirty() || ui.followUpSaving}
                        onClick={ui.saveFollowUpDate}
                      >
                        {ui.followUpSaving ? "Saving…" : "Save next follow-up"}
                      </button>
                      <span className={ui.className("lead-detail-710", "due")} data-native-key="lead-detail-710">
                        {ui.text("lead-detail-711", "due today")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-712", "btn sm")}
                        data-v6={"done"}
                        data-native-key="lead-detail-712"
                        onClick={(event) => ui.activate("lead-detail-712", event)}
                      >
                        {ui.text("lead-detail-713", "✓ Log follow-up done")}
                      </button>
                      <a
                        href={"#"}
                        className={ui.className("lead-detail-714", "v4-x")}
                        data-v6={"thread"}
                        data-native-key="lead-detail-714"
                        onClick={(event) => ui.activate("lead-detail-714", event)}
                      >
                        {ui.text("lead-detail-715", "Follow-up thread · 1 comments")}
                      </a>
                    </div>
                    <div className={ui.className("lead-detail-716", "timeline")} data-native-key="lead-detail-716">
                      {ui.hasLiveLead ? (
                        ui.timeline()
                      ) : (
                        <>
                          <div className={ui.className("lead-detail-717", "tl")} data-native-key="lead-detail-717">
                            <div
                              className={ui.className("lead-detail-718", "dot task")}
                              data-native-key="lead-detail-718"
                            ></div>
                            <div data-native-key="lead-detail-719">
                              <div className={ui.className("lead-detail-720", "t")} data-native-key="lead-detail-720">
                                <a
                                  href={"#"}
                                  className={ui.className("lead-detail-721", "v6tl")}
                                  data-v6task={"TSK-1911"}
                                  data-native-key="lead-detail-721"
                                  onClick={(event) => ui.activate("lead-detail-721", event)}
                                >
                                  <b data-native-key="lead-detail-722">
                                    {ui.text("lead-detail-723", "Task · Follow up · SLMI Infra Projects Pvt Ltd")}
                                  </b>
                                </a>
                                {ui.text("lead-detail-724", " — due 03-Dec-2026 · assigned Sneha ")}
                                <span
                                  className={ui.className("lead-detail-725", "pill hold")}
                                  data-native-key="lead-detail-725"
                                >
                                  {ui.text("lead-detail-726", "Open")}
                                </span>
                              </div>
                              <div className={ui.className("lead-detail-727", "m")} data-native-key="lead-detail-727">
                                {ui.text(
                                  "lead-detail-728",
                                  "auto-created from the follow-up date · 30-Nov-2026 · TSK-1911",
                                )}
                              </div>
                            </div>
                          </div>
                          <div className={ui.className("lead-detail-729", "tl")} data-native-key="lead-detail-729">
                            <div
                              className={ui.className("lead-detail-730", "dot note")}
                              data-native-key="lead-detail-730"
                            ></div>
                            <div data-native-key="lead-detail-731">
                              <div className={ui.className("lead-detail-732", "t")} data-native-key="lead-detail-732">
                                <a
                                  href={"#"}
                                  className={ui.className("lead-detail-733", "v6tl")}
                                  data-v6thr={"1"}
                                  data-native-key="lead-detail-733"
                                  onClick={(event) => ui.activate("lead-detail-733", event)}
                                >
                                  <b data-native-key="lead-detail-734">{ui.text("lead-detail-735", "Note")}</b>
                                </a>
                                {ui.text(
                                  "lead-detail-736",
                                  " — Venu wants the 19-month FO benchmark table explained on a call before it goes to the MD. Plant moves to the next package in Mar-2027 — relocation clause matters.",
                                )}
                              </div>
                              <div className={ui.className("lead-detail-737", "m")} data-native-key="lead-detail-737">
                                {ui.text("lead-detail-738", "02-Dec-2026 18:20 · Sneha · team only")}
                              </div>
                            </div>
                          </div>
                          {data.divItem11.map((row) => renderDivItem11[row[0]](ui, row))}
                        </>
                      )}
                    </div>
                    {ui.text("lead-detail-792", "\n      ")}
                  </div>
                  <div
                    className={ui.className("lead-detail-793", "card v7cmts v11box")}
                    data-native-key="lead-detail-793"
                  >
                    <h3
                      className={ui.className("lead-detail-794", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="lead-detail-794"
                      onClick={(event) => ui.fold("lead-detail-794", event)}
                    >
                      {ui.text("lead-detail-795", "Comments ")}
                      <small className={ui.className("lead-detail-796", "v7cc")} data-native-key="lead-detail-796">
                        {ui.text("lead-detail-797", "0 comments · same thread as Lead follow-ups")}
                      </small>
                      <button
                        type={"button"}
                        className={ui.className("lead-detail-798", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="lead-detail-798"
                        onClick={(event) => ui.activate("lead-detail-798", event)}
                      ></button>
                    </h3>
                    <div className={ui.className("lead-detail-799", "v7clist")} data-native-key="lead-detail-799">
                      {ui.hasLiveLead ? (
                        ui.leadComments()
                      ) : (
                        <div className={ui.className("lead-detail-800", "note")} data-native-key="lead-detail-800">
                          {ui.text("lead-detail-801", "No comments yet — start the conversation below.")}
                        </div>
                      )}
                    </div>
                    <div className={ui.className("lead-detail-802", "v7comp")} data-native-key="lead-detail-802">
                      <div
                        className={ui.className("lead-detail-803", "v7rep")}
                        hidden={true}
                        data-native-key="lead-detail-803"
                      ></div>
                      <textarea
                        placeholder={"Write a comment… type @ and a name to tell someone"}
                        data-native-key="lead-detail-804"
                        value={ui.value("lead-detail-804", "")}
                        onChange={(event) => ui.change("lead-detail-804", event.target.value, event)}
                      ></textarea>
                      <div
                        className={ui.className("lead-detail-805", "v7files")}
                        data-native-key="lead-detail-805"
                      ></div>
                      <div className={ui.className("lead-detail-806", "toolbar")} data-native-key="lead-detail-806">
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-807", "btn sm v7att")}
                          data-native-key="lead-detail-807"
                          onClick={(event) => ui.activate("lead-detail-807", event)}
                        >
                          {ui.text("lead-detail-808", "📎 Attach")}
                        </button>
                        <input
                          type={"file"}
                          multiple={true}
                          hidden={true}
                          className={ui.className("lead-detail-809", "v7fi")}
                          data-native-key="lead-detail-809"
                          onChange={(event) => ui.file("lead-detail-809", event.target.files)}
                        />
                        <span style={{ flex: "1" }} data-native-key="lead-detail-810"></span>
                        <button
                          type={"button"}
                          className={ui.className("lead-detail-811", "btn primary sm v7post")}
                          data-native-key="lead-detail-811"
                          onClick={(event) => ui.activate("lead-detail-811", event)}
                        >
                          {ui.text("lead-detail-812", "Post comment")}
                        </button>
                      </div>
                    </div>
                  </div>
                  {ui.text("lead-detail-813", "\n    ")}
                </div>
                {ui.text("lead-detail-814", "\n    ")}
                <Stack ui={ui} />
                {ui.text("lead-detail-1010", "\n  ")}
              </div>
              {ui.text("lead-detail-1011", "\n")}
            </div>
          </div>
        </div>
        {ui.text("lead-detail-1012", "\n  ")}
        {ui.text("lead-detail-1014", "\n  \n")}
      </section>
    </div>
  )
}

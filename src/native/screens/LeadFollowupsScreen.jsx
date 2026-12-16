// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadFollowupsScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("lead-followups-166", "wrap")}
          id={"view"}
          data-native-key="lead-followups-166"
        >
          <div className={ui.className("lead-followups-167", "hd")} data-native-key="lead-followups-167">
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
          </div>
          <div className={ui.className("lead-followups-180", "kpis dk")} data-native-key="lead-followups-180">
            <div className={ui.className("lead-followups-181", "kpi")} data-native-key="lead-followups-181">
              <div className={ui.className("lead-followups-182", "l")} data-native-key="lead-followups-182">
                {ui.text("lead-followups-183", "Leads")}
              </div>
              <div className={ui.className("lead-followups-184", "v")} data-native-key="lead-followups-184">
                {ui.text("lead-followups-185", "42")}
              </div>
              <div className={ui.className("lead-followups-186", "s")} data-native-key="lead-followups-186">
                {ui.text("lead-followups-187", "in this view")}
              </div>
            </div>
            <div className={ui.className("lead-followups-188", "kpi")} data-native-key="lead-followups-188">
              <div className={ui.className("lead-followups-189", "l")} data-native-key="lead-followups-189">
                {ui.text("lead-followups-190", "Follow-up overdue")}
              </div>
              <div
                className={ui.className("lead-followups-191", "v")}
                style={{ color: "var(--red)" }}
                data-native-key="lead-followups-191"
              >
                {ui.text("lead-followups-192", "7")}
              </div>
              <div className={ui.className("lead-followups-193", "s")} data-native-key="lead-followups-193">
                {ui.text("lead-followups-194", "need a reminder")}
              </div>
            </div>
            <div className={ui.className("lead-followups-195", "kpi")} data-native-key="lead-followups-195">
              <div className={ui.className("lead-followups-196", "l")} data-native-key="lead-followups-196">
                {ui.text("lead-followups-197", "Due today")}
              </div>
              <div className={ui.className("lead-followups-198", "v")} data-native-key="lead-followups-198">
                {ui.text("lead-followups-199", "4")}
              </div>
              <div className={ui.className("lead-followups-200", "s")} data-native-key="lead-followups-200">
                {ui.text("lead-followups-201", "follow-ups")}
              </div>
            </div>
            <div className={ui.className("lead-followups-202", "kpi")} data-native-key="lead-followups-202">
              <div className={ui.className("lead-followups-203", "l")} data-native-key="lead-followups-203">
                {ui.text("lead-followups-204", "Reminders running")}
              </div>
              <div className={ui.className("lead-followups-205", "v")} data-native-key="lead-followups-205">
                {ui.text("lead-followups-206", "2")}
              </div>
              <div className={ui.className("lead-followups-207", "s")} data-native-key="lead-followups-207">
                {ui.text("lead-followups-208", "sent or scheduled")}
              </div>
            </div>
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
                <option data-native-key="lead-followups-222">
                  {ui.text("lead-followups-223", "All owners")}
                </option>
                {ui.followUpOwners().map((owner) => <option key={owner} value={owner}>{owner}</option>)}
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
                <option data-native-key="lead-followups-247">
                  {ui.text("lead-followups-248", "All stages")}
                </option>
                {ui.followUpStages().map((stage) => <option key={stage} value={stage}>{stage}</option>)}
              </select>
            </div>
            <div className={ui.className("lead-followups-267", "fl")} data-native-key="lead-followups-267">
              <label data-native-key="lead-followups-268">
                {ui.text("lead-followups-269", "Next follow-up")}
              </label>
              <div className={ui.className("lead-followups-270", "grp")} data-native-key="lead-followups-270">
                <button
                  className={ui.className("lead-followups-271", "pc on")}
                  data-fu={"all"}
                  type={"button"}
                  data-native-key="lead-followups-271"
                  onClick={(event) => ui.activate("lead-followups-271", event)}
                >
                  {ui.text("lead-followups-272", "Any")}
                </button>
                <button
                  className={ui.className("lead-followups-273", "pc")}
                  data-fu={"over"}
                  type={"button"}
                  data-native-key="lead-followups-273"
                  onClick={(event) => ui.activate("lead-followups-273", event)}
                >
                  {ui.text("lead-followups-274", "Overdue")}
                </button>
                <button
                  className={ui.className("lead-followups-275", "pc")}
                  data-fu={"today"}
                  type={"button"}
                  data-native-key="lead-followups-275"
                  onClick={(event) => ui.activate("lead-followups-275", event)}
                >
                  {ui.text("lead-followups-276", "Today")}
                </button>
                <button
                  className={ui.className("lead-followups-277", "pc")}
                  data-fu={"week"}
                  type={"button"}
                  data-native-key="lead-followups-277"
                  onClick={(event) => ui.activate("lead-followups-277", event)}
                >
                  {ui.text("lead-followups-278", "This week")}
                </button>
              </div>
            </div>
          </div>
          <div className={ui.className("lead-followups-279", "tw")} data-native-key="lead-followups-279">
            <table className={ui.className("lead-followups-280", "at")} data-native-key="lead-followups-280">
              <tbody data-native-key="lead-followups-281">
                {ui.rows(
                  "lead-followups-281",
                  <>
                    <tr
                      data-native-key="lead-followups-282"
                      onClick={(event) => ui.activate("lead-followups-282", event)}
                    >
                      <th
                        className={ui.className("lead-followups-283", "sno")}
                        data-native-key="lead-followups-283"
                        onClick={(event) => ui.activate("lead-followups-283", event)}
                      >
                        {ui.text("lead-followups-284", "S.No")}
                      </th>
                      <th
                        data-native-key="lead-followups-285"
                        onClick={(event) => ui.activate("lead-followups-285", event)}
                      >
                        {ui.text("lead-followups-286", "Lead")}
                      </th>
                      <th
                        data-native-key="lead-followups-287"
                        onClick={(event) => ui.activate("lead-followups-287", event)}
                      >
                        {ui.text("lead-followups-288", "Owner")}
                      </th>
                      <th
                        data-native-key="lead-followups-289"
                        onClick={(event) => ui.activate("lead-followups-289", event)}
                      >
                        {ui.text("lead-followups-290", "Stage")}
                      </th>
                      <th
                        data-native-key="lead-followups-291"
                        onClick={(event) => ui.activate("lead-followups-291", event)}
                      >
                        {ui.text("lead-followups-292", "Fuel · volume")}
                      </th>
                      <th
                        data-native-key="lead-followups-293"
                        onClick={(event) => ui.activate("lead-followups-293", event)}
                      >
                        {ui.text("lead-followups-294", "Next follow-up")}
                      </th>
                      <th
                        data-native-key="lead-followups-295"
                        onClick={(event) => ui.activate("lead-followups-295", event)}
                      >
                        {ui.text("lead-followups-296", "Last update")}
                      </th>
                      <th
                        data-native-key="lead-followups-297"
                        onClick={(event) => ui.activate("lead-followups-297", event)}
                      >
                        <svg
                          width={"12"}
                          height={"12"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="lead-followups-298"
                        >
                          <path
                            d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                            data-native-key="lead-followups-299"
                          ></path>
                        </svg>
                      </th>
                      <th
                        data-native-key="lead-followups-300"
                        onClick={(event) => ui.activate("lead-followups-300", event)}
                      >
                        <svg
                          width={"12"}
                          height={"12"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="lead-followups-301"
                        >
                          <path
                            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                            data-native-key="lead-followups-302"
                          ></path>
                        </svg>
                      </th>
                      <th
                        data-native-key="lead-followups-303"
                        onClick={(event) => ui.activate("lead-followups-303", event)}
                      ></th>
                    </tr>
                    {ui.visible("lead-followups-304") && (
                      <tr
                        className={ui.className("lead-followups-304", "rw")}
                        data-l={"L-0458"}
                        data-native-key="lead-followups-304"
                        onClick={(event) => ui.activate("lead-followups-304", event)}
                      >
                        <td
                          className={ui.className("lead-followups-305", "sno")}
                          data-native-key="lead-followups-305"
                        >
                          {ui.text("lead-followups-306", "1")}
                        </td>
                        <td data-native-key="lead-followups-307">
                          <b data-native-key="lead-followups-308">
                            {ui.text("lead-followups-309", "Dwarka Tiffins")}
                          </b>
                          <small data-native-key="lead-followups-310">
                            {ui.text("lead-followups-311", "L-0458 · Lakdi-ka-pul")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-312">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-313"
                          >
                            <span
                              className={ui.className("lead-followups-314", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-314"
                            >
                              {ui.text("lead-followups-315", "SV")}
                            </span>
                            {ui.text("lead-followups-316", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-317">
                          {ui.text("lead-followups-318", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-319">
                          {ui.text("lead-followups-320", "LPG cylinders")}
                          <small data-native-key="lead-followups-321">
                            {ui.text("lead-followups-322", "19 kg HP × 12 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-323">
                          <span
                            className={ui.className("lead-followups-324", "due over")}
                            data-native-key="lead-followups-324"
                          >
                            {ui.text("lead-followups-325", "28 Nov 2026 · 5 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-326">
                          {ui.text("lead-followups-327", "24 Nov")}
                        </td>
                        <td data-native-key="lead-followups-328">{ui.text("lead-followups-329", "1")}</td>
                        <td data-native-key="lead-followups-330"></td>
                        <td data-native-key="lead-followups-331">
                          <button
                            className={ui.className("lead-followups-332", "btn sm")}
                            data-lrem={"L-0458"}
                            type={"button"}
                            data-native-key="lead-followups-332"
                            onClick={(event) => ui.activate("lead-followups-332", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-333"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-334"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-335", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-336") && (
                      <tr
                        className={ui.className("lead-followups-336", "rw")}
                        data-l={"L-0203"}
                        data-native-key="lead-followups-336"
                        onClick={(event) => ui.activate("lead-followups-336", event)}
                      >
                        <td
                          className={ui.className("lead-followups-337", "sno")}
                          data-native-key="lead-followups-337"
                        >
                          {ui.text("lead-followups-338", "2")}
                        </td>
                        <td data-native-key="lead-followups-339">
                          <b data-native-key="lead-followups-340">
                            {ui.text("lead-followups-341", "Hyderabad Forgings")}
                          </b>
                          <small data-native-key="lead-followups-342">
                            {ui.text("lead-followups-343", "L-0203 · Balanagar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-344">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-345"
                          >
                            <span
                              className={ui.className("lead-followups-346", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-346"
                            >
                              {ui.text("lead-followups-347", "A")}
                            </span>
                            {ui.text("lead-followups-348", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-349">
                          {ui.text("lead-followups-350", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-351">
                          {ui.text("lead-followups-352", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-353">
                            {ui.text("lead-followups-354", "30,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-355">
                          <span
                            className={ui.className("lead-followups-356", "due over")}
                            data-native-key="lead-followups-356"
                          >
                            {ui.text("lead-followups-357", "29 Nov 2026 · 4 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-358">
                          {ui.text("lead-followups-359", "25 Nov")}
                        </td>
                        <td data-native-key="lead-followups-360"></td>
                        <td data-native-key="lead-followups-361">{ui.text("lead-followups-362", "1")}</td>
                        <td data-native-key="lead-followups-363">
                          <button
                            className={ui.className("lead-followups-364", "btn sm")}
                            data-lrem={"L-0203"}
                            type={"button"}
                            data-native-key="lead-followups-364"
                            onClick={(event) => ui.activate("lead-followups-364", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-365"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-366"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-367", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-368") && (
                      <tr
                        className={ui.className("lead-followups-368", "rw")}
                        data-l={"L-0512"}
                        data-native-key="lead-followups-368"
                        onClick={(event) => ui.activate("lead-followups-368", event)}
                      >
                        <td
                          className={ui.className("lead-followups-369", "sno")}
                          data-native-key="lead-followups-369"
                        >
                          {ui.text("lead-followups-370", "3")}
                        </td>
                        <td data-native-key="lead-followups-371">
                          <b data-native-key="lead-followups-372">
                            {ui.text("lead-followups-373", "Cuttack Agro Oils Ltd")}
                          </b>
                          <small data-native-key="lead-followups-374">
                            {ui.text("lead-followups-375", "L-0512 · Cuttack")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-376">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-377"
                          >
                            <span
                              className={ui.className("lead-followups-378", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-378"
                            >
                              {ui.text("lead-followups-379", "BN")}
                            </span>
                            {ui.text("lead-followups-380", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-381">
                          {ui.text("lead-followups-382", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-383">
                          {ui.text("lead-followups-384", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-385">
                            {ui.text("lead-followups-386", "84,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-387">
                          <span
                            className={ui.className("lead-followups-388", "due over")}
                            data-native-key="lead-followups-388"
                          >
                            {ui.text("lead-followups-389", "01 Dec 2026 · 2 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-390">
                          {ui.text("lead-followups-391", "28 Nov")}
                        </td>
                        <td data-native-key="lead-followups-392">{ui.text("lead-followups-393", "1")}</td>
                        <td data-native-key="lead-followups-394"></td>
                        <td data-native-key="lead-followups-395">
                          <button
                            className={ui.className("lead-followups-396", "btn sm")}
                            data-lrem={"L-0512"}
                            type={"button"}
                            data-native-key="lead-followups-396"
                            onClick={(event) => ui.activate("lead-followups-396", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-397"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-398"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-399", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-400") && (
                      <tr
                        className={ui.className("lead-followups-400", "rw")}
                        data-l={"L-0176"}
                        data-native-key="lead-followups-400"
                        onClick={(event) => ui.activate("lead-followups-400", event)}
                      >
                        <td
                          className={ui.className("lead-followups-401", "sno")}
                          data-native-key="lead-followups-401"
                        >
                          {ui.text("lead-followups-402", "4")}
                        </td>
                        <td data-native-key="lead-followups-403">
                          <b data-native-key="lead-followups-404">
                            {ui.text("lead-followups-405", "Bharat Polymers")}
                          </b>
                          <small data-native-key="lead-followups-406">
                            {ui.text("lead-followups-407", "L-0176 · Jeedimetla")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-408">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-409"
                          >
                            <span
                              className={ui.className("lead-followups-410", "avt")}
                              title={"Ravi Kumar"}
                              style={{
                                background: "#0F766E",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-410"
                            >
                              {ui.text("lead-followups-411", "RK")}
                            </span>
                            {ui.text("lead-followups-412", "Ravi Kumar")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-413">
                          {ui.text("lead-followups-414", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-415">
                          {ui.text("lead-followups-416", "HSD / diesel")}
                          <small data-native-key="lead-followups-417">
                            {ui.text("lead-followups-418", "6,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-419">
                          <span
                            className={ui.className("lead-followups-420", "due over")}
                            data-native-key="lead-followups-420"
                          >
                            {ui.text("lead-followups-421", "01 Dec 2026 · 2 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-422">
                          {ui.text("lead-followups-423", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-424">{ui.text("lead-followups-425", "1")}</td>
                        <td data-native-key="lead-followups-426">{ui.text("lead-followups-427", "1")}</td>
                        <td data-native-key="lead-followups-428">
                          <button
                            className={ui.className("lead-followups-429", "btn sm")}
                            data-lrem={"L-0176"}
                            type={"button"}
                            data-native-key="lead-followups-429"
                            onClick={(event) => ui.activate("lead-followups-429", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-430"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-431"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-432", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-433") && (
                      <tr
                        className={ui.className("lead-followups-433", "rw")}
                        data-l={"L-0398"}
                        data-native-key="lead-followups-433"
                        onClick={(event) => ui.activate("lead-followups-433", event)}
                      >
                        <td
                          className={ui.className("lead-followups-434", "sno")}
                          data-native-key="lead-followups-434"
                        >
                          {ui.text("lead-followups-435", "5")}
                        </td>
                        <td data-native-key="lead-followups-436">
                          <b data-native-key="lead-followups-437">
                            {ui.text("lead-followups-438", "KNR Constructions Ltd")}
                          </b>
                          <small data-native-key="lead-followups-439">
                            {ui.text("lead-followups-440", "L-0398 · Hyderabad")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-441">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-442"
                          >
                            <span
                              className={ui.className("lead-followups-443", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-443"
                            >
                              {ui.text("lead-followups-444", "SV")}
                            </span>
                            {ui.text("lead-followups-445", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-446">
                          {ui.text("lead-followups-447", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-448">
                          {ui.text("lead-followups-449", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-450">
                            {ui.text("lead-followups-451", "2,10,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-452">
                          <span
                            className={ui.className("lead-followups-453", "due over")}
                            data-native-key="lead-followups-453"
                          >
                            {ui.text("lead-followups-454", "02 Dec 2026 · 1 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-455">
                          {ui.text("lead-followups-456", "29 Nov")}
                        </td>
                        <td data-native-key="lead-followups-457">{ui.text("lead-followups-458", "1")}</td>
                        <td data-native-key="lead-followups-459"></td>
                        <td data-native-key="lead-followups-460">
                          <button
                            className={ui.className("lead-followups-461", "btn sm")}
                            data-lrem={"L-0398"}
                            type={"button"}
                            data-native-key="lead-followups-461"
                            onClick={(event) => ui.activate("lead-followups-461", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-462"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-463"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-464", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-465") && (
                      <tr
                        className={ui.className("lead-followups-465", "rw")}
                        data-l={"L-0530"}
                        data-native-key="lead-followups-465"
                        onClick={(event) => ui.activate("lead-followups-465", event)}
                      >
                        <td
                          className={ui.className("lead-followups-466", "sno")}
                          data-native-key="lead-followups-466"
                        >
                          {ui.text("lead-followups-467", "6")}
                        </td>
                        <td data-native-key="lead-followups-468">
                          <b data-native-key="lead-followups-469">
                            {ui.text("lead-followups-470", "Nellore Aqua Feeds Ltd")}
                          </b>
                          <small data-native-key="lead-followups-471">
                            {ui.text("lead-followups-472", "L-0530 · Nellore")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-473">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-474"
                          >
                            <span
                              className={ui.className("lead-followups-475", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-475"
                            >
                              {ui.text("lead-followups-476", "NK")}
                            </span>
                            {ui.text("lead-followups-477", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-478">{ui.text("lead-followups-479", "New")}</td>
                        <td data-native-key="lead-followups-480">
                          {ui.text("lead-followups-481", "HSD / diesel")}
                          <small data-native-key="lead-followups-482">
                            {ui.text("lead-followups-483", "31,200 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-484">
                          <span
                            className={ui.className("lead-followups-485", "due over")}
                            data-native-key="lead-followups-485"
                          >
                            {ui.text("lead-followups-486", "02 Dec 2026 · 1 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-487">
                          {ui.text("lead-followups-488", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-489">{ui.text("lead-followups-490", "1")}</td>
                        <td data-native-key="lead-followups-491"></td>
                        <td data-native-key="lead-followups-492">
                          <button
                            className={ui.className("lead-followups-493", "btn sm")}
                            data-lrem={"L-0530"}
                            type={"button"}
                            data-native-key="lead-followups-493"
                            onClick={(event) => ui.activate("lead-followups-493", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-494"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-495"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-496", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-497") && (
                      <tr
                        className={ui.className("lead-followups-497", "rw")}
                        data-l={"L-0190"}
                        data-native-key="lead-followups-497"
                        onClick={(event) => ui.activate("lead-followups-497", event)}
                      >
                        <td
                          className={ui.className("lead-followups-498", "sno")}
                          data-native-key="lead-followups-498"
                        >
                          {ui.text("lead-followups-499", "7")}
                        </td>
                        <td data-native-key="lead-followups-500">
                          <b data-native-key="lead-followups-501">
                            {ui.text("lead-followups-502", "Annapurna Rice Mills")}
                          </b>
                          <small data-native-key="lead-followups-503">
                            {ui.text("lead-followups-504", "L-0190 · Medchal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-505">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-506"
                          >
                            <span
                              className={ui.className("lead-followups-507", "avt")}
                              title={"Anil"}
                              style={{
                                background: "#C2410C",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-507"
                            >
                              {ui.text("lead-followups-508", "A")}
                            </span>
                            {ui.text("lead-followups-509", "Anil")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-510">
                          {ui.text("lead-followups-511", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-512">
                          {ui.text("lead-followups-513", "Indian coal (G-grade)")}
                          <small data-native-key="lead-followups-514">
                            {ui.text("lead-followups-515", "40 t/month coal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-516">
                          <span
                            className={ui.className("lead-followups-517", "due over")}
                            data-native-key="lead-followups-517"
                          >
                            {ui.text("lead-followups-518", "02 Dec 2026 · 1 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-519">
                          {ui.text("lead-followups-520", "27 Nov")}
                        </td>
                        <td data-native-key="lead-followups-521"></td>
                        <td data-native-key="lead-followups-522"></td>
                        <td data-native-key="lead-followups-523">
                          <button
                            className={ui.className("lead-followups-524", "btn sm")}
                            data-lrem={"L-0190"}
                            type={"button"}
                            data-native-key="lead-followups-524"
                            onClick={(event) => ui.activate("lead-followups-524", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-525"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-526"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-527", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-528") && (
                      <tr
                        className={ui.className("lead-followups-528", "rw")}
                        data-l={"L-0421"}
                        data-native-key="lead-followups-528"
                        onClick={(event) => ui.activate("lead-followups-528", event)}
                      >
                        <td
                          className={ui.className("lead-followups-529", "sno")}
                          data-native-key="lead-followups-529"
                        >
                          {ui.text("lead-followups-530", "8")}
                        </td>
                        <td data-native-key="lead-followups-531">
                          <b data-native-key="lead-followups-532">
                            {ui.text("lead-followups-533", "SLMI Infra Projects Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-534">
                            {ui.text("lead-followups-535", "L-0421 · Nalgonda")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-536">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-537"
                          >
                            <span
                              className={ui.className("lead-followups-538", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-538"
                            >
                              {ui.text("lead-followups-539", "SV")}
                            </span>
                            {ui.text("lead-followups-540", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-541">
                          {ui.text("lead-followups-542", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-543">
                          {ui.text("lead-followups-544", "Tyre pyrolysis oil (sold as LDO) ₹58/L own price")}
                          <small data-native-key="lead-followups-545">
                            {ui.text("lead-followups-546", "1,50,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-547">
                          <span
                            className={ui.className("lead-followups-548", "due")}
                            data-native-key="lead-followups-548"
                          >
                            {ui.text("lead-followups-549", "03 Dec 2026 · today")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-550">
                          {ui.text("lead-followups-551", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-552">{ui.text("lead-followups-553", "1")}</td>
                        <td data-native-key="lead-followups-554"></td>
                        <td data-native-key="lead-followups-555">
                          <button
                            className={ui.className("lead-followups-556", "btn sm")}
                            data-lrem={"L-0421"}
                            type={"button"}
                            data-native-key="lead-followups-556"
                            onClick={(event) => ui.activate("lead-followups-556", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-557"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-558"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-559", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-560") && (
                      <tr
                        className={ui.className("lead-followups-560", "rw")}
                        data-l={"L-0519"}
                        data-native-key="lead-followups-560"
                        onClick={(event) => ui.activate("lead-followups-560", event)}
                      >
                        <td
                          className={ui.className("lead-followups-561", "sno")}
                          data-native-key="lead-followups-561"
                        >
                          {ui.text("lead-followups-562", "9")}
                        </td>
                        <td data-native-key="lead-followups-563">
                          <b data-native-key="lead-followups-564">
                            {ui.text("lead-followups-565", "Paradip Agro Chemicals Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-566">
                            {ui.text("lead-followups-567", "L-0519 · Paradip")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-568">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-569"
                          >
                            <span
                              className={ui.className("lead-followups-570", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-570"
                            >
                              {ui.text("lead-followups-571", "BN")}
                            </span>
                            {ui.text("lead-followups-572", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-573">
                          {ui.text("lead-followups-574", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-575">
                          {ui.text("lead-followups-576", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-577">
                            {ui.text("lead-followups-578", "61,600 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-579">
                          <span
                            className={ui.className("lead-followups-580", "due")}
                            data-native-key="lead-followups-580"
                          >
                            {ui.text("lead-followups-581", "03 Dec 2026 · today")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-582">
                          {ui.text("lead-followups-583", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-584">{ui.text("lead-followups-585", "1")}</td>
                        <td data-native-key="lead-followups-586"></td>
                        <td data-native-key="lead-followups-587">
                          <button
                            className={ui.className("lead-followups-588", "btn sm")}
                            data-lrem={"L-0519"}
                            type={"button"}
                            data-native-key="lead-followups-588"
                            onClick={(event) => ui.activate("lead-followups-588", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-589"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-590"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-591", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-592") && (
                      <tr
                        className={ui.className("lead-followups-592", "rw")}
                        data-l={"L-0198"}
                        data-native-key="lead-followups-592"
                        onClick={(event) => ui.activate("lead-followups-592", event)}
                      >
                        <td
                          className={ui.className("lead-followups-593", "sno")}
                          data-native-key="lead-followups-593"
                        >
                          {ui.text("lead-followups-594", "10")}
                        </td>
                        <td data-native-key="lead-followups-595">
                          <b data-native-key="lead-followups-596">
                            {ui.text("lead-followups-597", "Kakatiya Foods")}
                          </b>
                          <small data-native-key="lead-followups-598">
                            {ui.text("lead-followups-599", "L-0198 · Nacharam")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-600">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-601"
                          >
                            <span
                              className={ui.className("lead-followups-602", "avt")}
                              title={"Ravi Kumar"}
                              style={{
                                background: "#0F766E",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-602"
                            >
                              {ui.text("lead-followups-603", "RK")}
                            </span>
                            {ui.text("lead-followups-604", "Ravi Kumar")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-605">
                          {ui.text("lead-followups-606", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-607">
                          {ui.text("lead-followups-608", "HSD / diesel")}
                          <small data-native-key="lead-followups-609">
                            {ui.text("lead-followups-610", "9,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-611">
                          <span
                            className={ui.className("lead-followups-612", "due")}
                            data-native-key="lead-followups-612"
                          >
                            {ui.text("lead-followups-613", "03 Dec 2026 · today")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-614">
                          {ui.text("lead-followups-615", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-616"></td>
                        <td data-native-key="lead-followups-617"></td>
                        <td data-native-key="lead-followups-618">
                          <button
                            className={ui.className("lead-followups-619", "btn sm")}
                            data-lrem={"L-0198"}
                            type={"button"}
                            data-native-key="lead-followups-619"
                            onClick={(event) => ui.activate("lead-followups-619", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-620"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-621"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-622", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-623") && (
                      <tr
                        className={ui.className("lead-followups-623", "rw")}
                        data-l={"L-0548"}
                        data-native-key="lead-followups-623"
                        onClick={(event) => ui.activate("lead-followups-623", event)}
                      >
                        <td
                          className={ui.className("lead-followups-624", "sno")}
                          data-native-key="lead-followups-624"
                        >
                          {ui.text("lead-followups-625", "11")}
                        </td>
                        <td data-native-key="lead-followups-626">
                          <b data-native-key="lead-followups-627">
                            {ui.text("lead-followups-628", "Godavari Rice Industries")}
                          </b>
                          <small data-native-key="lead-followups-629">
                            {ui.text("lead-followups-630", "L-0548 · Kakinada")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-631">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-632"
                          >
                            <span
                              className={ui.className("lead-followups-633", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-633"
                            >
                              {ui.text("lead-followups-634", "NK")}
                            </span>
                            {ui.text("lead-followups-635", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-636">
                          {ui.text("lead-followups-637", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-638">
                          {ui.text("lead-followups-639", "Rice husk")}
                          <small data-native-key="lead-followups-640">
                            {ui.text("lead-followups-641", "Boiler 1.5 TPH · Hot air generator 8 L kcal/hr")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-642">
                          <span
                            className={ui.className("lead-followups-643", "due")}
                            data-native-key="lead-followups-643"
                          >
                            {ui.text("lead-followups-644", "03 Dec 2026 · today")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-645">
                          {ui.text("lead-followups-646", "29 Nov")}
                        </td>
                        <td data-native-key="lead-followups-647">{ui.text("lead-followups-648", "1")}</td>
                        <td data-native-key="lead-followups-649"></td>
                        <td data-native-key="lead-followups-650">
                          <button
                            className={ui.className("lead-followups-651", "btn sm")}
                            data-lrem={"L-0548"}
                            type={"button"}
                            data-native-key="lead-followups-651"
                            onClick={(event) => ui.activate("lead-followups-651", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-652"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-653"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-654", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-655") && (
                      <tr
                        className={ui.className("lead-followups-655", "rw")}
                        data-l={"L-0412"}
                        data-native-key="lead-followups-655"
                        onClick={(event) => ui.activate("lead-followups-655", event)}
                      >
                        <td
                          className={ui.className("lead-followups-656", "sno")}
                          data-native-key="lead-followups-656"
                        >
                          {ui.text("lead-followups-657", "12")}
                        </td>
                        <td data-native-key="lead-followups-658">
                          <b data-native-key="lead-followups-659">
                            {ui.text("lead-followups-660", "K2 Infragen Ltd")}
                          </b>
                          <small data-native-key="lead-followups-661">
                            {ui.text("lead-followups-662", "L-0412 · Bhongir")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-663">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-664"
                          >
                            <span
                              className={ui.className("lead-followups-665", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-665"
                            >
                              {ui.text("lead-followups-666", "SV")}
                            </span>
                            {ui.text("lead-followups-667", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-668">
                          {ui.text("lead-followups-669", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-670">
                          {ui.text("lead-followups-671", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-672">
                            {ui.text("lead-followups-673", "2,70,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-674">
                          <span
                            className={ui.className("lead-followups-675", "due")}
                            data-native-key="lead-followups-675"
                          >
                            {ui.text("lead-followups-676", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-677">
                          {ui.text("lead-followups-678", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-679">{ui.text("lead-followups-680", "1")}</td>
                        <td data-native-key="lead-followups-681"></td>
                        <td data-native-key="lead-followups-682">
                          <button
                            className={ui.className("lead-followups-683", "btn sm")}
                            data-lrem={"L-0412"}
                            type={"button"}
                            data-native-key="lead-followups-683"
                            onClick={(event) => ui.activate("lead-followups-683", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-684"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-685"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-686", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-687") && (
                      <tr
                        className={ui.className("lead-followups-687", "rw")}
                        data-l={"L-0161"}
                        data-native-key="lead-followups-687"
                        onClick={(event) => ui.activate("lead-followups-687", event)}
                      >
                        <td
                          className={ui.className("lead-followups-688", "sno")}
                          data-native-key="lead-followups-688"
                        >
                          {ui.text("lead-followups-689", "13")}
                        </td>
                        <td data-native-key="lead-followups-690">
                          <b data-native-key="lead-followups-691">
                            {ui.text("lead-followups-692", "MRK Castings")}
                          </b>
                          <small data-native-key="lead-followups-693">
                            {ui.text("lead-followups-694", "L-0161 · Balanagar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-695">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-696"
                          >
                            <span
                              className={ui.className("lead-followups-697", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-697"
                            >
                              {ui.text("lead-followups-698", "SV")}
                            </span>
                            {ui.text("lead-followups-699", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-700">
                          {ui.text("lead-followups-701", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-702">
                          {ui.text("lead-followups-703", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-704">
                            {ui.text("lead-followups-705", "9,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-706">
                          <span
                            className={ui.className("lead-followups-707", "due")}
                            data-native-key="lead-followups-707"
                          >
                            {ui.text("lead-followups-708", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-709">
                          {ui.text("lead-followups-710", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-711"></td>
                        <td data-native-key="lead-followups-712"></td>
                        <td data-native-key="lead-followups-713">
                          <button
                            className={ui.className("lead-followups-714", "btn sm")}
                            data-lrem={"L-0161"}
                            type={"button"}
                            data-native-key="lead-followups-714"
                            onClick={(event) => ui.activate("lead-followups-714", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-715"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-716"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-717", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-718") && (
                      <tr
                        className={ui.className("lead-followups-718", "rw")}
                        data-l={"L-0449"}
                        data-native-key="lead-followups-718"
                        onClick={(event) => ui.activate("lead-followups-718", event)}
                      >
                        <td
                          className={ui.className("lead-followups-719", "sno")}
                          data-native-key="lead-followups-719"
                        >
                          {ui.text("lead-followups-720", "14")}
                        </td>
                        <td data-native-key="lead-followups-721">
                          <b data-native-key="lead-followups-722">
                            {ui.text("lead-followups-723", "Maryadha Ramana")}
                          </b>
                          <small data-native-key="lead-followups-724">
                            {ui.text("lead-followups-725", "L-0449 · Dilsukhnagar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-726">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-727"
                          >
                            <span
                              className={ui.className("lead-followups-728", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-728"
                            >
                              {ui.text("lead-followups-729", "NK")}
                            </span>
                            {ui.text("lead-followups-730", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-731">
                          {ui.text("lead-followups-732", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-733">
                          {ui.text("lead-followups-734", "LPG cylinders")}
                          <small data-native-key="lead-followups-735">
                            {ui.text("lead-followups-736", "47.5 kg Go Gas × 26 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-737">
                          <span
                            className={ui.className("lead-followups-738", "due")}
                            data-native-key="lead-followups-738"
                          >
                            {ui.text("lead-followups-739", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-740">
                          {ui.text("lead-followups-741", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-742">{ui.text("lead-followups-743", "1")}</td>
                        <td data-native-key="lead-followups-744"></td>
                        <td data-native-key="lead-followups-745">
                          <button
                            className={ui.className("lead-followups-746", "btn sm")}
                            data-lrem={"L-0449"}
                            type={"button"}
                            data-native-key="lead-followups-746"
                            onClick={(event) => ui.activate("lead-followups-746", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-747"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-748"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-749", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-750") && (
                      <tr
                        className={ui.className("lead-followups-750", "rw")}
                        data-l={"L-0459"}
                        data-native-key="lead-followups-750"
                        onClick={(event) => ui.activate("lead-followups-750", event)}
                      >
                        <td
                          className={ui.className("lead-followups-751", "sno")}
                          data-native-key="lead-followups-751"
                        >
                          {ui.text("lead-followups-752", "15")}
                        </td>
                        <td data-native-key="lead-followups-753">
                          <b data-native-key="lead-followups-754">
                            {ui.text("lead-followups-755", "Deccan Pharma canteen")}
                          </b>
                          <small data-native-key="lead-followups-756">
                            {ui.text("lead-followups-757", "L-0459 · Dundigal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-758">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-759"
                          >
                            <span
                              className={ui.className("lead-followups-760", "avt")}
                              title={"Ravi Kumar"}
                              style={{
                                background: "#0F766E",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-760"
                            >
                              {ui.text("lead-followups-761", "RK")}
                            </span>
                            {ui.text("lead-followups-762", "Ravi Kumar")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-763">
                          {ui.text("lead-followups-764", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-765">
                          {ui.text("lead-followups-766", "LPG cylinders")}
                          <small data-native-key="lead-followups-767">
                            {ui.text("lead-followups-768", "47.5 kg Total × 12 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-769">
                          <span
                            className={ui.className("lead-followups-770", "due")}
                            data-native-key="lead-followups-770"
                          >
                            {ui.text("lead-followups-771", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-772">
                          {ui.text("lead-followups-773", "01 Dec")}
                        </td>
                        <td data-native-key="lead-followups-774">{ui.text("lead-followups-775", "1")}</td>
                        <td data-native-key="lead-followups-776"></td>
                        <td data-native-key="lead-followups-777">
                          <button
                            className={ui.className("lead-followups-778", "btn sm")}
                            data-lrem={"L-0459"}
                            type={"button"}
                            data-native-key="lead-followups-778"
                            onClick={(event) => ui.activate("lead-followups-778", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-779"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-780"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-781", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-782") && (
                      <tr
                        className={ui.className("lead-followups-782", "rw")}
                        data-l={"L-0543"}
                        data-native-key="lead-followups-782"
                        onClick={(event) => ui.activate("lead-followups-782", event)}
                      >
                        <td
                          className={ui.className("lead-followups-783", "sno")}
                          data-native-key="lead-followups-783"
                        >
                          {ui.text("lead-followups-784", "16")}
                        </td>
                        <td data-native-key="lead-followups-785">
                          <b data-native-key="lead-followups-786">
                            {ui.text("lead-followups-787", "Sunrise Hospitals – central kitchen")}
                          </b>
                          <small data-native-key="lead-followups-788">
                            {ui.text("lead-followups-789", "L-0543 · Gachibowli")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-790">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-791"
                          >
                            <span
                              className={ui.className("lead-followups-792", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-792"
                            >
                              {ui.text("lead-followups-793", "A")}
                            </span>
                            {ui.text("lead-followups-794", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-795">
                          {ui.text("lead-followups-796", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-797">
                          {ui.text("lead-followups-798", "LPG cylinders")}
                          <small data-native-key="lead-followups-799">
                            {ui.text("lead-followups-800", "47.5 kg Bharat × 1200 + 19 kg HP × 500 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-801">
                          <span
                            className={ui.className("lead-followups-802", "due")}
                            data-native-key="lead-followups-802"
                          >
                            {ui.text("lead-followups-803", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-804">
                          {ui.text("lead-followups-805", "01 Dec")}
                        </td>
                        <td data-native-key="lead-followups-806">{ui.text("lead-followups-807", "1")}</td>
                        <td data-native-key="lead-followups-808"></td>
                        <td data-native-key="lead-followups-809">
                          <button
                            className={ui.className("lead-followups-810", "btn sm")}
                            data-lrem={"L-0543"}
                            type={"button"}
                            data-native-key="lead-followups-810"
                            onClick={(event) => ui.activate("lead-followups-810", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-811"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-812"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-813", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-814") && (
                      <tr
                        className={ui.className("lead-followups-814", "rw")}
                        data-l={"L-0547"}
                        data-native-key="lead-followups-814"
                        onClick={(event) => ui.activate("lead-followups-814", event)}
                      >
                        <td
                          className={ui.className("lead-followups-815", "sno")}
                          data-native-key="lead-followups-815"
                        >
                          {ui.text("lead-followups-816", "17")}
                        </td>
                        <td data-native-key="lead-followups-817">
                          <b data-native-key="lead-followups-818">
                            {ui.text("lead-followups-819", "Medchal Pharma Labs Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-820">
                            {ui.text("lead-followups-821", "L-0547 · Medchal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-822">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-823"
                          >
                            <span
                              className={ui.className("lead-followups-824", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-824"
                            >
                              {ui.text("lead-followups-825", "A")}
                            </span>
                            {ui.text("lead-followups-826", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-827">
                          {ui.text("lead-followups-828", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-829">
                          {ui.text("lead-followups-830", "HSD / diesel")}
                          <small data-native-key="lead-followups-831">
                            {ui.text("lead-followups-832", "Boiler 3 TPH")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-833">
                          <span
                            className={ui.className("lead-followups-834", "due")}
                            data-native-key="lead-followups-834"
                          >
                            {ui.text("lead-followups-835", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-836">
                          {ui.text("lead-followups-837", "27 Nov")}
                        </td>
                        <td data-native-key="lead-followups-838">{ui.text("lead-followups-839", "1")}</td>
                        <td data-native-key="lead-followups-840"></td>
                        <td data-native-key="lead-followups-841">
                          <button
                            className={ui.className("lead-followups-842", "btn sm")}
                            data-lrem={"L-0547"}
                            type={"button"}
                            data-native-key="lead-followups-842"
                            onClick={(event) => ui.activate("lead-followups-842", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-843"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-844"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-845", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-846") && (
                      <tr
                        className={ui.className("lead-followups-846", "rw")}
                        data-l={"L-0507"}
                        data-native-key="lead-followups-846"
                        onClick={(event) => ui.activate("lead-followups-846", event)}
                      >
                        <td
                          className={ui.className("lead-followups-847", "sno")}
                          data-native-key="lead-followups-847"
                        >
                          {ui.text("lead-followups-848", "18")}
                        </td>
                        <td data-native-key="lead-followups-849">
                          <b data-native-key="lead-followups-850">
                            {ui.text("lead-followups-851", "Jharsuguda Alu Products Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-852">
                            {ui.text("lead-followups-853", "L-0507 · Jharsuguda")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-854">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-855"
                          >
                            <span
                              className={ui.className("lead-followups-856", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-856"
                            >
                              {ui.text("lead-followups-857", "BN")}
                            </span>
                            {ui.text("lead-followups-858", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-859">
                          {ui.text("lead-followups-860", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-861">
                          {ui.text("lead-followups-862", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-863">
                            {ui.text("lead-followups-864", "98,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-865">
                          <span
                            className={ui.className("lead-followups-866", "due")}
                            data-native-key="lead-followups-866"
                          >
                            {ui.text("lead-followups-867", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-868">
                          {ui.text("lead-followups-869", "28 Nov")}
                        </td>
                        <td data-native-key="lead-followups-870">{ui.text("lead-followups-871", "1")}</td>
                        <td data-native-key="lead-followups-872"></td>
                        <td data-native-key="lead-followups-873">
                          <button
                            className={ui.className("lead-followups-874", "btn sm")}
                            data-lrem={"L-0507"}
                            type={"button"}
                            data-native-key="lead-followups-874"
                            onClick={(event) => ui.activate("lead-followups-874", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-875"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-876"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-877", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-878") && (
                      <tr
                        className={ui.className("lead-followups-878", "rw")}
                        data-l={"L-0533"}
                        data-native-key="lead-followups-878"
                        onClick={(event) => ui.activate("lead-followups-878", event)}
                      >
                        <td
                          className={ui.className("lead-followups-879", "sno")}
                          data-native-key="lead-followups-879"
                        >
                          {ui.text("lead-followups-880", "19")}
                        </td>
                        <td data-native-key="lead-followups-881">
                          <b data-native-key="lead-followups-882">
                            {ui.text("lead-followups-883", "Peenya Forge Works")}
                          </b>
                          <small data-native-key="lead-followups-884">
                            {ui.text("lead-followups-885", "L-0533 · Bengaluru")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-886">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-887"
                          >
                            <span
                              className={ui.className("lead-followups-888", "avt")}
                              title={"Ravi Teja"}
                              style={{
                                background: "#B45309",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-888"
                            >
                              {ui.text("lead-followups-889", "RT")}
                            </span>
                            {ui.text("lead-followups-890", "Ravi Teja")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-891">
                          {ui.text("lead-followups-892", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-893">
                          {ui.text("lead-followups-894", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-895">
                            {ui.text("lead-followups-896", "46,800 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-897">
                          <span
                            className={ui.className("lead-followups-898", "due")}
                            data-native-key="lead-followups-898"
                          >
                            {ui.text("lead-followups-899", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-900">
                          {ui.text("lead-followups-901", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-902">{ui.text("lead-followups-903", "1")}</td>
                        <td data-native-key="lead-followups-904"></td>
                        <td data-native-key="lead-followups-905">
                          <button
                            className={ui.className("lead-followups-906", "btn sm")}
                            data-lrem={"L-0533"}
                            type={"button"}
                            data-native-key="lead-followups-906"
                            onClick={(event) => ui.activate("lead-followups-906", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-907"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-908"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-909", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-910") && (
                      <tr
                        className={ui.className("lead-followups-910", "rw")}
                        data-l={"L-0433"}
                        data-native-key="lead-followups-910"
                        onClick={(event) => ui.activate("lead-followups-910", event)}
                      >
                        <td
                          className={ui.className("lead-followups-911", "sno")}
                          data-native-key="lead-followups-911"
                        >
                          {ui.text("lead-followups-912", "20")}
                        </td>
                        <td data-native-key="lead-followups-913">
                          <b data-native-key="lead-followups-914">
                            {ui.text("lead-followups-915", "Raghava Constructions (India) Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-916">
                            {ui.text("lead-followups-917", "L-0433 · Valigonda (NH-930P)")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-918">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-919"
                          >
                            <span
                              className={ui.className("lead-followups-920", "avt")}
                              style={{
                                background: "#B8BDB9",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-920"
                            >
                              {ui.text("lead-followups-921", "?")}
                            </span>
                            {ui.text("lead-followups-922", "Unassigned")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-923">{ui.text("lead-followups-924", "New")}</td>
                        <td data-native-key="lead-followups-925">
                          {ui.text("lead-followups-926", "Other / to confirm ask on first call")}
                          <small data-native-key="lead-followups-927">
                            {ui.text("lead-followups-928", "to confirm")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-929">
                          <span
                            className={ui.className("lead-followups-930", "due")}
                            data-native-key="lead-followups-930"
                          >
                            {ui.text("lead-followups-931", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-932">
                          {ui.text("lead-followups-933", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-934">{ui.text("lead-followups-935", "1")}</td>
                        <td data-native-key="lead-followups-936"></td>
                        <td data-native-key="lead-followups-937">
                          <button
                            className={ui.className("lead-followups-938", "btn sm")}
                            data-lrem={"L-0433"}
                            type={"button"}
                            data-native-key="lead-followups-938"
                            onClick={(event) => ui.activate("lead-followups-938", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-939"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-940"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-941", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-942") && (
                      <tr
                        className={ui.className("lead-followups-942", "rw")}
                        data-l={"L-0447"}
                        data-native-key="lead-followups-942"
                        onClick={(event) => ui.activate("lead-followups-942", event)}
                      >
                        <td
                          className={ui.className("lead-followups-943", "sno")}
                          data-native-key="lead-followups-943"
                        >
                          {ui.text("lead-followups-944", "21")}
                        </td>
                        <td data-native-key="lead-followups-945">
                          <b data-native-key="lead-followups-946">
                            {ui.text("lead-followups-947", "Deccan Alloys Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-948">
                            {ui.text("lead-followups-949", "L-0447 · Cherlapally")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-950">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-951"
                          >
                            <span
                              className={ui.className("lead-followups-952", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-952"
                            >
                              {ui.text("lead-followups-953", "SV")}
                            </span>
                            {ui.text("lead-followups-954", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-955">
                          {ui.text("lead-followups-956", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-957">
                          {ui.text("lead-followups-958", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-959">
                            {ui.text("lead-followups-960", "16,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-961">
                          <span
                            className={ui.className("lead-followups-962", "due")}
                            data-native-key="lead-followups-962"
                          >
                            {ui.text("lead-followups-963", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-964">
                          {ui.text("lead-followups-965", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-966">{ui.text("lead-followups-967", "2")}</td>
                        <td data-native-key="lead-followups-968"></td>
                        <td data-native-key="lead-followups-969">
                          <button
                            className={ui.className("lead-followups-970", "btn sm")}
                            data-lrem={"L-0447"}
                            type={"button"}
                            data-native-key="lead-followups-970"
                            onClick={(event) => ui.activate("lead-followups-970", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-971"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-972"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-973", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-974") && (
                      <tr
                        className={ui.className("lead-followups-974", "rw")}
                        data-l={"L-0452"}
                        data-native-key="lead-followups-974"
                        onClick={(event) => ui.activate("lead-followups-974", event)}
                      >
                        <td
                          className={ui.className("lead-followups-975", "sno")}
                          data-native-key="lead-followups-975"
                        >
                          {ui.text("lead-followups-976", "22")}
                        </td>
                        <td data-native-key="lead-followups-977">
                          <b data-native-key="lead-followups-978">
                            {ui.text("lead-followups-979", "Hotel Minerva Grand")}
                          </b>
                          <small data-native-key="lead-followups-980">
                            {ui.text("lead-followups-981", "L-0452 · Secunderabad")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-982">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-983"
                          >
                            <span
                              className={ui.className("lead-followups-984", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-984"
                            >
                              {ui.text("lead-followups-985", "A")}
                            </span>
                            {ui.text("lead-followups-986", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-987">
                          {ui.text("lead-followups-988", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-989">
                          {ui.text("lead-followups-990", "LPG cylinders")}
                          <small data-native-key="lead-followups-991">
                            {ui.text("lead-followups-992", "19 kg Indane × 40 + 47.5 kg HP × 6 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-993">
                          <span
                            className={ui.className("lead-followups-994", "due")}
                            data-native-key="lead-followups-994"
                          >
                            {ui.text("lead-followups-995", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-996">
                          {ui.text("lead-followups-997", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-998">{ui.text("lead-followups-999", "1")}</td>
                        <td data-native-key="lead-followups-1000"></td>
                        <td data-native-key="lead-followups-1001">
                          <button
                            className={ui.className("lead-followups-1002", "btn sm")}
                            data-lrem={"L-0452"}
                            type={"button"}
                            data-native-key="lead-followups-1002"
                            onClick={(event) => ui.activate("lead-followups-1002", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1003"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1004"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1005", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1006") && (
                      <tr
                        className={ui.className("lead-followups-1006", "rw")}
                        data-l={"L-0461"}
                        data-native-key="lead-followups-1006"
                        onClick={(event) => ui.activate("lead-followups-1006", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1007", "sno")}
                          data-native-key="lead-followups-1007"
                        >
                          {ui.text("lead-followups-1008", "23")}
                        </td>
                        <td data-native-key="lead-followups-1009">
                          <b data-native-key="lead-followups-1010">
                            {ui.text("lead-followups-1011", "Sangam Dhaba")}
                          </b>
                          <small data-native-key="lead-followups-1012">
                            {ui.text("lead-followups-1013", "L-0461 · Nagole")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1014">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1015"
                          >
                            <span
                              className={ui.className("lead-followups-1016", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1016"
                            >
                              {ui.text("lead-followups-1017", "SV")}
                            </span>
                            {ui.text("lead-followups-1018", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1019">
                          {ui.text("lead-followups-1020", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-1021">
                          {ui.text("lead-followups-1022", "LPG cylinders")}
                          <small data-native-key="lead-followups-1023">
                            {ui.text("lead-followups-1024", "47.5 kg Bharat × 10 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1025">
                          <span
                            className={ui.className("lead-followups-1026", "due")}
                            data-native-key="lead-followups-1026"
                          >
                            {ui.text("lead-followups-1027", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1028">
                          {ui.text("lead-followups-1029", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1030">{ui.text("lead-followups-1031", "1")}</td>
                        <td data-native-key="lead-followups-1032"></td>
                        <td data-native-key="lead-followups-1033">
                          <button
                            className={ui.className("lead-followups-1034", "btn sm")}
                            data-lrem={"L-0461"}
                            type={"button"}
                            data-native-key="lead-followups-1034"
                            onClick={(event) => ui.activate("lead-followups-1034", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1035"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1036"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1037", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1038") && (
                      <tr
                        className={ui.className("lead-followups-1038", "rw")}
                        data-l={"L-0466"}
                        data-native-key="lead-followups-1038"
                        onClick={(event) => ui.activate("lead-followups-1038", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1039", "sno")}
                          data-native-key="lead-followups-1039"
                        >
                          {ui.text("lead-followups-1040", "24")}
                        </td>
                        <td data-native-key="lead-followups-1041">
                          <b data-native-key="lead-followups-1042">
                            {ui.text("lead-followups-1043", "City Care Clinic")}
                          </b>
                          <small data-native-key="lead-followups-1044">
                            {ui.text("lead-followups-1045", "L-0466 · Nagole")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1046">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1047"
                          >
                            <span
                              className={ui.className("lead-followups-1048", "avt")}
                              title={"Ravi Kumar"}
                              style={{
                                background: "#0F766E",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1048"
                            >
                              {ui.text("lead-followups-1049", "RK")}
                            </span>
                            {ui.text("lead-followups-1050", "Ravi Kumar")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1051">{ui.text("lead-followups-1052", "New")}</td>
                        <td data-native-key="lead-followups-1053">
                          {ui.text("lead-followups-1054", "LPG cylinders")}
                          <small data-native-key="lead-followups-1055">
                            {ui.text("lead-followups-1056", "19 kg Pure × 8 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1057">
                          <span
                            className={ui.className("lead-followups-1058", "due")}
                            data-native-key="lead-followups-1058"
                          >
                            {ui.text("lead-followups-1059", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1060">
                          {ui.text("lead-followups-1061", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1062">{ui.text("lead-followups-1063", "1")}</td>
                        <td data-native-key="lead-followups-1064"></td>
                        <td data-native-key="lead-followups-1065">
                          <button
                            className={ui.className("lead-followups-1066", "btn sm")}
                            data-lrem={"L-0466"}
                            type={"button"}
                            data-native-key="lead-followups-1066"
                            onClick={(event) => ui.activate("lead-followups-1066", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1067"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1068"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1069", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1070") && (
                      <tr
                        className={ui.className("lead-followups-1070", "rw")}
                        data-l={"L-0542"}
                        data-native-key="lead-followups-1070"
                        onClick={(event) => ui.activate("lead-followups-1070", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1071", "sno")}
                          data-native-key="lead-followups-1071"
                        >
                          {ui.text("lead-followups-1072", "25")}
                        </td>
                        <td data-native-key="lead-followups-1073">
                          <b data-native-key="lead-followups-1074">
                            {ui.text("lead-followups-1075", "Annapurna Caterers")}
                          </b>
                          <small data-native-key="lead-followups-1076">
                            {ui.text("lead-followups-1077", "L-0542 · Begumpet")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1078">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1079"
                          >
                            <span
                              className={ui.className("lead-followups-1080", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1080"
                            >
                              {ui.text("lead-followups-1081", "SV")}
                            </span>
                            {ui.text("lead-followups-1082", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1083">
                          {ui.text("lead-followups-1084", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-1085">
                          {ui.text("lead-followups-1086", "LPG cylinders")}
                          <small data-native-key="lead-followups-1087">
                            {ui.text("lead-followups-1088", "47.5 kg Indane × 800 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1089">
                          <span
                            className={ui.className("lead-followups-1090", "due")}
                            data-native-key="lead-followups-1090"
                          >
                            {ui.text("lead-followups-1091", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1092">
                          {ui.text("lead-followups-1093", "28 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1094">{ui.text("lead-followups-1095", "1")}</td>
                        <td data-native-key="lead-followups-1096"></td>
                        <td data-native-key="lead-followups-1097">
                          <button
                            className={ui.className("lead-followups-1098", "btn sm")}
                            data-lrem={"L-0542"}
                            type={"button"}
                            data-native-key="lead-followups-1098"
                            onClick={(event) => ui.activate("lead-followups-1098", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1099"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1100"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1101", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1102") && (
                      <tr
                        className={ui.className("lead-followups-1102", "rw")}
                        data-l={"L-0550"}
                        data-native-key="lead-followups-1102"
                        onClick={(event) => ui.activate("lead-followups-1102", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1103", "sno")}
                          data-native-key="lead-followups-1103"
                        >
                          {ui.text("lead-followups-1104", "26")}
                        </td>
                        <td data-native-key="lead-followups-1105">
                          <b data-native-key="lead-followups-1106">
                            {ui.text("lead-followups-1107", "Nizam Biscuits Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1108">
                            {ui.text("lead-followups-1109", "L-0550 · Patancheru")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1110">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1111"
                          >
                            <span
                              className={ui.className("lead-followups-1112", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1112"
                            >
                              {ui.text("lead-followups-1113", "SV")}
                            </span>
                            {ui.text("lead-followups-1114", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1115">
                          {ui.text("lead-followups-1116", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-1117">
                          {ui.text("lead-followups-1118", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1119">
                            {ui.text(
                              "lead-followups-1120",
                              "Thermic fluid heater 6 L kcal/hr · Hot air generator 3 L kcal/hr",
                            )}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1121">
                          <span
                            className={ui.className("lead-followups-1122", "due")}
                            data-native-key="lead-followups-1122"
                          >
                            {ui.text("lead-followups-1123", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1124">
                          {ui.text("lead-followups-1125", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1126">{ui.text("lead-followups-1127", "1")}</td>
                        <td data-native-key="lead-followups-1128"></td>
                        <td data-native-key="lead-followups-1129">
                          <button
                            className={ui.className("lead-followups-1130", "btn sm")}
                            data-lrem={"L-0550"}
                            type={"button"}
                            data-native-key="lead-followups-1130"
                            onClick={(event) => ui.activate("lead-followups-1130", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1131"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1132"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1133", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1134") && (
                      <tr
                        className={ui.className("lead-followups-1134", "rw")}
                        data-l={"L-0522"}
                        data-native-key="lead-followups-1134"
                        onClick={(event) => ui.activate("lead-followups-1134", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1135", "sno")}
                          data-native-key="lead-followups-1135"
                        >
                          {ui.text("lead-followups-1136", "27")}
                        </td>
                        <td data-native-key="lead-followups-1137">
                          <b data-native-key="lead-followups-1138">
                            {ui.text("lead-followups-1139", "Vizag Hot Mix Infra Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1140">
                            {ui.text("lead-followups-1141", "L-0522 · Visakhapatnam")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1142">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1143"
                          >
                            <span
                              className={ui.className("lead-followups-1144", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1144"
                            >
                              {ui.text("lead-followups-1145", "NK")}
                            </span>
                            {ui.text("lead-followups-1146", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1147">
                          {ui.text("lead-followups-1148", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-1149">
                          {ui.text("lead-followups-1150", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-1151">
                            {ui.text("lead-followups-1152", "1,80,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1153">
                          <span
                            className={ui.className("lead-followups-1154", "due")}
                            data-native-key="lead-followups-1154"
                          >
                            {ui.text("lead-followups-1155", "06 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1156">
                          {ui.text("lead-followups-1157", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1158">{ui.text("lead-followups-1159", "1")}</td>
                        <td data-native-key="lead-followups-1160"></td>
                        <td data-native-key="lead-followups-1161">
                          <button
                            className={ui.className("lead-followups-1162", "btn sm")}
                            data-lrem={"L-0522"}
                            type={"button"}
                            data-native-key="lead-followups-1162"
                            onClick={(event) => ui.activate("lead-followups-1162", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1163"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1164"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1165", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1166") && (
                      <tr
                        className={ui.className("lead-followups-1166", "rw")}
                        data-l={"L-0434"}
                        data-native-key="lead-followups-1166"
                        onClick={(event) => ui.activate("lead-followups-1166", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1167", "sno")}
                          data-native-key="lead-followups-1167"
                        >
                          {ui.text("lead-followups-1168", "28")}
                        </td>
                        <td data-native-key="lead-followups-1169">
                          <b data-native-key="lead-followups-1170">
                            {ui.text("lead-followups-1171", "Vintage Coffee and Beverages Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1172">
                            {ui.text("lead-followups-1173", "L-0434 · Mahabubnagar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1174">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1175"
                          >
                            <span
                              className={ui.className("lead-followups-1176", "avt")}
                              style={{
                                background: "#B8BDB9",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1176"
                            >
                              {ui.text("lead-followups-1177", "?")}
                            </span>
                            {ui.text("lead-followups-1178", "Unassigned")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1179">
                          {ui.text("lead-followups-1180", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-1181">
                          {ui.text("lead-followups-1182", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1183">
                            {ui.text("lead-followups-1184", "to confirm")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1185">
                          <span
                            className={ui.className("lead-followups-1186", "due")}
                            data-native-key="lead-followups-1186"
                          >
                            {ui.text("lead-followups-1187", "06 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1188">
                          {ui.text("lead-followups-1189", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1190">{ui.text("lead-followups-1191", "1")}</td>
                        <td data-native-key="lead-followups-1192"></td>
                        <td data-native-key="lead-followups-1193">
                          <button
                            className={ui.className("lead-followups-1194", "btn sm")}
                            data-lrem={"L-0434"}
                            type={"button"}
                            data-native-key="lead-followups-1194"
                            onClick={(event) => ui.activate("lead-followups-1194", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1195"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1196"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1197", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1198") && (
                      <tr
                        className={ui.className("lead-followups-1198", "rw")}
                        data-l={"L-0214"}
                        data-native-key="lead-followups-1198"
                        onClick={(event) => ui.activate("lead-followups-1198", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1199", "sno")}
                          data-native-key="lead-followups-1199"
                        >
                          {ui.text("lead-followups-1200", "29")}
                        </td>
                        <td data-native-key="lead-followups-1201">
                          <b data-native-key="lead-followups-1202">
                            {ui.text("lead-followups-1203", "Sri Venkateswara Industries")}
                          </b>
                          <small data-native-key="lead-followups-1204">
                            {ui.text("lead-followups-1205", "L-0214 · Pashamylaram")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1206">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1207"
                          >
                            <span
                              className={ui.className("lead-followups-1208", "avt")}
                              title={"Anil"}
                              style={{
                                background: "#C2410C",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1208"
                            >
                              {ui.text("lead-followups-1209", "A")}
                            </span>
                            {ui.text("lead-followups-1210", "Anil")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1211">
                          {ui.text("lead-followups-1212", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-1213">
                          {ui.text("lead-followups-1214", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1215">
                            {ui.text("lead-followups-1216", "22,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1217">
                          <span
                            className={ui.className("lead-followups-1218", "due")}
                            data-native-key="lead-followups-1218"
                          >
                            {ui.text("lead-followups-1219", "06 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1220">
                          {ui.text("lead-followups-1221", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1222"></td>
                        <td data-native-key="lead-followups-1223"></td>
                        <td data-native-key="lead-followups-1224">
                          <button
                            className={ui.className("lead-followups-1225", "btn sm")}
                            data-lrem={"L-0214"}
                            type={"button"}
                            data-native-key="lead-followups-1225"
                            onClick={(event) => ui.activate("lead-followups-1225", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1226"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1227"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1228", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1229") && (
                      <tr
                        className={ui.className("lead-followups-1229", "rw")}
                        data-l={"L-0545"}
                        data-native-key="lead-followups-1229"
                        onClick={(event) => ui.activate("lead-followups-1229", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1230", "sno")}
                          data-native-key="lead-followups-1230"
                        >
                          {ui.text("lead-followups-1231", "30")}
                        </td>
                        <td data-native-key="lead-followups-1232">
                          <b data-native-key="lead-followups-1233">
                            {ui.text("lead-followups-1234", "Sri Lakshmi Dairy Products Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1235">
                            {ui.text("lead-followups-1236", "L-0545 · Shamshabad")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1237">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1238"
                          >
                            <span
                              className={ui.className("lead-followups-1239", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1239"
                            >
                              {ui.text("lead-followups-1240", "SV")}
                            </span>
                            {ui.text("lead-followups-1241", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1242">
                          {ui.text("lead-followups-1243", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-1244">
                          {ui.text("lead-followups-1245", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1246">
                            {ui.text("lead-followups-1247", "Boiler 2 TPH · Hot water generator 3 L kcal/hr")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1248">
                          <span
                            className={ui.className("lead-followups-1249", "due")}
                            data-native-key="lead-followups-1249"
                          >
                            {ui.text("lead-followups-1250", "06 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1251">
                          {ui.text("lead-followups-1252", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1253">{ui.text("lead-followups-1254", "1")}</td>
                        <td data-native-key="lead-followups-1255"></td>
                        <td data-native-key="lead-followups-1256">
                          <button
                            className={ui.className("lead-followups-1257", "btn sm")}
                            data-lrem={"L-0545"}
                            type={"button"}
                            data-native-key="lead-followups-1257"
                            onClick={(event) => ui.activate("lead-followups-1257", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1258"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1259"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1260", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1261") && (
                      <tr
                        className={ui.className("lead-followups-1261", "rw")}
                        data-l={"L-0501"}
                        data-native-key="lead-followups-1261"
                        onClick={(event) => ui.activate("lead-followups-1261", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1262", "sno")}
                          data-native-key="lead-followups-1262"
                        >
                          {ui.text("lead-followups-1263", "31")}
                        </td>
                        <td data-native-key="lead-followups-1264">
                          <b data-native-key="lead-followups-1265">
                            {ui.text("lead-followups-1266", "Rourkela Steel Re-Rolling Mills Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1267">
                            {ui.text("lead-followups-1268", "L-0501 · Rourkela")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1269">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1270"
                          >
                            <span
                              className={ui.className("lead-followups-1271", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1271"
                            >
                              {ui.text("lead-followups-1272", "BN")}
                            </span>
                            {ui.text("lead-followups-1273", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1274">
                          {ui.text("lead-followups-1275", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1276">
                          {ui.text("lead-followups-1277", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1278">
                            {ui.text("lead-followups-1279", "1,56,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1280">
                          <span
                            className={ui.className("lead-followups-1281", "due")}
                            data-native-key="lead-followups-1281"
                          >
                            {ui.text("lead-followups-1282", "07 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1283">
                          {ui.text("lead-followups-1284", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1285">{ui.text("lead-followups-1286", "1")}</td>
                        <td data-native-key="lead-followups-1287"></td>
                        <td data-native-key="lead-followups-1288">
                          <button
                            className={ui.className("lead-followups-1289", "btn sm")}
                            data-lrem={"L-0501"}
                            type={"button"}
                            data-native-key="lead-followups-1289"
                            onClick={(event) => ui.activate("lead-followups-1289", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1290"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1291"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1292", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1293") && (
                      <tr
                        className={ui.className("lead-followups-1293", "rw")}
                        data-l={"L-0540"}
                        data-native-key="lead-followups-1293"
                        onClick={(event) => ui.activate("lead-followups-1293", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1294", "sno")}
                          data-native-key="lead-followups-1294"
                        >
                          {ui.text("lead-followups-1295", "32")}
                        </td>
                        <td data-native-key="lead-followups-1296">
                          <b data-native-key="lead-followups-1297">
                            {ui.text("lead-followups-1298", "Nashik Bio Pharma Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1299">
                            {ui.text("lead-followups-1300", "L-0540 · Nashik")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1301">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1302"
                          >
                            <span
                              className={ui.className("lead-followups-1303", "avt")}
                              title={"Amit Patil"}
                              style={{
                                background: "#9D174D",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1303"
                            >
                              {ui.text("lead-followups-1304", "AP")}
                            </span>
                            {ui.text("lead-followups-1305", "Amit Patil")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1306">
                          {ui.text("lead-followups-1307", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-1308">
                          {ui.text("lead-followups-1309", "HSD / diesel")}
                          <small data-native-key="lead-followups-1310">
                            {ui.text("lead-followups-1311", "60,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1312">
                          <span
                            className={ui.className("lead-followups-1313", "due")}
                            data-native-key="lead-followups-1313"
                          >
                            {ui.text("lead-followups-1314", "07 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1315">
                          {ui.text("lead-followups-1316", "04 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1317">{ui.text("lead-followups-1318", "1")}</td>
                        <td data-native-key="lead-followups-1319"></td>
                        <td data-native-key="lead-followups-1320">
                          <button
                            className={ui.className("lead-followups-1321", "btn sm")}
                            data-lrem={"L-0540"}
                            type={"button"}
                            data-native-key="lead-followups-1321"
                            onClick={(event) => ui.activate("lead-followups-1321", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1322"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1323"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1324", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1325") && (
                      <tr
                        className={ui.className("lead-followups-1325", "rw")}
                        data-l={"L-0549"}
                        data-native-key="lead-followups-1325"
                        onClick={(event) => ui.activate("lead-followups-1325", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1326", "sno")}
                          data-native-key="lead-followups-1326"
                        >
                          {ui.text("lead-followups-1327", "33")}
                        </td>
                        <td data-native-key="lead-followups-1328">
                          <b data-native-key="lead-followups-1329">
                            {ui.text("lead-followups-1330", "Krishna Galvanisers")}
                          </b>
                          <small data-native-key="lead-followups-1331">
                            {ui.text("lead-followups-1332", "L-0549 · Jharsuguda")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1333">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1334"
                          >
                            <span
                              className={ui.className("lead-followups-1335", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1335"
                            >
                              {ui.text("lead-followups-1336", "BN")}
                            </span>
                            {ui.text("lead-followups-1337", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1338">{ui.text("lead-followups-1339", "New")}</td>
                        <td data-native-key="lead-followups-1340">
                          {ui.text("lead-followups-1341", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-1342">
                            {ui.text("lead-followups-1343", "Hot water generator 4 L kcal/hr")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1344">
                          <span
                            className={ui.className("lead-followups-1345", "due")}
                            data-native-key="lead-followups-1345"
                          >
                            {ui.text("lead-followups-1346", "07 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1347">
                          {ui.text("lead-followups-1348", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1349">{ui.text("lead-followups-1350", "1")}</td>
                        <td data-native-key="lead-followups-1351"></td>
                        <td data-native-key="lead-followups-1352">
                          <button
                            className={ui.className("lead-followups-1353", "btn sm")}
                            data-lrem={"L-0549"}
                            type={"button"}
                            data-native-key="lead-followups-1353"
                            onClick={(event) => ui.activate("lead-followups-1353", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1354"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1355"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1356", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1357") && (
                      <tr
                        className={ui.className("lead-followups-1357", "rw")}
                        data-l={"L-0526"}
                        data-native-key="lead-followups-1357"
                        onClick={(event) => ui.activate("lead-followups-1357", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1358", "sno")}
                          data-native-key="lead-followups-1358"
                        >
                          {ui.text("lead-followups-1359", "34")}
                        </td>
                        <td data-native-key="lead-followups-1360">
                          <b data-native-key="lead-followups-1361">
                            {ui.text("lead-followups-1362", "Guntur Spices & Foods")}
                          </b>
                          <small data-native-key="lead-followups-1363">
                            {ui.text("lead-followups-1364", "L-0526 · Guntur")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1365">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1366"
                          >
                            <span
                              className={ui.className("lead-followups-1367", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1367"
                            >
                              {ui.text("lead-followups-1368", "NK")}
                            </span>
                            {ui.text("lead-followups-1369", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1370">
                          {ui.text("lead-followups-1371", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1372">
                          {ui.text("lead-followups-1373", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1374">
                            {ui.text("lead-followups-1375", "39,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1376">
                          <span
                            className={ui.className("lead-followups-1377", "due")}
                            data-native-key="lead-followups-1377"
                          >
                            {ui.text("lead-followups-1378", "08 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1379">
                          {ui.text("lead-followups-1380", "01 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1381">{ui.text("lead-followups-1382", "1")}</td>
                        <td data-native-key="lead-followups-1383"></td>
                        <td data-native-key="lead-followups-1384">
                          <button
                            className={ui.className("lead-followups-1385", "btn sm")}
                            data-lrem={"L-0526"}
                            type={"button"}
                            data-native-key="lead-followups-1385"
                            onClick={(event) => ui.activate("lead-followups-1385", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1386"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1387"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1388", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1389") && (
                      <tr
                        className={ui.className("lead-followups-1389", "rw")}
                        data-l={"L-0435"}
                        data-native-key="lead-followups-1389"
                        onClick={(event) => ui.activate("lead-followups-1389", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1390", "sno")}
                          data-native-key="lead-followups-1390"
                        >
                          {ui.text("lead-followups-1391", "35")}
                        </td>
                        <td data-native-key="lead-followups-1392">
                          <b data-native-key="lead-followups-1393">
                            {ui.text("lead-followups-1394", "Ciro Pharma Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1395">
                            {ui.text("lead-followups-1396", "L-0435 · Siddipet")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1397">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1398"
                          >
                            <span
                              className={ui.className("lead-followups-1399", "avt")}
                              style={{
                                background: "#B8BDB9",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1399"
                            >
                              {ui.text("lead-followups-1400", "?")}
                            </span>
                            {ui.text("lead-followups-1401", "Unassigned")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1402">{ui.text("lead-followups-1403", "New")}</td>
                        <td data-native-key="lead-followups-1404">
                          {ui.text("lead-followups-1405", "Other / to confirm ask on first call")}
                          <small data-native-key="lead-followups-1406">
                            {ui.text("lead-followups-1407", "to confirm")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1408">
                          <span
                            className={ui.className("lead-followups-1409", "due")}
                            data-native-key="lead-followups-1409"
                          >
                            {ui.text("lead-followups-1410", "08 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1411">
                          {ui.text("lead-followups-1412", "06 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1413">{ui.text("lead-followups-1414", "1")}</td>
                        <td data-native-key="lead-followups-1415"></td>
                        <td data-native-key="lead-followups-1416">
                          <button
                            className={ui.className("lead-followups-1417", "btn sm")}
                            data-lrem={"L-0435"}
                            type={"button"}
                            data-native-key="lead-followups-1417"
                            onClick={(event) => ui.activate("lead-followups-1417", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1418"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1419"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1420", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1421") && (
                      <tr
                        className={ui.className("lead-followups-1421", "rw")}
                        data-l={"L-0207"}
                        data-native-key="lead-followups-1421"
                        onClick={(event) => ui.activate("lead-followups-1421", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1422", "sno")}
                          data-native-key="lead-followups-1422"
                        >
                          {ui.text("lead-followups-1423", "36")}
                        </td>
                        <td data-native-key="lead-followups-1424">
                          <b data-native-key="lead-followups-1425">
                            {ui.text("lead-followups-1426", "Venus Polymers")}
                          </b>
                          <small data-native-key="lead-followups-1427">
                            {ui.text("lead-followups-1428", "L-0207 · Cherlapally")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1429">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1430"
                          >
                            <span
                              className={ui.className("lead-followups-1431", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1431"
                            >
                              {ui.text("lead-followups-1432", "A")}
                            </span>
                            {ui.text("lead-followups-1433", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1434">
                          {ui.text("lead-followups-1435", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-1436">
                          {ui.text("lead-followups-1437", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-1438">
                            {ui.text("lead-followups-1439", "11,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1440">
                          <span
                            className={ui.className("lead-followups-1441", "due")}
                            data-native-key="lead-followups-1441"
                          >
                            {ui.text("lead-followups-1442", "08 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1443">
                          {ui.text("lead-followups-1444", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1445"></td>
                        <td data-native-key="lead-followups-1446"></td>
                        <td data-native-key="lead-followups-1447">
                          <button
                            className={ui.className("lead-followups-1448", "btn sm")}
                            data-lrem={"L-0207"}
                            type={"button"}
                            data-native-key="lead-followups-1448"
                            onClick={(event) => ui.activate("lead-followups-1448", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1449"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1450"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1451", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1452") && (
                      <tr
                        className={ui.className("lead-followups-1452", "rw")}
                        data-l={"L-0546"}
                        data-native-key="lead-followups-1452"
                        onClick={(event) => ui.activate("lead-followups-1452", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1453", "sno")}
                          data-native-key="lead-followups-1453"
                        >
                          {ui.text("lead-followups-1454", "37")}
                        </td>
                        <td data-native-key="lead-followups-1455">
                          <b data-native-key="lead-followups-1456">
                            {ui.text("lead-followups-1457", "Mahaveer Textile Processors")}
                          </b>
                          <small data-native-key="lead-followups-1458">
                            {ui.text("lead-followups-1459", "L-0546 · Ichalkaranji")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1460">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1461"
                          >
                            <span
                              className={ui.className("lead-followups-1462", "avt")}
                              title={"Amit Patil"}
                              style={{
                                background: "#9D174D",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1462"
                            >
                              {ui.text("lead-followups-1463", "AP")}
                            </span>
                            {ui.text("lead-followups-1464", "Amit Patil")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1465">
                          {ui.text("lead-followups-1466", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1467">
                          {ui.text("lead-followups-1468", "Indian coal (G-grade)")}
                          <small data-native-key="lead-followups-1469">
                            {ui.text(
                              "lead-followups-1470",
                              "Boiler 4 TPH · Thermic fluid heater 10 L kcal/hr",
                            )}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1471">
                          <span
                            className={ui.className("lead-followups-1472", "due")}
                            data-native-key="lead-followups-1472"
                          >
                            {ui.text("lead-followups-1473", "08 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1474">
                          {ui.text("lead-followups-1475", "01 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1476">{ui.text("lead-followups-1477", "1")}</td>
                        <td data-native-key="lead-followups-1478"></td>
                        <td data-native-key="lead-followups-1479">
                          <button
                            className={ui.className("lead-followups-1480", "btn sm")}
                            data-lrem={"L-0546"}
                            type={"button"}
                            data-native-key="lead-followups-1480"
                            onClick={(event) => ui.activate("lead-followups-1480", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1481"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1482"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1483", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1484") && (
                      <tr
                        className={ui.className("lead-followups-1484", "rw")}
                        data-l={"L-0536"}
                        data-native-key="lead-followups-1484"
                        onClick={(event) => ui.activate("lead-followups-1484", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1485", "sno")}
                          data-native-key="lead-followups-1485"
                        >
                          {ui.text("lead-followups-1486", "38")}
                        </td>
                        <td data-native-key="lead-followups-1487">
                          <b data-native-key="lead-followups-1488">
                            {ui.text("lead-followups-1489", "Hubli Textile Processors")}
                          </b>
                          <small data-native-key="lead-followups-1490">
                            {ui.text("lead-followups-1491", "L-0536 · Hubballi")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1492">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1493"
                          >
                            <span
                              className={ui.className("lead-followups-1494", "avt")}
                              title={"Ravi Teja"}
                              style={{
                                background: "#B45309",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1494"
                            >
                              {ui.text("lead-followups-1495", "RT")}
                            </span>
                            {ui.text("lead-followups-1496", "Ravi Teja")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1497">
                          {ui.text("lead-followups-1498", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-1499">
                          {ui.text("lead-followups-1500", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1501">
                            {ui.text("lead-followups-1502", "84,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1503">
                          <span
                            className={ui.className("lead-followups-1504", "due")}
                            data-native-key="lead-followups-1504"
                          >
                            {ui.text("lead-followups-1505", "09 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1506">
                          {ui.text("lead-followups-1507", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1508">{ui.text("lead-followups-1509", "1")}</td>
                        <td data-native-key="lead-followups-1510"></td>
                        <td data-native-key="lead-followups-1511">
                          <button
                            className={ui.className("lead-followups-1512", "btn sm")}
                            data-lrem={"L-0536"}
                            type={"button"}
                            data-native-key="lead-followups-1512"
                            onClick={(event) => ui.activate("lead-followups-1512", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1513"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1514"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1515", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1516") && (
                      <tr
                        className={ui.className("lead-followups-1516", "rw")}
                        data-l={"L-0544"}
                        data-native-key="lead-followups-1516"
                        onClick={(event) => ui.activate("lead-followups-1516", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1517", "sno")}
                          data-native-key="lead-followups-1517"
                        >
                          {ui.text("lead-followups-1518", "39")}
                        </td>
                        <td data-native-key="lead-followups-1519">
                          <b data-native-key="lead-followups-1520">
                            {ui.text("lead-followups-1521", "Hyderabad Food Court Co.")}
                          </b>
                          <small data-native-key="lead-followups-1522">
                            {ui.text("lead-followups-1523", "L-0544 · Hitec City")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1524">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1525"
                          >
                            <span
                              className={ui.className("lead-followups-1526", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1526"
                            >
                              {ui.text("lead-followups-1527", "NK")}
                            </span>
                            {ui.text("lead-followups-1528", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1529">
                          {ui.text("lead-followups-1530", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1531">
                          {ui.text("lead-followups-1532", "LPG cylinders")}
                          <small data-native-key="lead-followups-1533">
                            {ui.text(
                              "lead-followups-1534",
                              "19 kg Go Gas × 900 + 47.5 kg Local refiller × 120 a month",
                            )}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1535">
                          <span
                            className={ui.className("lead-followups-1536", "due")}
                            data-native-key="lead-followups-1536"
                          >
                            {ui.text("lead-followups-1537", "09 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1538">
                          {ui.text("lead-followups-1539", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1540">{ui.text("lead-followups-1541", "1")}</td>
                        <td data-native-key="lead-followups-1542"></td>
                        <td data-native-key="lead-followups-1543">
                          <button
                            className={ui.className("lead-followups-1544", "btn sm")}
                            data-lrem={"L-0544"}
                            type={"button"}
                            data-native-key="lead-followups-1544"
                            onClick={(event) => ui.activate("lead-followups-1544", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1545"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1546"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1547", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1548") && (
                      <tr
                        className={ui.className("lead-followups-1548", "rw")}
                        data-l={"L-0516"}
                        data-native-key="lead-followups-1548"
                        onClick={(event) => ui.activate("lead-followups-1548", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1549", "sno")}
                          data-native-key="lead-followups-1549"
                        >
                          {ui.text("lead-followups-1550", "40")}
                        </td>
                        <td data-native-key="lead-followups-1551">
                          <b data-native-key="lead-followups-1552">
                            {ui.text("lead-followups-1553", "Utkal Dairy Cooperative")}
                          </b>
                          <small data-native-key="lead-followups-1554">
                            {ui.text("lead-followups-1555", "L-0516 · Bhubaneswar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1556">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1557"
                          >
                            <span
                              className={ui.className("lead-followups-1558", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1558"
                            >
                              {ui.text("lead-followups-1559", "BN")}
                            </span>
                            {ui.text("lead-followups-1560", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1561">{ui.text("lead-followups-1562", "New")}</td>
                        <td data-native-key="lead-followups-1563">
                          {ui.text("lead-followups-1564", "Indian coal (G-grade)")}
                          <small data-native-key="lead-followups-1565">
                            {ui.text("lead-followups-1566", "to confirm")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1567">
                          <span
                            className={ui.className("lead-followups-1568", "due")}
                            data-native-key="lead-followups-1568"
                          >
                            {ui.text("lead-followups-1569", "10 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1570">
                          {ui.text("lead-followups-1571", "08 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1572">{ui.text("lead-followups-1573", "1")}</td>
                        <td data-native-key="lead-followups-1574"></td>
                        <td data-native-key="lead-followups-1575">
                          <button
                            className={ui.className("lead-followups-1576", "btn sm")}
                            data-lrem={"L-0516"}
                            type={"button"}
                            data-native-key="lead-followups-1576"
                            onClick={(event) => ui.activate("lead-followups-1576", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1577"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1578"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1579", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1580") && (
                      <tr
                        className={ui.className("lead-followups-1580", "rw")}
                        data-l={"L-0463"}
                        data-native-key="lead-followups-1580"
                        onClick={(event) => ui.activate("lead-followups-1580", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1581", "sno")}
                          data-native-key="lead-followups-1581"
                        >
                          {ui.text("lead-followups-1582", "41")}
                        </td>
                        <td data-native-key="lead-followups-1583">
                          <b data-native-key="lead-followups-1584">
                            {ui.text("lead-followups-1585", "Khadyam Tiffins")}
                          </b>
                          <small data-native-key="lead-followups-1586">
                            {ui.text("lead-followups-1587", "L-0463 · Uppal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1588">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1589"
                          >
                            <span
                              className={ui.className("lead-followups-1590", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1590"
                            >
                              {ui.text("lead-followups-1591", "SV")}
                            </span>
                            {ui.text("lead-followups-1592", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1593">
                          {ui.text("lead-followups-1594", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1595">
                          {ui.text("lead-followups-1596", "LPG cylinders")}
                          <small data-native-key="lead-followups-1597">
                            {ui.text("lead-followups-1598", "19 kg Super Gas × 8 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1599">
                          <span
                            className={ui.className("lead-followups-1600", "due")}
                            data-native-key="lead-followups-1600"
                          >
                            {ui.text("lead-followups-1601", "10 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1602">
                          {ui.text("lead-followups-1603", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1604">{ui.text("lead-followups-1605", "1")}</td>
                        <td data-native-key="lead-followups-1606"></td>
                        <td data-native-key="lead-followups-1607">
                          <button
                            className={ui.className("lead-followups-1608", "btn sm")}
                            data-lrem={"L-0463"}
                            type={"button"}
                            data-native-key="lead-followups-1608"
                            onClick={(event) => ui.activate("lead-followups-1608", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1609"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1610"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1611", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1612") && (
                      <tr
                        className={ui.className("lead-followups-1612", "rw")}
                        data-l={"L-0372"}
                        data-native-key="lead-followups-1612"
                        onClick={(event) => ui.activate("lead-followups-1612", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1613", "sno")}
                          data-native-key="lead-followups-1613"
                        >
                          {ui.text("lead-followups-1614", "42")}
                        </td>
                        <td data-native-key="lead-followups-1615">
                          <b data-native-key="lead-followups-1616">
                            {ui.text("lead-followups-1617", "SAPL Industries")}
                          </b>
                          <small data-native-key="lead-followups-1618">
                            {ui.text("lead-followups-1619", "L-0372 · Patancheru")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1620">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1621"
                          >
                            <span
                              className={ui.className("lead-followups-1622", "avt")}
                              title={"Dhiraj"}
                              style={{
                                background: "#E0574F",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1622"
                            >
                              {ui.text("lead-followups-1623", "D")}
                            </span>
                            {ui.text("lead-followups-1624", "Dhiraj")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1625">
                          {ui.text("lead-followups-1626", "On Hold")}
                        </td>
                        <td data-native-key="lead-followups-1627">
                          {ui.text("lead-followups-1628", "HSD / diesel")}
                          <small data-native-key="lead-followups-1629">
                            {ui.text("lead-followups-1630", "12,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1631">
                          <span
                            className={ui.className("lead-followups-1632", "due")}
                            data-native-key="lead-followups-1632"
                          >
                            {ui.text("lead-followups-1633", "15 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1634">
                          {ui.text("lead-followups-1635", "15 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1636">{ui.text("lead-followups-1637", "1")}</td>
                        <td data-native-key="lead-followups-1638"></td>
                        <td data-native-key="lead-followups-1639">
                          <button
                            className={ui.className("lead-followups-1640", "btn sm")}
                            data-lrem={"L-0372"}
                            type={"button"}
                            data-native-key="lead-followups-1640"
                            onClick={(event) => ui.activate("lead-followups-1640", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1641"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1642"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1643", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                  </>,
                )}
              </tbody>
            </table>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="lead-followups">
      <aside className={ui.className("lead-followups-1", "side")} data-native-key="lead-followups-1">
        {ui.text("lead-followups-2", "\n  ")}
        <div className={ui.className("lead-followups-3", "brand")} data-native-key="lead-followups-3">
          <img
            className={ui.className("lead-followups-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="lead-followups-4"
          />
        </div>
        {ui.text("lead-followups-5", "\n  ")}
        <nav
          className={ui.className("lead-followups-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="lead-followups-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="lead-followups-7"
            onClick={(event) => ui.activate("lead-followups-7", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="lead-followups-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="lead-followups-10"></path>
            </svg>
            {ui.text("lead-followups-11", "Today")}
            <span className={ui.className("lead-followups-12", "nw")} data-native-key="lead-followups-12">
              {ui.text("lead-followups-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="lead-followups-14"
            onClick={(event) => ui.activate("lead-followups-14", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="lead-followups-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="lead-followups-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="lead-followups-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="lead-followups-19"></rect>
            </svg>
            {ui.text("lead-followups-20", "Dashboard")}
            <span className={ui.className("lead-followups-21", "nw")} data-native-key="lead-followups-21">
              {ui.text("lead-followups-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="lead-followups-23"
            onClick={(event) => ui.activate("lead-followups-23", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="lead-followups-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="lead-followups-26"></path>
            </svg>
            {ui.text("lead-followups-27", "Tasks")}
            <span
              className={ui.className("lead-followups-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="lead-followups-28"
              onClick={(event) => ui.activate("lead-followups-28", event)}
            >
              {ui.text("lead-followups-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            className={ui.className("lead-followups-30", "on")}
            aria-current={"page"}
            title={"Opens the Leads tab"}
            data-native-key="lead-followups-30"
            onClick={(event) => ui.activate("lead-followups-30", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="lead-followups-32"></path>
            </svg>
            {ui.text("lead-followups-33", "Leads")}
            <span
              className={ui.className("lead-followups-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="lead-followups-34"
              onClick={(event) => ui.activate("lead-followups-34", event)}
            >
              {ui.text("lead-followups-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="lead-followups-36"
            onClick={(event) => ui.activate("lead-followups-36", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="lead-followups-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="lead-followups-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="lead-followups-40"></circle>
            </svg>
            {ui.text("lead-followups-41", "Vendors")}
            <span
              className={ui.className("lead-followups-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="lead-followups-42"
              onClick={(event) => ui.activate("lead-followups-42", event)}
            >
              {ui.text("lead-followups-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="lead-followups-44"
            onClick={(event) => ui.activate("lead-followups-44", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="lead-followups-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="lead-followups-47"></path>
            </svg>
            {ui.text("lead-followups-48", "Inventory")}
            <span className={ui.className("lead-followups-49", "nw")} data-native-key="lead-followups-49">
              {ui.text("lead-followups-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="lead-followups-51"
            onClick={(event) => ui.activate("lead-followups-51", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="lead-followups-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="lead-followups-54"></path>
            </svg>
            {ui.text("lead-followups-55", "People")}
            <span className={ui.className("lead-followups-56", "nw")} data-native-key="lead-followups-56">
              {ui.text("lead-followups-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="lead-followups-58"
            onClick={(event) => ui.activate("lead-followups-58", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="lead-followups-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="lead-followups-61"></path>
            </svg>
            {ui.text("lead-followups-62", "Leave")}
            <span className={ui.className("lead-followups-63", "nw")} data-native-key="lead-followups-63">
              {ui.text("lead-followups-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="lead-followups-65"
            onClick={(event) => ui.activate("lead-followups-65", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="lead-followups-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="lead-followups-68"
              ></path>
            </svg>
            {ui.text("lead-followups-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="lead-followups-70"
            onClick={(event) => ui.activate("lead-followups-70", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="lead-followups-72"
              ></path>
            </svg>
            {ui.text("lead-followups-73", "Announcements")}
            <span className={ui.className("lead-followups-74", "nw")} data-native-key="lead-followups-74">
              {ui.text("lead-followups-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="lead-followups-76"
            onClick={(event) => ui.activate("lead-followups-76", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-77"
            >
              <path d={"M3 3v18h18"} data-native-key="lead-followups-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="lead-followups-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="lead-followups-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="lead-followups-81"></rect>
            </svg>
            {ui.text("lead-followups-82", "Reports")}
          </a>
          <h6 data-native-key="lead-followups-83">{ui.text("lead-followups-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="lead-followups-85"
            onClick={(event) => ui.activate("lead-followups-85", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="lead-followups-87"
              ></path>
            </svg>
            {ui.text("lead-followups-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="lead-followups-89"
            onClick={(event) => ui.activate("lead-followups-89", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="lead-followups-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="lead-followups-92"
              ></path>
            </svg>
            {ui.text("lead-followups-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="lead-followups-94"
            onClick={(event) => ui.activate("lead-followups-94", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="lead-followups-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="lead-followups-97"></path>
            </svg>
            {ui.text("lead-followups-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="lead-followups-99"
            onClick={(event) => ui.activate("lead-followups-99", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="lead-followups-101"
              ></path>
            </svg>
            {ui.text("lead-followups-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="lead-followups-103"
            onClick={(event) => ui.activate("lead-followups-103", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="lead-followups-105"></path>
            </svg>
            {ui.text("lead-followups-106", "System activity")}
            <span className={ui.className("lead-followups-107", "nw")} data-native-key="lead-followups-107">
              {ui.text("lead-followups-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="lead-followups-109"
            onClick={(event) => ui.activate("lead-followups-109", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="lead-followups-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="lead-followups-112"></path>
            </svg>
            {ui.text("lead-followups-113", "Reporting timings")}
            <span className={ui.className("lead-followups-114", "nw")} data-native-key="lead-followups-114">
              {ui.text("lead-followups-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="lead-followups-116"
            onClick={(event) => ui.activate("lead-followups-116", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="lead-followups-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="lead-followups-119"
              ></path>
            </svg>
            {ui.text("lead-followups-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="lead-followups-121"
            onClick={(event) => ui.activate("lead-followups-121", event)}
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
              aria-hidden={"true"}
              data-native-key="lead-followups-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="lead-followups-123"
              ></path>
            </svg>
            {ui.text("lead-followups-124", "Trash")}
            <span className={ui.className("lead-followups-125", "nw")} data-native-key="lead-followups-125">
              {ui.text("lead-followups-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("lead-followups-127", "\n  ")}
        <div
          className={ui.className("lead-followups-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="lead-followups-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("lead-followups-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="lead-followups-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="lead-followups-131">
            <div
              className={ui.className("lead-followups-132", "ws-name")}
              data-native-key="lead-followups-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("lead-followups-134", "ws-meta")}
              data-native-key="lead-followups-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("lead-followups-136", "\n")}
      </aside>
      {ui.text("lead-followups-137", "\n")}
      <div className={ui.className("lead-followups-138", "main")} data-native-key="lead-followups-138">
        {ui.text("lead-followups-139", "\n  ")}
        <header className={ui.className("lead-followups-140", "top")} data-native-key="lead-followups-140">
          {ui.text("lead-followups-141", "\n    ")}
          <div
            className={ui.className("lead-followups-142", "crumb")}
            id={"crumb"}
            data-native-key="lead-followups-142"
          >
            {ui.text("lead-followups-143", "Workspace › ")}
            <b data-native-key="lead-followups-144">{ui.text("lead-followups-145", "Leads")}</b>
          </div>
          {ui.text("lead-followups-146", "\n    ")}
          <div
            className={ui.className("lead-followups-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="lead-followups-147"
            onClick={(event) => ui.activate("lead-followups-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="lead-followups-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="lead-followups-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="lead-followups-150"></path>
            </svg>
            {ui.text("lead-followups-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("lead-followups-152", "\n    ")}
          {ui.text("lead-followups-153", "\n    ")}
          <div
            className={ui.className("lead-followups-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="lead-followups-154"
            onClick={(event) => ui.account(event)}
          >
            <svg
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#B5472B"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="lead-followups-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="lead-followups-156"
              ></path>
            </svg>
            <span
              className={ui.className("lead-followups-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="lead-followups-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="lead-followups-159">
              <b data-native-key="lead-followups-160">{ui.identity("name")}</b>
              <small data-native-key="lead-followups-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("lead-followups-164", "\n  ")}
        </header>
        {ui.text("lead-followups-165", "\n  ")}
        <div
          className={ui.className("lead-followups-166", "wrap")}
          id={"view"}
          data-native-key="lead-followups-166"
        >
          <div className={ui.className("lead-followups-167", "hd")} data-native-key="lead-followups-167">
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
          </div>
          <div className={ui.className("lead-followups-180", "kpis dk")} data-native-key="lead-followups-180">
            <div className={ui.className("lead-followups-181", "kpi")} data-native-key="lead-followups-181">
              <div className={ui.className("lead-followups-182", "l")} data-native-key="lead-followups-182">
                {ui.text("lead-followups-183", "Leads")}
              </div>
              <div className={ui.className("lead-followups-184", "v")} data-native-key="lead-followups-184">
                {ui.text("lead-followups-185", "42")}
              </div>
              <div className={ui.className("lead-followups-186", "s")} data-native-key="lead-followups-186">
                {ui.text("lead-followups-187", "in this view")}
              </div>
            </div>
            <div className={ui.className("lead-followups-188", "kpi")} data-native-key="lead-followups-188">
              <div className={ui.className("lead-followups-189", "l")} data-native-key="lead-followups-189">
                {ui.text("lead-followups-190", "Follow-up overdue")}
              </div>
              <div
                className={ui.className("lead-followups-191", "v")}
                style={{ color: "var(--red)" }}
                data-native-key="lead-followups-191"
              >
                {ui.text("lead-followups-192", "7")}
              </div>
              <div className={ui.className("lead-followups-193", "s")} data-native-key="lead-followups-193">
                {ui.text("lead-followups-194", "need a reminder")}
              </div>
            </div>
            <div className={ui.className("lead-followups-195", "kpi")} data-native-key="lead-followups-195">
              <div className={ui.className("lead-followups-196", "l")} data-native-key="lead-followups-196">
                {ui.text("lead-followups-197", "Due today")}
              </div>
              <div className={ui.className("lead-followups-198", "v")} data-native-key="lead-followups-198">
                {ui.text("lead-followups-199", "4")}
              </div>
              <div className={ui.className("lead-followups-200", "s")} data-native-key="lead-followups-200">
                {ui.text("lead-followups-201", "follow-ups")}
              </div>
            </div>
            <div className={ui.className("lead-followups-202", "kpi")} data-native-key="lead-followups-202">
              <div className={ui.className("lead-followups-203", "l")} data-native-key="lead-followups-203">
                {ui.text("lead-followups-204", "Reminders running")}
              </div>
              <div className={ui.className("lead-followups-205", "v")} data-native-key="lead-followups-205">
                {ui.text("lead-followups-206", "2")}
              </div>
              <div className={ui.className("lead-followups-207", "s")} data-native-key="lead-followups-207">
                {ui.text("lead-followups-208", "sent or scheduled")}
              </div>
            </div>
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
                <option data-native-key="lead-followups-222">
                  {ui.text("lead-followups-223", "All owners")}
                </option>
                {ui.followUpOwners().map((owner) => <option key={owner} value={owner}>{owner}</option>)}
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
                <option data-native-key="lead-followups-247">
                  {ui.text("lead-followups-248", "All stages")}
                </option>
                {ui.followUpStages().map((stage) => <option key={stage} value={stage}>{stage}</option>)}
              </select>
            </div>
            <div className={ui.className("lead-followups-267", "fl")} data-native-key="lead-followups-267">
              <label data-native-key="lead-followups-268">
                {ui.text("lead-followups-269", "Next follow-up")}
              </label>
              <div className={ui.className("lead-followups-270", "grp")} data-native-key="lead-followups-270">
                <button
                  className={ui.className("lead-followups-271", "pc on")}
                  data-fu={"all"}
                  type={"button"}
                  data-native-key="lead-followups-271"
                  onClick={(event) => ui.activate("lead-followups-271", event)}
                >
                  {ui.text("lead-followups-272", "Any")}
                </button>
                <button
                  className={ui.className("lead-followups-273", "pc")}
                  data-fu={"over"}
                  type={"button"}
                  data-native-key="lead-followups-273"
                  onClick={(event) => ui.activate("lead-followups-273", event)}
                >
                  {ui.text("lead-followups-274", "Overdue")}
                </button>
                <button
                  className={ui.className("lead-followups-275", "pc")}
                  data-fu={"today"}
                  type={"button"}
                  data-native-key="lead-followups-275"
                  onClick={(event) => ui.activate("lead-followups-275", event)}
                >
                  {ui.text("lead-followups-276", "Today")}
                </button>
                <button
                  className={ui.className("lead-followups-277", "pc")}
                  data-fu={"week"}
                  type={"button"}
                  data-native-key="lead-followups-277"
                  onClick={(event) => ui.activate("lead-followups-277", event)}
                >
                  {ui.text("lead-followups-278", "This week")}
                </button>
              </div>
            </div>
          </div>
          <div className={ui.className("lead-followups-279", "tw")} data-native-key="lead-followups-279">
            <table className={ui.className("lead-followups-280", "at")} data-native-key="lead-followups-280">
              <tbody data-native-key="lead-followups-281">
                {ui.rows(
                  "lead-followups-281",
                  <>
                    <tr
                      data-native-key="lead-followups-282"
                      onClick={(event) => ui.activate("lead-followups-282", event)}
                    >
                      <th
                        className={ui.className("lead-followups-283", "sno")}
                        data-native-key="lead-followups-283"
                        onClick={(event) => ui.activate("lead-followups-283", event)}
                      >
                        {ui.text("lead-followups-284", "S.No")}
                      </th>
                      <th
                        data-native-key="lead-followups-285"
                        onClick={(event) => ui.activate("lead-followups-285", event)}
                      >
                        {ui.text("lead-followups-286", "Lead")}
                      </th>
                      <th
                        data-native-key="lead-followups-287"
                        onClick={(event) => ui.activate("lead-followups-287", event)}
                      >
                        {ui.text("lead-followups-288", "Owner")}
                      </th>
                      <th
                        data-native-key="lead-followups-289"
                        onClick={(event) => ui.activate("lead-followups-289", event)}
                      >
                        {ui.text("lead-followups-290", "Stage")}
                      </th>
                      <th
                        data-native-key="lead-followups-291"
                        onClick={(event) => ui.activate("lead-followups-291", event)}
                      >
                        {ui.text("lead-followups-292", "Fuel · volume")}
                      </th>
                      <th
                        data-native-key="lead-followups-293"
                        onClick={(event) => ui.activate("lead-followups-293", event)}
                      >
                        {ui.text("lead-followups-294", "Next follow-up")}
                      </th>
                      <th
                        data-native-key="lead-followups-295"
                        onClick={(event) => ui.activate("lead-followups-295", event)}
                      >
                        {ui.text("lead-followups-296", "Last update")}
                      </th>
                      <th
                        data-native-key="lead-followups-297"
                        onClick={(event) => ui.activate("lead-followups-297", event)}
                      >
                        <svg
                          width={"12"}
                          height={"12"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="lead-followups-298"
                        >
                          <path
                            d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                            data-native-key="lead-followups-299"
                          ></path>
                        </svg>
                      </th>
                      <th
                        data-native-key="lead-followups-300"
                        onClick={(event) => ui.activate("lead-followups-300", event)}
                      >
                        <svg
                          width={"12"}
                          height={"12"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="lead-followups-301"
                        >
                          <path
                            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                            data-native-key="lead-followups-302"
                          ></path>
                        </svg>
                      </th>
                      <th
                        data-native-key="lead-followups-303"
                        onClick={(event) => ui.activate("lead-followups-303", event)}
                      ></th>
                    </tr>
                    {ui.visible("lead-followups-304") && (
                      <tr
                        className={ui.className("lead-followups-304", "rw")}
                        data-l={"L-0458"}
                        data-native-key="lead-followups-304"
                        onClick={(event) => ui.activate("lead-followups-304", event)}
                      >
                        <td
                          className={ui.className("lead-followups-305", "sno")}
                          data-native-key="lead-followups-305"
                        >
                          {ui.text("lead-followups-306", "1")}
                        </td>
                        <td data-native-key="lead-followups-307">
                          <b data-native-key="lead-followups-308">
                            {ui.text("lead-followups-309", "Dwarka Tiffins")}
                          </b>
                          <small data-native-key="lead-followups-310">
                            {ui.text("lead-followups-311", "L-0458 · Lakdi-ka-pul")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-312">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-313"
                          >
                            <span
                              className={ui.className("lead-followups-314", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-314"
                            >
                              {ui.text("lead-followups-315", "SV")}
                            </span>
                            {ui.text("lead-followups-316", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-317">
                          {ui.text("lead-followups-318", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-319">
                          {ui.text("lead-followups-320", "LPG cylinders")}
                          <small data-native-key="lead-followups-321">
                            {ui.text("lead-followups-322", "19 kg HP × 12 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-323">
                          <span
                            className={ui.className("lead-followups-324", "due over")}
                            data-native-key="lead-followups-324"
                          >
                            {ui.text("lead-followups-325", "28 Nov 2026 · 5 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-326">
                          {ui.text("lead-followups-327", "24 Nov")}
                        </td>
                        <td data-native-key="lead-followups-328">{ui.text("lead-followups-329", "1")}</td>
                        <td data-native-key="lead-followups-330"></td>
                        <td data-native-key="lead-followups-331">
                          <button
                            className={ui.className("lead-followups-332", "btn sm")}
                            data-lrem={"L-0458"}
                            type={"button"}
                            data-native-key="lead-followups-332"
                            onClick={(event) => ui.activate("lead-followups-332", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-333"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-334"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-335", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-336") && (
                      <tr
                        className={ui.className("lead-followups-336", "rw")}
                        data-l={"L-0203"}
                        data-native-key="lead-followups-336"
                        onClick={(event) => ui.activate("lead-followups-336", event)}
                      >
                        <td
                          className={ui.className("lead-followups-337", "sno")}
                          data-native-key="lead-followups-337"
                        >
                          {ui.text("lead-followups-338", "2")}
                        </td>
                        <td data-native-key="lead-followups-339">
                          <b data-native-key="lead-followups-340">
                            {ui.text("lead-followups-341", "Hyderabad Forgings")}
                          </b>
                          <small data-native-key="lead-followups-342">
                            {ui.text("lead-followups-343", "L-0203 · Balanagar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-344">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-345"
                          >
                            <span
                              className={ui.className("lead-followups-346", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-346"
                            >
                              {ui.text("lead-followups-347", "A")}
                            </span>
                            {ui.text("lead-followups-348", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-349">
                          {ui.text("lead-followups-350", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-351">
                          {ui.text("lead-followups-352", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-353">
                            {ui.text("lead-followups-354", "30,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-355">
                          <span
                            className={ui.className("lead-followups-356", "due over")}
                            data-native-key="lead-followups-356"
                          >
                            {ui.text("lead-followups-357", "29 Nov 2026 · 4 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-358">
                          {ui.text("lead-followups-359", "25 Nov")}
                        </td>
                        <td data-native-key="lead-followups-360"></td>
                        <td data-native-key="lead-followups-361">{ui.text("lead-followups-362", "1")}</td>
                        <td data-native-key="lead-followups-363">
                          <button
                            className={ui.className("lead-followups-364", "btn sm")}
                            data-lrem={"L-0203"}
                            type={"button"}
                            data-native-key="lead-followups-364"
                            onClick={(event) => ui.activate("lead-followups-364", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-365"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-366"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-367", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-368") && (
                      <tr
                        className={ui.className("lead-followups-368", "rw")}
                        data-l={"L-0512"}
                        data-native-key="lead-followups-368"
                        onClick={(event) => ui.activate("lead-followups-368", event)}
                      >
                        <td
                          className={ui.className("lead-followups-369", "sno")}
                          data-native-key="lead-followups-369"
                        >
                          {ui.text("lead-followups-370", "3")}
                        </td>
                        <td data-native-key="lead-followups-371">
                          <b data-native-key="lead-followups-372">
                            {ui.text("lead-followups-373", "Cuttack Agro Oils Ltd")}
                          </b>
                          <small data-native-key="lead-followups-374">
                            {ui.text("lead-followups-375", "L-0512 · Cuttack")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-376">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-377"
                          >
                            <span
                              className={ui.className("lead-followups-378", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-378"
                            >
                              {ui.text("lead-followups-379", "BN")}
                            </span>
                            {ui.text("lead-followups-380", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-381">
                          {ui.text("lead-followups-382", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-383">
                          {ui.text("lead-followups-384", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-385">
                            {ui.text("lead-followups-386", "84,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-387">
                          <span
                            className={ui.className("lead-followups-388", "due over")}
                            data-native-key="lead-followups-388"
                          >
                            {ui.text("lead-followups-389", "01 Dec 2026 · 2 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-390">
                          {ui.text("lead-followups-391", "28 Nov")}
                        </td>
                        <td data-native-key="lead-followups-392">{ui.text("lead-followups-393", "1")}</td>
                        <td data-native-key="lead-followups-394"></td>
                        <td data-native-key="lead-followups-395">
                          <button
                            className={ui.className("lead-followups-396", "btn sm")}
                            data-lrem={"L-0512"}
                            type={"button"}
                            data-native-key="lead-followups-396"
                            onClick={(event) => ui.activate("lead-followups-396", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-397"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-398"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-399", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-400") && (
                      <tr
                        className={ui.className("lead-followups-400", "rw")}
                        data-l={"L-0176"}
                        data-native-key="lead-followups-400"
                        onClick={(event) => ui.activate("lead-followups-400", event)}
                      >
                        <td
                          className={ui.className("lead-followups-401", "sno")}
                          data-native-key="lead-followups-401"
                        >
                          {ui.text("lead-followups-402", "4")}
                        </td>
                        <td data-native-key="lead-followups-403">
                          <b data-native-key="lead-followups-404">
                            {ui.text("lead-followups-405", "Bharat Polymers")}
                          </b>
                          <small data-native-key="lead-followups-406">
                            {ui.text("lead-followups-407", "L-0176 · Jeedimetla")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-408">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-409"
                          >
                            <span
                              className={ui.className("lead-followups-410", "avt")}
                              title={"Ravi Kumar"}
                              style={{
                                background: "#0F766E",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-410"
                            >
                              {ui.text("lead-followups-411", "RK")}
                            </span>
                            {ui.text("lead-followups-412", "Ravi Kumar")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-413">
                          {ui.text("lead-followups-414", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-415">
                          {ui.text("lead-followups-416", "HSD / diesel")}
                          <small data-native-key="lead-followups-417">
                            {ui.text("lead-followups-418", "6,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-419">
                          <span
                            className={ui.className("lead-followups-420", "due over")}
                            data-native-key="lead-followups-420"
                          >
                            {ui.text("lead-followups-421", "01 Dec 2026 · 2 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-422">
                          {ui.text("lead-followups-423", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-424">{ui.text("lead-followups-425", "1")}</td>
                        <td data-native-key="lead-followups-426">{ui.text("lead-followups-427", "1")}</td>
                        <td data-native-key="lead-followups-428">
                          <button
                            className={ui.className("lead-followups-429", "btn sm")}
                            data-lrem={"L-0176"}
                            type={"button"}
                            data-native-key="lead-followups-429"
                            onClick={(event) => ui.activate("lead-followups-429", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-430"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-431"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-432", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-433") && (
                      <tr
                        className={ui.className("lead-followups-433", "rw")}
                        data-l={"L-0398"}
                        data-native-key="lead-followups-433"
                        onClick={(event) => ui.activate("lead-followups-433", event)}
                      >
                        <td
                          className={ui.className("lead-followups-434", "sno")}
                          data-native-key="lead-followups-434"
                        >
                          {ui.text("lead-followups-435", "5")}
                        </td>
                        <td data-native-key="lead-followups-436">
                          <b data-native-key="lead-followups-437">
                            {ui.text("lead-followups-438", "KNR Constructions Ltd")}
                          </b>
                          <small data-native-key="lead-followups-439">
                            {ui.text("lead-followups-440", "L-0398 · Hyderabad")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-441">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-442"
                          >
                            <span
                              className={ui.className("lead-followups-443", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-443"
                            >
                              {ui.text("lead-followups-444", "SV")}
                            </span>
                            {ui.text("lead-followups-445", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-446">
                          {ui.text("lead-followups-447", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-448">
                          {ui.text("lead-followups-449", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-450">
                            {ui.text("lead-followups-451", "2,10,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-452">
                          <span
                            className={ui.className("lead-followups-453", "due over")}
                            data-native-key="lead-followups-453"
                          >
                            {ui.text("lead-followups-454", "02 Dec 2026 · 1 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-455">
                          {ui.text("lead-followups-456", "29 Nov")}
                        </td>
                        <td data-native-key="lead-followups-457">{ui.text("lead-followups-458", "1")}</td>
                        <td data-native-key="lead-followups-459"></td>
                        <td data-native-key="lead-followups-460">
                          <button
                            className={ui.className("lead-followups-461", "btn sm")}
                            data-lrem={"L-0398"}
                            type={"button"}
                            data-native-key="lead-followups-461"
                            onClick={(event) => ui.activate("lead-followups-461", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-462"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-463"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-464", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-465") && (
                      <tr
                        className={ui.className("lead-followups-465", "rw")}
                        data-l={"L-0530"}
                        data-native-key="lead-followups-465"
                        onClick={(event) => ui.activate("lead-followups-465", event)}
                      >
                        <td
                          className={ui.className("lead-followups-466", "sno")}
                          data-native-key="lead-followups-466"
                        >
                          {ui.text("lead-followups-467", "6")}
                        </td>
                        <td data-native-key="lead-followups-468">
                          <b data-native-key="lead-followups-469">
                            {ui.text("lead-followups-470", "Nellore Aqua Feeds Ltd")}
                          </b>
                          <small data-native-key="lead-followups-471">
                            {ui.text("lead-followups-472", "L-0530 · Nellore")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-473">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-474"
                          >
                            <span
                              className={ui.className("lead-followups-475", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-475"
                            >
                              {ui.text("lead-followups-476", "NK")}
                            </span>
                            {ui.text("lead-followups-477", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-478">{ui.text("lead-followups-479", "New")}</td>
                        <td data-native-key="lead-followups-480">
                          {ui.text("lead-followups-481", "HSD / diesel")}
                          <small data-native-key="lead-followups-482">
                            {ui.text("lead-followups-483", "31,200 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-484">
                          <span
                            className={ui.className("lead-followups-485", "due over")}
                            data-native-key="lead-followups-485"
                          >
                            {ui.text("lead-followups-486", "02 Dec 2026 · 1 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-487">
                          {ui.text("lead-followups-488", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-489">{ui.text("lead-followups-490", "1")}</td>
                        <td data-native-key="lead-followups-491"></td>
                        <td data-native-key="lead-followups-492">
                          <button
                            className={ui.className("lead-followups-493", "btn sm")}
                            data-lrem={"L-0530"}
                            type={"button"}
                            data-native-key="lead-followups-493"
                            onClick={(event) => ui.activate("lead-followups-493", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-494"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-495"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-496", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-497") && (
                      <tr
                        className={ui.className("lead-followups-497", "rw")}
                        data-l={"L-0190"}
                        data-native-key="lead-followups-497"
                        onClick={(event) => ui.activate("lead-followups-497", event)}
                      >
                        <td
                          className={ui.className("lead-followups-498", "sno")}
                          data-native-key="lead-followups-498"
                        >
                          {ui.text("lead-followups-499", "7")}
                        </td>
                        <td data-native-key="lead-followups-500">
                          <b data-native-key="lead-followups-501">
                            {ui.text("lead-followups-502", "Annapurna Rice Mills")}
                          </b>
                          <small data-native-key="lead-followups-503">
                            {ui.text("lead-followups-504", "L-0190 · Medchal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-505">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-506"
                          >
                            <span
                              className={ui.className("lead-followups-507", "avt")}
                              title={"Anil"}
                              style={{
                                background: "#C2410C",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-507"
                            >
                              {ui.text("lead-followups-508", "A")}
                            </span>
                            {ui.text("lead-followups-509", "Anil")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-510">
                          {ui.text("lead-followups-511", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-512">
                          {ui.text("lead-followups-513", "Indian coal (G-grade)")}
                          <small data-native-key="lead-followups-514">
                            {ui.text("lead-followups-515", "40 t/month coal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-516">
                          <span
                            className={ui.className("lead-followups-517", "due over")}
                            data-native-key="lead-followups-517"
                          >
                            {ui.text("lead-followups-518", "02 Dec 2026 · 1 d overdue")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-519">
                          {ui.text("lead-followups-520", "27 Nov")}
                        </td>
                        <td data-native-key="lead-followups-521"></td>
                        <td data-native-key="lead-followups-522"></td>
                        <td data-native-key="lead-followups-523">
                          <button
                            className={ui.className("lead-followups-524", "btn sm")}
                            data-lrem={"L-0190"}
                            type={"button"}
                            data-native-key="lead-followups-524"
                            onClick={(event) => ui.activate("lead-followups-524", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-525"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-526"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-527", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-528") && (
                      <tr
                        className={ui.className("lead-followups-528", "rw")}
                        data-l={"L-0421"}
                        data-native-key="lead-followups-528"
                        onClick={(event) => ui.activate("lead-followups-528", event)}
                      >
                        <td
                          className={ui.className("lead-followups-529", "sno")}
                          data-native-key="lead-followups-529"
                        >
                          {ui.text("lead-followups-530", "8")}
                        </td>
                        <td data-native-key="lead-followups-531">
                          <b data-native-key="lead-followups-532">
                            {ui.text("lead-followups-533", "SLMI Infra Projects Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-534">
                            {ui.text("lead-followups-535", "L-0421 · Nalgonda")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-536">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-537"
                          >
                            <span
                              className={ui.className("lead-followups-538", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-538"
                            >
                              {ui.text("lead-followups-539", "SV")}
                            </span>
                            {ui.text("lead-followups-540", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-541">
                          {ui.text("lead-followups-542", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-543">
                          {ui.text("lead-followups-544", "Tyre pyrolysis oil (sold as LDO) ₹58/L own price")}
                          <small data-native-key="lead-followups-545">
                            {ui.text("lead-followups-546", "1,50,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-547">
                          <span
                            className={ui.className("lead-followups-548", "due")}
                            data-native-key="lead-followups-548"
                          >
                            {ui.text("lead-followups-549", "03 Dec 2026 · today")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-550">
                          {ui.text("lead-followups-551", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-552">{ui.text("lead-followups-553", "1")}</td>
                        <td data-native-key="lead-followups-554"></td>
                        <td data-native-key="lead-followups-555">
                          <button
                            className={ui.className("lead-followups-556", "btn sm")}
                            data-lrem={"L-0421"}
                            type={"button"}
                            data-native-key="lead-followups-556"
                            onClick={(event) => ui.activate("lead-followups-556", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-557"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-558"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-559", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-560") && (
                      <tr
                        className={ui.className("lead-followups-560", "rw")}
                        data-l={"L-0519"}
                        data-native-key="lead-followups-560"
                        onClick={(event) => ui.activate("lead-followups-560", event)}
                      >
                        <td
                          className={ui.className("lead-followups-561", "sno")}
                          data-native-key="lead-followups-561"
                        >
                          {ui.text("lead-followups-562", "9")}
                        </td>
                        <td data-native-key="lead-followups-563">
                          <b data-native-key="lead-followups-564">
                            {ui.text("lead-followups-565", "Paradip Agro Chemicals Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-566">
                            {ui.text("lead-followups-567", "L-0519 · Paradip")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-568">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-569"
                          >
                            <span
                              className={ui.className("lead-followups-570", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-570"
                            >
                              {ui.text("lead-followups-571", "BN")}
                            </span>
                            {ui.text("lead-followups-572", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-573">
                          {ui.text("lead-followups-574", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-575">
                          {ui.text("lead-followups-576", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-577">
                            {ui.text("lead-followups-578", "61,600 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-579">
                          <span
                            className={ui.className("lead-followups-580", "due")}
                            data-native-key="lead-followups-580"
                          >
                            {ui.text("lead-followups-581", "03 Dec 2026 · today")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-582">
                          {ui.text("lead-followups-583", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-584">{ui.text("lead-followups-585", "1")}</td>
                        <td data-native-key="lead-followups-586"></td>
                        <td data-native-key="lead-followups-587">
                          <button
                            className={ui.className("lead-followups-588", "btn sm")}
                            data-lrem={"L-0519"}
                            type={"button"}
                            data-native-key="lead-followups-588"
                            onClick={(event) => ui.activate("lead-followups-588", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-589"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-590"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-591", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-592") && (
                      <tr
                        className={ui.className("lead-followups-592", "rw")}
                        data-l={"L-0198"}
                        data-native-key="lead-followups-592"
                        onClick={(event) => ui.activate("lead-followups-592", event)}
                      >
                        <td
                          className={ui.className("lead-followups-593", "sno")}
                          data-native-key="lead-followups-593"
                        >
                          {ui.text("lead-followups-594", "10")}
                        </td>
                        <td data-native-key="lead-followups-595">
                          <b data-native-key="lead-followups-596">
                            {ui.text("lead-followups-597", "Kakatiya Foods")}
                          </b>
                          <small data-native-key="lead-followups-598">
                            {ui.text("lead-followups-599", "L-0198 · Nacharam")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-600">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-601"
                          >
                            <span
                              className={ui.className("lead-followups-602", "avt")}
                              title={"Ravi Kumar"}
                              style={{
                                background: "#0F766E",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-602"
                            >
                              {ui.text("lead-followups-603", "RK")}
                            </span>
                            {ui.text("lead-followups-604", "Ravi Kumar")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-605">
                          {ui.text("lead-followups-606", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-607">
                          {ui.text("lead-followups-608", "HSD / diesel")}
                          <small data-native-key="lead-followups-609">
                            {ui.text("lead-followups-610", "9,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-611">
                          <span
                            className={ui.className("lead-followups-612", "due")}
                            data-native-key="lead-followups-612"
                          >
                            {ui.text("lead-followups-613", "03 Dec 2026 · today")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-614">
                          {ui.text("lead-followups-615", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-616"></td>
                        <td data-native-key="lead-followups-617"></td>
                        <td data-native-key="lead-followups-618">
                          <button
                            className={ui.className("lead-followups-619", "btn sm")}
                            data-lrem={"L-0198"}
                            type={"button"}
                            data-native-key="lead-followups-619"
                            onClick={(event) => ui.activate("lead-followups-619", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-620"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-621"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-622", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-623") && (
                      <tr
                        className={ui.className("lead-followups-623", "rw")}
                        data-l={"L-0548"}
                        data-native-key="lead-followups-623"
                        onClick={(event) => ui.activate("lead-followups-623", event)}
                      >
                        <td
                          className={ui.className("lead-followups-624", "sno")}
                          data-native-key="lead-followups-624"
                        >
                          {ui.text("lead-followups-625", "11")}
                        </td>
                        <td data-native-key="lead-followups-626">
                          <b data-native-key="lead-followups-627">
                            {ui.text("lead-followups-628", "Godavari Rice Industries")}
                          </b>
                          <small data-native-key="lead-followups-629">
                            {ui.text("lead-followups-630", "L-0548 · Kakinada")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-631">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-632"
                          >
                            <span
                              className={ui.className("lead-followups-633", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-633"
                            >
                              {ui.text("lead-followups-634", "NK")}
                            </span>
                            {ui.text("lead-followups-635", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-636">
                          {ui.text("lead-followups-637", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-638">
                          {ui.text("lead-followups-639", "Rice husk")}
                          <small data-native-key="lead-followups-640">
                            {ui.text("lead-followups-641", "Boiler 1.5 TPH · Hot air generator 8 L kcal/hr")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-642">
                          <span
                            className={ui.className("lead-followups-643", "due")}
                            data-native-key="lead-followups-643"
                          >
                            {ui.text("lead-followups-644", "03 Dec 2026 · today")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-645">
                          {ui.text("lead-followups-646", "29 Nov")}
                        </td>
                        <td data-native-key="lead-followups-647">{ui.text("lead-followups-648", "1")}</td>
                        <td data-native-key="lead-followups-649"></td>
                        <td data-native-key="lead-followups-650">
                          <button
                            className={ui.className("lead-followups-651", "btn sm")}
                            data-lrem={"L-0548"}
                            type={"button"}
                            data-native-key="lead-followups-651"
                            onClick={(event) => ui.activate("lead-followups-651", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-652"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-653"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-654", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-655") && (
                      <tr
                        className={ui.className("lead-followups-655", "rw")}
                        data-l={"L-0412"}
                        data-native-key="lead-followups-655"
                        onClick={(event) => ui.activate("lead-followups-655", event)}
                      >
                        <td
                          className={ui.className("lead-followups-656", "sno")}
                          data-native-key="lead-followups-656"
                        >
                          {ui.text("lead-followups-657", "12")}
                        </td>
                        <td data-native-key="lead-followups-658">
                          <b data-native-key="lead-followups-659">
                            {ui.text("lead-followups-660", "K2 Infragen Ltd")}
                          </b>
                          <small data-native-key="lead-followups-661">
                            {ui.text("lead-followups-662", "L-0412 · Bhongir")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-663">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-664"
                          >
                            <span
                              className={ui.className("lead-followups-665", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-665"
                            >
                              {ui.text("lead-followups-666", "SV")}
                            </span>
                            {ui.text("lead-followups-667", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-668">
                          {ui.text("lead-followups-669", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-670">
                          {ui.text("lead-followups-671", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-672">
                            {ui.text("lead-followups-673", "2,70,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-674">
                          <span
                            className={ui.className("lead-followups-675", "due")}
                            data-native-key="lead-followups-675"
                          >
                            {ui.text("lead-followups-676", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-677">
                          {ui.text("lead-followups-678", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-679">{ui.text("lead-followups-680", "1")}</td>
                        <td data-native-key="lead-followups-681"></td>
                        <td data-native-key="lead-followups-682">
                          <button
                            className={ui.className("lead-followups-683", "btn sm")}
                            data-lrem={"L-0412"}
                            type={"button"}
                            data-native-key="lead-followups-683"
                            onClick={(event) => ui.activate("lead-followups-683", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-684"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-685"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-686", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-687") && (
                      <tr
                        className={ui.className("lead-followups-687", "rw")}
                        data-l={"L-0161"}
                        data-native-key="lead-followups-687"
                        onClick={(event) => ui.activate("lead-followups-687", event)}
                      >
                        <td
                          className={ui.className("lead-followups-688", "sno")}
                          data-native-key="lead-followups-688"
                        >
                          {ui.text("lead-followups-689", "13")}
                        </td>
                        <td data-native-key="lead-followups-690">
                          <b data-native-key="lead-followups-691">
                            {ui.text("lead-followups-692", "MRK Castings")}
                          </b>
                          <small data-native-key="lead-followups-693">
                            {ui.text("lead-followups-694", "L-0161 · Balanagar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-695">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-696"
                          >
                            <span
                              className={ui.className("lead-followups-697", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-697"
                            >
                              {ui.text("lead-followups-698", "SV")}
                            </span>
                            {ui.text("lead-followups-699", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-700">
                          {ui.text("lead-followups-701", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-702">
                          {ui.text("lead-followups-703", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-704">
                            {ui.text("lead-followups-705", "9,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-706">
                          <span
                            className={ui.className("lead-followups-707", "due")}
                            data-native-key="lead-followups-707"
                          >
                            {ui.text("lead-followups-708", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-709">
                          {ui.text("lead-followups-710", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-711"></td>
                        <td data-native-key="lead-followups-712"></td>
                        <td data-native-key="lead-followups-713">
                          <button
                            className={ui.className("lead-followups-714", "btn sm")}
                            data-lrem={"L-0161"}
                            type={"button"}
                            data-native-key="lead-followups-714"
                            onClick={(event) => ui.activate("lead-followups-714", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-715"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-716"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-717", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-718") && (
                      <tr
                        className={ui.className("lead-followups-718", "rw")}
                        data-l={"L-0449"}
                        data-native-key="lead-followups-718"
                        onClick={(event) => ui.activate("lead-followups-718", event)}
                      >
                        <td
                          className={ui.className("lead-followups-719", "sno")}
                          data-native-key="lead-followups-719"
                        >
                          {ui.text("lead-followups-720", "14")}
                        </td>
                        <td data-native-key="lead-followups-721">
                          <b data-native-key="lead-followups-722">
                            {ui.text("lead-followups-723", "Maryadha Ramana")}
                          </b>
                          <small data-native-key="lead-followups-724">
                            {ui.text("lead-followups-725", "L-0449 · Dilsukhnagar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-726">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-727"
                          >
                            <span
                              className={ui.className("lead-followups-728", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-728"
                            >
                              {ui.text("lead-followups-729", "NK")}
                            </span>
                            {ui.text("lead-followups-730", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-731">
                          {ui.text("lead-followups-732", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-733">
                          {ui.text("lead-followups-734", "LPG cylinders")}
                          <small data-native-key="lead-followups-735">
                            {ui.text("lead-followups-736", "47.5 kg Go Gas × 26 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-737">
                          <span
                            className={ui.className("lead-followups-738", "due")}
                            data-native-key="lead-followups-738"
                          >
                            {ui.text("lead-followups-739", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-740">
                          {ui.text("lead-followups-741", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-742">{ui.text("lead-followups-743", "1")}</td>
                        <td data-native-key="lead-followups-744"></td>
                        <td data-native-key="lead-followups-745">
                          <button
                            className={ui.className("lead-followups-746", "btn sm")}
                            data-lrem={"L-0449"}
                            type={"button"}
                            data-native-key="lead-followups-746"
                            onClick={(event) => ui.activate("lead-followups-746", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-747"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-748"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-749", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-750") && (
                      <tr
                        className={ui.className("lead-followups-750", "rw")}
                        data-l={"L-0459"}
                        data-native-key="lead-followups-750"
                        onClick={(event) => ui.activate("lead-followups-750", event)}
                      >
                        <td
                          className={ui.className("lead-followups-751", "sno")}
                          data-native-key="lead-followups-751"
                        >
                          {ui.text("lead-followups-752", "15")}
                        </td>
                        <td data-native-key="lead-followups-753">
                          <b data-native-key="lead-followups-754">
                            {ui.text("lead-followups-755", "Deccan Pharma canteen")}
                          </b>
                          <small data-native-key="lead-followups-756">
                            {ui.text("lead-followups-757", "L-0459 · Dundigal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-758">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-759"
                          >
                            <span
                              className={ui.className("lead-followups-760", "avt")}
                              title={"Ravi Kumar"}
                              style={{
                                background: "#0F766E",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-760"
                            >
                              {ui.text("lead-followups-761", "RK")}
                            </span>
                            {ui.text("lead-followups-762", "Ravi Kumar")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-763">
                          {ui.text("lead-followups-764", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-765">
                          {ui.text("lead-followups-766", "LPG cylinders")}
                          <small data-native-key="lead-followups-767">
                            {ui.text("lead-followups-768", "47.5 kg Total × 12 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-769">
                          <span
                            className={ui.className("lead-followups-770", "due")}
                            data-native-key="lead-followups-770"
                          >
                            {ui.text("lead-followups-771", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-772">
                          {ui.text("lead-followups-773", "01 Dec")}
                        </td>
                        <td data-native-key="lead-followups-774">{ui.text("lead-followups-775", "1")}</td>
                        <td data-native-key="lead-followups-776"></td>
                        <td data-native-key="lead-followups-777">
                          <button
                            className={ui.className("lead-followups-778", "btn sm")}
                            data-lrem={"L-0459"}
                            type={"button"}
                            data-native-key="lead-followups-778"
                            onClick={(event) => ui.activate("lead-followups-778", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-779"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-780"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-781", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-782") && (
                      <tr
                        className={ui.className("lead-followups-782", "rw")}
                        data-l={"L-0543"}
                        data-native-key="lead-followups-782"
                        onClick={(event) => ui.activate("lead-followups-782", event)}
                      >
                        <td
                          className={ui.className("lead-followups-783", "sno")}
                          data-native-key="lead-followups-783"
                        >
                          {ui.text("lead-followups-784", "16")}
                        </td>
                        <td data-native-key="lead-followups-785">
                          <b data-native-key="lead-followups-786">
                            {ui.text("lead-followups-787", "Sunrise Hospitals – central kitchen")}
                          </b>
                          <small data-native-key="lead-followups-788">
                            {ui.text("lead-followups-789", "L-0543 · Gachibowli")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-790">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-791"
                          >
                            <span
                              className={ui.className("lead-followups-792", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-792"
                            >
                              {ui.text("lead-followups-793", "A")}
                            </span>
                            {ui.text("lead-followups-794", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-795">
                          {ui.text("lead-followups-796", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-797">
                          {ui.text("lead-followups-798", "LPG cylinders")}
                          <small data-native-key="lead-followups-799">
                            {ui.text("lead-followups-800", "47.5 kg Bharat × 1200 + 19 kg HP × 500 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-801">
                          <span
                            className={ui.className("lead-followups-802", "due")}
                            data-native-key="lead-followups-802"
                          >
                            {ui.text("lead-followups-803", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-804">
                          {ui.text("lead-followups-805", "01 Dec")}
                        </td>
                        <td data-native-key="lead-followups-806">{ui.text("lead-followups-807", "1")}</td>
                        <td data-native-key="lead-followups-808"></td>
                        <td data-native-key="lead-followups-809">
                          <button
                            className={ui.className("lead-followups-810", "btn sm")}
                            data-lrem={"L-0543"}
                            type={"button"}
                            data-native-key="lead-followups-810"
                            onClick={(event) => ui.activate("lead-followups-810", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-811"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-812"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-813", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-814") && (
                      <tr
                        className={ui.className("lead-followups-814", "rw")}
                        data-l={"L-0547"}
                        data-native-key="lead-followups-814"
                        onClick={(event) => ui.activate("lead-followups-814", event)}
                      >
                        <td
                          className={ui.className("lead-followups-815", "sno")}
                          data-native-key="lead-followups-815"
                        >
                          {ui.text("lead-followups-816", "17")}
                        </td>
                        <td data-native-key="lead-followups-817">
                          <b data-native-key="lead-followups-818">
                            {ui.text("lead-followups-819", "Medchal Pharma Labs Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-820">
                            {ui.text("lead-followups-821", "L-0547 · Medchal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-822">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-823"
                          >
                            <span
                              className={ui.className("lead-followups-824", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-824"
                            >
                              {ui.text("lead-followups-825", "A")}
                            </span>
                            {ui.text("lead-followups-826", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-827">
                          {ui.text("lead-followups-828", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-829">
                          {ui.text("lead-followups-830", "HSD / diesel")}
                          <small data-native-key="lead-followups-831">
                            {ui.text("lead-followups-832", "Boiler 3 TPH")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-833">
                          <span
                            className={ui.className("lead-followups-834", "due")}
                            data-native-key="lead-followups-834"
                          >
                            {ui.text("lead-followups-835", "04 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-836">
                          {ui.text("lead-followups-837", "27 Nov")}
                        </td>
                        <td data-native-key="lead-followups-838">{ui.text("lead-followups-839", "1")}</td>
                        <td data-native-key="lead-followups-840"></td>
                        <td data-native-key="lead-followups-841">
                          <button
                            className={ui.className("lead-followups-842", "btn sm")}
                            data-lrem={"L-0547"}
                            type={"button"}
                            data-native-key="lead-followups-842"
                            onClick={(event) => ui.activate("lead-followups-842", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-843"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-844"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-845", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-846") && (
                      <tr
                        className={ui.className("lead-followups-846", "rw")}
                        data-l={"L-0507"}
                        data-native-key="lead-followups-846"
                        onClick={(event) => ui.activate("lead-followups-846", event)}
                      >
                        <td
                          className={ui.className("lead-followups-847", "sno")}
                          data-native-key="lead-followups-847"
                        >
                          {ui.text("lead-followups-848", "18")}
                        </td>
                        <td data-native-key="lead-followups-849">
                          <b data-native-key="lead-followups-850">
                            {ui.text("lead-followups-851", "Jharsuguda Alu Products Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-852">
                            {ui.text("lead-followups-853", "L-0507 · Jharsuguda")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-854">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-855"
                          >
                            <span
                              className={ui.className("lead-followups-856", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-856"
                            >
                              {ui.text("lead-followups-857", "BN")}
                            </span>
                            {ui.text("lead-followups-858", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-859">
                          {ui.text("lead-followups-860", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-861">
                          {ui.text("lead-followups-862", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-863">
                            {ui.text("lead-followups-864", "98,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-865">
                          <span
                            className={ui.className("lead-followups-866", "due")}
                            data-native-key="lead-followups-866"
                          >
                            {ui.text("lead-followups-867", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-868">
                          {ui.text("lead-followups-869", "28 Nov")}
                        </td>
                        <td data-native-key="lead-followups-870">{ui.text("lead-followups-871", "1")}</td>
                        <td data-native-key="lead-followups-872"></td>
                        <td data-native-key="lead-followups-873">
                          <button
                            className={ui.className("lead-followups-874", "btn sm")}
                            data-lrem={"L-0507"}
                            type={"button"}
                            data-native-key="lead-followups-874"
                            onClick={(event) => ui.activate("lead-followups-874", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-875"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-876"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-877", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-878") && (
                      <tr
                        className={ui.className("lead-followups-878", "rw")}
                        data-l={"L-0533"}
                        data-native-key="lead-followups-878"
                        onClick={(event) => ui.activate("lead-followups-878", event)}
                      >
                        <td
                          className={ui.className("lead-followups-879", "sno")}
                          data-native-key="lead-followups-879"
                        >
                          {ui.text("lead-followups-880", "19")}
                        </td>
                        <td data-native-key="lead-followups-881">
                          <b data-native-key="lead-followups-882">
                            {ui.text("lead-followups-883", "Peenya Forge Works")}
                          </b>
                          <small data-native-key="lead-followups-884">
                            {ui.text("lead-followups-885", "L-0533 · Bengaluru")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-886">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-887"
                          >
                            <span
                              className={ui.className("lead-followups-888", "avt")}
                              title={"Ravi Teja"}
                              style={{
                                background: "#B45309",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-888"
                            >
                              {ui.text("lead-followups-889", "RT")}
                            </span>
                            {ui.text("lead-followups-890", "Ravi Teja")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-891">
                          {ui.text("lead-followups-892", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-893">
                          {ui.text("lead-followups-894", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-895">
                            {ui.text("lead-followups-896", "46,800 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-897">
                          <span
                            className={ui.className("lead-followups-898", "due")}
                            data-native-key="lead-followups-898"
                          >
                            {ui.text("lead-followups-899", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-900">
                          {ui.text("lead-followups-901", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-902">{ui.text("lead-followups-903", "1")}</td>
                        <td data-native-key="lead-followups-904"></td>
                        <td data-native-key="lead-followups-905">
                          <button
                            className={ui.className("lead-followups-906", "btn sm")}
                            data-lrem={"L-0533"}
                            type={"button"}
                            data-native-key="lead-followups-906"
                            onClick={(event) => ui.activate("lead-followups-906", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-907"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-908"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-909", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-910") && (
                      <tr
                        className={ui.className("lead-followups-910", "rw")}
                        data-l={"L-0433"}
                        data-native-key="lead-followups-910"
                        onClick={(event) => ui.activate("lead-followups-910", event)}
                      >
                        <td
                          className={ui.className("lead-followups-911", "sno")}
                          data-native-key="lead-followups-911"
                        >
                          {ui.text("lead-followups-912", "20")}
                        </td>
                        <td data-native-key="lead-followups-913">
                          <b data-native-key="lead-followups-914">
                            {ui.text("lead-followups-915", "Raghava Constructions (India) Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-916">
                            {ui.text("lead-followups-917", "L-0433 · Valigonda (NH-930P)")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-918">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-919"
                          >
                            <span
                              className={ui.className("lead-followups-920", "avt")}
                              style={{
                                background: "#B8BDB9",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-920"
                            >
                              {ui.text("lead-followups-921", "?")}
                            </span>
                            {ui.text("lead-followups-922", "Unassigned")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-923">{ui.text("lead-followups-924", "New")}</td>
                        <td data-native-key="lead-followups-925">
                          {ui.text("lead-followups-926", "Other / to confirm ask on first call")}
                          <small data-native-key="lead-followups-927">
                            {ui.text("lead-followups-928", "to confirm")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-929">
                          <span
                            className={ui.className("lead-followups-930", "due")}
                            data-native-key="lead-followups-930"
                          >
                            {ui.text("lead-followups-931", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-932">
                          {ui.text("lead-followups-933", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-934">{ui.text("lead-followups-935", "1")}</td>
                        <td data-native-key="lead-followups-936"></td>
                        <td data-native-key="lead-followups-937">
                          <button
                            className={ui.className("lead-followups-938", "btn sm")}
                            data-lrem={"L-0433"}
                            type={"button"}
                            data-native-key="lead-followups-938"
                            onClick={(event) => ui.activate("lead-followups-938", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-939"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-940"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-941", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-942") && (
                      <tr
                        className={ui.className("lead-followups-942", "rw")}
                        data-l={"L-0447"}
                        data-native-key="lead-followups-942"
                        onClick={(event) => ui.activate("lead-followups-942", event)}
                      >
                        <td
                          className={ui.className("lead-followups-943", "sno")}
                          data-native-key="lead-followups-943"
                        >
                          {ui.text("lead-followups-944", "21")}
                        </td>
                        <td data-native-key="lead-followups-945">
                          <b data-native-key="lead-followups-946">
                            {ui.text("lead-followups-947", "Deccan Alloys Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-948">
                            {ui.text("lead-followups-949", "L-0447 · Cherlapally")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-950">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-951"
                          >
                            <span
                              className={ui.className("lead-followups-952", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-952"
                            >
                              {ui.text("lead-followups-953", "SV")}
                            </span>
                            {ui.text("lead-followups-954", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-955">
                          {ui.text("lead-followups-956", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-957">
                          {ui.text("lead-followups-958", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-959">
                            {ui.text("lead-followups-960", "16,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-961">
                          <span
                            className={ui.className("lead-followups-962", "due")}
                            data-native-key="lead-followups-962"
                          >
                            {ui.text("lead-followups-963", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-964">
                          {ui.text("lead-followups-965", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-966">{ui.text("lead-followups-967", "2")}</td>
                        <td data-native-key="lead-followups-968"></td>
                        <td data-native-key="lead-followups-969">
                          <button
                            className={ui.className("lead-followups-970", "btn sm")}
                            data-lrem={"L-0447"}
                            type={"button"}
                            data-native-key="lead-followups-970"
                            onClick={(event) => ui.activate("lead-followups-970", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-971"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-972"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-973", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-974") && (
                      <tr
                        className={ui.className("lead-followups-974", "rw")}
                        data-l={"L-0452"}
                        data-native-key="lead-followups-974"
                        onClick={(event) => ui.activate("lead-followups-974", event)}
                      >
                        <td
                          className={ui.className("lead-followups-975", "sno")}
                          data-native-key="lead-followups-975"
                        >
                          {ui.text("lead-followups-976", "22")}
                        </td>
                        <td data-native-key="lead-followups-977">
                          <b data-native-key="lead-followups-978">
                            {ui.text("lead-followups-979", "Hotel Minerva Grand")}
                          </b>
                          <small data-native-key="lead-followups-980">
                            {ui.text("lead-followups-981", "L-0452 · Secunderabad")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-982">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-983"
                          >
                            <span
                              className={ui.className("lead-followups-984", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-984"
                            >
                              {ui.text("lead-followups-985", "A")}
                            </span>
                            {ui.text("lead-followups-986", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-987">
                          {ui.text("lead-followups-988", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-989">
                          {ui.text("lead-followups-990", "LPG cylinders")}
                          <small data-native-key="lead-followups-991">
                            {ui.text("lead-followups-992", "19 kg Indane × 40 + 47.5 kg HP × 6 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-993">
                          <span
                            className={ui.className("lead-followups-994", "due")}
                            data-native-key="lead-followups-994"
                          >
                            {ui.text("lead-followups-995", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-996">
                          {ui.text("lead-followups-997", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-998">{ui.text("lead-followups-999", "1")}</td>
                        <td data-native-key="lead-followups-1000"></td>
                        <td data-native-key="lead-followups-1001">
                          <button
                            className={ui.className("lead-followups-1002", "btn sm")}
                            data-lrem={"L-0452"}
                            type={"button"}
                            data-native-key="lead-followups-1002"
                            onClick={(event) => ui.activate("lead-followups-1002", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1003"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1004"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1005", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1006") && (
                      <tr
                        className={ui.className("lead-followups-1006", "rw")}
                        data-l={"L-0461"}
                        data-native-key="lead-followups-1006"
                        onClick={(event) => ui.activate("lead-followups-1006", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1007", "sno")}
                          data-native-key="lead-followups-1007"
                        >
                          {ui.text("lead-followups-1008", "23")}
                        </td>
                        <td data-native-key="lead-followups-1009">
                          <b data-native-key="lead-followups-1010">
                            {ui.text("lead-followups-1011", "Sangam Dhaba")}
                          </b>
                          <small data-native-key="lead-followups-1012">
                            {ui.text("lead-followups-1013", "L-0461 · Nagole")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1014">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1015"
                          >
                            <span
                              className={ui.className("lead-followups-1016", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1016"
                            >
                              {ui.text("lead-followups-1017", "SV")}
                            </span>
                            {ui.text("lead-followups-1018", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1019">
                          {ui.text("lead-followups-1020", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-1021">
                          {ui.text("lead-followups-1022", "LPG cylinders")}
                          <small data-native-key="lead-followups-1023">
                            {ui.text("lead-followups-1024", "47.5 kg Bharat × 10 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1025">
                          <span
                            className={ui.className("lead-followups-1026", "due")}
                            data-native-key="lead-followups-1026"
                          >
                            {ui.text("lead-followups-1027", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1028">
                          {ui.text("lead-followups-1029", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1030">{ui.text("lead-followups-1031", "1")}</td>
                        <td data-native-key="lead-followups-1032"></td>
                        <td data-native-key="lead-followups-1033">
                          <button
                            className={ui.className("lead-followups-1034", "btn sm")}
                            data-lrem={"L-0461"}
                            type={"button"}
                            data-native-key="lead-followups-1034"
                            onClick={(event) => ui.activate("lead-followups-1034", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1035"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1036"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1037", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1038") && (
                      <tr
                        className={ui.className("lead-followups-1038", "rw")}
                        data-l={"L-0466"}
                        data-native-key="lead-followups-1038"
                        onClick={(event) => ui.activate("lead-followups-1038", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1039", "sno")}
                          data-native-key="lead-followups-1039"
                        >
                          {ui.text("lead-followups-1040", "24")}
                        </td>
                        <td data-native-key="lead-followups-1041">
                          <b data-native-key="lead-followups-1042">
                            {ui.text("lead-followups-1043", "City Care Clinic")}
                          </b>
                          <small data-native-key="lead-followups-1044">
                            {ui.text("lead-followups-1045", "L-0466 · Nagole")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1046">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1047"
                          >
                            <span
                              className={ui.className("lead-followups-1048", "avt")}
                              title={"Ravi Kumar"}
                              style={{
                                background: "#0F766E",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1048"
                            >
                              {ui.text("lead-followups-1049", "RK")}
                            </span>
                            {ui.text("lead-followups-1050", "Ravi Kumar")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1051">{ui.text("lead-followups-1052", "New")}</td>
                        <td data-native-key="lead-followups-1053">
                          {ui.text("lead-followups-1054", "LPG cylinders")}
                          <small data-native-key="lead-followups-1055">
                            {ui.text("lead-followups-1056", "19 kg Pure × 8 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1057">
                          <span
                            className={ui.className("lead-followups-1058", "due")}
                            data-native-key="lead-followups-1058"
                          >
                            {ui.text("lead-followups-1059", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1060">
                          {ui.text("lead-followups-1061", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1062">{ui.text("lead-followups-1063", "1")}</td>
                        <td data-native-key="lead-followups-1064"></td>
                        <td data-native-key="lead-followups-1065">
                          <button
                            className={ui.className("lead-followups-1066", "btn sm")}
                            data-lrem={"L-0466"}
                            type={"button"}
                            data-native-key="lead-followups-1066"
                            onClick={(event) => ui.activate("lead-followups-1066", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1067"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1068"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1069", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1070") && (
                      <tr
                        className={ui.className("lead-followups-1070", "rw")}
                        data-l={"L-0542"}
                        data-native-key="lead-followups-1070"
                        onClick={(event) => ui.activate("lead-followups-1070", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1071", "sno")}
                          data-native-key="lead-followups-1071"
                        >
                          {ui.text("lead-followups-1072", "25")}
                        </td>
                        <td data-native-key="lead-followups-1073">
                          <b data-native-key="lead-followups-1074">
                            {ui.text("lead-followups-1075", "Annapurna Caterers")}
                          </b>
                          <small data-native-key="lead-followups-1076">
                            {ui.text("lead-followups-1077", "L-0542 · Begumpet")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1078">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1079"
                          >
                            <span
                              className={ui.className("lead-followups-1080", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1080"
                            >
                              {ui.text("lead-followups-1081", "SV")}
                            </span>
                            {ui.text("lead-followups-1082", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1083">
                          {ui.text("lead-followups-1084", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-1085">
                          {ui.text("lead-followups-1086", "LPG cylinders")}
                          <small data-native-key="lead-followups-1087">
                            {ui.text("lead-followups-1088", "47.5 kg Indane × 800 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1089">
                          <span
                            className={ui.className("lead-followups-1090", "due")}
                            data-native-key="lead-followups-1090"
                          >
                            {ui.text("lead-followups-1091", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1092">
                          {ui.text("lead-followups-1093", "28 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1094">{ui.text("lead-followups-1095", "1")}</td>
                        <td data-native-key="lead-followups-1096"></td>
                        <td data-native-key="lead-followups-1097">
                          <button
                            className={ui.className("lead-followups-1098", "btn sm")}
                            data-lrem={"L-0542"}
                            type={"button"}
                            data-native-key="lead-followups-1098"
                            onClick={(event) => ui.activate("lead-followups-1098", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1099"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1100"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1101", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1102") && (
                      <tr
                        className={ui.className("lead-followups-1102", "rw")}
                        data-l={"L-0550"}
                        data-native-key="lead-followups-1102"
                        onClick={(event) => ui.activate("lead-followups-1102", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1103", "sno")}
                          data-native-key="lead-followups-1103"
                        >
                          {ui.text("lead-followups-1104", "26")}
                        </td>
                        <td data-native-key="lead-followups-1105">
                          <b data-native-key="lead-followups-1106">
                            {ui.text("lead-followups-1107", "Nizam Biscuits Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1108">
                            {ui.text("lead-followups-1109", "L-0550 · Patancheru")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1110">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1111"
                          >
                            <span
                              className={ui.className("lead-followups-1112", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1112"
                            >
                              {ui.text("lead-followups-1113", "SV")}
                            </span>
                            {ui.text("lead-followups-1114", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1115">
                          {ui.text("lead-followups-1116", "Negotiation")}
                        </td>
                        <td data-native-key="lead-followups-1117">
                          {ui.text("lead-followups-1118", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1119">
                            {ui.text(
                              "lead-followups-1120",
                              "Thermic fluid heater 6 L kcal/hr · Hot air generator 3 L kcal/hr",
                            )}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1121">
                          <span
                            className={ui.className("lead-followups-1122", "due")}
                            data-native-key="lead-followups-1122"
                          >
                            {ui.text("lead-followups-1123", "05 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1124">
                          {ui.text("lead-followups-1125", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1126">{ui.text("lead-followups-1127", "1")}</td>
                        <td data-native-key="lead-followups-1128"></td>
                        <td data-native-key="lead-followups-1129">
                          <button
                            className={ui.className("lead-followups-1130", "btn sm")}
                            data-lrem={"L-0550"}
                            type={"button"}
                            data-native-key="lead-followups-1130"
                            onClick={(event) => ui.activate("lead-followups-1130", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1131"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1132"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1133", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1134") && (
                      <tr
                        className={ui.className("lead-followups-1134", "rw")}
                        data-l={"L-0522"}
                        data-native-key="lead-followups-1134"
                        onClick={(event) => ui.activate("lead-followups-1134", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1135", "sno")}
                          data-native-key="lead-followups-1135"
                        >
                          {ui.text("lead-followups-1136", "27")}
                        </td>
                        <td data-native-key="lead-followups-1137">
                          <b data-native-key="lead-followups-1138">
                            {ui.text("lead-followups-1139", "Vizag Hot Mix Infra Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1140">
                            {ui.text("lead-followups-1141", "L-0522 · Visakhapatnam")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1142">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1143"
                          >
                            <span
                              className={ui.className("lead-followups-1144", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1144"
                            >
                              {ui.text("lead-followups-1145", "NK")}
                            </span>
                            {ui.text("lead-followups-1146", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1147">
                          {ui.text("lead-followups-1148", "Proposal Sent")}
                        </td>
                        <td data-native-key="lead-followups-1149">
                          {ui.text("lead-followups-1150", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-1151">
                            {ui.text("lead-followups-1152", "1,80,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1153">
                          <span
                            className={ui.className("lead-followups-1154", "due")}
                            data-native-key="lead-followups-1154"
                          >
                            {ui.text("lead-followups-1155", "06 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1156">
                          {ui.text("lead-followups-1157", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1158">{ui.text("lead-followups-1159", "1")}</td>
                        <td data-native-key="lead-followups-1160"></td>
                        <td data-native-key="lead-followups-1161">
                          <button
                            className={ui.className("lead-followups-1162", "btn sm")}
                            data-lrem={"L-0522"}
                            type={"button"}
                            data-native-key="lead-followups-1162"
                            onClick={(event) => ui.activate("lead-followups-1162", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1163"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1164"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1165", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1166") && (
                      <tr
                        className={ui.className("lead-followups-1166", "rw")}
                        data-l={"L-0434"}
                        data-native-key="lead-followups-1166"
                        onClick={(event) => ui.activate("lead-followups-1166", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1167", "sno")}
                          data-native-key="lead-followups-1167"
                        >
                          {ui.text("lead-followups-1168", "28")}
                        </td>
                        <td data-native-key="lead-followups-1169">
                          <b data-native-key="lead-followups-1170">
                            {ui.text("lead-followups-1171", "Vintage Coffee and Beverages Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1172">
                            {ui.text("lead-followups-1173", "L-0434 · Mahabubnagar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1174">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1175"
                          >
                            <span
                              className={ui.className("lead-followups-1176", "avt")}
                              style={{
                                background: "#B8BDB9",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1176"
                            >
                              {ui.text("lead-followups-1177", "?")}
                            </span>
                            {ui.text("lead-followups-1178", "Unassigned")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1179">
                          {ui.text("lead-followups-1180", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-1181">
                          {ui.text("lead-followups-1182", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1183">
                            {ui.text("lead-followups-1184", "to confirm")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1185">
                          <span
                            className={ui.className("lead-followups-1186", "due")}
                            data-native-key="lead-followups-1186"
                          >
                            {ui.text("lead-followups-1187", "06 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1188">
                          {ui.text("lead-followups-1189", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1190">{ui.text("lead-followups-1191", "1")}</td>
                        <td data-native-key="lead-followups-1192"></td>
                        <td data-native-key="lead-followups-1193">
                          <button
                            className={ui.className("lead-followups-1194", "btn sm")}
                            data-lrem={"L-0434"}
                            type={"button"}
                            data-native-key="lead-followups-1194"
                            onClick={(event) => ui.activate("lead-followups-1194", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1195"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1196"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1197", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1198") && (
                      <tr
                        className={ui.className("lead-followups-1198", "rw")}
                        data-l={"L-0214"}
                        data-native-key="lead-followups-1198"
                        onClick={(event) => ui.activate("lead-followups-1198", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1199", "sno")}
                          data-native-key="lead-followups-1199"
                        >
                          {ui.text("lead-followups-1200", "29")}
                        </td>
                        <td data-native-key="lead-followups-1201">
                          <b data-native-key="lead-followups-1202">
                            {ui.text("lead-followups-1203", "Sri Venkateswara Industries")}
                          </b>
                          <small data-native-key="lead-followups-1204">
                            {ui.text("lead-followups-1205", "L-0214 · Pashamylaram")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1206">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1207"
                          >
                            <span
                              className={ui.className("lead-followups-1208", "avt")}
                              title={"Anil"}
                              style={{
                                background: "#C2410C",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1208"
                            >
                              {ui.text("lead-followups-1209", "A")}
                            </span>
                            {ui.text("lead-followups-1210", "Anil")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1211">
                          {ui.text("lead-followups-1212", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-1213">
                          {ui.text("lead-followups-1214", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1215">
                            {ui.text("lead-followups-1216", "22,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1217">
                          <span
                            className={ui.className("lead-followups-1218", "due")}
                            data-native-key="lead-followups-1218"
                          >
                            {ui.text("lead-followups-1219", "06 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1220">
                          {ui.text("lead-followups-1221", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1222"></td>
                        <td data-native-key="lead-followups-1223"></td>
                        <td data-native-key="lead-followups-1224">
                          <button
                            className={ui.className("lead-followups-1225", "btn sm")}
                            data-lrem={"L-0214"}
                            type={"button"}
                            data-native-key="lead-followups-1225"
                            onClick={(event) => ui.activate("lead-followups-1225", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1226"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1227"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1228", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1229") && (
                      <tr
                        className={ui.className("lead-followups-1229", "rw")}
                        data-l={"L-0545"}
                        data-native-key="lead-followups-1229"
                        onClick={(event) => ui.activate("lead-followups-1229", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1230", "sno")}
                          data-native-key="lead-followups-1230"
                        >
                          {ui.text("lead-followups-1231", "30")}
                        </td>
                        <td data-native-key="lead-followups-1232">
                          <b data-native-key="lead-followups-1233">
                            {ui.text("lead-followups-1234", "Sri Lakshmi Dairy Products Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1235">
                            {ui.text("lead-followups-1236", "L-0545 · Shamshabad")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1237">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1238"
                          >
                            <span
                              className={ui.className("lead-followups-1239", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1239"
                            >
                              {ui.text("lead-followups-1240", "SV")}
                            </span>
                            {ui.text("lead-followups-1241", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1242">
                          {ui.text("lead-followups-1243", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-1244">
                          {ui.text("lead-followups-1245", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1246">
                            {ui.text("lead-followups-1247", "Boiler 2 TPH · Hot water generator 3 L kcal/hr")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1248">
                          <span
                            className={ui.className("lead-followups-1249", "due")}
                            data-native-key="lead-followups-1249"
                          >
                            {ui.text("lead-followups-1250", "06 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1251">
                          {ui.text("lead-followups-1252", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1253">{ui.text("lead-followups-1254", "1")}</td>
                        <td data-native-key="lead-followups-1255"></td>
                        <td data-native-key="lead-followups-1256">
                          <button
                            className={ui.className("lead-followups-1257", "btn sm")}
                            data-lrem={"L-0545"}
                            type={"button"}
                            data-native-key="lead-followups-1257"
                            onClick={(event) => ui.activate("lead-followups-1257", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1258"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1259"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1260", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1261") && (
                      <tr
                        className={ui.className("lead-followups-1261", "rw")}
                        data-l={"L-0501"}
                        data-native-key="lead-followups-1261"
                        onClick={(event) => ui.activate("lead-followups-1261", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1262", "sno")}
                          data-native-key="lead-followups-1262"
                        >
                          {ui.text("lead-followups-1263", "31")}
                        </td>
                        <td data-native-key="lead-followups-1264">
                          <b data-native-key="lead-followups-1265">
                            {ui.text("lead-followups-1266", "Rourkela Steel Re-Rolling Mills Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1267">
                            {ui.text("lead-followups-1268", "L-0501 · Rourkela")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1269">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1270"
                          >
                            <span
                              className={ui.className("lead-followups-1271", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1271"
                            >
                              {ui.text("lead-followups-1272", "BN")}
                            </span>
                            {ui.text("lead-followups-1273", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1274">
                          {ui.text("lead-followups-1275", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1276">
                          {ui.text("lead-followups-1277", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1278">
                            {ui.text("lead-followups-1279", "1,56,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1280">
                          <span
                            className={ui.className("lead-followups-1281", "due")}
                            data-native-key="lead-followups-1281"
                          >
                            {ui.text("lead-followups-1282", "07 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1283">
                          {ui.text("lead-followups-1284", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1285">{ui.text("lead-followups-1286", "1")}</td>
                        <td data-native-key="lead-followups-1287"></td>
                        <td data-native-key="lead-followups-1288">
                          <button
                            className={ui.className("lead-followups-1289", "btn sm")}
                            data-lrem={"L-0501"}
                            type={"button"}
                            data-native-key="lead-followups-1289"
                            onClick={(event) => ui.activate("lead-followups-1289", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1290"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1291"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1292", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1293") && (
                      <tr
                        className={ui.className("lead-followups-1293", "rw")}
                        data-l={"L-0540"}
                        data-native-key="lead-followups-1293"
                        onClick={(event) => ui.activate("lead-followups-1293", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1294", "sno")}
                          data-native-key="lead-followups-1294"
                        >
                          {ui.text("lead-followups-1295", "32")}
                        </td>
                        <td data-native-key="lead-followups-1296">
                          <b data-native-key="lead-followups-1297">
                            {ui.text("lead-followups-1298", "Nashik Bio Pharma Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1299">
                            {ui.text("lead-followups-1300", "L-0540 · Nashik")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1301">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1302"
                          >
                            <span
                              className={ui.className("lead-followups-1303", "avt")}
                              title={"Amit Patil"}
                              style={{
                                background: "#9D174D",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1303"
                            >
                              {ui.text("lead-followups-1304", "AP")}
                            </span>
                            {ui.text("lead-followups-1305", "Amit Patil")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1306">
                          {ui.text("lead-followups-1307", "Contacted")}
                        </td>
                        <td data-native-key="lead-followups-1308">
                          {ui.text("lead-followups-1309", "HSD / diesel")}
                          <small data-native-key="lead-followups-1310">
                            {ui.text("lead-followups-1311", "60,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1312">
                          <span
                            className={ui.className("lead-followups-1313", "due")}
                            data-native-key="lead-followups-1313"
                          >
                            {ui.text("lead-followups-1314", "07 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1315">
                          {ui.text("lead-followups-1316", "04 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1317">{ui.text("lead-followups-1318", "1")}</td>
                        <td data-native-key="lead-followups-1319"></td>
                        <td data-native-key="lead-followups-1320">
                          <button
                            className={ui.className("lead-followups-1321", "btn sm")}
                            data-lrem={"L-0540"}
                            type={"button"}
                            data-native-key="lead-followups-1321"
                            onClick={(event) => ui.activate("lead-followups-1321", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1322"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1323"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1324", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1325") && (
                      <tr
                        className={ui.className("lead-followups-1325", "rw")}
                        data-l={"L-0549"}
                        data-native-key="lead-followups-1325"
                        onClick={(event) => ui.activate("lead-followups-1325", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1326", "sno")}
                          data-native-key="lead-followups-1326"
                        >
                          {ui.text("lead-followups-1327", "33")}
                        </td>
                        <td data-native-key="lead-followups-1328">
                          <b data-native-key="lead-followups-1329">
                            {ui.text("lead-followups-1330", "Krishna Galvanisers")}
                          </b>
                          <small data-native-key="lead-followups-1331">
                            {ui.text("lead-followups-1332", "L-0549 · Jharsuguda")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1333">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1334"
                          >
                            <span
                              className={ui.className("lead-followups-1335", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1335"
                            >
                              {ui.text("lead-followups-1336", "BN")}
                            </span>
                            {ui.text("lead-followups-1337", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1338">{ui.text("lead-followups-1339", "New")}</td>
                        <td data-native-key="lead-followups-1340">
                          {ui.text("lead-followups-1341", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-1342">
                            {ui.text("lead-followups-1343", "Hot water generator 4 L kcal/hr")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1344">
                          <span
                            className={ui.className("lead-followups-1345", "due")}
                            data-native-key="lead-followups-1345"
                          >
                            {ui.text("lead-followups-1346", "07 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1347">
                          {ui.text("lead-followups-1348", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1349">{ui.text("lead-followups-1350", "1")}</td>
                        <td data-native-key="lead-followups-1351"></td>
                        <td data-native-key="lead-followups-1352">
                          <button
                            className={ui.className("lead-followups-1353", "btn sm")}
                            data-lrem={"L-0549"}
                            type={"button"}
                            data-native-key="lead-followups-1353"
                            onClick={(event) => ui.activate("lead-followups-1353", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1354"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1355"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1356", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1357") && (
                      <tr
                        className={ui.className("lead-followups-1357", "rw")}
                        data-l={"L-0526"}
                        data-native-key="lead-followups-1357"
                        onClick={(event) => ui.activate("lead-followups-1357", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1358", "sno")}
                          data-native-key="lead-followups-1358"
                        >
                          {ui.text("lead-followups-1359", "34")}
                        </td>
                        <td data-native-key="lead-followups-1360">
                          <b data-native-key="lead-followups-1361">
                            {ui.text("lead-followups-1362", "Guntur Spices & Foods")}
                          </b>
                          <small data-native-key="lead-followups-1363">
                            {ui.text("lead-followups-1364", "L-0526 · Guntur")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1365">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1366"
                          >
                            <span
                              className={ui.className("lead-followups-1367", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1367"
                            >
                              {ui.text("lead-followups-1368", "NK")}
                            </span>
                            {ui.text("lead-followups-1369", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1370">
                          {ui.text("lead-followups-1371", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1372">
                          {ui.text("lead-followups-1373", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1374">
                            {ui.text("lead-followups-1375", "39,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1376">
                          <span
                            className={ui.className("lead-followups-1377", "due")}
                            data-native-key="lead-followups-1377"
                          >
                            {ui.text("lead-followups-1378", "08 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1379">
                          {ui.text("lead-followups-1380", "01 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1381">{ui.text("lead-followups-1382", "1")}</td>
                        <td data-native-key="lead-followups-1383"></td>
                        <td data-native-key="lead-followups-1384">
                          <button
                            className={ui.className("lead-followups-1385", "btn sm")}
                            data-lrem={"L-0526"}
                            type={"button"}
                            data-native-key="lead-followups-1385"
                            onClick={(event) => ui.activate("lead-followups-1385", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1386"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1387"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1388", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1389") && (
                      <tr
                        className={ui.className("lead-followups-1389", "rw")}
                        data-l={"L-0435"}
                        data-native-key="lead-followups-1389"
                        onClick={(event) => ui.activate("lead-followups-1389", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1390", "sno")}
                          data-native-key="lead-followups-1390"
                        >
                          {ui.text("lead-followups-1391", "35")}
                        </td>
                        <td data-native-key="lead-followups-1392">
                          <b data-native-key="lead-followups-1393">
                            {ui.text("lead-followups-1394", "Ciro Pharma Pvt Ltd")}
                          </b>
                          <small data-native-key="lead-followups-1395">
                            {ui.text("lead-followups-1396", "L-0435 · Siddipet")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1397">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1398"
                          >
                            <span
                              className={ui.className("lead-followups-1399", "avt")}
                              style={{
                                background: "#B8BDB9",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1399"
                            >
                              {ui.text("lead-followups-1400", "?")}
                            </span>
                            {ui.text("lead-followups-1401", "Unassigned")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1402">{ui.text("lead-followups-1403", "New")}</td>
                        <td data-native-key="lead-followups-1404">
                          {ui.text("lead-followups-1405", "Other / to confirm ask on first call")}
                          <small data-native-key="lead-followups-1406">
                            {ui.text("lead-followups-1407", "to confirm")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1408">
                          <span
                            className={ui.className("lead-followups-1409", "due")}
                            data-native-key="lead-followups-1409"
                          >
                            {ui.text("lead-followups-1410", "08 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1411">
                          {ui.text("lead-followups-1412", "06 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1413">{ui.text("lead-followups-1414", "1")}</td>
                        <td data-native-key="lead-followups-1415"></td>
                        <td data-native-key="lead-followups-1416">
                          <button
                            className={ui.className("lead-followups-1417", "btn sm")}
                            data-lrem={"L-0435"}
                            type={"button"}
                            data-native-key="lead-followups-1417"
                            onClick={(event) => ui.activate("lead-followups-1417", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1418"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1419"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1420", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1421") && (
                      <tr
                        className={ui.className("lead-followups-1421", "rw")}
                        data-l={"L-0207"}
                        data-native-key="lead-followups-1421"
                        onClick={(event) => ui.activate("lead-followups-1421", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1422", "sno")}
                          data-native-key="lead-followups-1422"
                        >
                          {ui.text("lead-followups-1423", "36")}
                        </td>
                        <td data-native-key="lead-followups-1424">
                          <b data-native-key="lead-followups-1425">
                            {ui.text("lead-followups-1426", "Venus Polymers")}
                          </b>
                          <small data-native-key="lead-followups-1427">
                            {ui.text("lead-followups-1428", "L-0207 · Cherlapally")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1429">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1430"
                          >
                            <span
                              className={ui.className("lead-followups-1431", "avt")}
                              title={"Akshay"}
                              style={{
                                background: "#A855F7",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1431"
                            >
                              {ui.text("lead-followups-1432", "A")}
                            </span>
                            {ui.text("lead-followups-1433", "Akshay")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1434">
                          {ui.text("lead-followups-1435", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-1436">
                          {ui.text("lead-followups-1437", "Light diesel oil (LDO)")}
                          <small data-native-key="lead-followups-1438">
                            {ui.text("lead-followups-1439", "11,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1440">
                          <span
                            className={ui.className("lead-followups-1441", "due")}
                            data-native-key="lead-followups-1441"
                          >
                            {ui.text("lead-followups-1442", "08 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1443">
                          {ui.text("lead-followups-1444", "30 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1445"></td>
                        <td data-native-key="lead-followups-1446"></td>
                        <td data-native-key="lead-followups-1447">
                          <button
                            className={ui.className("lead-followups-1448", "btn sm")}
                            data-lrem={"L-0207"}
                            type={"button"}
                            data-native-key="lead-followups-1448"
                            onClick={(event) => ui.activate("lead-followups-1448", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1449"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1450"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1451", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1452") && (
                      <tr
                        className={ui.className("lead-followups-1452", "rw")}
                        data-l={"L-0546"}
                        data-native-key="lead-followups-1452"
                        onClick={(event) => ui.activate("lead-followups-1452", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1453", "sno")}
                          data-native-key="lead-followups-1453"
                        >
                          {ui.text("lead-followups-1454", "37")}
                        </td>
                        <td data-native-key="lead-followups-1455">
                          <b data-native-key="lead-followups-1456">
                            {ui.text("lead-followups-1457", "Mahaveer Textile Processors")}
                          </b>
                          <small data-native-key="lead-followups-1458">
                            {ui.text("lead-followups-1459", "L-0546 · Ichalkaranji")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1460">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1461"
                          >
                            <span
                              className={ui.className("lead-followups-1462", "avt")}
                              title={"Amit Patil"}
                              style={{
                                background: "#9D174D",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1462"
                            >
                              {ui.text("lead-followups-1463", "AP")}
                            </span>
                            {ui.text("lead-followups-1464", "Amit Patil")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1465">
                          {ui.text("lead-followups-1466", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1467">
                          {ui.text("lead-followups-1468", "Indian coal (G-grade)")}
                          <small data-native-key="lead-followups-1469">
                            {ui.text(
                              "lead-followups-1470",
                              "Boiler 4 TPH · Thermic fluid heater 10 L kcal/hr",
                            )}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1471">
                          <span
                            className={ui.className("lead-followups-1472", "due")}
                            data-native-key="lead-followups-1472"
                          >
                            {ui.text("lead-followups-1473", "08 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1474">
                          {ui.text("lead-followups-1475", "01 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1476">{ui.text("lead-followups-1477", "1")}</td>
                        <td data-native-key="lead-followups-1478"></td>
                        <td data-native-key="lead-followups-1479">
                          <button
                            className={ui.className("lead-followups-1480", "btn sm")}
                            data-lrem={"L-0546"}
                            type={"button"}
                            data-native-key="lead-followups-1480"
                            onClick={(event) => ui.activate("lead-followups-1480", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1481"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1482"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1483", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1484") && (
                      <tr
                        className={ui.className("lead-followups-1484", "rw")}
                        data-l={"L-0536"}
                        data-native-key="lead-followups-1484"
                        onClick={(event) => ui.activate("lead-followups-1484", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1485", "sno")}
                          data-native-key="lead-followups-1485"
                        >
                          {ui.text("lead-followups-1486", "38")}
                        </td>
                        <td data-native-key="lead-followups-1487">
                          <b data-native-key="lead-followups-1488">
                            {ui.text("lead-followups-1489", "Hubli Textile Processors")}
                          </b>
                          <small data-native-key="lead-followups-1490">
                            {ui.text("lead-followups-1491", "L-0536 · Hubballi")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1492">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1493"
                          >
                            <span
                              className={ui.className("lead-followups-1494", "avt")}
                              title={"Ravi Teja"}
                              style={{
                                background: "#B45309",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1494"
                            >
                              {ui.text("lead-followups-1495", "RT")}
                            </span>
                            {ui.text("lead-followups-1496", "Ravi Teja")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1497">
                          {ui.text("lead-followups-1498", "Site Survey")}
                        </td>
                        <td data-native-key="lead-followups-1499">
                          {ui.text("lead-followups-1500", "Furnace oil (FO)")}
                          <small data-native-key="lead-followups-1501">
                            {ui.text("lead-followups-1502", "84,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1503">
                          <span
                            className={ui.className("lead-followups-1504", "due")}
                            data-native-key="lead-followups-1504"
                          >
                            {ui.text("lead-followups-1505", "09 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1506">
                          {ui.text("lead-followups-1507", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1508">{ui.text("lead-followups-1509", "1")}</td>
                        <td data-native-key="lead-followups-1510"></td>
                        <td data-native-key="lead-followups-1511">
                          <button
                            className={ui.className("lead-followups-1512", "btn sm")}
                            data-lrem={"L-0536"}
                            type={"button"}
                            data-native-key="lead-followups-1512"
                            onClick={(event) => ui.activate("lead-followups-1512", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1513"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1514"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1515", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1516") && (
                      <tr
                        className={ui.className("lead-followups-1516", "rw")}
                        data-l={"L-0544"}
                        data-native-key="lead-followups-1516"
                        onClick={(event) => ui.activate("lead-followups-1516", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1517", "sno")}
                          data-native-key="lead-followups-1517"
                        >
                          {ui.text("lead-followups-1518", "39")}
                        </td>
                        <td data-native-key="lead-followups-1519">
                          <b data-native-key="lead-followups-1520">
                            {ui.text("lead-followups-1521", "Hyderabad Food Court Co.")}
                          </b>
                          <small data-native-key="lead-followups-1522">
                            {ui.text("lead-followups-1523", "L-0544 · Hitec City")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1524">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1525"
                          >
                            <span
                              className={ui.className("lead-followups-1526", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1526"
                            >
                              {ui.text("lead-followups-1527", "NK")}
                            </span>
                            {ui.text("lead-followups-1528", "Naveen Kumar S")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1529">
                          {ui.text("lead-followups-1530", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1531">
                          {ui.text("lead-followups-1532", "LPG cylinders")}
                          <small data-native-key="lead-followups-1533">
                            {ui.text(
                              "lead-followups-1534",
                              "19 kg Go Gas × 900 + 47.5 kg Local refiller × 120 a month",
                            )}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1535">
                          <span
                            className={ui.className("lead-followups-1536", "due")}
                            data-native-key="lead-followups-1536"
                          >
                            {ui.text("lead-followups-1537", "09 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1538">
                          {ui.text("lead-followups-1539", "02 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1540">{ui.text("lead-followups-1541", "1")}</td>
                        <td data-native-key="lead-followups-1542"></td>
                        <td data-native-key="lead-followups-1543">
                          <button
                            className={ui.className("lead-followups-1544", "btn sm")}
                            data-lrem={"L-0544"}
                            type={"button"}
                            data-native-key="lead-followups-1544"
                            onClick={(event) => ui.activate("lead-followups-1544", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1545"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1546"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1547", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1548") && (
                      <tr
                        className={ui.className("lead-followups-1548", "rw")}
                        data-l={"L-0516"}
                        data-native-key="lead-followups-1548"
                        onClick={(event) => ui.activate("lead-followups-1548", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1549", "sno")}
                          data-native-key="lead-followups-1549"
                        >
                          {ui.text("lead-followups-1550", "40")}
                        </td>
                        <td data-native-key="lead-followups-1551">
                          <b data-native-key="lead-followups-1552">
                            {ui.text("lead-followups-1553", "Utkal Dairy Cooperative")}
                          </b>
                          <small data-native-key="lead-followups-1554">
                            {ui.text("lead-followups-1555", "L-0516 · Bhubaneswar")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1556">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1557"
                          >
                            <span
                              className={ui.className("lead-followups-1558", "avt")}
                              title={"Bijay Nayak"}
                              style={{
                                background: "#0E7490",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1558"
                            >
                              {ui.text("lead-followups-1559", "BN")}
                            </span>
                            {ui.text("lead-followups-1560", "Bijay Nayak")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1561">{ui.text("lead-followups-1562", "New")}</td>
                        <td data-native-key="lead-followups-1563">
                          {ui.text("lead-followups-1564", "Indian coal (G-grade)")}
                          <small data-native-key="lead-followups-1565">
                            {ui.text("lead-followups-1566", "to confirm")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1567">
                          <span
                            className={ui.className("lead-followups-1568", "due")}
                            data-native-key="lead-followups-1568"
                          >
                            {ui.text("lead-followups-1569", "10 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1570">
                          {ui.text("lead-followups-1571", "08 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1572">{ui.text("lead-followups-1573", "1")}</td>
                        <td data-native-key="lead-followups-1574"></td>
                        <td data-native-key="lead-followups-1575">
                          <button
                            className={ui.className("lead-followups-1576", "btn sm")}
                            data-lrem={"L-0516"}
                            type={"button"}
                            data-native-key="lead-followups-1576"
                            onClick={(event) => ui.activate("lead-followups-1576", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1577"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1578"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1579", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1580") && (
                      <tr
                        className={ui.className("lead-followups-1580", "rw")}
                        data-l={"L-0463"}
                        data-native-key="lead-followups-1580"
                        onClick={(event) => ui.activate("lead-followups-1580", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1581", "sno")}
                          data-native-key="lead-followups-1581"
                        >
                          {ui.text("lead-followups-1582", "41")}
                        </td>
                        <td data-native-key="lead-followups-1583">
                          <b data-native-key="lead-followups-1584">
                            {ui.text("lead-followups-1585", "Khadyam Tiffins")}
                          </b>
                          <small data-native-key="lead-followups-1586">
                            {ui.text("lead-followups-1587", "L-0463 · Uppal")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1588">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1589"
                          >
                            <span
                              className={ui.className("lead-followups-1590", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1590"
                            >
                              {ui.text("lead-followups-1591", "SV")}
                            </span>
                            {ui.text("lead-followups-1592", "Sneha Verma")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1593">
                          {ui.text("lead-followups-1594", "Qualified")}
                        </td>
                        <td data-native-key="lead-followups-1595">
                          {ui.text("lead-followups-1596", "LPG cylinders")}
                          <small data-native-key="lead-followups-1597">
                            {ui.text("lead-followups-1598", "19 kg Super Gas × 8 a month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1599">
                          <span
                            className={ui.className("lead-followups-1600", "due")}
                            data-native-key="lead-followups-1600"
                          >
                            {ui.text("lead-followups-1601", "10 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1602">
                          {ui.text("lead-followups-1603", "03 Dec")}
                        </td>
                        <td data-native-key="lead-followups-1604">{ui.text("lead-followups-1605", "1")}</td>
                        <td data-native-key="lead-followups-1606"></td>
                        <td data-native-key="lead-followups-1607">
                          <button
                            className={ui.className("lead-followups-1608", "btn sm")}
                            data-lrem={"L-0463"}
                            type={"button"}
                            data-native-key="lead-followups-1608"
                            onClick={(event) => ui.activate("lead-followups-1608", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1609"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1610"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1611", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("lead-followups-1612") && (
                      <tr
                        className={ui.className("lead-followups-1612", "rw")}
                        data-l={"L-0372"}
                        data-native-key="lead-followups-1612"
                        onClick={(event) => ui.activate("lead-followups-1612", event)}
                      >
                        <td
                          className={ui.className("lead-followups-1613", "sno")}
                          data-native-key="lead-followups-1613"
                        >
                          {ui.text("lead-followups-1614", "42")}
                        </td>
                        <td data-native-key="lead-followups-1615">
                          <b data-native-key="lead-followups-1616">
                            {ui.text("lead-followups-1617", "SAPL Industries")}
                          </b>
                          <small data-native-key="lead-followups-1618">
                            {ui.text("lead-followups-1619", "L-0372 · Patancheru")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1620">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="lead-followups-1621"
                          >
                            <span
                              className={ui.className("lead-followups-1622", "avt")}
                              title={"Dhiraj"}
                              style={{
                                background: "#E0574F",
                                width: "22px",
                                height: "22px",
                                fontSize: "8px",
                              }}
                              data-native-key="lead-followups-1622"
                            >
                              {ui.text("lead-followups-1623", "D")}
                            </span>
                            {ui.text("lead-followups-1624", "Dhiraj")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1625">
                          {ui.text("lead-followups-1626", "On Hold")}
                        </td>
                        <td data-native-key="lead-followups-1627">
                          {ui.text("lead-followups-1628", "HSD / diesel")}
                          <small data-native-key="lead-followups-1629">
                            {ui.text("lead-followups-1630", "12,000 L/month")}
                          </small>
                        </td>
                        <td data-native-key="lead-followups-1631">
                          <span
                            className={ui.className("lead-followups-1632", "due")}
                            data-native-key="lead-followups-1632"
                          >
                            {ui.text("lead-followups-1633", "15 Dec 2026")}
                          </span>
                        </td>
                        <td data-native-key="lead-followups-1634">
                          {ui.text("lead-followups-1635", "15 Nov")}
                        </td>
                        <td data-native-key="lead-followups-1636">{ui.text("lead-followups-1637", "1")}</td>
                        <td data-native-key="lead-followups-1638"></td>
                        <td data-native-key="lead-followups-1639">
                          <button
                            className={ui.className("lead-followups-1640", "btn sm")}
                            data-lrem={"L-0372"}
                            type={"button"}
                            data-native-key="lead-followups-1640"
                            onClick={(event) => ui.activate("lead-followups-1640", event)}
                          >
                            <svg
                              width={"12"}
                              height={"12"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"currentColor"}
                              strokeWidth={"1.8"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              data-native-key="lead-followups-1641"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="lead-followups-1642"
                              ></path>
                            </svg>
                            {ui.text("lead-followups-1643", "Remind")}
                          </button>
                        </td>
                      </tr>
                    )}
                  </>,
                )}
              </tbody>
            </table>
          </div>
        </div>
        {ui.text("lead-followups-1644", "\n")}
      </div>
      {ui.text("lead-followups-1645", "\n")}
      <div
        className={ui.className("lead-followups-1646", "toast")}
        id={"toast"}
        data-native-key="lead-followups-1646"
      ></div>
      {ui.text("lead-followups-1647", "\n\n\n\n")}
    </div>
  );
}

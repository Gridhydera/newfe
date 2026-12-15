// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function AnnouncementsScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("announcements-166", "wrap")}
          id={"view"}
          data-native-key="announcements-166"
        >
          <div className={ui.className("announcements-167", "hd")} data-native-key="announcements-167">
            <div data-native-key="announcements-168">
              <h1 data-native-key="announcements-169">
                {ui.heading("announcements-170", "Announce")}
                <em data-native-key="announcements-171">{ui.text("announcements-172", "ments.")}</em>
              </h1>
              <div className={ui.className("announcements-173", "sub")} data-native-key="announcements-173">
                {ui.text(
                  "announcements-174",
                  "Post once — it goes to the Grid app, email and WhatsApp together. Only admins can create announcements.",
                )}
              </div>
            </div>
            <div className={ui.className("announcements-175", "r")} data-native-key="announcements-175">
              <button
                className={ui.className("announcements-176", "btn pri")}
                id={"annnew"}
                type={"button"}
                data-native-key="announcements-176"
                onClick={(event) => ui.activate("announcements-176", event)}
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
                  data-native-key="announcements-177"
                >
                  <path
                    d={
                      "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                    }
                    data-native-key="announcements-178"
                  ></path>
                </svg>
                {ui.text("announcements-179", "New announcement")}
              </button>
            </div>
          </div>
          <div className={ui.className("announcements-180", "kpis dk")} data-native-key="announcements-180">
            <div className={ui.className("announcements-181", "kpi")} data-native-key="announcements-181">
              <div className={ui.className("announcements-182", "l")} data-native-key="announcements-182">
                {ui.text("announcements-183", "Sent this month")}
              </div>
              <div className={ui.className("announcements-184", "v")} data-native-key="announcements-184">
                {ui.text("announcements-185", "3")}
              </div>
              <div className={ui.className("announcements-186", "s")} data-native-key="announcements-186">
                {ui.text("announcements-187", "announcements")}
              </div>
            </div>
            <div className={ui.className("announcements-188", "kpi")} data-native-key="announcements-188">
              <div className={ui.className("announcements-189", "l")} data-native-key="announcements-189">
                {ui.text("announcements-190", "Read on the app")}
              </div>
              <div className={ui.className("announcements-191", "v")} data-native-key="announcements-191">
                {ui.text("announcements-192", "71%")}
              </div>
              <div className={ui.className("announcements-193", "s")} data-native-key="announcements-193">
                {ui.text("announcements-194", "average")}
              </div>
            </div>
            <div className={ui.className("announcements-195", "kpi")} data-native-key="announcements-195">
              <div className={ui.className("announcements-196", "l")} data-native-key="announcements-196">
                {ui.text("announcements-197", "Scheduled")}
              </div>
              <div className={ui.className("announcements-198", "v")} data-native-key="announcements-198">
                {ui.text("announcements-199", "1")}
              </div>
              <div className={ui.className("announcements-200", "s")} data-native-key="announcements-200">
                {ui.text("announcements-201", "waiting to go out")}
              </div>
            </div>
            <div className={ui.className("announcements-202", "kpi")} data-native-key="announcements-202">
              <div className={ui.className("announcements-203", "l")} data-native-key="announcements-203">
                {ui.text("announcements-204", "Acknowledgements pending")}
              </div>
              <div className={ui.className("announcements-205", "v")} data-native-key="announcements-205">
                {ui.text("announcements-206", "7")}
              </div>
              <div className={ui.className("announcements-207", "s")} data-native-key="announcements-207">
                {ui.text("announcements-208", "people")}
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-209", "grp")}
            style={{ display: "flex", gap: "6px", marginBottom: "12px" }}
            data-native-key="announcements-209"
          >
            <button
              className={ui.className("announcements-210", "pc on")}
              data-af={"all"}
              type={"button"}
              data-native-key="announcements-210"
              onClick={(event) => ui.activate("announcements-210", event)}
            >
              {ui.text("announcements-211", "All")}
            </button>
            <button
              className={ui.className("announcements-212", "pc")}
              data-af={"Sent"}
              type={"button"}
              data-native-key="announcements-212"
              onClick={(event) => ui.activate("announcements-212", event)}
            >
              {ui.text("announcements-213", "Sent")}
            </button>
            <button
              className={ui.className("announcements-214", "pc")}
              data-af={"Scheduled"}
              type={"button"}
              data-native-key="announcements-214"
              onClick={(event) => ui.activate("announcements-214", event)}
            >
              {ui.text("announcements-215", "Scheduled")}
            </button>
            <button
              className={ui.className("announcements-216", "pc")}
              data-af={"Draft"}
              type={"button"}
              data-native-key="announcements-216"
              onClick={(event) => ui.activate("announcements-216", event)}
            >
              {ui.text("announcements-217", "Drafts")}
            </button>
          </div>
          <div
            className={ui.className("announcements-218", "anc")}
            data-an={"ANN-017"}
            data-native-key="announcements-218"
            onClick={(event) => ui.activate("announcements-218", event)}
          >
            <div data-native-key="announcements-219">
              <h4
                data-native-key="announcements-220"
                onClick={(event) => ui.fold("announcements-220", event)}
              >
                {ui.text("announcements-221", "Year-end sales review on 20 Dec")}
                <span
                  className={ui.className("announcements-222", "ast Scheduled")}
                  data-native-key="announcements-222"
                >
                  {ui.text("announcements-223", "Scheduled")}
                </span>
              </h4>
              <p data-native-key="announcements-224">
                {ui.text(
                  "announcements-225",
                  "Managers and admins: the year-end sales review is on 20 Dec at 11:00 am in the LB Nagar conference room. Bring your Q4 pipeline numbers.",
                )}
              </p>
              <div className={ui.className("announcements-226", "mm")} data-native-key="announcements-226">
                <span
                  className={ui.className("announcements-227", "avt")}
                  title={"Rajender Reddy"}
                  style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                  data-native-key="announcements-227"
                >
                  {ui.text("announcements-228", "RR")}
                </span>
                {ui.text("announcements-229", "Rajender Reddy · 05 Dec 2026, 09:00 am · ")}
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="announcements-230"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-231"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="announcements-232"
                  ></path>
                </svg>
                {ui.text("announcements-233", "Admin, Manager (4) · ")}
                <span
                  className={ui.className("announcements-234", "chn App")}
                  data-native-key="announcements-234"
                >
                  {ui.text("announcements-235", "App")}
                </span>
                {ui.text("announcements-236", " ")}
                <span
                  className={ui.className("announcements-237", "chn Email")}
                  data-native-key="announcements-237"
                >
                  {ui.text("announcements-238", "Email")}
                </span>
              </div>
            </div>
            <div data-native-key="announcements-239">
              <div
                className={ui.className("announcements-240", "note")}
                style={{ alignSelf: "center" }}
                data-native-key="announcements-240"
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
                  data-native-key="announcements-241"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="announcements-242"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="announcements-243"></path>
                </svg>
                {ui.text("announcements-244", " Goes out 05 Dec 2026, 09:00 am to 4 people")}
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-245", "anc")}
            data-an={"ANN-016"}
            data-native-key="announcements-245"
            onClick={(event) => ui.activate("announcements-245", event)}
          >
            <div data-native-key="announcements-246">
              <h4
                data-native-key="announcements-247"
                onClick={(event) => ui.fold("announcements-247", event)}
              >
                {ui.text("announcements-248", "Office closed on 25 Dec – Christmas")}
                <span
                  className={ui.className("announcements-249", "ast Sent")}
                  data-native-key="announcements-249"
                >
                  {ui.text("announcements-250", "Sent")}
                </span>
                <span
                  className={ui.className("announcements-251", "lockb")}
                  data-native-key="announcements-251"
                >
                  <svg
                    width={"10"}
                    height={"10"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="announcements-252"
                  >
                    <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="announcements-253"></path>
                  </svg>
                  {ui.text("announcements-254", "Pinned")}
                </span>
              </h4>
              <p data-native-key="announcements-255">
                {ui.text(
                  "announcements-256",
                  "The head office and both branches will be closed on Friday, 25 Dec. Emergency cylinder deliveries continue as per the on-call roster shared by Priya.",
                )}
              </p>
              <div className={ui.className("announcements-257", "mm")} data-native-key="announcements-257">
                <span
                  className={ui.className("announcements-258", "avt")}
                  title={"Naveen Kumar S"}
                  style={{ background: "#6B5BD6", width: "18px", height: "18px", fontSize: "8px" }}
                  data-native-key="announcements-258"
                >
                  {ui.text("announcements-259", "NK")}
                </span>
                {ui.text("announcements-260", "Naveen Kumar S · 01 Dec 2026, 10:00 am · ")}
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="announcements-261"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-262"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="announcements-263"
                  ></path>
                </svg>
                {ui.text("announcements-264", "Everyone (12) · ")}
                <span
                  className={ui.className("announcements-265", "chn App")}
                  data-native-key="announcements-265"
                >
                  {ui.text("announcements-266", "App")}
                </span>
                {ui.text("announcements-267", " ")}
                <span
                  className={ui.className("announcements-268", "chn Email")}
                  data-native-key="announcements-268"
                >
                  {ui.text("announcements-269", "Email")}
                </span>
              </div>
            </div>
            <div data-native-key="announcements-270">
              <div className={ui.className("announcements-271", "sbar")} data-native-key="announcements-271">
                <div className={ui.className("announcements-272", "l")} data-native-key="announcements-272">
                  <span data-native-key="announcements-273">
                    {ui.text("announcements-274", "App · read")}
                  </span>
                  <b data-native-key="announcements-275">{ui.text("announcements-276", "8 / 12")}</b>
                </div>
                <div className={ui.className("announcements-277", "t")} data-native-key="announcements-277">
                  <i style={{ width: "67%" }} data-native-key="announcements-278"></i>
                </div>
              </div>
              <div className={ui.className("announcements-279", "sbar")} data-native-key="announcements-279">
                <div className={ui.className("announcements-280", "l")} data-native-key="announcements-280">
                  <span data-native-key="announcements-281">
                    {ui.text("announcements-282", "Email · opened")}
                  </span>
                  <b data-native-key="announcements-283">{ui.text("announcements-284", "6 / 12")}</b>
                </div>
                <div className={ui.className("announcements-285", "t")} data-native-key="announcements-285">
                  <i style={{ width: "50%" }} data-native-key="announcements-286"></i>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-287", "anc")}
            data-an={"ANN-015"}
            data-native-key="announcements-287"
            onClick={(event) => ui.activate("announcements-287", event)}
          >
            <div data-native-key="announcements-288">
              <h4
                data-native-key="announcements-289"
                onClick={(event) => ui.fold("announcements-289", event)}
              >
                {ui.text("announcements-290", "Your reporting time is now set individually")}
                <span
                  className={ui.className("announcements-291", "ast Sent")}
                  data-native-key="announcements-291"
                >
                  {ui.text("announcements-292", "Sent")}
                </span>
              </h4>
              <p data-native-key="announcements-293">
                {ui.text(
                  "announcements-294",
                  "From 01 Dec, everyone has their own reporting time, end time and grace period in Grid — see yours in My Profile. Sneha Verma and Akshay now report at 09:00 am with a 10-minute grace period; check-ins after the grace period are marked Late in Attendance.",
                )}
              </p>
              <div className={ui.className("announcements-295", "mm")} data-native-key="announcements-295">
                <span
                  className={ui.className("announcements-296", "avt")}
                  title={"Rajender Reddy"}
                  style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                  data-native-key="announcements-296"
                >
                  {ui.text("announcements-297", "RR")}
                </span>
                {ui.text("announcements-298", "Rajender Reddy · 30 Nov 2026, 06:00 pm · ")}
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="announcements-299"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-300"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="announcements-301"
                  ></path>
                </svg>
                {ui.text("announcements-302", "Everyone (12) · ")}
                <span
                  className={ui.className("announcements-303", "chn App")}
                  data-native-key="announcements-303"
                >
                  {ui.text("announcements-304", "App")}
                </span>
                {ui.text("announcements-305", " ")}
                <span
                  className={ui.className("announcements-306", "chn Email")}
                  data-native-key="announcements-306"
                >
                  {ui.text("announcements-307", "Email")}
                </span>
                {ui.text("announcements-308", " ")}
                <span
                  className={ui.className("announcements-309", "chn WhatsApp")}
                  data-native-key="announcements-309"
                >
                  {ui.text("announcements-310", "WhatsApp")}
                </span>
              </div>
            </div>
            <div data-native-key="announcements-311">
              <div className={ui.className("announcements-312", "sbar")} data-native-key="announcements-312">
                <div className={ui.className("announcements-313", "l")} data-native-key="announcements-313">
                  <span data-native-key="announcements-314">
                    {ui.text("announcements-315", "App · read")}
                  </span>
                  <b data-native-key="announcements-316">{ui.text("announcements-317", "8 / 12")}</b>
                </div>
                <div className={ui.className("announcements-318", "t")} data-native-key="announcements-318">
                  <i style={{ width: "67%" }} data-native-key="announcements-319"></i>
                </div>
              </div>
              <div className={ui.className("announcements-320", "sbar")} data-native-key="announcements-320">
                <div className={ui.className("announcements-321", "l")} data-native-key="announcements-321">
                  <span data-native-key="announcements-322">
                    {ui.text("announcements-323", "Email · opened")}
                  </span>
                  <b data-native-key="announcements-324">{ui.text("announcements-325", "6 / 12")}</b>
                </div>
                <div className={ui.className("announcements-326", "t")} data-native-key="announcements-326">
                  <i style={{ width: "50%" }} data-native-key="announcements-327"></i>
                </div>
              </div>
              <div className={ui.className("announcements-328", "sbar")} data-native-key="announcements-328">
                <div className={ui.className("announcements-329", "l")} data-native-key="announcements-329">
                  <span data-native-key="announcements-330">
                    {ui.text("announcements-331", "WhatsApp · read")}
                  </span>
                  <b data-native-key="announcements-332">{ui.text("announcements-333", "11 / 11")}</b>
                </div>
                <div className={ui.className("announcements-334", "t")} data-native-key="announcements-334">
                  <i style={{ width: "100%" }} data-native-key="announcements-335"></i>
                </div>
              </div>
              <div className={ui.className("announcements-336", "sbar")} data-native-key="announcements-336">
                <div className={ui.className("announcements-337", "l")} data-native-key="announcements-337">
                  <span data-native-key="announcements-338">
                    {ui.text("announcements-339", "Acknowledged")}
                  </span>
                  <b data-native-key="announcements-340">{ui.text("announcements-341", "9 / 12")}</b>
                </div>
                <div className={ui.className("announcements-342", "t")} data-native-key="announcements-342">
                  <i
                    style={{ width: "75%", background: "var(--gold)" }}
                    data-native-key="announcements-343"
                  ></i>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-344", "anc")}
            data-an={"ANN-014"}
            data-native-key="announcements-344"
            onClick={(event) => ui.activate("announcements-344", event)}
          >
            <div data-native-key="announcements-345">
              <h4
                data-native-key="announcements-346"
                onClick={(event) => ui.fold("announcements-346", event)}
              >
                {ui.text("announcements-347", "PESO checklist before every manifold handover")}
                <span
                  className={ui.className("announcements-348", "ast Sent")}
                  data-native-key="announcements-348"
                >
                  {ui.text("announcements-349", "Sent")}
                </span>
              </h4>
              <p data-native-key="announcements-350">
                {ui.text(
                  "announcements-351",
                  "Before handing over any LPG manifold or vaporiser installation, complete the 12-point PESO checklist in Grid and upload the signed copy. Handovers without the checklist will not be closed.",
                )}
              </p>
              <div className={ui.className("announcements-352", "mm")} data-native-key="announcements-352">
                <span
                  className={ui.className("announcements-353", "avt")}
                  title={"Rajender Reddy"}
                  style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                  data-native-key="announcements-353"
                >
                  {ui.text("announcements-354", "RR")}
                </span>
                {ui.text("announcements-355", "Rajender Reddy · 28 Nov 2026, 11:30 am · ")}
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="announcements-356"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-357"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="announcements-358"
                  ></path>
                </svg>
                {ui.text("announcements-359", "Manager, Member (10) · ")}
                <span
                  className={ui.className("announcements-360", "chn App")}
                  data-native-key="announcements-360"
                >
                  {ui.text("announcements-361", "App")}
                </span>
                {ui.text("announcements-362", " ")}
                <span
                  className={ui.className("announcements-363", "chn WhatsApp")}
                  data-native-key="announcements-363"
                >
                  {ui.text("announcements-364", "WhatsApp")}
                </span>
              </div>
            </div>
            <div data-native-key="announcements-365">
              <div className={ui.className("announcements-366", "sbar")} data-native-key="announcements-366">
                <div className={ui.className("announcements-367", "l")} data-native-key="announcements-367">
                  <span data-native-key="announcements-368">
                    {ui.text("announcements-369", "App · read")}
                  </span>
                  <b data-native-key="announcements-370">{ui.text("announcements-371", "8 / 10")}</b>
                </div>
                <div className={ui.className("announcements-372", "t")} data-native-key="announcements-372">
                  <i style={{ width: "80%" }} data-native-key="announcements-373"></i>
                </div>
              </div>
              <div className={ui.className("announcements-374", "sbar")} data-native-key="announcements-374">
                <div className={ui.className("announcements-375", "l")} data-native-key="announcements-375">
                  <span data-native-key="announcements-376">
                    {ui.text("announcements-377", "WhatsApp · read")}
                  </span>
                  <b data-native-key="announcements-378">{ui.text("announcements-379", "6 / 9")}</b>
                </div>
                <div className={ui.className("announcements-380", "t")} data-native-key="announcements-380">
                  <i style={{ width: "67%" }} data-native-key="announcements-381"></i>
                </div>
              </div>
              <div className={ui.className("announcements-382", "sbar")} data-native-key="announcements-382">
                <div className={ui.className("announcements-383", "l")} data-native-key="announcements-383">
                  <span data-native-key="announcements-384">
                    {ui.text("announcements-385", "Acknowledged")}
                  </span>
                  <b data-native-key="announcements-386">{ui.text("announcements-387", "6 / 10")}</b>
                </div>
                <div className={ui.className("announcements-388", "t")} data-native-key="announcements-388">
                  <i
                    style={{ width: "60%", background: "var(--gold)" }}
                    data-native-key="announcements-389"
                  ></i>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="announcements">
      <aside className={ui.className("announcements-1", "side")} data-native-key="announcements-1">
        {ui.text("announcements-2", "\n  ")}
        <div className={ui.className("announcements-3", "brand")} data-native-key="announcements-3">
          <img
            className={ui.className("announcements-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="announcements-4"
          />
        </div>
        {ui.text("announcements-5", "\n  ")}
        <nav
          className={ui.className("announcements-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="announcements-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="announcements-7"
            onClick={(event) => ui.activate("announcements-7", event)}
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
              data-native-key="announcements-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="announcements-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="announcements-10"></path>
            </svg>
            {ui.text("announcements-11", "Today")}
            <span className={ui.className("announcements-12", "nw")} data-native-key="announcements-12">
              {ui.text("announcements-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="announcements-14"
            onClick={(event) => ui.activate("announcements-14", event)}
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
              data-native-key="announcements-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="announcements-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="announcements-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="announcements-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="announcements-19"></rect>
            </svg>
            {ui.text("announcements-20", "Dashboard")}
            <span className={ui.className("announcements-21", "nw")} data-native-key="announcements-21">
              {ui.text("announcements-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="announcements-23"
            onClick={(event) => ui.activate("announcements-23", event)}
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
              data-native-key="announcements-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="announcements-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="announcements-26"></path>
            </svg>
            {ui.text("announcements-27", "Tasks")}
            <span
              className={ui.className("announcements-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="announcements-28"
              onClick={(event) => ui.activate("announcements-28", event)}
            >
              {ui.text("announcements-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="announcements-30"
            onClick={(event) => ui.activate("announcements-30", event)}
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
              data-native-key="announcements-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="announcements-32"></path>
            </svg>
            {ui.text("announcements-33", "Leads")}
            <span
              className={ui.className("announcements-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="announcements-34"
              onClick={(event) => ui.activate("announcements-34", event)}
            >
              {ui.text("announcements-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="announcements-36"
            onClick={(event) => ui.activate("announcements-36", event)}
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
              data-native-key="announcements-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="announcements-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="announcements-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="announcements-40"></circle>
            </svg>
            {ui.text("announcements-41", "Vendors")}
            <span
              className={ui.className("announcements-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="announcements-42"
              onClick={(event) => ui.activate("announcements-42", event)}
            >
              {ui.text("announcements-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="announcements-44"
            onClick={(event) => ui.activate("announcements-44", event)}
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
              data-native-key="announcements-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="announcements-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="announcements-47"></path>
            </svg>
            {ui.text("announcements-48", "Inventory")}
            <span className={ui.className("announcements-49", "nw")} data-native-key="announcements-49">
              {ui.text("announcements-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="announcements-51"
            onClick={(event) => ui.activate("announcements-51", event)}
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
              data-native-key="announcements-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="announcements-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="announcements-54"></path>
            </svg>
            {ui.text("announcements-55", "People")}
            <span className={ui.className("announcements-56", "nw")} data-native-key="announcements-56">
              {ui.text("announcements-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="announcements-58"
            onClick={(event) => ui.activate("announcements-58", event)}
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
              data-native-key="announcements-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="announcements-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="announcements-61"></path>
            </svg>
            {ui.text("announcements-62", "Leave")}
            <span className={ui.className("announcements-63", "nw")} data-native-key="announcements-63">
              {ui.text("announcements-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="announcements-65"
            onClick={(event) => ui.activate("announcements-65", event)}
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
              data-native-key="announcements-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="announcements-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="announcements-68"
              ></path>
            </svg>
            {ui.text("announcements-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            className={ui.className("announcements-70", "on")}
            aria-current={"page"}
            title={"Opens the Announcements tab"}
            data-native-key="announcements-70"
            onClick={(event) => ui.activate("announcements-70", event)}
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
              data-native-key="announcements-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="announcements-72"
              ></path>
            </svg>
            {ui.text("announcements-73", "Announcements")}
            <span className={ui.className("announcements-74", "nw")} data-native-key="announcements-74">
              {ui.text("announcements-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="announcements-76"
            onClick={(event) => ui.activate("announcements-76", event)}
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
              data-native-key="announcements-77"
            >
              <path d={"M3 3v18h18"} data-native-key="announcements-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="announcements-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="announcements-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="announcements-81"></rect>
            </svg>
            {ui.text("announcements-82", "Reports")}
          </a>
          <h6 data-native-key="announcements-83">{ui.text("announcements-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="announcements-85"
            onClick={(event) => ui.activate("announcements-85", event)}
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
              data-native-key="announcements-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="announcements-87"
              ></path>
            </svg>
            {ui.text("announcements-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="announcements-89"
            onClick={(event) => ui.activate("announcements-89", event)}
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
              data-native-key="announcements-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="announcements-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="announcements-92"
              ></path>
            </svg>
            {ui.text("announcements-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="announcements-94"
            onClick={(event) => ui.activate("announcements-94", event)}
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
              data-native-key="announcements-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="announcements-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="announcements-97"></path>
            </svg>
            {ui.text("announcements-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="announcements-99"
            onClick={(event) => ui.activate("announcements-99", event)}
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
              data-native-key="announcements-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="announcements-101"
              ></path>
            </svg>
            {ui.text("announcements-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="announcements-103"
            onClick={(event) => ui.activate("announcements-103", event)}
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
              data-native-key="announcements-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="announcements-105"></path>
            </svg>
            {ui.text("announcements-106", "System activity")}
            <span className={ui.className("announcements-107", "nw")} data-native-key="announcements-107">
              {ui.text("announcements-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="announcements-109"
            onClick={(event) => ui.activate("announcements-109", event)}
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
              data-native-key="announcements-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="announcements-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="announcements-112"></path>
            </svg>
            {ui.text("announcements-113", "Reporting timings")}
            <span className={ui.className("announcements-114", "nw")} data-native-key="announcements-114">
              {ui.text("announcements-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="announcements-116"
            onClick={(event) => ui.activate("announcements-116", event)}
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
              data-native-key="announcements-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="announcements-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="announcements-119"
              ></path>
            </svg>
            {ui.text("announcements-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="announcements-121"
            onClick={(event) => ui.activate("announcements-121", event)}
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
              data-native-key="announcements-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="announcements-123"
              ></path>
            </svg>
            {ui.text("announcements-124", "Trash")}
            <span className={ui.className("announcements-125", "nw")} data-native-key="announcements-125">
              {ui.text("announcements-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("announcements-127", "\n  ")}
        <div
          className={ui.className("announcements-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="announcements-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("announcements-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="announcements-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="announcements-131">
            <div className={ui.className("announcements-132", "ws-name")} data-native-key="announcements-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("announcements-134", "ws-meta")} data-native-key="announcements-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("announcements-136", "\n")}
      </aside>
      {ui.text("announcements-137", "\n")}
      <div className={ui.className("announcements-138", "main")} data-native-key="announcements-138">
        {ui.text("announcements-139", "\n  ")}
        <header className={ui.className("announcements-140", "top")} data-native-key="announcements-140">
          {ui.text("announcements-141", "\n    ")}
          <div
            className={ui.className("announcements-142", "crumb")}
            id={"crumb"}
            data-native-key="announcements-142"
          >
            {ui.text("announcements-143", "Workspace › ")}
            <b data-native-key="announcements-144">{ui.text("announcements-145", "Announcements")}</b>
          </div>
          {ui.text("announcements-146", "\n    ")}
          <div
            className={ui.className("announcements-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="announcements-147"
            onClick={(event) => ui.activate("announcements-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="announcements-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="announcements-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="announcements-150"></path>
            </svg>
            {ui.text("announcements-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("announcements-152", "\n    ")}
          {ui.text("announcements-153", "\n    ")}
          <div
            className={ui.className("announcements-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="announcements-154"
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
              data-native-key="announcements-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="announcements-156"
              ></path>
            </svg>
            <span
              className={ui.className("announcements-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="announcements-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="announcements-159">
              <b data-native-key="announcements-160">{ui.identity("name")}</b>
              <small data-native-key="announcements-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("announcements-164", "\n  ")}
        </header>
        {ui.text("announcements-165", "\n  ")}
        <div
          className={ui.className("announcements-166", "wrap")}
          id={"view"}
          data-native-key="announcements-166"
        >
          <div className={ui.className("announcements-167", "hd")} data-native-key="announcements-167">
            <div data-native-key="announcements-168">
              <h1 data-native-key="announcements-169">
                {ui.heading("announcements-170", "Announce")}
                <em data-native-key="announcements-171">{ui.text("announcements-172", "ments.")}</em>
              </h1>
              <div className={ui.className("announcements-173", "sub")} data-native-key="announcements-173">
                {ui.text(
                  "announcements-174",
                  "Post once — it goes to the Grid app, email and WhatsApp together. Only admins can create announcements.",
                )}
              </div>
            </div>
            <div className={ui.className("announcements-175", "r")} data-native-key="announcements-175">
              <button
                className={ui.className("announcements-176", "btn pri")}
                id={"annnew"}
                type={"button"}
                data-native-key="announcements-176"
                onClick={(event) => ui.activate("announcements-176", event)}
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
                  data-native-key="announcements-177"
                >
                  <path
                    d={
                      "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                    }
                    data-native-key="announcements-178"
                  ></path>
                </svg>
                {ui.text("announcements-179", "New announcement")}
              </button>
            </div>
          </div>
          <div className={ui.className("announcements-180", "kpis dk")} data-native-key="announcements-180">
            <div className={ui.className("announcements-181", "kpi")} data-native-key="announcements-181">
              <div className={ui.className("announcements-182", "l")} data-native-key="announcements-182">
                {ui.text("announcements-183", "Sent this month")}
              </div>
              <div className={ui.className("announcements-184", "v")} data-native-key="announcements-184">
                {ui.text("announcements-185", "3")}
              </div>
              <div className={ui.className("announcements-186", "s")} data-native-key="announcements-186">
                {ui.text("announcements-187", "announcements")}
              </div>
            </div>
            <div className={ui.className("announcements-188", "kpi")} data-native-key="announcements-188">
              <div className={ui.className("announcements-189", "l")} data-native-key="announcements-189">
                {ui.text("announcements-190", "Read on the app")}
              </div>
              <div className={ui.className("announcements-191", "v")} data-native-key="announcements-191">
                {ui.text("announcements-192", "71%")}
              </div>
              <div className={ui.className("announcements-193", "s")} data-native-key="announcements-193">
                {ui.text("announcements-194", "average")}
              </div>
            </div>
            <div className={ui.className("announcements-195", "kpi")} data-native-key="announcements-195">
              <div className={ui.className("announcements-196", "l")} data-native-key="announcements-196">
                {ui.text("announcements-197", "Scheduled")}
              </div>
              <div className={ui.className("announcements-198", "v")} data-native-key="announcements-198">
                {ui.text("announcements-199", "1")}
              </div>
              <div className={ui.className("announcements-200", "s")} data-native-key="announcements-200">
                {ui.text("announcements-201", "waiting to go out")}
              </div>
            </div>
            <div className={ui.className("announcements-202", "kpi")} data-native-key="announcements-202">
              <div className={ui.className("announcements-203", "l")} data-native-key="announcements-203">
                {ui.text("announcements-204", "Acknowledgements pending")}
              </div>
              <div className={ui.className("announcements-205", "v")} data-native-key="announcements-205">
                {ui.text("announcements-206", "7")}
              </div>
              <div className={ui.className("announcements-207", "s")} data-native-key="announcements-207">
                {ui.text("announcements-208", "people")}
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-209", "grp")}
            style={{ display: "flex", gap: "6px", marginBottom: "12px" }}
            data-native-key="announcements-209"
          >
            <button
              className={ui.className("announcements-210", "pc on")}
              data-af={"all"}
              type={"button"}
              data-native-key="announcements-210"
              onClick={(event) => ui.activate("announcements-210", event)}
            >
              {ui.text("announcements-211", "All")}
            </button>
            <button
              className={ui.className("announcements-212", "pc")}
              data-af={"Sent"}
              type={"button"}
              data-native-key="announcements-212"
              onClick={(event) => ui.activate("announcements-212", event)}
            >
              {ui.text("announcements-213", "Sent")}
            </button>
            <button
              className={ui.className("announcements-214", "pc")}
              data-af={"Scheduled"}
              type={"button"}
              data-native-key="announcements-214"
              onClick={(event) => ui.activate("announcements-214", event)}
            >
              {ui.text("announcements-215", "Scheduled")}
            </button>
            <button
              className={ui.className("announcements-216", "pc")}
              data-af={"Draft"}
              type={"button"}
              data-native-key="announcements-216"
              onClick={(event) => ui.activate("announcements-216", event)}
            >
              {ui.text("announcements-217", "Drafts")}
            </button>
          </div>
          <div
            className={ui.className("announcements-218", "anc")}
            data-an={"ANN-017"}
            data-native-key="announcements-218"
            onClick={(event) => ui.activate("announcements-218", event)}
          >
            <div data-native-key="announcements-219">
              <h4
                data-native-key="announcements-220"
                onClick={(event) => ui.fold("announcements-220", event)}
              >
                {ui.text("announcements-221", "Year-end sales review on 20 Dec")}
                <span
                  className={ui.className("announcements-222", "ast Scheduled")}
                  data-native-key="announcements-222"
                >
                  {ui.text("announcements-223", "Scheduled")}
                </span>
              </h4>
              <p data-native-key="announcements-224">
                {ui.text(
                  "announcements-225",
                  "Managers and admins: the year-end sales review is on 20 Dec at 11:00 am in the LB Nagar conference room. Bring your Q4 pipeline numbers.",
                )}
              </p>
              <div className={ui.className("announcements-226", "mm")} data-native-key="announcements-226">
                <span
                  className={ui.className("announcements-227", "avt")}
                  title={"Rajender Reddy"}
                  style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                  data-native-key="announcements-227"
                >
                  {ui.text("announcements-228", "RR")}
                </span>
                {ui.text("announcements-229", "Rajender Reddy · 05 Dec 2026, 09:00 am · ")}
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="announcements-230"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-231"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="announcements-232"
                  ></path>
                </svg>
                {ui.text("announcements-233", "Admin, Manager (4) · ")}
                <span
                  className={ui.className("announcements-234", "chn App")}
                  data-native-key="announcements-234"
                >
                  {ui.text("announcements-235", "App")}
                </span>
                {ui.text("announcements-236", " ")}
                <span
                  className={ui.className("announcements-237", "chn Email")}
                  data-native-key="announcements-237"
                >
                  {ui.text("announcements-238", "Email")}
                </span>
              </div>
            </div>
            <div data-native-key="announcements-239">
              <div
                className={ui.className("announcements-240", "note")}
                style={{ alignSelf: "center" }}
                data-native-key="announcements-240"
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
                  data-native-key="announcements-241"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="announcements-242"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="announcements-243"></path>
                </svg>
                {ui.text("announcements-244", " Goes out 05 Dec 2026, 09:00 am to 4 people")}
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-245", "anc")}
            data-an={"ANN-016"}
            data-native-key="announcements-245"
            onClick={(event) => ui.activate("announcements-245", event)}
          >
            <div data-native-key="announcements-246">
              <h4
                data-native-key="announcements-247"
                onClick={(event) => ui.fold("announcements-247", event)}
              >
                {ui.text("announcements-248", "Office closed on 25 Dec – Christmas")}
                <span
                  className={ui.className("announcements-249", "ast Sent")}
                  data-native-key="announcements-249"
                >
                  {ui.text("announcements-250", "Sent")}
                </span>
                <span
                  className={ui.className("announcements-251", "lockb")}
                  data-native-key="announcements-251"
                >
                  <svg
                    width={"10"}
                    height={"10"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="announcements-252"
                  >
                    <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="announcements-253"></path>
                  </svg>
                  {ui.text("announcements-254", "Pinned")}
                </span>
              </h4>
              <p data-native-key="announcements-255">
                {ui.text(
                  "announcements-256",
                  "The head office and both branches will be closed on Friday, 25 Dec. Emergency cylinder deliveries continue as per the on-call roster shared by Priya.",
                )}
              </p>
              <div className={ui.className("announcements-257", "mm")} data-native-key="announcements-257">
                <span
                  className={ui.className("announcements-258", "avt")}
                  title={"Naveen Kumar S"}
                  style={{ background: "#6B5BD6", width: "18px", height: "18px", fontSize: "8px" }}
                  data-native-key="announcements-258"
                >
                  {ui.text("announcements-259", "NK")}
                </span>
                {ui.text("announcements-260", "Naveen Kumar S · 01 Dec 2026, 10:00 am · ")}
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="announcements-261"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-262"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="announcements-263"
                  ></path>
                </svg>
                {ui.text("announcements-264", "Everyone (12) · ")}
                <span
                  className={ui.className("announcements-265", "chn App")}
                  data-native-key="announcements-265"
                >
                  {ui.text("announcements-266", "App")}
                </span>
                {ui.text("announcements-267", " ")}
                <span
                  className={ui.className("announcements-268", "chn Email")}
                  data-native-key="announcements-268"
                >
                  {ui.text("announcements-269", "Email")}
                </span>
              </div>
            </div>
            <div data-native-key="announcements-270">
              <div className={ui.className("announcements-271", "sbar")} data-native-key="announcements-271">
                <div className={ui.className("announcements-272", "l")} data-native-key="announcements-272">
                  <span data-native-key="announcements-273">
                    {ui.text("announcements-274", "App · read")}
                  </span>
                  <b data-native-key="announcements-275">{ui.text("announcements-276", "8 / 12")}</b>
                </div>
                <div className={ui.className("announcements-277", "t")} data-native-key="announcements-277">
                  <i style={{ width: "67%" }} data-native-key="announcements-278"></i>
                </div>
              </div>
              <div className={ui.className("announcements-279", "sbar")} data-native-key="announcements-279">
                <div className={ui.className("announcements-280", "l")} data-native-key="announcements-280">
                  <span data-native-key="announcements-281">
                    {ui.text("announcements-282", "Email · opened")}
                  </span>
                  <b data-native-key="announcements-283">{ui.text("announcements-284", "6 / 12")}</b>
                </div>
                <div className={ui.className("announcements-285", "t")} data-native-key="announcements-285">
                  <i style={{ width: "50%" }} data-native-key="announcements-286"></i>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-287", "anc")}
            data-an={"ANN-015"}
            data-native-key="announcements-287"
            onClick={(event) => ui.activate("announcements-287", event)}
          >
            <div data-native-key="announcements-288">
              <h4
                data-native-key="announcements-289"
                onClick={(event) => ui.fold("announcements-289", event)}
              >
                {ui.text("announcements-290", "Your reporting time is now set individually")}
                <span
                  className={ui.className("announcements-291", "ast Sent")}
                  data-native-key="announcements-291"
                >
                  {ui.text("announcements-292", "Sent")}
                </span>
              </h4>
              <p data-native-key="announcements-293">
                {ui.text(
                  "announcements-294",
                  "From 01 Dec, everyone has their own reporting time, end time and grace period in Grid — see yours in My Profile. Sneha Verma and Akshay now report at 09:00 am with a 10-minute grace period; check-ins after the grace period are marked Late in Attendance.",
                )}
              </p>
              <div className={ui.className("announcements-295", "mm")} data-native-key="announcements-295">
                <span
                  className={ui.className("announcements-296", "avt")}
                  title={"Rajender Reddy"}
                  style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                  data-native-key="announcements-296"
                >
                  {ui.text("announcements-297", "RR")}
                </span>
                {ui.text("announcements-298", "Rajender Reddy · 30 Nov 2026, 06:00 pm · ")}
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="announcements-299"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-300"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="announcements-301"
                  ></path>
                </svg>
                {ui.text("announcements-302", "Everyone (12) · ")}
                <span
                  className={ui.className("announcements-303", "chn App")}
                  data-native-key="announcements-303"
                >
                  {ui.text("announcements-304", "App")}
                </span>
                {ui.text("announcements-305", " ")}
                <span
                  className={ui.className("announcements-306", "chn Email")}
                  data-native-key="announcements-306"
                >
                  {ui.text("announcements-307", "Email")}
                </span>
                {ui.text("announcements-308", " ")}
                <span
                  className={ui.className("announcements-309", "chn WhatsApp")}
                  data-native-key="announcements-309"
                >
                  {ui.text("announcements-310", "WhatsApp")}
                </span>
              </div>
            </div>
            <div data-native-key="announcements-311">
              <div className={ui.className("announcements-312", "sbar")} data-native-key="announcements-312">
                <div className={ui.className("announcements-313", "l")} data-native-key="announcements-313">
                  <span data-native-key="announcements-314">
                    {ui.text("announcements-315", "App · read")}
                  </span>
                  <b data-native-key="announcements-316">{ui.text("announcements-317", "8 / 12")}</b>
                </div>
                <div className={ui.className("announcements-318", "t")} data-native-key="announcements-318">
                  <i style={{ width: "67%" }} data-native-key="announcements-319"></i>
                </div>
              </div>
              <div className={ui.className("announcements-320", "sbar")} data-native-key="announcements-320">
                <div className={ui.className("announcements-321", "l")} data-native-key="announcements-321">
                  <span data-native-key="announcements-322">
                    {ui.text("announcements-323", "Email · opened")}
                  </span>
                  <b data-native-key="announcements-324">{ui.text("announcements-325", "6 / 12")}</b>
                </div>
                <div className={ui.className("announcements-326", "t")} data-native-key="announcements-326">
                  <i style={{ width: "50%" }} data-native-key="announcements-327"></i>
                </div>
              </div>
              <div className={ui.className("announcements-328", "sbar")} data-native-key="announcements-328">
                <div className={ui.className("announcements-329", "l")} data-native-key="announcements-329">
                  <span data-native-key="announcements-330">
                    {ui.text("announcements-331", "WhatsApp · read")}
                  </span>
                  <b data-native-key="announcements-332">{ui.text("announcements-333", "11 / 11")}</b>
                </div>
                <div className={ui.className("announcements-334", "t")} data-native-key="announcements-334">
                  <i style={{ width: "100%" }} data-native-key="announcements-335"></i>
                </div>
              </div>
              <div className={ui.className("announcements-336", "sbar")} data-native-key="announcements-336">
                <div className={ui.className("announcements-337", "l")} data-native-key="announcements-337">
                  <span data-native-key="announcements-338">
                    {ui.text("announcements-339", "Acknowledged")}
                  </span>
                  <b data-native-key="announcements-340">{ui.text("announcements-341", "9 / 12")}</b>
                </div>
                <div className={ui.className("announcements-342", "t")} data-native-key="announcements-342">
                  <i
                    style={{ width: "75%", background: "var(--gold)" }}
                    data-native-key="announcements-343"
                  ></i>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-344", "anc")}
            data-an={"ANN-014"}
            data-native-key="announcements-344"
            onClick={(event) => ui.activate("announcements-344", event)}
          >
            <div data-native-key="announcements-345">
              <h4
                data-native-key="announcements-346"
                onClick={(event) => ui.fold("announcements-346", event)}
              >
                {ui.text("announcements-347", "PESO checklist before every manifold handover")}
                <span
                  className={ui.className("announcements-348", "ast Sent")}
                  data-native-key="announcements-348"
                >
                  {ui.text("announcements-349", "Sent")}
                </span>
              </h4>
              <p data-native-key="announcements-350">
                {ui.text(
                  "announcements-351",
                  "Before handing over any LPG manifold or vaporiser installation, complete the 12-point PESO checklist in Grid and upload the signed copy. Handovers without the checklist will not be closed.",
                )}
              </p>
              <div className={ui.className("announcements-352", "mm")} data-native-key="announcements-352">
                <span
                  className={ui.className("announcements-353", "avt")}
                  title={"Rajender Reddy"}
                  style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                  data-native-key="announcements-353"
                >
                  {ui.text("announcements-354", "RR")}
                </span>
                {ui.text("announcements-355", "Rajender Reddy · 28 Nov 2026, 11:30 am · ")}
                <svg
                  width={"12"}
                  height={"12"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="announcements-356"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-357"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="announcements-358"
                  ></path>
                </svg>
                {ui.text("announcements-359", "Manager, Member (10) · ")}
                <span
                  className={ui.className("announcements-360", "chn App")}
                  data-native-key="announcements-360"
                >
                  {ui.text("announcements-361", "App")}
                </span>
                {ui.text("announcements-362", " ")}
                <span
                  className={ui.className("announcements-363", "chn WhatsApp")}
                  data-native-key="announcements-363"
                >
                  {ui.text("announcements-364", "WhatsApp")}
                </span>
              </div>
            </div>
            <div data-native-key="announcements-365">
              <div className={ui.className("announcements-366", "sbar")} data-native-key="announcements-366">
                <div className={ui.className("announcements-367", "l")} data-native-key="announcements-367">
                  <span data-native-key="announcements-368">
                    {ui.text("announcements-369", "App · read")}
                  </span>
                  <b data-native-key="announcements-370">{ui.text("announcements-371", "8 / 10")}</b>
                </div>
                <div className={ui.className("announcements-372", "t")} data-native-key="announcements-372">
                  <i style={{ width: "80%" }} data-native-key="announcements-373"></i>
                </div>
              </div>
              <div className={ui.className("announcements-374", "sbar")} data-native-key="announcements-374">
                <div className={ui.className("announcements-375", "l")} data-native-key="announcements-375">
                  <span data-native-key="announcements-376">
                    {ui.text("announcements-377", "WhatsApp · read")}
                  </span>
                  <b data-native-key="announcements-378">{ui.text("announcements-379", "6 / 9")}</b>
                </div>
                <div className={ui.className("announcements-380", "t")} data-native-key="announcements-380">
                  <i style={{ width: "67%" }} data-native-key="announcements-381"></i>
                </div>
              </div>
              <div className={ui.className("announcements-382", "sbar")} data-native-key="announcements-382">
                <div className={ui.className("announcements-383", "l")} data-native-key="announcements-383">
                  <span data-native-key="announcements-384">
                    {ui.text("announcements-385", "Acknowledged")}
                  </span>
                  <b data-native-key="announcements-386">{ui.text("announcements-387", "6 / 10")}</b>
                </div>
                <div className={ui.className("announcements-388", "t")} data-native-key="announcements-388">
                  <i
                    style={{ width: "60%", background: "var(--gold)" }}
                    data-native-key="announcements-389"
                  ></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("announcements-390", "\n")}
      </div>
      {ui.text("announcements-391", "\n")}
      <div
        className={ui.className("announcements-392", "toast")}
        id={"toast"}
        data-native-key="announcements-392"
      ></div>
      {ui.text("announcements-393", "\n\n\n\n")}
    </div>
  );
}

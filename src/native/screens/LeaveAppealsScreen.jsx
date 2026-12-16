// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeaveAppealsScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("leave-appeals-166", "wrap")}
          id={"view"}
          data-native-key="leave-appeals-166"
        >
          <div className={ui.className("leave-appeals-167", "hd")} data-native-key="leave-appeals-167">
            <div data-native-key="leave-appeals-168">
              <h1 data-native-key="leave-appeals-169">
                {ui.heading("leave-appeals-170", "People ")}
                <em data-native-key="leave-appeals-171">{ui.text("leave-appeals-172", "leaves.")}</em>
              </h1>
              <div className={ui.className("leave-appeals-173", "sub")} data-native-key="leave-appeals-173">
                {ui.text("leave-appeals-174", "Manage holidays and track upcoming team absences")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-175", "r")} data-native-key="leave-appeals-175">
              <button
                className={ui.className("leave-appeals-176", "btn")}
                id={"lvhol"}
                type={"button"}
                data-native-key="leave-appeals-176"
                onClick={(event) => ui.activate("leave-appeals-176", event)}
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
                  data-native-key="leave-appeals-177"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="leave-appeals-178"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-179"></path>
                </svg>
                {ui.text("leave-appeals-180", "Manage holidays")}
              </button>
              <button
                className={ui.className("leave-appeals-181", "btn pri")}
                id={"lvapply"}
                type={"button"}
                data-native-key="leave-appeals-181"
                onClick={(event) => ui.activate("leave-appeals-181", event)}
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
                  data-native-key="leave-appeals-182"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="leave-appeals-183"></path>
                </svg>
                {ui.text("leave-appeals-184", "Apply leave")}
              </button>
            </div>
          </div>
          <div
            style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "14px" }}
            data-native-key="leave-appeals-185"
          >
            <b style={{ fontSize: "13px" }} data-native-key="leave-appeals-186">
              {ui.text("leave-appeals-187", "Viewing Balance For:")}
            </b>
            <select
              className={ui.className("leave-appeals-188", "sel")}
              id={"lvwho"}
              data-native-key="leave-appeals-188"
              value={ui.value("leave-appeals-188", "Rajender Reddy")}
              onChange={(event) => ui.change("leave-appeals-188", event.target.value, event)}
            >
              <option data-native-key="leave-appeals-189">
                {ui.text("leave-appeals-190", "Rajender Reddy")}
              </option>
              <option data-native-key="leave-appeals-191">
                {ui.text("leave-appeals-192", "Naveen Kumar S")}
              </option>
              <option data-native-key="leave-appeals-193">{ui.text("leave-appeals-194", "Dhiraj")}</option>
              <option data-native-key="leave-appeals-195">{ui.text("leave-appeals-196", "Priya")}</option>
              <option data-native-key="leave-appeals-197">
                {ui.text("leave-appeals-198", "Sneha Verma")}
              </option>
              <option data-native-key="leave-appeals-199">{ui.text("leave-appeals-200", "Akshay")}</option>
              <option data-native-key="leave-appeals-201">
                {ui.text("leave-appeals-202", "Ravi Kumar")}
              </option>
              <option data-native-key="leave-appeals-203">{ui.text("leave-appeals-204", "Anil")}</option>
              <option data-native-key="leave-appeals-205">
                {ui.text("leave-appeals-206", "Swapnil Rawal")}
              </option>
              <option data-native-key="leave-appeals-207">{ui.text("leave-appeals-208", "Ravi Teja")}</option>
              <option data-native-key="leave-appeals-209">
                {ui.text("leave-appeals-210", "Bijay Nayak")}
              </option>
              <option data-native-key="leave-appeals-211">
                {ui.text("leave-appeals-212", "Amit Patil")}
              </option>
            </select>
          </div>
          <div className={ui.className("leave-appeals-213", "bal")} data-native-key="leave-appeals-213">
            <div className={ui.className("leave-appeals-214", "balc")} data-native-key="leave-appeals-214">
              <div
                className={ui.className("leave-appeals-215", "bi")}
                style={{ background: "#E4EEE9", color: "#0F4A3A" }}
                data-native-key="leave-appeals-215"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-216"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="leave-appeals-217"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-218"></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-219", "l")} data-native-key="leave-appeals-219">
                {ui.text("leave-appeals-220", "Casual Leave")}
              </div>
              <div className={ui.className("leave-appeals-221", "v")} data-native-key="leave-appeals-221">
                {ui.text("leave-appeals-222", "6 ")}
                <small data-native-key="leave-appeals-223">{ui.text("leave-appeals-224", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-225", "tr")} data-native-key="leave-appeals-225">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-226"></i>
              </div>
              <div className={ui.className("leave-appeals-227", "u")} data-native-key="leave-appeals-227">
                {ui.text("leave-appeals-228", "Used 0 of 6")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-229", "balc")} data-native-key="leave-appeals-229">
              <div
                className={ui.className("leave-appeals-230", "bi")}
                style={{ background: "#F8E4DD", color: "#B5472B" }}
                data-native-key="leave-appeals-230"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-231"
                >
                  <path
                    d={"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"}
                    data-native-key="leave-appeals-232"
                  ></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-233", "l")} data-native-key="leave-appeals-233">
                {ui.text("leave-appeals-234", "Sick Leave")}
              </div>
              <div className={ui.className("leave-appeals-235", "v")} data-native-key="leave-appeals-235">
                {ui.text("leave-appeals-236", "6 ")}
                <small data-native-key="leave-appeals-237">{ui.text("leave-appeals-238", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-239", "tr")} data-native-key="leave-appeals-239">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-240"></i>
              </div>
              <div className={ui.className("leave-appeals-241", "u")} data-native-key="leave-appeals-241">
                {ui.text("leave-appeals-242", "Used 0 of 6")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-243", "balc")} data-native-key="leave-appeals-243">
              <div
                className={ui.className("leave-appeals-244", "bi")}
                style={{ background: "#FBF0D6", color: "#9A6B12" }}
                data-native-key="leave-appeals-244"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-245"
                >
                  <rect
                    x={"3"}
                    y={"7"}
                    width={"18"}
                    height={"13"}
                    rx={"2"}
                    data-native-key="leave-appeals-246"
                  ></rect>
                  <path d={"M9 7V5h6v2"} data-native-key="leave-appeals-247"></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-248", "l")} data-native-key="leave-appeals-248">
                {ui.text("leave-appeals-249", "Earned Leave")}
              </div>
              <div className={ui.className("leave-appeals-250", "v")} data-native-key="leave-appeals-250">
                {ui.text("leave-appeals-251", "12 ")}
                <small data-native-key="leave-appeals-252">{ui.text("leave-appeals-253", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-254", "tr")} data-native-key="leave-appeals-254">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-255"></i>
              </div>
              <div className={ui.className("leave-appeals-256", "u")} data-native-key="leave-appeals-256">
                {ui.text("leave-appeals-257", "Used 0 of 12")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-258", "balc")} data-native-key="leave-appeals-258">
              <div
                className={ui.className("leave-appeals-259", "bi")}
                style={{ background: "#DDF3EE", color: "#0F766E" }}
                data-native-key="leave-appeals-259"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-260"
                >
                  <path d={"M4 11 12 4l8 7v9H4z"} data-native-key="leave-appeals-261"></path>
                  <path d={"M10 20v-5h4v5"} data-native-key="leave-appeals-262"></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-263", "l")} data-native-key="leave-appeals-263">
                {ui.text("leave-appeals-264", "Work From Home")}
              </div>
              <div className={ui.className("leave-appeals-265", "v")} data-native-key="leave-appeals-265">
                {ui.text("leave-appeals-266", "1 ")}
                <small data-native-key="leave-appeals-267">{ui.text("leave-appeals-268", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-269", "tr")} data-native-key="leave-appeals-269">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-270"></i>
              </div>
              <div className={ui.className("leave-appeals-271", "u")} data-native-key="leave-appeals-271">
                {ui.text("leave-appeals-272", "Used 0 of 1")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-273", "balc")} data-native-key="leave-appeals-273">
              <div
                className={ui.className("leave-appeals-274", "bi")}
                style={{ background: "#F8E4DD", color: "#B5472B" }}
                data-native-key="leave-appeals-274"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-275"
                >
                  <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="leave-appeals-276"></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-277", "l")} data-native-key="leave-appeals-277">
                {ui.text("leave-appeals-278", "Emergency")}
              </div>
              <div className={ui.className("leave-appeals-279", "v")} data-native-key="leave-appeals-279">
                {ui.text("leave-appeals-280", "0 ")}
                <small data-native-key="leave-appeals-281">{ui.text("leave-appeals-282", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-283", "tr")} data-native-key="leave-appeals-283">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-284"></i>
              </div>
              <div className={ui.className("leave-appeals-285", "u")} data-native-key="leave-appeals-285">
                {ui.text("leave-appeals-286", "Used 0 of 0")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-287", "balc")} data-native-key="leave-appeals-287">
              <div
                className={ui.className("leave-appeals-288", "bi")}
                style={{ background: "#EEE7F6", color: "#6B4C9A" }}
                data-native-key="leave-appeals-288"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-289"
                >
                  <path
                    d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                    data-native-key="leave-appeals-290"
                  ></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-291", "l")} data-native-key="leave-appeals-291">
                {ui.text("leave-appeals-292", "Comp-off")}
              </div>
              <div className={ui.className("leave-appeals-293", "v")} data-native-key="leave-appeals-293">
                {ui.text("leave-appeals-294", "0 ")}
                <small data-native-key="leave-appeals-295">{ui.text("leave-appeals-296", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-297", "tr")} data-native-key="leave-appeals-297">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-298"></i>
              </div>
              <div className={ui.className("leave-appeals-299", "u")} data-native-key="leave-appeals-299">
                {ui.text("leave-appeals-300", "Used 0 of 0")}
              </div>
            </div>
          </div>
          <div className={ui.className("leave-appeals-301", "vt")} data-native-key="leave-appeals-301">
            <button
              data-lvv={"req"}
              className={ui.className("leave-appeals-302", "on")}
              type={"button"}
              data-native-key="leave-appeals-302"
              onClick={(event) => ui.activate("leave-appeals-302", event)}
            >
              {ui.text("leave-appeals-303", "Leave Requests")}
            </button>
            <button
              data-lvv={"bal"}
              type={"button"}
              data-native-key="leave-appeals-304"
              onClick={(event) => ui.activate("leave-appeals-304", event)}
            >
              {ui.text("leave-appeals-305", "Leave Balance")}
            </button>
            <button
              data-lvv={"month"}
              type={"button"}
              data-native-key="leave-appeals-306"
              onClick={(event) => ui.activate("leave-appeals-306", event)}
            >
              {ui.text("leave-appeals-307", "Monthly Reports")}
            </button>
            <button
              data-lvv={"comp"}
              type={"button"}
              data-native-key="leave-appeals-308"
              onClick={(event) => ui.activate("leave-appeals-308", event)}
            >
              {ui.text("leave-appeals-309", "Comp-off · 2")}
            </button>
            <div
              className={ui.className("leave-appeals-310", "r")}
              style={{ paddingBottom: "6px" }}
              data-native-key="leave-appeals-310"
            >
              <span
                className={ui.className("leave-appeals-311", "ls Appealed")}
                style={{ alignSelf: "center" }}
                data-native-key="leave-appeals-311"
              >
                {ui.text("leave-appeals-312", "1 appeal waiting for review")}
              </span>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "220px 1fr 1fr",
              gap: "10px",
              marginBottom: "14px",
            }}
            data-native-key="leave-appeals-313"
          >
            <label
              className={ui.className("leave-appeals-314", "pill")}
              style={{ padding: "6px 12px" }}
              data-native-key="leave-appeals-314"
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
                data-native-key="leave-appeals-315"
              >
                <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leave-appeals-316"></circle>
                <path d={"m20 20-3.5-3.5"} data-native-key="leave-appeals-317"></path>
              </svg>
              <input
                id={"lvq"}
                placeholder={"Search…"}
                data-native-key="leave-appeals-318"
                value={ui.value("leave-appeals-318", "")}
                onChange={(event) => ui.change("leave-appeals-318", event.target.value, event)}
              />
            </label>
            <select
              className={ui.className("leave-appeals-319", "sel")}
              id={"lvst"}
              data-native-key="leave-appeals-319"
              value={ui.value("leave-appeals-319", "All")}
              onChange={(event) => ui.change("leave-appeals-319", event.target.value, event)}
            >
              <option data-native-key="leave-appeals-320">
                {ui.text("leave-appeals-321", "All Status")}
              </option>
              <option data-native-key="leave-appeals-322">{ui.text("leave-appeals-323", "Pending")}</option>
              <option data-native-key="leave-appeals-324">{ui.text("leave-appeals-325", "Approved")}</option>
              <option data-native-key="leave-appeals-326">{ui.text("leave-appeals-327", "Rejected")}</option>
              <option data-native-key="leave-appeals-328">{ui.text("leave-appeals-329", "Appealed")}</option>
              <option data-native-key="leave-appeals-330">
                {ui.text("leave-appeals-331", "Re-approved")}
              </option>
            </select>
            <select
              className={ui.className("leave-appeals-332", "sel")}
              id={"lvty"}
              data-native-key="leave-appeals-332"
              value={ui.value("leave-appeals-332", "All")}
              onChange={(event) => ui.change("leave-appeals-332", event.target.value, event)}
            >
              <option data-native-key="leave-appeals-333">{ui.text("leave-appeals-334", "All Types")}</option>
              <option data-native-key="leave-appeals-335">
                {ui.text("leave-appeals-336", "Casual Leave")}
              </option>
              <option data-native-key="leave-appeals-337">
                {ui.text("leave-appeals-338", "Sick Leave")}
              </option>
              <option data-native-key="leave-appeals-339">
                {ui.text("leave-appeals-340", "Earned Leave")}
              </option>
              <option data-native-key="leave-appeals-341">
                {ui.text("leave-appeals-342", "Work From Home")}
              </option>
              <option data-native-key="leave-appeals-343">{ui.text("leave-appeals-344", "Emergency")}</option>
              <option data-native-key="leave-appeals-345">{ui.text("leave-appeals-346", "Comp-off")}</option>
            </select>
          </div>
          <div
            className={ui.className("leave-appeals-347", "lrow Pending")}
            data-lv={"LV-0397"}
            data-native-key="leave-appeals-347"
            onClick={(event) => ui.activate("leave-appeals-347", event)}
          >
            <div className={ui.className("leave-appeals-348", "nm")} data-native-key="leave-appeals-348">
              <span
                className={ui.className("leave-appeals-349", "avt")}
                title={"Akshay"}
                style={{ background: "#A855F7", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-349"
              >
                {ui.text("leave-appeals-350", "A")}
              </span>
              <div data-native-key="leave-appeals-351">
                <b data-native-key="leave-appeals-352">{ui.text("leave-appeals-353", "Akshay")}</b>
                <small data-native-key="leave-appeals-354">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-355"
                  >
                    <path d={"M4 11 12 4l8 7v9H4z"} data-native-key="leave-appeals-356"></path>
                    <path d={"M10 20v-5h4v5"} data-native-key="leave-appeals-357"></path>
                  </svg>
                  {ui.text("leave-appeals-358", " Work From Home")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-359", "dt")} data-native-key="leave-appeals-359">
              {ui.text("leave-appeals-360", "10 Dec 2026")}
              <small data-native-key="leave-appeals-361">
                {ui.text("leave-appeals-362", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-363", "why")} data-native-key="leave-appeals-363">
              {ui.text("leave-appeals-364", "Waiting at home for the gas connection inspection")}
            </div>
            <div className={ui.className("leave-appeals-365", "rt")} data-native-key="leave-appeals-365">
              <button
                className={ui.className("leave-appeals-366", "btn sm")}
                type={"button"}
                data-native-key="leave-appeals-366"
                onClick={(event) => ui.activate("leave-appeals-366", event)}
              >
                {ui.text("leave-appeals-367", "Review")}
              </button>
              <span
                className={ui.className("leave-appeals-368", "ls Pending")}
                data-native-key="leave-appeals-368"
              >
                {ui.text("leave-appeals-369", "Pending")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-370", "lrow Approved")}
            data-lv={"LV-0396"}
            data-native-key="leave-appeals-370"
            onClick={(event) => ui.activate("leave-appeals-370", event)}
          >
            <div className={ui.className("leave-appeals-371", "nm")} data-native-key="leave-appeals-371">
              <span
                className={ui.className("leave-appeals-372", "avt")}
                title={"Naveen Kumar S"}
                style={{ background: "#6B5BD6", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-372"
              >
                {ui.text("leave-appeals-373", "NK")}
              </span>
              <div data-native-key="leave-appeals-374">
                <b data-native-key="leave-appeals-375">{ui.text("leave-appeals-376", "Naveen Kumar S")}</b>
                <small data-native-key="leave-appeals-377">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-378"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-379"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-380"></path>
                  </svg>
                  {ui.text("leave-appeals-381", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-382", "dt")} data-native-key="leave-appeals-382">
              {ui.text("leave-appeals-383", "03 Dec 2026 — 04 Dec 2026")}
              <small data-native-key="leave-appeals-384">
                {ui.text("leave-appeals-385", "2 working days")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-386", "why")} data-native-key="leave-appeals-386">
              {ui.text("leave-appeals-387", "Family emergency")}
            </div>
            <div className={ui.className("leave-appeals-388", "rt")} data-native-key="leave-appeals-388">
              <span
                className={ui.className("leave-appeals-389", "ls Approved")}
                data-native-key="leave-appeals-389"
              >
                {ui.text("leave-appeals-390", "Approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-391", "lrow Appealed")}
            data-lv={"LV-0388"}
            data-native-key="leave-appeals-391"
            onClick={(event) => ui.activate("leave-appeals-391", event)}
          >
            <div className={ui.className("leave-appeals-392", "nm")} data-native-key="leave-appeals-392">
              <span
                className={ui.className("leave-appeals-393", "avt")}
                title={"Ravi Kumar"}
                style={{ background: "#0F766E", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-393"
              >
                {ui.text("leave-appeals-394", "RK")}
              </span>
              <div data-native-key="leave-appeals-395">
                <b data-native-key="leave-appeals-396">{ui.text("leave-appeals-397", "Ravi Kumar")}</b>
                <small data-native-key="leave-appeals-398">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-399"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-400"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-401"></path>
                  </svg>
                  {ui.text("leave-appeals-402", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-403", "dt")} data-native-key="leave-appeals-403">
              {ui.text("leave-appeals-404", "08 Dec 2026 — 09 Dec 2026")}
              <small data-native-key="leave-appeals-405">
                {ui.text("leave-appeals-406", "2 working days")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-407", "why")} data-native-key="leave-appeals-407">
              {ui.text("leave-appeals-408", "Sister's wedding")}
            </div>
            <div className={ui.className("leave-appeals-409", "rt")} data-native-key="leave-appeals-409">
              <span
                className={ui.className("leave-appeals-410", "icc note")}
                data-native-key="leave-appeals-410"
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
                  data-native-key="leave-appeals-411"
                >
                  <path
                    d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                    data-native-key="leave-appeals-412"
                  ></path>
                </svg>
                {ui.text("leave-appeals-413", "2")}
              </span>
              <button
                className={ui.className("leave-appeals-414", "btn sm")}
                style={{ borderColor: "#DCCDEE", color: "#6B4C9A" }}
                type={"button"}
                data-native-key="leave-appeals-414"
                onClick={(event) => ui.activate("leave-appeals-414", event)}
              >
                {ui.text("leave-appeals-415", "Review appeal")}
              </button>
              <span
                className={ui.className("leave-appeals-416", "ls Appealed")}
                data-native-key="leave-appeals-416"
              >
                {ui.text("leave-appeals-417", "Appealed")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-418", "lrow Rejected")}
            data-lv={"LV-0386"}
            data-native-key="leave-appeals-418"
            onClick={(event) => ui.activate("leave-appeals-418", event)}
          >
            <div className={ui.className("leave-appeals-419", "nm")} data-native-key="leave-appeals-419">
              <span
                className={ui.className("leave-appeals-420", "avt")}
                title={"Anil"}
                style={{ background: "#C2410C", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-420"
              >
                {ui.text("leave-appeals-421", "A")}
              </span>
              <div data-native-key="leave-appeals-422">
                <b data-native-key="leave-appeals-423">{ui.text("leave-appeals-424", "Anil")}</b>
                <small data-native-key="leave-appeals-425">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-426"
                  >
                    <rect
                      x={"3"}
                      y={"7"}
                      width={"18"}
                      height={"13"}
                      rx={"2"}
                      data-native-key="leave-appeals-427"
                    ></rect>
                    <path d={"M9 7V5h6v2"} data-native-key="leave-appeals-428"></path>
                  </svg>
                  {ui.text("leave-appeals-429", " Earned Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-430", "dt")} data-native-key="leave-appeals-430">
              {ui.text("leave-appeals-431", "15 Dec 2026 — 19 Dec 2026")}
              <small data-native-key="leave-appeals-432">
                {ui.text("leave-appeals-433", "5 working days")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-434", "why")} data-native-key="leave-appeals-434">
              {ui.text("leave-appeals-435", "Visiting native place")}
            </div>
            <div className={ui.className("leave-appeals-436", "rt")} data-native-key="leave-appeals-436">
              <span
                className={ui.className("leave-appeals-437", "ls Rejected")}
                data-native-key="leave-appeals-437"
              >
                {ui.text("leave-appeals-438", "Rejected")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-439", "lrow Rejected")}
            data-lv={"LV-0395"}
            data-native-key="leave-appeals-439"
            onClick={(event) => ui.activate("leave-appeals-439", event)}
          >
            <div className={ui.className("leave-appeals-440", "nm")} data-native-key="leave-appeals-440">
              <span
                className={ui.className("leave-appeals-441", "avt")}
                title={"Sneha Verma"}
                style={{ background: "#3B82F6", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-441"
              >
                {ui.text("leave-appeals-442", "SV")}
              </span>
              <div data-native-key="leave-appeals-443">
                <b data-native-key="leave-appeals-444">{ui.text("leave-appeals-445", "Sneha Verma")}</b>
                <small data-native-key="leave-appeals-446">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-447"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-448"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-449"></path>
                  </svg>
                  {ui.text("leave-appeals-450", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-451", "dt")} data-native-key="leave-appeals-451">
              {ui.text("leave-appeals-452", "12 Dec 2026")}
              <small data-native-key="leave-appeals-453">
                {ui.text("leave-appeals-454", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-455", "why")} data-native-key="leave-appeals-455">
              {ui.text("leave-appeals-456", "Personal work")}
            </div>
            <div className={ui.className("leave-appeals-457", "rt")} data-native-key="leave-appeals-457">
              <span
                className={ui.className("leave-appeals-458", "ls Rejected")}
                data-native-key="leave-appeals-458"
              >
                {ui.text("leave-appeals-459", "Rejected")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-460", "lrow Approved")}
            data-lv={"LV-0384"}
            data-native-key="leave-appeals-460"
            onClick={(event) => ui.activate("leave-appeals-460", event)}
          >
            <div className={ui.className("leave-appeals-461", "nm")} data-native-key="leave-appeals-461">
              <span
                className={ui.className("leave-appeals-462", "avt")}
                title={"Priya"}
                style={{ background: "#2F5D8A", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-462"
              >
                {ui.text("leave-appeals-463", "P")}
              </span>
              <div data-native-key="leave-appeals-464">
                <b data-native-key="leave-appeals-465">{ui.text("leave-appeals-466", "Priya")}</b>
                <small data-native-key="leave-appeals-467">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-468"
                  >
                    <rect
                      x={"3"}
                      y={"7"}
                      width={"18"}
                      height={"13"}
                      rx={"2"}
                      data-native-key="leave-appeals-469"
                    ></rect>
                    <path d={"M9 7V5h6v2"} data-native-key="leave-appeals-470"></path>
                  </svg>
                  {ui.text("leave-appeals-471", " Earned Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-472", "dt")} data-native-key="leave-appeals-472">
              {ui.text("leave-appeals-473", "22 Dec 2026 — 23 Dec 2026")}
              <small data-native-key="leave-appeals-474">
                {ui.text("leave-appeals-475", "2 working days")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-476", "why")} data-native-key="leave-appeals-476">
              {ui.text("leave-appeals-477", "Family function in Vizag")}
            </div>
            <div className={ui.className("leave-appeals-478", "rt")} data-native-key="leave-appeals-478">
              <span
                className={ui.className("leave-appeals-479", "ls Approved")}
                data-native-key="leave-appeals-479"
              >
                {ui.text("leave-appeals-480", "Approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-481", "lrow Approved")}
            data-lv={"LV-0381"}
            data-native-key="leave-appeals-481"
            onClick={(event) => ui.activate("leave-appeals-481", event)}
          >
            <div className={ui.className("leave-appeals-482", "nm")} data-native-key="leave-appeals-482">
              <span
                className={ui.className("leave-appeals-483", "avt")}
                title={"Akshay"}
                style={{ background: "#A855F7", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-483"
              >
                {ui.text("leave-appeals-484", "A")}
              </span>
              <div data-native-key="leave-appeals-485">
                <b data-native-key="leave-appeals-486">{ui.text("leave-appeals-487", "Akshay")}</b>
                <small data-native-key="leave-appeals-488">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-489"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-490"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-491"></path>
                  </svg>
                  {ui.text("leave-appeals-492", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-493", "dt")} data-native-key="leave-appeals-493">
              {ui.text("leave-appeals-494", "05 Dec 2026")}
              <small data-native-key="leave-appeals-495">
                {ui.text("leave-appeals-496", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-497", "why")} data-native-key="leave-appeals-497">
              {ui.text("leave-appeals-498", "Personal work")}
            </div>
            <div className={ui.className("leave-appeals-499", "rt")} data-native-key="leave-appeals-499">
              <span
                className={ui.className("leave-appeals-500", "ls Approved")}
                data-native-key="leave-appeals-500"
              >
                {ui.text("leave-appeals-501", "Approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-502", "lrow Reapproved")}
            data-lv={"LV-0379"}
            data-native-key="leave-appeals-502"
            onClick={(event) => ui.activate("leave-appeals-502", event)}
          >
            <div className={ui.className("leave-appeals-503", "nm")} data-native-key="leave-appeals-503">
              <span
                className={ui.className("leave-appeals-504", "avt")}
                title={"Swapnil Rawal"}
                style={{ background: "#2563EB", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-504"
              >
                {ui.text("leave-appeals-505", "SR")}
              </span>
              <div data-native-key="leave-appeals-506">
                <b data-native-key="leave-appeals-507">{ui.text("leave-appeals-508", "Swapnil Rawal")}</b>
                <small data-native-key="leave-appeals-509">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-510"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-511"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-512"></path>
                  </svg>
                  {ui.text("leave-appeals-513", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-514", "dt")} data-native-key="leave-appeals-514">
              {ui.text("leave-appeals-515", "20 Nov 2026")}
              <small data-native-key="leave-appeals-516">
                {ui.text("leave-appeals-517", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-518", "why")} data-native-key="leave-appeals-518">
              {ui.text("leave-appeals-519", "Bank work")}
            </div>
            <div className={ui.className("leave-appeals-520", "rt")} data-native-key="leave-appeals-520">
              <span
                className={ui.className("leave-appeals-521", "ls Reapproved")}
                data-native-key="leave-appeals-521"
              >
                {ui.text("leave-appeals-522", "Re-approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-523", "lrow Approved")}
            data-lv={"LV-0370"}
            data-native-key="leave-appeals-523"
            onClick={(event) => ui.activate("leave-appeals-523", event)}
          >
            <div className={ui.className("leave-appeals-524", "nm")} data-native-key="leave-appeals-524">
              <span
                className={ui.className("leave-appeals-525", "avt")}
                title={"Swapnil Rawal"}
                style={{ background: "#2563EB", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-525"
              >
                {ui.text("leave-appeals-526", "SR")}
              </span>
              <div data-native-key="leave-appeals-527">
                <b data-native-key="leave-appeals-528">{ui.text("leave-appeals-529", "Swapnil Rawal")}</b>
                <small data-native-key="leave-appeals-530">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-531"
                  >
                    <path
                      d={"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"}
                      data-native-key="leave-appeals-532"
                    ></path>
                  </svg>
                  {ui.text("leave-appeals-533", " Sick Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-534", "dt")} data-native-key="leave-appeals-534">
              {ui.text("leave-appeals-535", "13 Nov 2026")}
              <small data-native-key="leave-appeals-536">
                {ui.text("leave-appeals-537", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-538", "why")} data-native-key="leave-appeals-538">
              {ui.text("leave-appeals-539", "Not feeling well")}
            </div>
            <div className={ui.className("leave-appeals-540", "rt")} data-native-key="leave-appeals-540">
              <span
                className={ui.className("leave-appeals-541", "ls Approved")}
                data-native-key="leave-appeals-541"
              >
                {ui.text("leave-appeals-542", "Approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-543", "lrow Approved")}
            data-lv={"LV-0360"}
            data-native-key="leave-appeals-543"
            onClick={(event) => ui.activate("leave-appeals-543", event)}
          >
            <div className={ui.className("leave-appeals-544", "nm")} data-native-key="leave-appeals-544">
              <span
                className={ui.className("leave-appeals-545", "avt")}
                title={"Sneha Verma"}
                style={{ background: "#3B82F6", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-545"
              >
                {ui.text("leave-appeals-546", "SV")}
              </span>
              <div data-native-key="leave-appeals-547">
                <b data-native-key="leave-appeals-548">{ui.text("leave-appeals-549", "Sneha Verma")}</b>
                <small data-native-key="leave-appeals-550">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-551"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-552"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-553"></path>
                  </svg>
                  {ui.text("leave-appeals-554", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-555", "dt")} data-native-key="leave-appeals-555">
              {ui.text("leave-appeals-556", "05 Oct 2026")}
              <small data-native-key="leave-appeals-557">
                {ui.text("leave-appeals-558", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-559", "why")} data-native-key="leave-appeals-559">
              {ui.text("leave-appeals-560", "Personal work")}
            </div>
            <div className={ui.className("leave-appeals-561", "rt")} data-native-key="leave-appeals-561">
              <span
                className={ui.className("leave-appeals-562", "ls Approved")}
                data-native-key="leave-appeals-562"
              >
                {ui.text("leave-appeals-563", "Approved")}
              </span>
            </div>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="leave-appeals">
      <aside className={ui.className("leave-appeals-1", "side")} data-native-key="leave-appeals-1">
        {ui.text("leave-appeals-2", "\n  ")}
        <div className={ui.className("leave-appeals-3", "brand")} data-native-key="leave-appeals-3">
          <img
            className={ui.className("leave-appeals-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="leave-appeals-4"
          />
        </div>
        {ui.text("leave-appeals-5", "\n  ")}
        <nav
          className={ui.className("leave-appeals-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="leave-appeals-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="leave-appeals-7"
            onClick={(event) => ui.activate("leave-appeals-7", event)}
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
              data-native-key="leave-appeals-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="leave-appeals-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="leave-appeals-10"></path>
            </svg>
            {ui.text("leave-appeals-11", "Today")}
            <span className={ui.className("leave-appeals-12", "nw")} data-native-key="leave-appeals-12">
              {ui.text("leave-appeals-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="leave-appeals-14"
            onClick={(event) => ui.activate("leave-appeals-14", event)}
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
              data-native-key="leave-appeals-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="leave-appeals-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="leave-appeals-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="leave-appeals-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="leave-appeals-19"></rect>
            </svg>
            {ui.text("leave-appeals-20", "Dashboard")}
            <span className={ui.className("leave-appeals-21", "nw")} data-native-key="leave-appeals-21">
              {ui.text("leave-appeals-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="leave-appeals-23"
            onClick={(event) => ui.activate("leave-appeals-23", event)}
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
              data-native-key="leave-appeals-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="leave-appeals-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="leave-appeals-26"></path>
            </svg>
            {ui.text("leave-appeals-27", "Tasks")}
            <span
              className={ui.className("leave-appeals-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="leave-appeals-28"
              onClick={(event) => ui.activate("leave-appeals-28", event)}
            >
              {ui.text("leave-appeals-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="leave-appeals-30"
            onClick={(event) => ui.activate("leave-appeals-30", event)}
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
              data-native-key="leave-appeals-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="leave-appeals-32"></path>
            </svg>
            {ui.text("leave-appeals-33", "Leads")}
            <span
              className={ui.className("leave-appeals-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="leave-appeals-34"
              onClick={(event) => ui.activate("leave-appeals-34", event)}
            >
              {ui.text("leave-appeals-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="leave-appeals-36"
            onClick={(event) => ui.activate("leave-appeals-36", event)}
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
              data-native-key="leave-appeals-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="leave-appeals-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="leave-appeals-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="leave-appeals-40"></circle>
            </svg>
            {ui.text("leave-appeals-41", "Vendors")}
            <span
              className={ui.className("leave-appeals-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="leave-appeals-42"
              onClick={(event) => ui.activate("leave-appeals-42", event)}
            >
              {ui.text("leave-appeals-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="leave-appeals-44"
            onClick={(event) => ui.activate("leave-appeals-44", event)}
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
              data-native-key="leave-appeals-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="leave-appeals-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="leave-appeals-47"></path>
            </svg>
            {ui.text("leave-appeals-48", "Inventory")}
            <span className={ui.className("leave-appeals-49", "nw")} data-native-key="leave-appeals-49">
              {ui.text("leave-appeals-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="leave-appeals-51"
            onClick={(event) => ui.activate("leave-appeals-51", event)}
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
              data-native-key="leave-appeals-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="leave-appeals-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="leave-appeals-54"></path>
            </svg>
            {ui.text("leave-appeals-55", "People")}
            <span className={ui.className("leave-appeals-56", "nw")} data-native-key="leave-appeals-56">
              {ui.text("leave-appeals-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            className={ui.className("leave-appeals-58", "on")}
            aria-current={"page"}
            title={"Opens the Leave tab"}
            data-native-key="leave-appeals-58"
            onClick={(event) => ui.activate("leave-appeals-58", event)}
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
              data-native-key="leave-appeals-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="leave-appeals-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="leave-appeals-61"></path>
            </svg>
            {ui.text("leave-appeals-62", "Leave")}
            <span className={ui.className("leave-appeals-63", "nw")} data-native-key="leave-appeals-63">
              {ui.text("leave-appeals-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="leave-appeals-65"
            onClick={(event) => ui.activate("leave-appeals-65", event)}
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
              data-native-key="leave-appeals-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="leave-appeals-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="leave-appeals-68"
              ></path>
            </svg>
            {ui.text("leave-appeals-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="leave-appeals-70"
            onClick={(event) => ui.activate("leave-appeals-70", event)}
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
              data-native-key="leave-appeals-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="leave-appeals-72"
              ></path>
            </svg>
            {ui.text("leave-appeals-73", "Announcements")}
            <span className={ui.className("leave-appeals-74", "nw")} data-native-key="leave-appeals-74">
              {ui.text("leave-appeals-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="leave-appeals-76"
            onClick={(event) => ui.activate("leave-appeals-76", event)}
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
              data-native-key="leave-appeals-77"
            >
              <path d={"M3 3v18h18"} data-native-key="leave-appeals-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="leave-appeals-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="leave-appeals-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="leave-appeals-81"></rect>
            </svg>
            {ui.text("leave-appeals-82", "Reports")}
          </a>
          <h6 data-native-key="leave-appeals-83">{ui.text("leave-appeals-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="leave-appeals-85"
            onClick={(event) => ui.activate("leave-appeals-85", event)}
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
              data-native-key="leave-appeals-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="leave-appeals-87"
              ></path>
            </svg>
            {ui.text("leave-appeals-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="leave-appeals-89"
            onClick={(event) => ui.activate("leave-appeals-89", event)}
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
              data-native-key="leave-appeals-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="leave-appeals-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="leave-appeals-92"
              ></path>
            </svg>
            {ui.text("leave-appeals-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="leave-appeals-94"
            onClick={(event) => ui.activate("leave-appeals-94", event)}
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
              data-native-key="leave-appeals-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="leave-appeals-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="leave-appeals-97"></path>
            </svg>
            {ui.text("leave-appeals-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="leave-appeals-99"
            onClick={(event) => ui.activate("leave-appeals-99", event)}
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
              data-native-key="leave-appeals-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="leave-appeals-101"
              ></path>
            </svg>
            {ui.text("leave-appeals-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="leave-appeals-103"
            onClick={(event) => ui.activate("leave-appeals-103", event)}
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
              data-native-key="leave-appeals-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="leave-appeals-105"></path>
            </svg>
            {ui.text("leave-appeals-106", "System activity")}
            <span className={ui.className("leave-appeals-107", "nw")} data-native-key="leave-appeals-107">
              {ui.text("leave-appeals-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="leave-appeals-109"
            onClick={(event) => ui.activate("leave-appeals-109", event)}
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
              data-native-key="leave-appeals-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="leave-appeals-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="leave-appeals-112"></path>
            </svg>
            {ui.text("leave-appeals-113", "Reporting timings")}
            <span className={ui.className("leave-appeals-114", "nw")} data-native-key="leave-appeals-114">
              {ui.text("leave-appeals-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="leave-appeals-116"
            onClick={(event) => ui.activate("leave-appeals-116", event)}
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
              data-native-key="leave-appeals-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="leave-appeals-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="leave-appeals-119"
              ></path>
            </svg>
            {ui.text("leave-appeals-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="leave-appeals-121"
            onClick={(event) => ui.activate("leave-appeals-121", event)}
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
              data-native-key="leave-appeals-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="leave-appeals-123"
              ></path>
            </svg>
            {ui.text("leave-appeals-124", "Trash")}
            <span className={ui.className("leave-appeals-125", "nw")} data-native-key="leave-appeals-125">
              {ui.text("leave-appeals-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("leave-appeals-127", "\n  ")}
        <div
          className={ui.className("leave-appeals-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="leave-appeals-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("leave-appeals-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="leave-appeals-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="leave-appeals-131">
            <div className={ui.className("leave-appeals-132", "ws-name")} data-native-key="leave-appeals-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("leave-appeals-134", "ws-meta")} data-native-key="leave-appeals-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("leave-appeals-136", "\n")}
      </aside>
      {ui.text("leave-appeals-137", "\n")}
      <div className={ui.className("leave-appeals-138", "main")} data-native-key="leave-appeals-138">
        {ui.text("leave-appeals-139", "\n  ")}
        <header className={ui.className("leave-appeals-140", "top")} data-native-key="leave-appeals-140">
          {ui.text("leave-appeals-141", "\n    ")}
          <div
            className={ui.className("leave-appeals-142", "crumb")}
            id={"crumb"}
            data-native-key="leave-appeals-142"
          >
            {ui.text("leave-appeals-143", "Workspace › ")}
            <b data-native-key="leave-appeals-144">{ui.text("leave-appeals-145", "Leave Management")}</b>
          </div>
          {ui.text("leave-appeals-146", "\n    ")}
          <div
            className={ui.className("leave-appeals-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="leave-appeals-147"
            onClick={(event) => ui.activate("leave-appeals-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="leave-appeals-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leave-appeals-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="leave-appeals-150"></path>
            </svg>
            {ui.text("leave-appeals-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("leave-appeals-152", "\n    ")}
          {ui.text("leave-appeals-153", "\n    ")}
          <div
            className={ui.className("leave-appeals-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="leave-appeals-154"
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
              data-native-key="leave-appeals-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="leave-appeals-156"
              ></path>
            </svg>
            <span
              className={ui.className("leave-appeals-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="leave-appeals-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="leave-appeals-159">
              <b data-native-key="leave-appeals-160">{ui.identity("name")}</b>
              <small data-native-key="leave-appeals-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("leave-appeals-164", "\n  ")}
        </header>
        {ui.text("leave-appeals-165", "\n  ")}
        <div
          className={ui.className("leave-appeals-166", "wrap")}
          id={"view"}
          data-native-key="leave-appeals-166"
        >
          <div className={ui.className("leave-appeals-167", "hd")} data-native-key="leave-appeals-167">
            <div data-native-key="leave-appeals-168">
              <h1 data-native-key="leave-appeals-169">
                {ui.heading("leave-appeals-170", "People ")}
                <em data-native-key="leave-appeals-171">{ui.text("leave-appeals-172", "leaves.")}</em>
              </h1>
              <div className={ui.className("leave-appeals-173", "sub")} data-native-key="leave-appeals-173">
                {ui.text("leave-appeals-174", "Manage holidays and track upcoming team absences")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-175", "r")} data-native-key="leave-appeals-175">
              <button
                className={ui.className("leave-appeals-176", "btn")}
                id={"lvhol"}
                type={"button"}
                data-native-key="leave-appeals-176"
                onClick={(event) => ui.activate("leave-appeals-176", event)}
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
                  data-native-key="leave-appeals-177"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="leave-appeals-178"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-179"></path>
                </svg>
                {ui.text("leave-appeals-180", "Manage holidays")}
              </button>
              <button
                className={ui.className("leave-appeals-181", "btn pri")}
                id={"lvapply"}
                type={"button"}
                data-native-key="leave-appeals-181"
                onClick={(event) => ui.activate("leave-appeals-181", event)}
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
                  data-native-key="leave-appeals-182"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="leave-appeals-183"></path>
                </svg>
                {ui.text("leave-appeals-184", "Apply leave")}
              </button>
            </div>
          </div>
          <div
            style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "14px" }}
            data-native-key="leave-appeals-185"
          >
            <b style={{ fontSize: "13px" }} data-native-key="leave-appeals-186">
              {ui.text("leave-appeals-187", "Viewing Balance For:")}
            </b>
            <select
              className={ui.className("leave-appeals-188", "sel")}
              id={"lvwho"}
              data-native-key="leave-appeals-188"
              value={ui.value("leave-appeals-188", "Rajender Reddy")}
              onChange={(event) => ui.change("leave-appeals-188", event.target.value, event)}
            >
              <option data-native-key="leave-appeals-189">
                {ui.text("leave-appeals-190", "Rajender Reddy")}
              </option>
              <option data-native-key="leave-appeals-191">
                {ui.text("leave-appeals-192", "Naveen Kumar S")}
              </option>
              <option data-native-key="leave-appeals-193">{ui.text("leave-appeals-194", "Dhiraj")}</option>
              <option data-native-key="leave-appeals-195">{ui.text("leave-appeals-196", "Priya")}</option>
              <option data-native-key="leave-appeals-197">
                {ui.text("leave-appeals-198", "Sneha Verma")}
              </option>
              <option data-native-key="leave-appeals-199">{ui.text("leave-appeals-200", "Akshay")}</option>
              <option data-native-key="leave-appeals-201">
                {ui.text("leave-appeals-202", "Ravi Kumar")}
              </option>
              <option data-native-key="leave-appeals-203">{ui.text("leave-appeals-204", "Anil")}</option>
              <option data-native-key="leave-appeals-205">
                {ui.text("leave-appeals-206", "Swapnil Rawal")}
              </option>
              <option data-native-key="leave-appeals-207">{ui.text("leave-appeals-208", "Ravi Teja")}</option>
              <option data-native-key="leave-appeals-209">
                {ui.text("leave-appeals-210", "Bijay Nayak")}
              </option>
              <option data-native-key="leave-appeals-211">
                {ui.text("leave-appeals-212", "Amit Patil")}
              </option>
            </select>
          </div>
          <div className={ui.className("leave-appeals-213", "bal")} data-native-key="leave-appeals-213">
            <div className={ui.className("leave-appeals-214", "balc")} data-native-key="leave-appeals-214">
              <div
                className={ui.className("leave-appeals-215", "bi")}
                style={{ background: "#E4EEE9", color: "#0F4A3A" }}
                data-native-key="leave-appeals-215"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-216"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="leave-appeals-217"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-218"></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-219", "l")} data-native-key="leave-appeals-219">
                {ui.text("leave-appeals-220", "Casual Leave")}
              </div>
              <div className={ui.className("leave-appeals-221", "v")} data-native-key="leave-appeals-221">
                {ui.text("leave-appeals-222", "6 ")}
                <small data-native-key="leave-appeals-223">{ui.text("leave-appeals-224", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-225", "tr")} data-native-key="leave-appeals-225">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-226"></i>
              </div>
              <div className={ui.className("leave-appeals-227", "u")} data-native-key="leave-appeals-227">
                {ui.text("leave-appeals-228", "Used 0 of 6")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-229", "balc")} data-native-key="leave-appeals-229">
              <div
                className={ui.className("leave-appeals-230", "bi")}
                style={{ background: "#F8E4DD", color: "#B5472B" }}
                data-native-key="leave-appeals-230"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-231"
                >
                  <path
                    d={"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"}
                    data-native-key="leave-appeals-232"
                  ></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-233", "l")} data-native-key="leave-appeals-233">
                {ui.text("leave-appeals-234", "Sick Leave")}
              </div>
              <div className={ui.className("leave-appeals-235", "v")} data-native-key="leave-appeals-235">
                {ui.text("leave-appeals-236", "6 ")}
                <small data-native-key="leave-appeals-237">{ui.text("leave-appeals-238", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-239", "tr")} data-native-key="leave-appeals-239">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-240"></i>
              </div>
              <div className={ui.className("leave-appeals-241", "u")} data-native-key="leave-appeals-241">
                {ui.text("leave-appeals-242", "Used 0 of 6")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-243", "balc")} data-native-key="leave-appeals-243">
              <div
                className={ui.className("leave-appeals-244", "bi")}
                style={{ background: "#FBF0D6", color: "#9A6B12" }}
                data-native-key="leave-appeals-244"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-245"
                >
                  <rect
                    x={"3"}
                    y={"7"}
                    width={"18"}
                    height={"13"}
                    rx={"2"}
                    data-native-key="leave-appeals-246"
                  ></rect>
                  <path d={"M9 7V5h6v2"} data-native-key="leave-appeals-247"></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-248", "l")} data-native-key="leave-appeals-248">
                {ui.text("leave-appeals-249", "Earned Leave")}
              </div>
              <div className={ui.className("leave-appeals-250", "v")} data-native-key="leave-appeals-250">
                {ui.text("leave-appeals-251", "12 ")}
                <small data-native-key="leave-appeals-252">{ui.text("leave-appeals-253", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-254", "tr")} data-native-key="leave-appeals-254">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-255"></i>
              </div>
              <div className={ui.className("leave-appeals-256", "u")} data-native-key="leave-appeals-256">
                {ui.text("leave-appeals-257", "Used 0 of 12")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-258", "balc")} data-native-key="leave-appeals-258">
              <div
                className={ui.className("leave-appeals-259", "bi")}
                style={{ background: "#DDF3EE", color: "#0F766E" }}
                data-native-key="leave-appeals-259"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-260"
                >
                  <path d={"M4 11 12 4l8 7v9H4z"} data-native-key="leave-appeals-261"></path>
                  <path d={"M10 20v-5h4v5"} data-native-key="leave-appeals-262"></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-263", "l")} data-native-key="leave-appeals-263">
                {ui.text("leave-appeals-264", "Work From Home")}
              </div>
              <div className={ui.className("leave-appeals-265", "v")} data-native-key="leave-appeals-265">
                {ui.text("leave-appeals-266", "1 ")}
                <small data-native-key="leave-appeals-267">{ui.text("leave-appeals-268", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-269", "tr")} data-native-key="leave-appeals-269">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-270"></i>
              </div>
              <div className={ui.className("leave-appeals-271", "u")} data-native-key="leave-appeals-271">
                {ui.text("leave-appeals-272", "Used 0 of 1")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-273", "balc")} data-native-key="leave-appeals-273">
              <div
                className={ui.className("leave-appeals-274", "bi")}
                style={{ background: "#F8E4DD", color: "#B5472B" }}
                data-native-key="leave-appeals-274"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-275"
                >
                  <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="leave-appeals-276"></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-277", "l")} data-native-key="leave-appeals-277">
                {ui.text("leave-appeals-278", "Emergency")}
              </div>
              <div className={ui.className("leave-appeals-279", "v")} data-native-key="leave-appeals-279">
                {ui.text("leave-appeals-280", "0 ")}
                <small data-native-key="leave-appeals-281">{ui.text("leave-appeals-282", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-283", "tr")} data-native-key="leave-appeals-283">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-284"></i>
              </div>
              <div className={ui.className("leave-appeals-285", "u")} data-native-key="leave-appeals-285">
                {ui.text("leave-appeals-286", "Used 0 of 0")}
              </div>
            </div>
            <div className={ui.className("leave-appeals-287", "balc")} data-native-key="leave-appeals-287">
              <div
                className={ui.className("leave-appeals-288", "bi")}
                style={{ background: "#EEE7F6", color: "#6B4C9A" }}
                data-native-key="leave-appeals-288"
              >
                <svg
                  width={"17"}
                  height={"17"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="leave-appeals-289"
                >
                  <path
                    d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                    data-native-key="leave-appeals-290"
                  ></path>
                </svg>
              </div>
              <div className={ui.className("leave-appeals-291", "l")} data-native-key="leave-appeals-291">
                {ui.text("leave-appeals-292", "Comp-off")}
              </div>
              <div className={ui.className("leave-appeals-293", "v")} data-native-key="leave-appeals-293">
                {ui.text("leave-appeals-294", "0 ")}
                <small data-native-key="leave-appeals-295">{ui.text("leave-appeals-296", "days left")}</small>
              </div>
              <div className={ui.className("leave-appeals-297", "tr")} data-native-key="leave-appeals-297">
                <i style={{ width: "0%" }} data-native-key="leave-appeals-298"></i>
              </div>
              <div className={ui.className("leave-appeals-299", "u")} data-native-key="leave-appeals-299">
                {ui.text("leave-appeals-300", "Used 0 of 0")}
              </div>
            </div>
          </div>
          <div className={ui.className("leave-appeals-301", "vt")} data-native-key="leave-appeals-301">
            <button
              data-lvv={"req"}
              className={ui.className("leave-appeals-302", "on")}
              type={"button"}
              data-native-key="leave-appeals-302"
              onClick={(event) => ui.activate("leave-appeals-302", event)}
            >
              {ui.text("leave-appeals-303", "Leave Requests")}
            </button>
            <button
              data-lvv={"bal"}
              type={"button"}
              data-native-key="leave-appeals-304"
              onClick={(event) => ui.activate("leave-appeals-304", event)}
            >
              {ui.text("leave-appeals-305", "Leave Balance")}
            </button>
            <button
              data-lvv={"month"}
              type={"button"}
              data-native-key="leave-appeals-306"
              onClick={(event) => ui.activate("leave-appeals-306", event)}
            >
              {ui.text("leave-appeals-307", "Monthly Reports")}
            </button>
            <button
              data-lvv={"comp"}
              type={"button"}
              data-native-key="leave-appeals-308"
              onClick={(event) => ui.activate("leave-appeals-308", event)}
            >
              {ui.text("leave-appeals-309", "Comp-off · 2")}
            </button>
            <div
              className={ui.className("leave-appeals-310", "r")}
              style={{ paddingBottom: "6px" }}
              data-native-key="leave-appeals-310"
            >
              <span
                className={ui.className("leave-appeals-311", "ls Appealed")}
                style={{ alignSelf: "center" }}
                data-native-key="leave-appeals-311"
              >
                {ui.text("leave-appeals-312", "1 appeal waiting for review")}
              </span>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "220px 1fr 1fr",
              gap: "10px",
              marginBottom: "14px",
            }}
            data-native-key="leave-appeals-313"
          >
            <label
              className={ui.className("leave-appeals-314", "pill")}
              style={{ padding: "6px 12px" }}
              data-native-key="leave-appeals-314"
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
                data-native-key="leave-appeals-315"
              >
                <circle cx={"11"} cy={"11"} r={"7"} data-native-key="leave-appeals-316"></circle>
                <path d={"m20 20-3.5-3.5"} data-native-key="leave-appeals-317"></path>
              </svg>
              <input
                id={"lvq"}
                placeholder={"Search…"}
                data-native-key="leave-appeals-318"
                value={ui.value("leave-appeals-318", "")}
                onChange={(event) => ui.change("leave-appeals-318", event.target.value, event)}
              />
            </label>
            <select
              className={ui.className("leave-appeals-319", "sel")}
              id={"lvst"}
              data-native-key="leave-appeals-319"
              value={ui.value("leave-appeals-319", "All")}
              onChange={(event) => ui.change("leave-appeals-319", event.target.value, event)}
            >
              <option data-native-key="leave-appeals-320">
                {ui.text("leave-appeals-321", "All Status")}
              </option>
              <option data-native-key="leave-appeals-322">{ui.text("leave-appeals-323", "Pending")}</option>
              <option data-native-key="leave-appeals-324">{ui.text("leave-appeals-325", "Approved")}</option>
              <option data-native-key="leave-appeals-326">{ui.text("leave-appeals-327", "Rejected")}</option>
              <option data-native-key="leave-appeals-328">{ui.text("leave-appeals-329", "Appealed")}</option>
              <option data-native-key="leave-appeals-330">
                {ui.text("leave-appeals-331", "Re-approved")}
              </option>
            </select>
            <select
              className={ui.className("leave-appeals-332", "sel")}
              id={"lvty"}
              data-native-key="leave-appeals-332"
              value={ui.value("leave-appeals-332", "All")}
              onChange={(event) => ui.change("leave-appeals-332", event.target.value, event)}
            >
              <option data-native-key="leave-appeals-333">{ui.text("leave-appeals-334", "All Types")}</option>
              <option data-native-key="leave-appeals-335">
                {ui.text("leave-appeals-336", "Casual Leave")}
              </option>
              <option data-native-key="leave-appeals-337">
                {ui.text("leave-appeals-338", "Sick Leave")}
              </option>
              <option data-native-key="leave-appeals-339">
                {ui.text("leave-appeals-340", "Earned Leave")}
              </option>
              <option data-native-key="leave-appeals-341">
                {ui.text("leave-appeals-342", "Work From Home")}
              </option>
              <option data-native-key="leave-appeals-343">{ui.text("leave-appeals-344", "Emergency")}</option>
              <option data-native-key="leave-appeals-345">{ui.text("leave-appeals-346", "Comp-off")}</option>
            </select>
          </div>
          <div
            className={ui.className("leave-appeals-347", "lrow Pending")}
            data-lv={"LV-0397"}
            data-native-key="leave-appeals-347"
            onClick={(event) => ui.activate("leave-appeals-347", event)}
          >
            <div className={ui.className("leave-appeals-348", "nm")} data-native-key="leave-appeals-348">
              <span
                className={ui.className("leave-appeals-349", "avt")}
                title={"Akshay"}
                style={{ background: "#A855F7", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-349"
              >
                {ui.text("leave-appeals-350", "A")}
              </span>
              <div data-native-key="leave-appeals-351">
                <b data-native-key="leave-appeals-352">{ui.text("leave-appeals-353", "Akshay")}</b>
                <small data-native-key="leave-appeals-354">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-355"
                  >
                    <path d={"M4 11 12 4l8 7v9H4z"} data-native-key="leave-appeals-356"></path>
                    <path d={"M10 20v-5h4v5"} data-native-key="leave-appeals-357"></path>
                  </svg>
                  {ui.text("leave-appeals-358", " Work From Home")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-359", "dt")} data-native-key="leave-appeals-359">
              {ui.text("leave-appeals-360", "10 Dec 2026")}
              <small data-native-key="leave-appeals-361">
                {ui.text("leave-appeals-362", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-363", "why")} data-native-key="leave-appeals-363">
              {ui.text("leave-appeals-364", "Waiting at home for the gas connection inspection")}
            </div>
            <div className={ui.className("leave-appeals-365", "rt")} data-native-key="leave-appeals-365">
              <button
                className={ui.className("leave-appeals-366", "btn sm")}
                type={"button"}
                data-native-key="leave-appeals-366"
                onClick={(event) => ui.activate("leave-appeals-366", event)}
              >
                {ui.text("leave-appeals-367", "Review")}
              </button>
              <span
                className={ui.className("leave-appeals-368", "ls Pending")}
                data-native-key="leave-appeals-368"
              >
                {ui.text("leave-appeals-369", "Pending")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-370", "lrow Approved")}
            data-lv={"LV-0396"}
            data-native-key="leave-appeals-370"
            onClick={(event) => ui.activate("leave-appeals-370", event)}
          >
            <div className={ui.className("leave-appeals-371", "nm")} data-native-key="leave-appeals-371">
              <span
                className={ui.className("leave-appeals-372", "avt")}
                title={"Naveen Kumar S"}
                style={{ background: "#6B5BD6", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-372"
              >
                {ui.text("leave-appeals-373", "NK")}
              </span>
              <div data-native-key="leave-appeals-374">
                <b data-native-key="leave-appeals-375">{ui.text("leave-appeals-376", "Naveen Kumar S")}</b>
                <small data-native-key="leave-appeals-377">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-378"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-379"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-380"></path>
                  </svg>
                  {ui.text("leave-appeals-381", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-382", "dt")} data-native-key="leave-appeals-382">
              {ui.text("leave-appeals-383", "03 Dec 2026 — 04 Dec 2026")}
              <small data-native-key="leave-appeals-384">
                {ui.text("leave-appeals-385", "2 working days")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-386", "why")} data-native-key="leave-appeals-386">
              {ui.text("leave-appeals-387", "Family emergency")}
            </div>
            <div className={ui.className("leave-appeals-388", "rt")} data-native-key="leave-appeals-388">
              <span
                className={ui.className("leave-appeals-389", "ls Approved")}
                data-native-key="leave-appeals-389"
              >
                {ui.text("leave-appeals-390", "Approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-391", "lrow Appealed")}
            data-lv={"LV-0388"}
            data-native-key="leave-appeals-391"
            onClick={(event) => ui.activate("leave-appeals-391", event)}
          >
            <div className={ui.className("leave-appeals-392", "nm")} data-native-key="leave-appeals-392">
              <span
                className={ui.className("leave-appeals-393", "avt")}
                title={"Ravi Kumar"}
                style={{ background: "#0F766E", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-393"
              >
                {ui.text("leave-appeals-394", "RK")}
              </span>
              <div data-native-key="leave-appeals-395">
                <b data-native-key="leave-appeals-396">{ui.text("leave-appeals-397", "Ravi Kumar")}</b>
                <small data-native-key="leave-appeals-398">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-399"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-400"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-401"></path>
                  </svg>
                  {ui.text("leave-appeals-402", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-403", "dt")} data-native-key="leave-appeals-403">
              {ui.text("leave-appeals-404", "08 Dec 2026 — 09 Dec 2026")}
              <small data-native-key="leave-appeals-405">
                {ui.text("leave-appeals-406", "2 working days")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-407", "why")} data-native-key="leave-appeals-407">
              {ui.text("leave-appeals-408", "Sister's wedding")}
            </div>
            <div className={ui.className("leave-appeals-409", "rt")} data-native-key="leave-appeals-409">
              <span
                className={ui.className("leave-appeals-410", "icc note")}
                data-native-key="leave-appeals-410"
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
                  data-native-key="leave-appeals-411"
                >
                  <path
                    d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                    data-native-key="leave-appeals-412"
                  ></path>
                </svg>
                {ui.text("leave-appeals-413", "2")}
              </span>
              <button
                className={ui.className("leave-appeals-414", "btn sm")}
                style={{ borderColor: "#DCCDEE", color: "#6B4C9A" }}
                type={"button"}
                data-native-key="leave-appeals-414"
                onClick={(event) => ui.activate("leave-appeals-414", event)}
              >
                {ui.text("leave-appeals-415", "Review appeal")}
              </button>
              <span
                className={ui.className("leave-appeals-416", "ls Appealed")}
                data-native-key="leave-appeals-416"
              >
                {ui.text("leave-appeals-417", "Appealed")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-418", "lrow Rejected")}
            data-lv={"LV-0386"}
            data-native-key="leave-appeals-418"
            onClick={(event) => ui.activate("leave-appeals-418", event)}
          >
            <div className={ui.className("leave-appeals-419", "nm")} data-native-key="leave-appeals-419">
              <span
                className={ui.className("leave-appeals-420", "avt")}
                title={"Anil"}
                style={{ background: "#C2410C", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-420"
              >
                {ui.text("leave-appeals-421", "A")}
              </span>
              <div data-native-key="leave-appeals-422">
                <b data-native-key="leave-appeals-423">{ui.text("leave-appeals-424", "Anil")}</b>
                <small data-native-key="leave-appeals-425">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-426"
                  >
                    <rect
                      x={"3"}
                      y={"7"}
                      width={"18"}
                      height={"13"}
                      rx={"2"}
                      data-native-key="leave-appeals-427"
                    ></rect>
                    <path d={"M9 7V5h6v2"} data-native-key="leave-appeals-428"></path>
                  </svg>
                  {ui.text("leave-appeals-429", " Earned Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-430", "dt")} data-native-key="leave-appeals-430">
              {ui.text("leave-appeals-431", "15 Dec 2026 — 19 Dec 2026")}
              <small data-native-key="leave-appeals-432">
                {ui.text("leave-appeals-433", "5 working days")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-434", "why")} data-native-key="leave-appeals-434">
              {ui.text("leave-appeals-435", "Visiting native place")}
            </div>
            <div className={ui.className("leave-appeals-436", "rt")} data-native-key="leave-appeals-436">
              <span
                className={ui.className("leave-appeals-437", "ls Rejected")}
                data-native-key="leave-appeals-437"
              >
                {ui.text("leave-appeals-438", "Rejected")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-439", "lrow Rejected")}
            data-lv={"LV-0395"}
            data-native-key="leave-appeals-439"
            onClick={(event) => ui.activate("leave-appeals-439", event)}
          >
            <div className={ui.className("leave-appeals-440", "nm")} data-native-key="leave-appeals-440">
              <span
                className={ui.className("leave-appeals-441", "avt")}
                title={"Sneha Verma"}
                style={{ background: "#3B82F6", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-441"
              >
                {ui.text("leave-appeals-442", "SV")}
              </span>
              <div data-native-key="leave-appeals-443">
                <b data-native-key="leave-appeals-444">{ui.text("leave-appeals-445", "Sneha Verma")}</b>
                <small data-native-key="leave-appeals-446">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-447"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-448"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-449"></path>
                  </svg>
                  {ui.text("leave-appeals-450", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-451", "dt")} data-native-key="leave-appeals-451">
              {ui.text("leave-appeals-452", "12 Dec 2026")}
              <small data-native-key="leave-appeals-453">
                {ui.text("leave-appeals-454", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-455", "why")} data-native-key="leave-appeals-455">
              {ui.text("leave-appeals-456", "Personal work")}
            </div>
            <div className={ui.className("leave-appeals-457", "rt")} data-native-key="leave-appeals-457">
              <span
                className={ui.className("leave-appeals-458", "ls Rejected")}
                data-native-key="leave-appeals-458"
              >
                {ui.text("leave-appeals-459", "Rejected")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-460", "lrow Approved")}
            data-lv={"LV-0384"}
            data-native-key="leave-appeals-460"
            onClick={(event) => ui.activate("leave-appeals-460", event)}
          >
            <div className={ui.className("leave-appeals-461", "nm")} data-native-key="leave-appeals-461">
              <span
                className={ui.className("leave-appeals-462", "avt")}
                title={"Priya"}
                style={{ background: "#2F5D8A", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-462"
              >
                {ui.text("leave-appeals-463", "P")}
              </span>
              <div data-native-key="leave-appeals-464">
                <b data-native-key="leave-appeals-465">{ui.text("leave-appeals-466", "Priya")}</b>
                <small data-native-key="leave-appeals-467">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-468"
                  >
                    <rect
                      x={"3"}
                      y={"7"}
                      width={"18"}
                      height={"13"}
                      rx={"2"}
                      data-native-key="leave-appeals-469"
                    ></rect>
                    <path d={"M9 7V5h6v2"} data-native-key="leave-appeals-470"></path>
                  </svg>
                  {ui.text("leave-appeals-471", " Earned Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-472", "dt")} data-native-key="leave-appeals-472">
              {ui.text("leave-appeals-473", "22 Dec 2026 — 23 Dec 2026")}
              <small data-native-key="leave-appeals-474">
                {ui.text("leave-appeals-475", "2 working days")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-476", "why")} data-native-key="leave-appeals-476">
              {ui.text("leave-appeals-477", "Family function in Vizag")}
            </div>
            <div className={ui.className("leave-appeals-478", "rt")} data-native-key="leave-appeals-478">
              <span
                className={ui.className("leave-appeals-479", "ls Approved")}
                data-native-key="leave-appeals-479"
              >
                {ui.text("leave-appeals-480", "Approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-481", "lrow Approved")}
            data-lv={"LV-0381"}
            data-native-key="leave-appeals-481"
            onClick={(event) => ui.activate("leave-appeals-481", event)}
          >
            <div className={ui.className("leave-appeals-482", "nm")} data-native-key="leave-appeals-482">
              <span
                className={ui.className("leave-appeals-483", "avt")}
                title={"Akshay"}
                style={{ background: "#A855F7", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-483"
              >
                {ui.text("leave-appeals-484", "A")}
              </span>
              <div data-native-key="leave-appeals-485">
                <b data-native-key="leave-appeals-486">{ui.text("leave-appeals-487", "Akshay")}</b>
                <small data-native-key="leave-appeals-488">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-489"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-490"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-491"></path>
                  </svg>
                  {ui.text("leave-appeals-492", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-493", "dt")} data-native-key="leave-appeals-493">
              {ui.text("leave-appeals-494", "05 Dec 2026")}
              <small data-native-key="leave-appeals-495">
                {ui.text("leave-appeals-496", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-497", "why")} data-native-key="leave-appeals-497">
              {ui.text("leave-appeals-498", "Personal work")}
            </div>
            <div className={ui.className("leave-appeals-499", "rt")} data-native-key="leave-appeals-499">
              <span
                className={ui.className("leave-appeals-500", "ls Approved")}
                data-native-key="leave-appeals-500"
              >
                {ui.text("leave-appeals-501", "Approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-502", "lrow Reapproved")}
            data-lv={"LV-0379"}
            data-native-key="leave-appeals-502"
            onClick={(event) => ui.activate("leave-appeals-502", event)}
          >
            <div className={ui.className("leave-appeals-503", "nm")} data-native-key="leave-appeals-503">
              <span
                className={ui.className("leave-appeals-504", "avt")}
                title={"Swapnil Rawal"}
                style={{ background: "#2563EB", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-504"
              >
                {ui.text("leave-appeals-505", "SR")}
              </span>
              <div data-native-key="leave-appeals-506">
                <b data-native-key="leave-appeals-507">{ui.text("leave-appeals-508", "Swapnil Rawal")}</b>
                <small data-native-key="leave-appeals-509">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-510"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-511"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-512"></path>
                  </svg>
                  {ui.text("leave-appeals-513", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-514", "dt")} data-native-key="leave-appeals-514">
              {ui.text("leave-appeals-515", "20 Nov 2026")}
              <small data-native-key="leave-appeals-516">
                {ui.text("leave-appeals-517", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-518", "why")} data-native-key="leave-appeals-518">
              {ui.text("leave-appeals-519", "Bank work")}
            </div>
            <div className={ui.className("leave-appeals-520", "rt")} data-native-key="leave-appeals-520">
              <span
                className={ui.className("leave-appeals-521", "ls Reapproved")}
                data-native-key="leave-appeals-521"
              >
                {ui.text("leave-appeals-522", "Re-approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-523", "lrow Approved")}
            data-lv={"LV-0370"}
            data-native-key="leave-appeals-523"
            onClick={(event) => ui.activate("leave-appeals-523", event)}
          >
            <div className={ui.className("leave-appeals-524", "nm")} data-native-key="leave-appeals-524">
              <span
                className={ui.className("leave-appeals-525", "avt")}
                title={"Swapnil Rawal"}
                style={{ background: "#2563EB", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-525"
              >
                {ui.text("leave-appeals-526", "SR")}
              </span>
              <div data-native-key="leave-appeals-527">
                <b data-native-key="leave-appeals-528">{ui.text("leave-appeals-529", "Swapnil Rawal")}</b>
                <small data-native-key="leave-appeals-530">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-531"
                  >
                    <path
                      d={"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"}
                      data-native-key="leave-appeals-532"
                    ></path>
                  </svg>
                  {ui.text("leave-appeals-533", " Sick Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-534", "dt")} data-native-key="leave-appeals-534">
              {ui.text("leave-appeals-535", "13 Nov 2026")}
              <small data-native-key="leave-appeals-536">
                {ui.text("leave-appeals-537", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-538", "why")} data-native-key="leave-appeals-538">
              {ui.text("leave-appeals-539", "Not feeling well")}
            </div>
            <div className={ui.className("leave-appeals-540", "rt")} data-native-key="leave-appeals-540">
              <span
                className={ui.className("leave-appeals-541", "ls Approved")}
                data-native-key="leave-appeals-541"
              >
                {ui.text("leave-appeals-542", "Approved")}
              </span>
            </div>
          </div>
          <div
            className={ui.className("leave-appeals-543", "lrow Approved")}
            data-lv={"LV-0360"}
            data-native-key="leave-appeals-543"
            onClick={(event) => ui.activate("leave-appeals-543", event)}
          >
            <div className={ui.className("leave-appeals-544", "nm")} data-native-key="leave-appeals-544">
              <span
                className={ui.className("leave-appeals-545", "avt")}
                title={"Sneha Verma"}
                style={{ background: "#3B82F6", width: "34px", height: "34px", fontSize: "13px" }}
                data-native-key="leave-appeals-545"
              >
                {ui.text("leave-appeals-546", "SV")}
              </span>
              <div data-native-key="leave-appeals-547">
                <b data-native-key="leave-appeals-548">{ui.text("leave-appeals-549", "Sneha Verma")}</b>
                <small data-native-key="leave-appeals-550">
                  <svg
                    width={"11"}
                    height={"11"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="leave-appeals-551"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="leave-appeals-552"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="leave-appeals-553"></path>
                  </svg>
                  {ui.text("leave-appeals-554", " Casual Leave")}
                </small>
              </div>
            </div>
            <div className={ui.className("leave-appeals-555", "dt")} data-native-key="leave-appeals-555">
              {ui.text("leave-appeals-556", "05 Oct 2026")}
              <small data-native-key="leave-appeals-557">
                {ui.text("leave-appeals-558", "1 working day")}
              </small>
            </div>
            <div className={ui.className("leave-appeals-559", "why")} data-native-key="leave-appeals-559">
              {ui.text("leave-appeals-560", "Personal work")}
            </div>
            <div className={ui.className("leave-appeals-561", "rt")} data-native-key="leave-appeals-561">
              <span
                className={ui.className("leave-appeals-562", "ls Approved")}
                data-native-key="leave-appeals-562"
              >
                {ui.text("leave-appeals-563", "Approved")}
              </span>
            </div>
          </div>
        </div>
        {ui.text("leave-appeals-564", "\n")}
      </div>
      {ui.text("leave-appeals-565", "\n")}
      <div
        className={ui.className("leave-appeals-566", "toast")}
        id={"toast"}
        data-native-key="leave-appeals-566"
      ></div>
      {ui.text("leave-appeals-567", "\n\n\n\n")}
    </div>
  );
}

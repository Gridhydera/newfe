// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ReportingTimingsScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("reporting-timings-166", "wrap")}
          id={"view"}
          data-native-key="reporting-timings-166"
        >
          <div
            className={ui.className("reporting-timings-167", "hd")}
            data-native-key="reporting-timings-167"
          >
            <div data-native-key="reporting-timings-168">
              <h1 data-native-key="reporting-timings-169">
                {ui.heading("reporting-timings-170", "Set")}
                <em data-native-key="reporting-timings-171">{ui.text("reporting-timings-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("reporting-timings-173", "sub")}
                data-native-key="reporting-timings-173"
              >
                {ui.text(
                  "reporting-timings-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav
            className={ui.className("reporting-timings-175", "snav")}
            data-native-key="reporting-timings-175"
          >
            <a
              data-st={"general"}
              data-native-key="reporting-timings-176"
              onClick={(event) => ui.activate("reporting-timings-176", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="reporting-timings-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="reporting-timings-179"
                ></path>
              </svg>
              {ui.text("reporting-timings-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="reporting-timings-181"
              onClick={(event) => ui.activate("reporting-timings-181", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="reporting-timings-183"
                ></path>
              </svg>
              {ui.text("reporting-timings-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              className={ui.className("reporting-timings-185", "on")}
              data-native-key="reporting-timings-185"
              onClick={(event) => ui.activate("reporting-timings-185", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-188"></path>
              </svg>
              {ui.text("reporting-timings-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="reporting-timings-190"
              onClick={(event) => ui.activate("reporting-timings-190", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="reporting-timings-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="reporting-timings-193"></path>
              </svg>
              {ui.text("reporting-timings-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="reporting-timings-195"
              onClick={(event) => ui.activate("reporting-timings-195", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="reporting-timings-197"
                ></path>
              </svg>
              {ui.text("reporting-timings-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="reporting-timings-199"
              onClick={(event) => ui.activate("reporting-timings-199", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="reporting-timings-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="reporting-timings-202"
                ></path>
              </svg>
              {ui.text("reporting-timings-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              data-native-key="reporting-timings-204"
              onClick={(event) => ui.activate("reporting-timings-204", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="reporting-timings-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="reporting-timings-207"
                ></path>
              </svg>
              {ui.text("reporting-timings-208", "Offices")}
            </a>
          </nav>
          <div
            className={ui.className("reporting-timings-209", "panel")}
            style={{ padding: "18px 20px" }}
            data-native-key="reporting-timings-209"
          >
            <h3
              style={{ marginBottom: "4px" }}
              data-native-key="reporting-timings-210"
              onClick={(event) => ui.fold("reporting-timings-210", event)}
            >
              {ui.text("reporting-timings-211", "Reporting timings for each person")}
            </h3>
            <div
              className={ui.className("reporting-timings-212", "note")}
              style={{ marginBottom: "12px" }}
              data-native-key="reporting-timings-212"
            >
              {ui.text(
                "reporting-timings-213",
                "Every user has their own reporting time, end time and grace period — not tied to their position. Attendance and Field Activity use these to mark ",
              )}
              <b data-native-key="reporting-timings-214">{ui.text("reporting-timings-215", "Late")}</b>
              {ui.text("reporting-timings-216", " (check-in after the grace period) and ")}
              <b data-native-key="reporting-timings-217">{ui.text("reporting-timings-218", "Early leave")}</b>
              {ui.text(
                "reporting-timings-219",
                " (check-out before the end time). A new user starts at 09:30 am – 06:30 pm with 15 min grace until you set their own timing.",
              )}
            </div>
            <div
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                flexWrap: "wrap",
                marginBottom: "10px",
              }}
              data-native-key="reporting-timings-220"
            >
              <label
                className={ui.className("reporting-timings-221", "pill")}
                style={{ padding: "6px 12px" }}
                data-native-key="reporting-timings-221"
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
                  data-native-key="reporting-timings-222"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="reporting-timings-223"></circle>
                  <path d={"m20 20-3.5-3.5"} data-native-key="reporting-timings-224"></path>
                </svg>
                <input
                  id={"sq"}
                  placeholder={"Search name or office"}
                  style={{ width: "170px" }}
                  data-native-key="reporting-timings-225"
                  value={ui.value("reporting-timings-225", "")}
                  onChange={(event) => ui.change("reporting-timings-225", event.target.value, event)}
                />
              </label>
              <div
                className={ui.className("reporting-timings-226", "grp")}
                style={{ display: "flex", gap: "6px" }}
                data-native-key="reporting-timings-226"
              >
                <button
                  className={ui.className("reporting-timings-227", "pc on")}
                  data-srf={"All"}
                  type={"button"}
                  data-native-key="reporting-timings-227"
                  onClick={(event) => ui.activate("reporting-timings-227", event)}
                >
                  {ui.text("reporting-timings-228", "Everyone")}
                </button>
                <button
                  className={ui.className("reporting-timings-229", "pc")}
                  data-srf={"Admin"}
                  type={"button"}
                  data-native-key="reporting-timings-229"
                  onClick={(event) => ui.activate("reporting-timings-229", event)}
                >
                  {ui.text("reporting-timings-230", "Admins")}
                </button>
                <button
                  className={ui.className("reporting-timings-231", "pc")}
                  data-srf={"Manager"}
                  type={"button"}
                  data-native-key="reporting-timings-231"
                  onClick={(event) => ui.activate("reporting-timings-231", event)}
                >
                  {ui.text("reporting-timings-232", "Managers")}
                </button>
                <button
                  className={ui.className("reporting-timings-233", "pc")}
                  data-srf={"Member"}
                  type={"button"}
                  data-native-key="reporting-timings-233"
                  onClick={(event) => ui.activate("reporting-timings-233", event)}
                >
                  {ui.text("reporting-timings-234", "Members")}
                </button>
              </div>
              <span style={{ flex: "1" }} data-native-key="reporting-timings-235"></span>
              <span
                className={ui.className("reporting-timings-236", "note")}
                data-native-key="reporting-timings-236"
              >
                {ui.text("reporting-timings-237", "12 of 12 people")}
              </span>
            </div>
            <div
              className={ui.className("reporting-timings-238", "tw")}
              data-native-key="reporting-timings-238"
            >
              <table
                className={ui.className("reporting-timings-239", "at rt")}
                data-native-key="reporting-timings-239"
              >
                <tbody data-native-key="reporting-timings-240">
                  {ui.rows(
                    "reporting-timings-240",
                    <>
                      <tr
                        data-native-key="reporting-timings-241"
                        onClick={(event) => ui.activate("reporting-timings-241", event)}
                      >
                        <th
                          style={{ width: "34px" }}
                          data-native-key="reporting-timings-242"
                          onClick={(event) => ui.activate("reporting-timings-242", event)}
                        >
                          <input
                            type={"checkbox"}
                            id={"sall"}
                            data-native-key="reporting-timings-243"
                            checked={ui.checked("reporting-timings-243", false)}
                            onChange={(event) =>
                              ui.change("reporting-timings-243", event.target.checked, event)
                            }
                          />
                        </th>
                        <th
                          data-native-key="reporting-timings-244"
                          onClick={(event) => ui.activate("reporting-timings-244", event)}
                        >
                          {ui.text("reporting-timings-245", "Person")}
                        </th>
                        <th
                          data-native-key="reporting-timings-246"
                          onClick={(event) => ui.activate("reporting-timings-246", event)}
                        >
                          {ui.text("reporting-timings-247", "Reporting time")}
                        </th>
                        <th
                          data-native-key="reporting-timings-248"
                          onClick={(event) => ui.activate("reporting-timings-248", event)}
                        >
                          {ui.text("reporting-timings-249", "Grace")}
                        </th>
                        <th
                          data-native-key="reporting-timings-250"
                          onClick={(event) => ui.activate("reporting-timings-250", event)}
                        >
                          {ui.text("reporting-timings-251", "Late after")}
                        </th>
                        <th
                          data-native-key="reporting-timings-252"
                          onClick={(event) => ui.activate("reporting-timings-252", event)}
                        >
                          {ui.text("reporting-timings-253", "End time")}
                        </th>
                        <th
                          data-native-key="reporting-timings-254"
                          onClick={(event) => ui.activate("reporting-timings-254", event)}
                        >
                          {ui.text("reporting-timings-255", "Shift")}
                        </th>
                        <th
                          data-native-key="reporting-timings-256"
                          onClick={(event) => ui.activate("reporting-timings-256", event)}
                        >
                          {ui.text("reporting-timings-257", "Working days")}
                        </th>
                        <th
                          data-native-key="reporting-timings-258"
                          onClick={(event) => ui.activate("reporting-timings-258", event)}
                        ></th>
                      </tr>
                      {ui.visible("reporting-timings-259") && (
                        <tr
                          data-native-key="reporting-timings-259"
                          onClick={(event) => ui.activate("reporting-timings-259", event)}
                        >
                          <td data-native-key="reporting-timings-260">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-261", "us")}
                              data-native-key="reporting-timings-261"
                              checked={ui.checked("reporting-timings-261", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-261", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-262">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-263"
                            >
                              <span
                                className={ui.className("reporting-timings-264", "avt")}
                                title={"Rajender Reddy"}
                                style={{
                                  background: "#F29D1B",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-264"
                              >
                                {ui.text("reporting-timings-265", "RR")}
                              </span>
                              <span data-native-key="reporting-timings-266">
                                <b data-native-key="reporting-timings-267">
                                  {ui.text("reporting-timings-268", "Rajender Reddy")}
                                </b>
                                <small data-native-key="reporting-timings-269">
                                  {ui.text("reporting-timings-270", "Admin · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-271">
                            <b data-native-key="reporting-timings-272">
                              {ui.text("reporting-timings-273", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-274">
                            {ui.text("reporting-timings-275", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-276"
                          >
                            {ui.text("reporting-timings-277", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-278">
                            <b data-native-key="reporting-timings-279">
                              {ui.text("reporting-timings-280", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-281">
                            {ui.text("reporting-timings-282", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-283">
                            <span
                              className={ui.className("reporting-timings-284", "days")}
                              data-native-key="reporting-timings-284"
                            >
                              <span
                                className={ui.className("reporting-timings-285", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-285"
                              >
                                {ui.text("reporting-timings-286", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-287", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-287"
                              >
                                {ui.text("reporting-timings-288", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-289", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-289"
                              >
                                {ui.text("reporting-timings-290", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-291", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-291"
                              >
                                {ui.text("reporting-timings-292", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-293", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-293"
                              >
                                {ui.text("reporting-timings-294", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-295", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-295"
                              >
                                {ui.text("reporting-timings-296", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-297">
                                {ui.text("reporting-timings-298", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-299">
                            <button
                              className={ui.className("reporting-timings-300", "btn sm")}
                              data-ted={"Rajender Reddy"}
                              type={"button"}
                              data-native-key="reporting-timings-300"
                              onClick={(event) => ui.activate("reporting-timings-300", event)}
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
                                data-native-key="reporting-timings-301"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-302"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-303", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-304") && (
                        <tr
                          data-native-key="reporting-timings-304"
                          onClick={(event) => ui.activate("reporting-timings-304", event)}
                        >
                          <td data-native-key="reporting-timings-305">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-306", "us")}
                              data-native-key="reporting-timings-306"
                              checked={ui.checked("reporting-timings-306", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-306", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-307">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-308"
                            >
                              <span
                                className={ui.className("reporting-timings-309", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-309"
                              >
                                {ui.text("reporting-timings-310", "NK")}
                              </span>
                              <span data-native-key="reporting-timings-311">
                                <b data-native-key="reporting-timings-312">
                                  {ui.text("reporting-timings-313", "Naveen Kumar S")}
                                </b>
                                <small data-native-key="reporting-timings-314">
                                  {ui.text("reporting-timings-315", "Admin · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-316">
                            <b data-native-key="reporting-timings-317">
                              {ui.text("reporting-timings-318", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-319">
                            {ui.text("reporting-timings-320", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-321"
                          >
                            {ui.text("reporting-timings-322", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-323">
                            <b data-native-key="reporting-timings-324">
                              {ui.text("reporting-timings-325", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-326">
                            {ui.text("reporting-timings-327", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-328">
                            <span
                              className={ui.className("reporting-timings-329", "days")}
                              data-native-key="reporting-timings-329"
                            >
                              <span
                                className={ui.className("reporting-timings-330", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-330"
                              >
                                {ui.text("reporting-timings-331", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-332", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-332"
                              >
                                {ui.text("reporting-timings-333", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-334", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-334"
                              >
                                {ui.text("reporting-timings-335", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-336", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-336"
                              >
                                {ui.text("reporting-timings-337", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-338", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-338"
                              >
                                {ui.text("reporting-timings-339", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-340", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-340"
                              >
                                {ui.text("reporting-timings-341", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-342">
                                {ui.text("reporting-timings-343", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-344">
                            <button
                              className={ui.className("reporting-timings-345", "btn sm")}
                              data-ted={"Naveen Kumar S"}
                              type={"button"}
                              data-native-key="reporting-timings-345"
                              onClick={(event) => ui.activate("reporting-timings-345", event)}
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
                                data-native-key="reporting-timings-346"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-347"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-348", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-349") && (
                        <tr
                          data-native-key="reporting-timings-349"
                          onClick={(event) => ui.activate("reporting-timings-349", event)}
                        >
                          <td data-native-key="reporting-timings-350">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-351", "us")}
                              data-native-key="reporting-timings-351"
                              checked={ui.checked("reporting-timings-351", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-351", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-352">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-353"
                            >
                              <span
                                className={ui.className("reporting-timings-354", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-354"
                              >
                                {ui.text("reporting-timings-355", "D")}
                              </span>
                              <span data-native-key="reporting-timings-356">
                                <b data-native-key="reporting-timings-357">
                                  {ui.text("reporting-timings-358", "Dhiraj")}
                                </b>
                                <small data-native-key="reporting-timings-359">
                                  {ui.text("reporting-timings-360", "Manager · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-361">
                            <b data-native-key="reporting-timings-362">
                              {ui.text("reporting-timings-363", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-364">
                            {ui.text("reporting-timings-365", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-366"
                          >
                            {ui.text("reporting-timings-367", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-368">
                            <b data-native-key="reporting-timings-369">
                              {ui.text("reporting-timings-370", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-371">
                            {ui.text("reporting-timings-372", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-373">
                            <span
                              className={ui.className("reporting-timings-374", "days")}
                              data-native-key="reporting-timings-374"
                            >
                              <span
                                className={ui.className("reporting-timings-375", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-375"
                              >
                                {ui.text("reporting-timings-376", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-377", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-377"
                              >
                                {ui.text("reporting-timings-378", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-379", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-379"
                              >
                                {ui.text("reporting-timings-380", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-381", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-381"
                              >
                                {ui.text("reporting-timings-382", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-383", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-383"
                              >
                                {ui.text("reporting-timings-384", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-385", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-385"
                              >
                                {ui.text("reporting-timings-386", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-387">
                                {ui.text("reporting-timings-388", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-389">
                            <button
                              className={ui.className("reporting-timings-390", "btn sm")}
                              data-ted={"Dhiraj"}
                              type={"button"}
                              data-native-key="reporting-timings-390"
                              onClick={(event) => ui.activate("reporting-timings-390", event)}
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
                                data-native-key="reporting-timings-391"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-392"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-393", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-394") && (
                        <tr
                          data-native-key="reporting-timings-394"
                          onClick={(event) => ui.activate("reporting-timings-394", event)}
                        >
                          <td data-native-key="reporting-timings-395">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-396", "us")}
                              data-native-key="reporting-timings-396"
                              checked={ui.checked("reporting-timings-396", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-396", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-397">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-398"
                            >
                              <span
                                className={ui.className("reporting-timings-399", "avt")}
                                title={"Priya"}
                                style={{
                                  background: "#2F5D8A",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-399"
                              >
                                {ui.text("reporting-timings-400", "P")}
                              </span>
                              <span data-native-key="reporting-timings-401">
                                <b data-native-key="reporting-timings-402">
                                  {ui.text("reporting-timings-403", "Priya")}
                                </b>
                                <small data-native-key="reporting-timings-404">
                                  {ui.text("reporting-timings-405", "Manager · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-406">
                            <b data-native-key="reporting-timings-407">
                              {ui.text("reporting-timings-408", "10:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-409">
                            {ui.text("reporting-timings-410", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-411"
                          >
                            {ui.text("reporting-timings-412", "10:15 am")}
                          </td>
                          <td data-native-key="reporting-timings-413">
                            <b data-native-key="reporting-timings-414">
                              {ui.text("reporting-timings-415", "07:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-416">
                            {ui.text("reporting-timings-417", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-418">
                            <span
                              className={ui.className("reporting-timings-419", "days")}
                              data-native-key="reporting-timings-419"
                            >
                              <span
                                className={ui.className("reporting-timings-420", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-420"
                              >
                                {ui.text("reporting-timings-421", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-422", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-422"
                              >
                                {ui.text("reporting-timings-423", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-424", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-424"
                              >
                                {ui.text("reporting-timings-425", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-426", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-426"
                              >
                                {ui.text("reporting-timings-427", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-428", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-428"
                              >
                                {ui.text("reporting-timings-429", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-430", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-430"
                              >
                                {ui.text("reporting-timings-431", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-432">
                                {ui.text("reporting-timings-433", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-434">
                            <button
                              className={ui.className("reporting-timings-435", "btn sm")}
                              data-ted={"Priya"}
                              type={"button"}
                              data-native-key="reporting-timings-435"
                              onClick={(event) => ui.activate("reporting-timings-435", event)}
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
                                data-native-key="reporting-timings-436"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-437"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-438", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-439") && (
                        <tr
                          data-native-key="reporting-timings-439"
                          onClick={(event) => ui.activate("reporting-timings-439", event)}
                        >
                          <td data-native-key="reporting-timings-440">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-441", "us")}
                              data-native-key="reporting-timings-441"
                              checked={ui.checked("reporting-timings-441", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-441", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-442">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-443"
                            >
                              <span
                                className={ui.className("reporting-timings-444", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-444"
                              >
                                {ui.text("reporting-timings-445", "SV")}
                              </span>
                              <span data-native-key="reporting-timings-446">
                                <b data-native-key="reporting-timings-447">
                                  {ui.text("reporting-timings-448", "Sneha Verma")}
                                </b>
                                <small data-native-key="reporting-timings-449">
                                  {ui.text(
                                    "reporting-timings-450",
                                    "Member · Head office · LB Nagar · new timing from 01 Dec",
                                  )}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-451">
                            <b data-native-key="reporting-timings-452">
                              {ui.text("reporting-timings-453", "09:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-454">
                            {ui.text("reporting-timings-455", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-456"
                          >
                            {ui.text("reporting-timings-457", "09:10 am")}
                          </td>
                          <td data-native-key="reporting-timings-458">
                            <b data-native-key="reporting-timings-459">
                              {ui.text("reporting-timings-460", "06:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-461">
                            {ui.text("reporting-timings-462", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-463">
                            <span
                              className={ui.className("reporting-timings-464", "days")}
                              data-native-key="reporting-timings-464"
                            >
                              <span
                                className={ui.className("reporting-timings-465", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-465"
                              >
                                {ui.text("reporting-timings-466", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-467", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-467"
                              >
                                {ui.text("reporting-timings-468", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-469", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-469"
                              >
                                {ui.text("reporting-timings-470", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-471", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-471"
                              >
                                {ui.text("reporting-timings-472", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-473", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-473"
                              >
                                {ui.text("reporting-timings-474", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-475", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-475"
                              >
                                {ui.text("reporting-timings-476", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-477">
                                {ui.text("reporting-timings-478", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-479">
                            <button
                              className={ui.className("reporting-timings-480", "btn sm")}
                              data-ted={"Sneha Verma"}
                              type={"button"}
                              data-native-key="reporting-timings-480"
                              onClick={(event) => ui.activate("reporting-timings-480", event)}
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
                                data-native-key="reporting-timings-481"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-482"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-483", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-484") && (
                        <tr
                          data-native-key="reporting-timings-484"
                          onClick={(event) => ui.activate("reporting-timings-484", event)}
                        >
                          <td data-native-key="reporting-timings-485">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-486", "us")}
                              data-native-key="reporting-timings-486"
                              checked={ui.checked("reporting-timings-486", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-486", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-487">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-488"
                            >
                              <span
                                className={ui.className("reporting-timings-489", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-489"
                              >
                                {ui.text("reporting-timings-490", "A")}
                              </span>
                              <span data-native-key="reporting-timings-491">
                                <b data-native-key="reporting-timings-492">
                                  {ui.text("reporting-timings-493", "Akshay")}
                                </b>
                                <small data-native-key="reporting-timings-494">
                                  {ui.text(
                                    "reporting-timings-495",
                                    "Member · Jeedimetla branch · new timing from 01 Dec",
                                  )}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-496">
                            <b data-native-key="reporting-timings-497">
                              {ui.text("reporting-timings-498", "09:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-499">
                            {ui.text("reporting-timings-500", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-501"
                          >
                            {ui.text("reporting-timings-502", "09:10 am")}
                          </td>
                          <td data-native-key="reporting-timings-503">
                            <b data-native-key="reporting-timings-504">
                              {ui.text("reporting-timings-505", "06:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-506">
                            {ui.text("reporting-timings-507", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-508">
                            <span
                              className={ui.className("reporting-timings-509", "days")}
                              data-native-key="reporting-timings-509"
                            >
                              <span
                                className={ui.className("reporting-timings-510", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-510"
                              >
                                {ui.text("reporting-timings-511", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-512", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-512"
                              >
                                {ui.text("reporting-timings-513", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-514", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-514"
                              >
                                {ui.text("reporting-timings-515", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-516", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-516"
                              >
                                {ui.text("reporting-timings-517", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-518", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-518"
                              >
                                {ui.text("reporting-timings-519", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-520", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-520"
                              >
                                {ui.text("reporting-timings-521", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-522">
                                {ui.text("reporting-timings-523", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-524">
                            <button
                              className={ui.className("reporting-timings-525", "btn sm")}
                              data-ted={"Akshay"}
                              type={"button"}
                              data-native-key="reporting-timings-525"
                              onClick={(event) => ui.activate("reporting-timings-525", event)}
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
                                data-native-key="reporting-timings-526"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-527"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-528", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-529") && (
                        <tr
                          data-native-key="reporting-timings-529"
                          onClick={(event) => ui.activate("reporting-timings-529", event)}
                        >
                          <td data-native-key="reporting-timings-530">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-531", "us")}
                              data-native-key="reporting-timings-531"
                              checked={ui.checked("reporting-timings-531", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-531", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-532">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-533"
                            >
                              <span
                                className={ui.className("reporting-timings-534", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-534"
                              >
                                {ui.text("reporting-timings-535", "RK")}
                              </span>
                              <span data-native-key="reporting-timings-536">
                                <b data-native-key="reporting-timings-537">
                                  {ui.text("reporting-timings-538", "Ravi Kumar")}
                                </b>
                                <small data-native-key="reporting-timings-539">
                                  {ui.text("reporting-timings-540", "Member · Jeedimetla branch")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-541">
                            <b data-native-key="reporting-timings-542">
                              {ui.text("reporting-timings-543", "08:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-544">
                            {ui.text("reporting-timings-545", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-546"
                          >
                            {ui.text("reporting-timings-547", "08:40 am")}
                          </td>
                          <td data-native-key="reporting-timings-548">
                            <b data-native-key="reporting-timings-549">
                              {ui.text("reporting-timings-550", "05:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-551">
                            {ui.text("reporting-timings-552", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-553">
                            <span
                              className={ui.className("reporting-timings-554", "days")}
                              data-native-key="reporting-timings-554"
                            >
                              <span
                                className={ui.className("reporting-timings-555", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-555"
                              >
                                {ui.text("reporting-timings-556", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-557", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-557"
                              >
                                {ui.text("reporting-timings-558", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-559", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-559"
                              >
                                {ui.text("reporting-timings-560", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-561", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-561"
                              >
                                {ui.text("reporting-timings-562", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-563", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-563"
                              >
                                {ui.text("reporting-timings-564", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-565", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-565"
                              >
                                {ui.text("reporting-timings-566", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-567">
                                {ui.text("reporting-timings-568", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-569">
                            <button
                              className={ui.className("reporting-timings-570", "btn sm")}
                              data-ted={"Ravi Kumar"}
                              type={"button"}
                              data-native-key="reporting-timings-570"
                              onClick={(event) => ui.activate("reporting-timings-570", event)}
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
                                data-native-key="reporting-timings-571"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-572"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-573", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-574") && (
                        <tr
                          data-native-key="reporting-timings-574"
                          onClick={(event) => ui.activate("reporting-timings-574", event)}
                        >
                          <td data-native-key="reporting-timings-575">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-576", "us")}
                              data-native-key="reporting-timings-576"
                              checked={ui.checked("reporting-timings-576", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-576", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-577">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-578"
                            >
                              <span
                                className={ui.className("reporting-timings-579", "avt")}
                                title={"Anil"}
                                style={{
                                  background: "#C2410C",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-579"
                              >
                                {ui.text("reporting-timings-580", "A")}
                              </span>
                              <span data-native-key="reporting-timings-581">
                                <b data-native-key="reporting-timings-582">
                                  {ui.text("reporting-timings-583", "Anil")}
                                </b>
                                <small data-native-key="reporting-timings-584">
                                  {ui.text("reporting-timings-585", "Member · Pashamylaram Site Office")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-586">
                            <b data-native-key="reporting-timings-587">
                              {ui.text("reporting-timings-588", "08:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-589">
                            {ui.text("reporting-timings-590", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-591"
                          >
                            {ui.text("reporting-timings-592", "08:10 am")}
                          </td>
                          <td data-native-key="reporting-timings-593">
                            <b data-native-key="reporting-timings-594">
                              {ui.text("reporting-timings-595", "05:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-596">
                            {ui.text("reporting-timings-597", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-598">
                            <span
                              className={ui.className("reporting-timings-599", "days")}
                              data-native-key="reporting-timings-599"
                            >
                              <span
                                className={ui.className("reporting-timings-600", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-600"
                              >
                                {ui.text("reporting-timings-601", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-602", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-602"
                              >
                                {ui.text("reporting-timings-603", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-604", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-604"
                              >
                                {ui.text("reporting-timings-605", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-606", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-606"
                              >
                                {ui.text("reporting-timings-607", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-608", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-608"
                              >
                                {ui.text("reporting-timings-609", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-610", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-610"
                              >
                                {ui.text("reporting-timings-611", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-612">
                                {ui.text("reporting-timings-613", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-614">
                            <button
                              className={ui.className("reporting-timings-615", "btn sm")}
                              data-ted={"Anil"}
                              type={"button"}
                              data-native-key="reporting-timings-615"
                              onClick={(event) => ui.activate("reporting-timings-615", event)}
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
                                data-native-key="reporting-timings-616"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-617"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-618", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-619") && (
                        <tr
                          data-native-key="reporting-timings-619"
                          onClick={(event) => ui.activate("reporting-timings-619", event)}
                        >
                          <td data-native-key="reporting-timings-620">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-621", "us")}
                              data-native-key="reporting-timings-621"
                              checked={ui.checked("reporting-timings-621", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-621", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-622">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-623"
                            >
                              <span
                                className={ui.className("reporting-timings-624", "avt")}
                                title={"Swapnil Rawal"}
                                style={{
                                  background: "#2563EB",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-624"
                              >
                                {ui.text("reporting-timings-625", "SR")}
                              </span>
                              <span data-native-key="reporting-timings-626">
                                <b data-native-key="reporting-timings-627">
                                  {ui.text("reporting-timings-628", "Swapnil Rawal")}
                                </b>
                                <small data-native-key="reporting-timings-629">
                                  {ui.text("reporting-timings-630", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-631">
                            <b data-native-key="reporting-timings-632">
                              {ui.text("reporting-timings-633", "10:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-634">
                            {ui.text("reporting-timings-635", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-636"
                          >
                            {ui.text("reporting-timings-637", "10:15 am")}
                          </td>
                          <td data-native-key="reporting-timings-638">
                            <b data-native-key="reporting-timings-639">
                              {ui.text("reporting-timings-640", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-641">
                            {ui.text("reporting-timings-642", "8 h 30 min")}
                          </td>
                          <td data-native-key="reporting-timings-643">
                            <span
                              className={ui.className("reporting-timings-644", "days")}
                              data-native-key="reporting-timings-644"
                            >
                              <span
                                className={ui.className("reporting-timings-645", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-645"
                              >
                                {ui.text("reporting-timings-646", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-647", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-647"
                              >
                                {ui.text("reporting-timings-648", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-649", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-649"
                              >
                                {ui.text("reporting-timings-650", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-651", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-651"
                              >
                                {ui.text("reporting-timings-652", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-653", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-653"
                              >
                                {ui.text("reporting-timings-654", "F")}
                              </span>
                              <span title={"Sat"} data-native-key="reporting-timings-655">
                                {ui.text("reporting-timings-656", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-657">
                                {ui.text("reporting-timings-658", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-659">
                            <button
                              className={ui.className("reporting-timings-660", "btn sm")}
                              data-ted={"Swapnil Rawal"}
                              type={"button"}
                              data-native-key="reporting-timings-660"
                              onClick={(event) => ui.activate("reporting-timings-660", event)}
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
                                data-native-key="reporting-timings-661"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-662"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-663", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-664") && (
                        <tr
                          data-native-key="reporting-timings-664"
                          onClick={(event) => ui.activate("reporting-timings-664", event)}
                        >
                          <td data-native-key="reporting-timings-665">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-666", "us")}
                              data-native-key="reporting-timings-666"
                              checked={ui.checked("reporting-timings-666", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-666", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-667">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-668"
                            >
                              <span
                                className={ui.className("reporting-timings-669", "avt")}
                                title={"Ravi Teja"}
                                style={{
                                  background: "#B45309",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-669"
                              >
                                {ui.text("reporting-timings-670", "RT")}
                              </span>
                              <span data-native-key="reporting-timings-671">
                                <b data-native-key="reporting-timings-672">
                                  {ui.text("reporting-timings-673", "Ravi Teja")}
                                </b>
                                <small data-native-key="reporting-timings-674">
                                  {ui.text("reporting-timings-675", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-676">
                            <b data-native-key="reporting-timings-677">
                              {ui.text("reporting-timings-678", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-679">
                            {ui.text("reporting-timings-680", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-681"
                          >
                            {ui.text("reporting-timings-682", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-683">
                            <b data-native-key="reporting-timings-684">
                              {ui.text("reporting-timings-685", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-686">
                            {ui.text("reporting-timings-687", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-688">
                            <span
                              className={ui.className("reporting-timings-689", "days")}
                              data-native-key="reporting-timings-689"
                            >
                              <span
                                className={ui.className("reporting-timings-690", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-690"
                              >
                                {ui.text("reporting-timings-691", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-692", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-692"
                              >
                                {ui.text("reporting-timings-693", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-694", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-694"
                              >
                                {ui.text("reporting-timings-695", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-696", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-696"
                              >
                                {ui.text("reporting-timings-697", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-698", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-698"
                              >
                                {ui.text("reporting-timings-699", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-700", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-700"
                              >
                                {ui.text("reporting-timings-701", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-702">
                                {ui.text("reporting-timings-703", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-704">
                            <button
                              className={ui.className("reporting-timings-705", "btn sm")}
                              data-ted={"Ravi Teja"}
                              type={"button"}
                              data-native-key="reporting-timings-705"
                              onClick={(event) => ui.activate("reporting-timings-705", event)}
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
                                data-native-key="reporting-timings-706"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-707"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-708", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-709") && (
                        <tr
                          data-native-key="reporting-timings-709"
                          onClick={(event) => ui.activate("reporting-timings-709", event)}
                        >
                          <td data-native-key="reporting-timings-710">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-711", "us")}
                              data-native-key="reporting-timings-711"
                              checked={ui.checked("reporting-timings-711", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-711", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-712">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-713"
                            >
                              <span
                                className={ui.className("reporting-timings-714", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-714"
                              >
                                {ui.text("reporting-timings-715", "BN")}
                              </span>
                              <span data-native-key="reporting-timings-716">
                                <b data-native-key="reporting-timings-717">
                                  {ui.text("reporting-timings-718", "Bijay Nayak")}
                                </b>
                                <small data-native-key="reporting-timings-719">
                                  {ui.text("reporting-timings-720", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-721">
                            <b data-native-key="reporting-timings-722">
                              {ui.text("reporting-timings-723", "09:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-724">
                            {ui.text("reporting-timings-725", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-726"
                          >
                            {ui.text("reporting-timings-727", "09:10 am")}
                          </td>
                          <td data-native-key="reporting-timings-728">
                            <b data-native-key="reporting-timings-729">
                              {ui.text("reporting-timings-730", "06:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-731">
                            {ui.text("reporting-timings-732", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-733">
                            <span
                              className={ui.className("reporting-timings-734", "days")}
                              data-native-key="reporting-timings-734"
                            >
                              <span
                                className={ui.className("reporting-timings-735", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-735"
                              >
                                {ui.text("reporting-timings-736", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-737", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-737"
                              >
                                {ui.text("reporting-timings-738", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-739", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-739"
                              >
                                {ui.text("reporting-timings-740", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-741", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-741"
                              >
                                {ui.text("reporting-timings-742", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-743", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-743"
                              >
                                {ui.text("reporting-timings-744", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-745", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-745"
                              >
                                {ui.text("reporting-timings-746", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-747">
                                {ui.text("reporting-timings-748", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-749">
                            <button
                              className={ui.className("reporting-timings-750", "btn sm")}
                              data-ted={"Bijay Nayak"}
                              type={"button"}
                              data-native-key="reporting-timings-750"
                              onClick={(event) => ui.activate("reporting-timings-750", event)}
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
                                data-native-key="reporting-timings-751"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-752"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-753", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-754") && (
                        <tr
                          data-native-key="reporting-timings-754"
                          onClick={(event) => ui.activate("reporting-timings-754", event)}
                        >
                          <td data-native-key="reporting-timings-755">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-756", "us")}
                              data-native-key="reporting-timings-756"
                              checked={ui.checked("reporting-timings-756", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-756", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-757">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-758"
                            >
                              <span
                                className={ui.className("reporting-timings-759", "avt")}
                                title={"Amit Patil"}
                                style={{
                                  background: "#9D174D",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-759"
                              >
                                {ui.text("reporting-timings-760", "AP")}
                              </span>
                              <span data-native-key="reporting-timings-761">
                                <b data-native-key="reporting-timings-762">
                                  {ui.text("reporting-timings-763", "Amit Patil")}
                                </b>
                                <small data-native-key="reporting-timings-764">
                                  {ui.text("reporting-timings-765", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-766">
                            <b data-native-key="reporting-timings-767">
                              {ui.text("reporting-timings-768", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-769">
                            {ui.text("reporting-timings-770", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-771"
                          >
                            {ui.text("reporting-timings-772", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-773">
                            <b data-native-key="reporting-timings-774">
                              {ui.text("reporting-timings-775", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-776">
                            {ui.text("reporting-timings-777", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-778">
                            <span
                              className={ui.className("reporting-timings-779", "days")}
                              data-native-key="reporting-timings-779"
                            >
                              <span
                                className={ui.className("reporting-timings-780", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-780"
                              >
                                {ui.text("reporting-timings-781", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-782", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-782"
                              >
                                {ui.text("reporting-timings-783", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-784", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-784"
                              >
                                {ui.text("reporting-timings-785", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-786", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-786"
                              >
                                {ui.text("reporting-timings-787", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-788", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-788"
                              >
                                {ui.text("reporting-timings-789", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-790", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-790"
                              >
                                {ui.text("reporting-timings-791", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-792">
                                {ui.text("reporting-timings-793", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-794">
                            <button
                              className={ui.className("reporting-timings-795", "btn sm")}
                              data-ted={"Amit Patil"}
                              type={"button"}
                              data-native-key="reporting-timings-795"
                              onClick={(event) => ui.activate("reporting-timings-795", event)}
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
                                data-native-key="reporting-timings-796"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-797"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-798", "Edit")}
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
          <div
            style={{ display: "grid", gridTemplateColumns: "minmax(0,1.3fr) minmax(0,1fr)", gap: "16px" }}
            data-native-key="reporting-timings-799"
          >
            <div
              className={ui.className("reporting-timings-800", "panel glance")}
              style={{ padding: "16px 18px" }}
              data-native-key="reporting-timings-800"
            >
              <h3
                data-native-key="reporting-timings-801"
                onClick={(event) => ui.fold("reporting-timings-801", event)}
              >
                {ui.text("reporting-timings-802", "Day at a glance")}
              </h3>
              <div
                className={ui.className("reporting-timings-803", "gr")}
                data-native-key="reporting-timings-803"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-804"
                >
                  <span
                    className={ui.className("reporting-timings-805", "avt")}
                    title={"Rajender Reddy"}
                    style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-805"
                  >
                    {ui.text("reporting-timings-806", "RR")}
                  </span>
                  {ui.text("reporting-timings-807", "Rajender Reddy")}
                </span>
                <div
                  className={ui.className("reporting-timings-808", "gt")}
                  data-native-key="reporting-timings-808"
                >
                  <div
                    className={ui.className("reporting-timings-809", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-809"
                  >
                    {ui.text("reporting-timings-810", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-811", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-811"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-812", "gr")}
                data-native-key="reporting-timings-812"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-813"
                >
                  <span
                    className={ui.className("reporting-timings-814", "avt")}
                    title={"Naveen Kumar S"}
                    style={{ background: "#6B5BD6", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-814"
                  >
                    {ui.text("reporting-timings-815", "NK")}
                  </span>
                  {ui.text("reporting-timings-816", "Naveen Kumar S")}
                </span>
                <div
                  className={ui.className("reporting-timings-817", "gt")}
                  data-native-key="reporting-timings-817"
                >
                  <div
                    className={ui.className("reporting-timings-818", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-818"
                  >
                    {ui.text("reporting-timings-819", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-820", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-820"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-821", "gr")}
                data-native-key="reporting-timings-821"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-822"
                >
                  <span
                    className={ui.className("reporting-timings-823", "avt")}
                    title={"Dhiraj"}
                    style={{ background: "#E0574F", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-823"
                  >
                    {ui.text("reporting-timings-824", "D")}
                  </span>
                  {ui.text("reporting-timings-825", "Dhiraj")}
                </span>
                <div
                  className={ui.className("reporting-timings-826", "gt")}
                  data-native-key="reporting-timings-826"
                >
                  <div
                    className={ui.className("reporting-timings-827", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-827"
                  >
                    {ui.text("reporting-timings-828", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-829", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-829"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-830", "gr")}
                data-native-key="reporting-timings-830"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-831"
                >
                  <span
                    className={ui.className("reporting-timings-832", "avt")}
                    title={"Priya"}
                    style={{ background: "#2F5D8A", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-832"
                  >
                    {ui.text("reporting-timings-833", "P")}
                  </span>
                  {ui.text("reporting-timings-834", "Priya")}
                </span>
                <div
                  className={ui.className("reporting-timings-835", "gt")}
                  data-native-key="reporting-timings-835"
                >
                  <div
                    className={ui.className("reporting-timings-836", "gs")}
                    style={{ left: "26.666666666666668%", width: "60%" }}
                    data-native-key="reporting-timings-836"
                  >
                    {ui.text("reporting-timings-837", "10:00 am – 07:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-838", "gg")}
                    style={{ left: "26.666666666666668%", width: "1.6666666666666643%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-838"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-839", "gr")}
                data-native-key="reporting-timings-839"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-840"
                >
                  <span
                    className={ui.className("reporting-timings-841", "avt")}
                    title={"Sneha Verma"}
                    style={{ background: "#3B82F6", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-841"
                  >
                    {ui.text("reporting-timings-842", "SV")}
                  </span>
                  {ui.text("reporting-timings-843", "Sneha Verma")}
                </span>
                <div
                  className={ui.className("reporting-timings-844", "gt")}
                  data-native-key="reporting-timings-844"
                >
                  <div
                    className={ui.className("reporting-timings-845", "gs")}
                    style={{ left: "20%", width: "60%" }}
                    data-native-key="reporting-timings-845"
                  >
                    {ui.text("reporting-timings-846", "09:00 am – 06:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-847", "gg")}
                    style={{ left: "20%", width: "1.1111111111111107%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-847"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-848", "gr")}
                data-native-key="reporting-timings-848"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-849"
                >
                  <span
                    className={ui.className("reporting-timings-850", "avt")}
                    title={"Akshay"}
                    style={{ background: "#A855F7", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-850"
                  >
                    {ui.text("reporting-timings-851", "A")}
                  </span>
                  {ui.text("reporting-timings-852", "Akshay")}
                </span>
                <div
                  className={ui.className("reporting-timings-853", "gt")}
                  data-native-key="reporting-timings-853"
                >
                  <div
                    className={ui.className("reporting-timings-854", "gs")}
                    style={{ left: "20%", width: "60%" }}
                    data-native-key="reporting-timings-854"
                  >
                    {ui.text("reporting-timings-855", "09:00 am – 06:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-856", "gg")}
                    style={{ left: "20%", width: "1.1111111111111107%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-856"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-857", "gr")}
                data-native-key="reporting-timings-857"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-858"
                >
                  <span
                    className={ui.className("reporting-timings-859", "avt")}
                    title={"Ravi Kumar"}
                    style={{ background: "#0F766E", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-859"
                  >
                    {ui.text("reporting-timings-860", "RK")}
                  </span>
                  {ui.text("reporting-timings-861", "Ravi Kumar")}
                </span>
                <div
                  className={ui.className("reporting-timings-862", "gt")}
                  data-native-key="reporting-timings-862"
                >
                  <div
                    className={ui.className("reporting-timings-863", "gs")}
                    style={{ left: "16.666666666666664%", width: "60.00000000000001%" }}
                    data-native-key="reporting-timings-863"
                  >
                    {ui.text("reporting-timings-864", "08:30 am – 05:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-865", "gg")}
                    style={{ left: "16.666666666666664%", width: "1.1111111111111143%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-865"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-866", "gr")}
                data-native-key="reporting-timings-866"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-867"
                >
                  <span
                    className={ui.className("reporting-timings-868", "avt")}
                    title={"Anil"}
                    style={{ background: "#C2410C", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-868"
                  >
                    {ui.text("reporting-timings-869", "A")}
                  </span>
                  {ui.text("reporting-timings-870", "Anil")}
                </span>
                <div
                  className={ui.className("reporting-timings-871", "gt")}
                  data-native-key="reporting-timings-871"
                >
                  <div
                    className={ui.className("reporting-timings-872", "gs")}
                    style={{ left: "13.333333333333334%", width: "59.99999999999999%" }}
                    data-native-key="reporting-timings-872"
                  >
                    {ui.text("reporting-timings-873", "08:00 am – 05:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-874", "gg")}
                    style={{ left: "13.333333333333334%", width: "1.111111111111109%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-874"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-875", "gr")}
                data-native-key="reporting-timings-875"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-876"
                >
                  <span
                    className={ui.className("reporting-timings-877", "avt")}
                    title={"Swapnil Rawal"}
                    style={{ background: "#2563EB", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-877"
                  >
                    {ui.text("reporting-timings-878", "SR")}
                  </span>
                  {ui.text("reporting-timings-879", "Swapnil Rawal")}
                </span>
                <div
                  className={ui.className("reporting-timings-880", "gt")}
                  data-native-key="reporting-timings-880"
                >
                  <div
                    className={ui.className("reporting-timings-881", "gs")}
                    style={{ left: "26.666666666666668%", width: "56.66666666666667%" }}
                    data-native-key="reporting-timings-881"
                  >
                    {ui.text("reporting-timings-882", "10:00 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-883", "gg")}
                    style={{ left: "26.666666666666668%", width: "1.6666666666666643%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-883"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-884", "gr")}
                data-native-key="reporting-timings-884"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-885"
                >
                  <span
                    className={ui.className("reporting-timings-886", "avt")}
                    title={"Ravi Teja"}
                    style={{ background: "#B45309", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-886"
                  >
                    {ui.text("reporting-timings-887", "RT")}
                  </span>
                  {ui.text("reporting-timings-888", "Ravi Teja")}
                </span>
                <div
                  className={ui.className("reporting-timings-889", "gt")}
                  data-native-key="reporting-timings-889"
                >
                  <div
                    className={ui.className("reporting-timings-890", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-890"
                  >
                    {ui.text("reporting-timings-891", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-892", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-892"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-893", "gr")}
                data-native-key="reporting-timings-893"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-894"
                >
                  <span
                    className={ui.className("reporting-timings-895", "avt")}
                    title={"Bijay Nayak"}
                    style={{ background: "#0E7490", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-895"
                  >
                    {ui.text("reporting-timings-896", "BN")}
                  </span>
                  {ui.text("reporting-timings-897", "Bijay Nayak")}
                </span>
                <div
                  className={ui.className("reporting-timings-898", "gt")}
                  data-native-key="reporting-timings-898"
                >
                  <div
                    className={ui.className("reporting-timings-899", "gs")}
                    style={{ left: "20%", width: "60%" }}
                    data-native-key="reporting-timings-899"
                  >
                    {ui.text("reporting-timings-900", "09:00 am – 06:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-901", "gg")}
                    style={{ left: "20%", width: "1.1111111111111107%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-901"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-902", "gr")}
                data-native-key="reporting-timings-902"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-903"
                >
                  <span
                    className={ui.className("reporting-timings-904", "avt")}
                    title={"Amit Patil"}
                    style={{ background: "#9D174D", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-904"
                  >
                    {ui.text("reporting-timings-905", "AP")}
                  </span>
                  {ui.text("reporting-timings-906", "Amit Patil")}
                </span>
                <div
                  className={ui.className("reporting-timings-907", "gt")}
                  data-native-key="reporting-timings-907"
                >
                  <div
                    className={ui.className("reporting-timings-908", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-908"
                  >
                    {ui.text("reporting-timings-909", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-910", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-910"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-911", "gax")}
                data-native-key="reporting-timings-911"
              >
                <span data-native-key="reporting-timings-912"></span>
                <div data-native-key="reporting-timings-913">
                  <span data-native-key="reporting-timings-914">
                    {ui.text("reporting-timings-915", "6 am")}
                  </span>
                  <span data-native-key="reporting-timings-916">
                    {ui.text("reporting-timings-917", "9 am")}
                  </span>
                  <span data-native-key="reporting-timings-918">
                    {ui.text("reporting-timings-919", "12 pm")}
                  </span>
                  <span data-native-key="reporting-timings-920">
                    {ui.text("reporting-timings-921", "3 pm")}
                  </span>
                  <span data-native-key="reporting-timings-922">
                    {ui.text("reporting-timings-923", "6 pm")}
                  </span>
                  <span data-native-key="reporting-timings-924">
                    {ui.text("reporting-timings-925", "9 pm")}
                  </span>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-926", "lg2")}
                data-native-key="reporting-timings-926"
              >
                <span data-native-key="reporting-timings-927">
                  <i style={{ background: "var(--primary)" }} data-native-key="reporting-timings-928"></i>
                  {ui.text("reporting-timings-929", "Working hours")}
                </span>
                <span data-native-key="reporting-timings-930">
                  <i style={{ background: "var(--gold)" }} data-native-key="reporting-timings-931"></i>
                  {ui.text("reporting-timings-932", "Grace period")}
                </span>
              </div>
            </div>
            <div
              className={ui.className("reporting-timings-933", "panel")}
              style={{ padding: "16px 18px" }}
              data-native-key="reporting-timings-933"
            >
              <h3
                data-native-key="reporting-timings-934"
                onClick={(event) => ui.fold("reporting-timings-934", event)}
              >
                {ui.text("reporting-timings-935", "Check how a day will be marked")}
              </h3>
              <div
                style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gap: "8px" }}
                data-native-key="reporting-timings-936"
              >
                <div
                  className={ui.className("reporting-timings-937", "fl")}
                  data-native-key="reporting-timings-937"
                >
                  <label data-native-key="reporting-timings-938">
                    {ui.text("reporting-timings-939", "Person")}
                  </label>
                  <select
                    className={ui.className("reporting-timings-940", "sel")}
                    id={"ckr"}
                    data-native-key="reporting-timings-940"
                    value={ui.value("reporting-timings-940", "Sneha Verma")}
                    onChange={(event) => ui.change("reporting-timings-940", event.target.value, event)}
                  >
                    <option data-native-key="reporting-timings-941">
                      {ui.text("reporting-timings-942", "Rajender Reddy")}
                    </option>
                    <option data-native-key="reporting-timings-943">
                      {ui.text("reporting-timings-944", "Naveen Kumar S")}
                    </option>
                    <option data-native-key="reporting-timings-945">
                      {ui.text("reporting-timings-946", "Dhiraj")}
                    </option>
                    <option data-native-key="reporting-timings-947">
                      {ui.text("reporting-timings-948", "Priya")}
                    </option>
                    <option data-native-key="reporting-timings-949">
                      {ui.text("reporting-timings-950", "Sneha Verma")}
                    </option>
                    <option data-native-key="reporting-timings-951">
                      {ui.text("reporting-timings-952", "Akshay")}
                    </option>
                    <option data-native-key="reporting-timings-953">
                      {ui.text("reporting-timings-954", "Ravi Kumar")}
                    </option>
                    <option data-native-key="reporting-timings-955">
                      {ui.text("reporting-timings-956", "Anil")}
                    </option>
                    <option data-native-key="reporting-timings-957">
                      {ui.text("reporting-timings-958", "Swapnil Rawal")}
                    </option>
                    <option data-native-key="reporting-timings-959">
                      {ui.text("reporting-timings-960", "Ravi Teja")}
                    </option>
                    <option data-native-key="reporting-timings-961">
                      {ui.text("reporting-timings-962", "Bijay Nayak")}
                    </option>
                    <option data-native-key="reporting-timings-963">
                      {ui.text("reporting-timings-964", "Amit Patil")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("reporting-timings-965", "fl")}
                  data-native-key="reporting-timings-965"
                >
                  <label data-native-key="reporting-timings-966">
                    {ui.text("reporting-timings-967", "Check-in")}
                  </label>
                  <input
                    type={"time"}
                    className={ui.className("reporting-timings-968", "inp")}
                    id={"cki"}
                    data-native-key="reporting-timings-968"
                    value={ui.value("reporting-timings-968", "09:14")}
                    onChange={(event) => ui.change("reporting-timings-968", event.target.value, event)}
                  />
                </div>
                <div
                  className={ui.className("reporting-timings-969", "fl")}
                  data-native-key="reporting-timings-969"
                >
                  <label data-native-key="reporting-timings-970">
                    {ui.text("reporting-timings-971", "Check-out")}
                  </label>
                  <input
                    type={"time"}
                    className={ui.className("reporting-timings-972", "inp")}
                    id={"cko"}
                    data-native-key="reporting-timings-972"
                    value={ui.value("reporting-timings-972", "17:40")}
                    onChange={(event) => ui.change("reporting-timings-972", event.target.value, event)}
                  />
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-973", "note")}
                style={{ marginTop: "8px" }}
                data-native-key="reporting-timings-973"
              >
                {ui.text("reporting-timings-974", "Sneha Verma · 09:00 am – 06:00 pm · 10 min grace")}
              </div>
              <div
                className={ui.className("reporting-timings-975", "res late")}
                data-native-key="reporting-timings-975"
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
                  data-native-key="reporting-timings-976"
                >
                  <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-977"></path>
                </svg>
                {ui.text("reporting-timings-978", "Late by 14 min — Sneha’s grace ended at 09:10 am")}
              </div>
              <div
                className={ui.className("reporting-timings-979", "res late")}
                data-native-key="reporting-timings-979"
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
                  data-native-key="reporting-timings-980"
                >
                  <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-981"></path>
                </svg>
                {ui.text("reporting-timings-982", "Early leave by 20 min — Sneha’s shift ends 06:00 pm")}
              </div>
            </div>
          </div>
          <div
            className={ui.className("reporting-timings-983", "panel")}
            style={{ padding: "16px 18px" }}
            data-native-key="reporting-timings-983"
          >
            <h3
              data-native-key="reporting-timings-984"
              onClick={(event) => ui.fold("reporting-timings-984", event)}
            >
              {ui.text("reporting-timings-985", "Change history")}
            </h3>
            <div
              className={ui.className("reporting-timings-986", "hist")}
              data-native-key="reporting-timings-986"
            >
              <div
                className={ui.className("reporting-timings-987", "hi")}
                data-native-key="reporting-timings-987"
              >
                <span
                  className={ui.className("reporting-timings-988", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="reporting-timings-988"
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
                    data-native-key="reporting-timings-989"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-990"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-991"></path>
                  </svg>
                </span>
                <div data-native-key="reporting-timings-992">
                  <b data-native-key="reporting-timings-993">
                    {ui.text("reporting-timings-994", "Rajender Reddy")}
                  </b>
                  {ui.text("reporting-timings-995", " changed ")}
                  <b data-native-key="reporting-timings-996">
                    {ui.text("reporting-timings-997", "Sneha Verma")}
                  </b>
                  {ui.text(
                    "reporting-timings-998",
                    " · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
                  )}
                  <small data-native-key="reporting-timings-999">
                    {ui.text("reporting-timings-1000", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
                  </small>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-1001", "hi")}
                data-native-key="reporting-timings-1001"
              >
                <span
                  className={ui.className("reporting-timings-1002", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="reporting-timings-1002"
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
                    data-native-key="reporting-timings-1003"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1004"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1005"></path>
                  </svg>
                </span>
                <div data-native-key="reporting-timings-1006">
                  <b data-native-key="reporting-timings-1007">
                    {ui.text("reporting-timings-1008", "Rajender Reddy")}
                  </b>
                  {ui.text("reporting-timings-1009", " changed ")}
                  <b data-native-key="reporting-timings-1010">
                    {ui.text("reporting-timings-1011", "Akshay")}
                  </b>
                  {ui.text(
                    "reporting-timings-1012",
                    " · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
                  )}
                  <small data-native-key="reporting-timings-1013">
                    {ui.text("reporting-timings-1014", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
                  </small>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-1015", "hi")}
                data-native-key="reporting-timings-1015"
              >
                <span
                  className={ui.className("reporting-timings-1016", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="reporting-timings-1016"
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
                    data-native-key="reporting-timings-1017"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1018"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1019"></path>
                  </svg>
                </span>
                <div data-native-key="reporting-timings-1020">
                  <b data-native-key="reporting-timings-1021">{ui.text("reporting-timings-1022", "Priya")}</b>
                  {ui.text("reporting-timings-1023", " changed ")}
                  <b data-native-key="reporting-timings-1024">{ui.text("reporting-timings-1025", "Anil")}</b>
                  {ui.text(
                    "reporting-timings-1026",
                    " · reporting time 09:00 am → 08:00 am · end time 06:00 pm → 05:00 pm (Pashamylaram site shift)",
                  )}
                  <small data-native-key="reporting-timings-1027">
                    {ui.text("reporting-timings-1028", "15 Nov 2026, 06:10 pm · applies from 17 Nov 2026")}
                  </small>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-1029", "hi")}
                data-native-key="reporting-timings-1029"
              >
                <span
                  className={ui.className("reporting-timings-1030", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="reporting-timings-1030"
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
                    data-native-key="reporting-timings-1031"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1032"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1033"></path>
                  </svg>
                </span>
                <div data-native-key="reporting-timings-1034">
                  <b data-native-key="reporting-timings-1035">
                    {ui.text("reporting-timings-1036", "Naveen Kumar S")}
                  </b>
                  {ui.text("reporting-timings-1037", " changed ")}
                  <b data-native-key="reporting-timings-1038">
                    {ui.text("reporting-timings-1039", "Swapnil Rawal")}
                  </b>
                  {ui.text("reporting-timings-1040", " · end time 06:00 pm → 06:30 pm")}
                  <small data-native-key="reporting-timings-1041">
                    {ui.text("reporting-timings-1042", "02 Oct 2026, 11:05 am · applies from 05 Oct 2026")}
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="reporting-timings">
      <aside className={ui.className("reporting-timings-1", "side")} data-native-key="reporting-timings-1">
        {ui.text("reporting-timings-2", "\n  ")}
        <div className={ui.className("reporting-timings-3", "brand")} data-native-key="reporting-timings-3">
          <img
            className={ui.className("reporting-timings-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="reporting-timings-4"
          />
        </div>
        {ui.text("reporting-timings-5", "\n  ")}
        <nav
          className={ui.className("reporting-timings-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="reporting-timings-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="reporting-timings-7"
            onClick={(event) => ui.activate("reporting-timings-7", event)}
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
              data-native-key="reporting-timings-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="reporting-timings-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="reporting-timings-10"></path>
            </svg>
            {ui.text("reporting-timings-11", "Today")}
            <span
              className={ui.className("reporting-timings-12", "nw")}
              data-native-key="reporting-timings-12"
            >
              {ui.text("reporting-timings-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="reporting-timings-14"
            onClick={(event) => ui.activate("reporting-timings-14", event)}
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
              data-native-key="reporting-timings-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="reporting-timings-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="reporting-timings-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="reporting-timings-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="reporting-timings-19"></rect>
            </svg>
            {ui.text("reporting-timings-20", "Dashboard")}
            <span
              className={ui.className("reporting-timings-21", "nw")}
              data-native-key="reporting-timings-21"
            >
              {ui.text("reporting-timings-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="reporting-timings-23"
            onClick={(event) => ui.activate("reporting-timings-23", event)}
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
              data-native-key="reporting-timings-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="reporting-timings-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="reporting-timings-26"></path>
            </svg>
            {ui.text("reporting-timings-27", "Tasks")}
            <span
              className={ui.className("reporting-timings-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="reporting-timings-28"
              onClick={(event) => ui.activate("reporting-timings-28", event)}
            >
              {ui.text("reporting-timings-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="reporting-timings-30"
            onClick={(event) => ui.activate("reporting-timings-30", event)}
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
              data-native-key="reporting-timings-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="reporting-timings-32"></path>
            </svg>
            {ui.text("reporting-timings-33", "Leads")}
            <span
              className={ui.className("reporting-timings-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="reporting-timings-34"
              onClick={(event) => ui.activate("reporting-timings-34", event)}
            >
              {ui.text("reporting-timings-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="reporting-timings-36"
            onClick={(event) => ui.activate("reporting-timings-36", event)}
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
              data-native-key="reporting-timings-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="reporting-timings-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="reporting-timings-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="reporting-timings-40"></circle>
            </svg>
            {ui.text("reporting-timings-41", "Vendors")}
            <span
              className={ui.className("reporting-timings-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="reporting-timings-42"
              onClick={(event) => ui.activate("reporting-timings-42", event)}
            >
              {ui.text("reporting-timings-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="reporting-timings-44"
            onClick={(event) => ui.activate("reporting-timings-44", event)}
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
              data-native-key="reporting-timings-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="reporting-timings-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="reporting-timings-47"></path>
            </svg>
            {ui.text("reporting-timings-48", "Inventory")}
            <span
              className={ui.className("reporting-timings-49", "nw")}
              data-native-key="reporting-timings-49"
            >
              {ui.text("reporting-timings-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="reporting-timings-51"
            onClick={(event) => ui.activate("reporting-timings-51", event)}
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
              data-native-key="reporting-timings-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="reporting-timings-53"></circle>
              <path
                d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                data-native-key="reporting-timings-54"
              ></path>
            </svg>
            {ui.text("reporting-timings-55", "People")}
            <span
              className={ui.className("reporting-timings-56", "nw")}
              data-native-key="reporting-timings-56"
            >
              {ui.text("reporting-timings-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="reporting-timings-58"
            onClick={(event) => ui.activate("reporting-timings-58", event)}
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
              data-native-key="reporting-timings-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="reporting-timings-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="reporting-timings-61"></path>
            </svg>
            {ui.text("reporting-timings-62", "Leave")}
            <span
              className={ui.className("reporting-timings-63", "nw")}
              data-native-key="reporting-timings-63"
            >
              {ui.text("reporting-timings-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="reporting-timings-65"
            onClick={(event) => ui.activate("reporting-timings-65", event)}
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
              data-native-key="reporting-timings-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="reporting-timings-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="reporting-timings-68"
              ></path>
            </svg>
            {ui.text("reporting-timings-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="reporting-timings-70"
            onClick={(event) => ui.activate("reporting-timings-70", event)}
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
              data-native-key="reporting-timings-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="reporting-timings-72"
              ></path>
            </svg>
            {ui.text("reporting-timings-73", "Announcements")}
            <span
              className={ui.className("reporting-timings-74", "nw")}
              data-native-key="reporting-timings-74"
            >
              {ui.text("reporting-timings-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="reporting-timings-76"
            onClick={(event) => ui.activate("reporting-timings-76", event)}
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
              data-native-key="reporting-timings-77"
            >
              <path d={"M3 3v18h18"} data-native-key="reporting-timings-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="reporting-timings-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="reporting-timings-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="reporting-timings-81"></rect>
            </svg>
            {ui.text("reporting-timings-82", "Reports")}
          </a>
          <h6 data-native-key="reporting-timings-83">{ui.text("reporting-timings-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="reporting-timings-85"
            onClick={(event) => ui.activate("reporting-timings-85", event)}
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
              data-native-key="reporting-timings-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="reporting-timings-87"
              ></path>
            </svg>
            {ui.text("reporting-timings-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="reporting-timings-89"
            onClick={(event) => ui.activate("reporting-timings-89", event)}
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
              data-native-key="reporting-timings-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="reporting-timings-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="reporting-timings-92"
              ></path>
            </svg>
            {ui.text("reporting-timings-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="reporting-timings-94"
            onClick={(event) => ui.activate("reporting-timings-94", event)}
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
              data-native-key="reporting-timings-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="reporting-timings-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="reporting-timings-97"></path>
            </svg>
            {ui.text("reporting-timings-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="reporting-timings-99"
            onClick={(event) => ui.activate("reporting-timings-99", event)}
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
              data-native-key="reporting-timings-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="reporting-timings-101"
              ></path>
            </svg>
            {ui.text("reporting-timings-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="reporting-timings-103"
            onClick={(event) => ui.activate("reporting-timings-103", event)}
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
              data-native-key="reporting-timings-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="reporting-timings-105"></path>
            </svg>
            {ui.text("reporting-timings-106", "System activity")}
            <span
              className={ui.className("reporting-timings-107", "nw")}
              data-native-key="reporting-timings-107"
            >
              {ui.text("reporting-timings-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            className={ui.className("reporting-timings-109", "on")}
            aria-current={"page"}
            title={"Opens the Reporting timings tab"}
            data-native-key="reporting-timings-109"
            onClick={(event) => ui.activate("reporting-timings-109", event)}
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
              data-native-key="reporting-timings-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="reporting-timings-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="reporting-timings-112"></path>
            </svg>
            {ui.text("reporting-timings-113", "Reporting timings")}
            <span
              className={ui.className("reporting-timings-114", "nw")}
              data-native-key="reporting-timings-114"
            >
              {ui.text("reporting-timings-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="reporting-timings-116"
            onClick={(event) => ui.activate("reporting-timings-116", event)}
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
              data-native-key="reporting-timings-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="reporting-timings-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="reporting-timings-119"
              ></path>
            </svg>
            {ui.text("reporting-timings-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="reporting-timings-121"
            onClick={(event) => ui.activate("reporting-timings-121", event)}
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
              data-native-key="reporting-timings-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="reporting-timings-123"
              ></path>
            </svg>
            {ui.text("reporting-timings-124", "Trash")}
            <span
              className={ui.className("reporting-timings-125", "nw")}
              data-native-key="reporting-timings-125"
            >
              {ui.text("reporting-timings-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("reporting-timings-127", "\n  ")}
        <div
          className={ui.className("reporting-timings-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="reporting-timings-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("reporting-timings-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="reporting-timings-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="reporting-timings-131">
            <div
              className={ui.className("reporting-timings-132", "ws-name")}
              data-native-key="reporting-timings-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("reporting-timings-134", "ws-meta")}
              data-native-key="reporting-timings-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("reporting-timings-136", "\n")}
      </aside>
      {ui.text("reporting-timings-137", "\n")}
      <div className={ui.className("reporting-timings-138", "main")} data-native-key="reporting-timings-138">
        {ui.text("reporting-timings-139", "\n  ")}
        <header
          className={ui.className("reporting-timings-140", "top")}
          data-native-key="reporting-timings-140"
        >
          {ui.text("reporting-timings-141", "\n    ")}
          <div
            className={ui.className("reporting-timings-142", "crumb")}
            id={"crumb"}
            data-native-key="reporting-timings-142"
          >
            {ui.text("reporting-timings-143", "Workspace › ")}
            <b data-native-key="reporting-timings-144">{ui.text("reporting-timings-145", "Settings")}</b>
          </div>
          {ui.text("reporting-timings-146", "\n    ")}
          <div
            className={ui.className("reporting-timings-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="reporting-timings-147"
            onClick={(event) => ui.activate("reporting-timings-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="reporting-timings-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="reporting-timings-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="reporting-timings-150"></path>
            </svg>
            {ui.text("reporting-timings-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("reporting-timings-152", "\n    ")}
          {ui.text("reporting-timings-153", "\n    ")}
          <div
            className={ui.className("reporting-timings-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="reporting-timings-154"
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
              data-native-key="reporting-timings-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="reporting-timings-156"
              ></path>
            </svg>
            <span
              className={ui.className("reporting-timings-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="reporting-timings-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="reporting-timings-159">
              <b data-native-key="reporting-timings-160">{ui.identity("name")}</b>
              <small data-native-key="reporting-timings-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("reporting-timings-164", "\n  ")}
        </header>
        {ui.text("reporting-timings-165", "\n  ")}
        <div
          className={ui.className("reporting-timings-166", "wrap")}
          id={"view"}
          data-native-key="reporting-timings-166"
        >
          <div
            className={ui.className("reporting-timings-167", "hd")}
            data-native-key="reporting-timings-167"
          >
            <div data-native-key="reporting-timings-168">
              <h1 data-native-key="reporting-timings-169">
                {ui.heading("reporting-timings-170", "Set")}
                <em data-native-key="reporting-timings-171">{ui.text("reporting-timings-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("reporting-timings-173", "sub")}
                data-native-key="reporting-timings-173"
              >
                {ui.text(
                  "reporting-timings-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav
            className={ui.className("reporting-timings-175", "snav")}
            data-native-key="reporting-timings-175"
          >
            <a
              data-st={"general"}
              data-native-key="reporting-timings-176"
              onClick={(event) => ui.activate("reporting-timings-176", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="reporting-timings-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="reporting-timings-179"
                ></path>
              </svg>
              {ui.text("reporting-timings-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="reporting-timings-181"
              onClick={(event) => ui.activate("reporting-timings-181", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="reporting-timings-183"
                ></path>
              </svg>
              {ui.text("reporting-timings-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              className={ui.className("reporting-timings-185", "on")}
              data-native-key="reporting-timings-185"
              onClick={(event) => ui.activate("reporting-timings-185", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-188"></path>
              </svg>
              {ui.text("reporting-timings-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="reporting-timings-190"
              onClick={(event) => ui.activate("reporting-timings-190", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="reporting-timings-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="reporting-timings-193"></path>
              </svg>
              {ui.text("reporting-timings-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="reporting-timings-195"
              onClick={(event) => ui.activate("reporting-timings-195", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="reporting-timings-197"
                ></path>
              </svg>
              {ui.text("reporting-timings-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="reporting-timings-199"
              onClick={(event) => ui.activate("reporting-timings-199", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="reporting-timings-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="reporting-timings-202"
                ></path>
              </svg>
              {ui.text("reporting-timings-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              data-native-key="reporting-timings-204"
              onClick={(event) => ui.activate("reporting-timings-204", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="reporting-timings-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="reporting-timings-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="reporting-timings-207"
                ></path>
              </svg>
              {ui.text("reporting-timings-208", "Offices")}
            </a>
          </nav>
          <div
            className={ui.className("reporting-timings-209", "panel")}
            style={{ padding: "18px 20px" }}
            data-native-key="reporting-timings-209"
          >
            <h3
              style={{ marginBottom: "4px" }}
              data-native-key="reporting-timings-210"
              onClick={(event) => ui.fold("reporting-timings-210", event)}
            >
              {ui.text("reporting-timings-211", "Reporting timings for each person")}
            </h3>
            <div
              className={ui.className("reporting-timings-212", "note")}
              style={{ marginBottom: "12px" }}
              data-native-key="reporting-timings-212"
            >
              {ui.text(
                "reporting-timings-213",
                "Every user has their own reporting time, end time and grace period — not tied to their position. Attendance and Field Activity use these to mark ",
              )}
              <b data-native-key="reporting-timings-214">{ui.text("reporting-timings-215", "Late")}</b>
              {ui.text("reporting-timings-216", " (check-in after the grace period) and ")}
              <b data-native-key="reporting-timings-217">{ui.text("reporting-timings-218", "Early leave")}</b>
              {ui.text(
                "reporting-timings-219",
                " (check-out before the end time). A new user starts at 09:30 am – 06:30 pm with 15 min grace until you set their own timing.",
              )}
            </div>
            <div
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                flexWrap: "wrap",
                marginBottom: "10px",
              }}
              data-native-key="reporting-timings-220"
            >
              <label
                className={ui.className("reporting-timings-221", "pill")}
                style={{ padding: "6px 12px" }}
                data-native-key="reporting-timings-221"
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
                  data-native-key="reporting-timings-222"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="reporting-timings-223"></circle>
                  <path d={"m20 20-3.5-3.5"} data-native-key="reporting-timings-224"></path>
                </svg>
                <input
                  id={"sq"}
                  placeholder={"Search name or office"}
                  style={{ width: "170px" }}
                  data-native-key="reporting-timings-225"
                  value={ui.value("reporting-timings-225", "")}
                  onChange={(event) => ui.change("reporting-timings-225", event.target.value, event)}
                />
              </label>
              <div
                className={ui.className("reporting-timings-226", "grp")}
                style={{ display: "flex", gap: "6px" }}
                data-native-key="reporting-timings-226"
              >
                <button
                  className={ui.className("reporting-timings-227", "pc on")}
                  data-srf={"All"}
                  type={"button"}
                  data-native-key="reporting-timings-227"
                  onClick={(event) => ui.activate("reporting-timings-227", event)}
                >
                  {ui.text("reporting-timings-228", "Everyone")}
                </button>
                <button
                  className={ui.className("reporting-timings-229", "pc")}
                  data-srf={"Admin"}
                  type={"button"}
                  data-native-key="reporting-timings-229"
                  onClick={(event) => ui.activate("reporting-timings-229", event)}
                >
                  {ui.text("reporting-timings-230", "Admins")}
                </button>
                <button
                  className={ui.className("reporting-timings-231", "pc")}
                  data-srf={"Manager"}
                  type={"button"}
                  data-native-key="reporting-timings-231"
                  onClick={(event) => ui.activate("reporting-timings-231", event)}
                >
                  {ui.text("reporting-timings-232", "Managers")}
                </button>
                <button
                  className={ui.className("reporting-timings-233", "pc")}
                  data-srf={"Member"}
                  type={"button"}
                  data-native-key="reporting-timings-233"
                  onClick={(event) => ui.activate("reporting-timings-233", event)}
                >
                  {ui.text("reporting-timings-234", "Members")}
                </button>
              </div>
              <span style={{ flex: "1" }} data-native-key="reporting-timings-235"></span>
              <span
                className={ui.className("reporting-timings-236", "note")}
                data-native-key="reporting-timings-236"
              >
                {ui.text("reporting-timings-237", "12 of 12 people")}
              </span>
            </div>
            <div
              className={ui.className("reporting-timings-238", "tw")}
              data-native-key="reporting-timings-238"
            >
              <table
                className={ui.className("reporting-timings-239", "at rt")}
                data-native-key="reporting-timings-239"
              >
                <tbody data-native-key="reporting-timings-240">
                  {ui.rows(
                    "reporting-timings-240",
                    <>
                      <tr
                        data-native-key="reporting-timings-241"
                        onClick={(event) => ui.activate("reporting-timings-241", event)}
                      >
                        <th
                          style={{ width: "34px" }}
                          data-native-key="reporting-timings-242"
                          onClick={(event) => ui.activate("reporting-timings-242", event)}
                        >
                          <input
                            type={"checkbox"}
                            id={"sall"}
                            data-native-key="reporting-timings-243"
                            checked={ui.checked("reporting-timings-243", false)}
                            onChange={(event) =>
                              ui.change("reporting-timings-243", event.target.checked, event)
                            }
                          />
                        </th>
                        <th
                          data-native-key="reporting-timings-244"
                          onClick={(event) => ui.activate("reporting-timings-244", event)}
                        >
                          {ui.text("reporting-timings-245", "Person")}
                        </th>
                        <th
                          data-native-key="reporting-timings-246"
                          onClick={(event) => ui.activate("reporting-timings-246", event)}
                        >
                          {ui.text("reporting-timings-247", "Reporting time")}
                        </th>
                        <th
                          data-native-key="reporting-timings-248"
                          onClick={(event) => ui.activate("reporting-timings-248", event)}
                        >
                          {ui.text("reporting-timings-249", "Grace")}
                        </th>
                        <th
                          data-native-key="reporting-timings-250"
                          onClick={(event) => ui.activate("reporting-timings-250", event)}
                        >
                          {ui.text("reporting-timings-251", "Late after")}
                        </th>
                        <th
                          data-native-key="reporting-timings-252"
                          onClick={(event) => ui.activate("reporting-timings-252", event)}
                        >
                          {ui.text("reporting-timings-253", "End time")}
                        </th>
                        <th
                          data-native-key="reporting-timings-254"
                          onClick={(event) => ui.activate("reporting-timings-254", event)}
                        >
                          {ui.text("reporting-timings-255", "Shift")}
                        </th>
                        <th
                          data-native-key="reporting-timings-256"
                          onClick={(event) => ui.activate("reporting-timings-256", event)}
                        >
                          {ui.text("reporting-timings-257", "Working days")}
                        </th>
                        <th
                          data-native-key="reporting-timings-258"
                          onClick={(event) => ui.activate("reporting-timings-258", event)}
                        ></th>
                      </tr>
                      {ui.visible("reporting-timings-259") && (
                        <tr
                          data-native-key="reporting-timings-259"
                          onClick={(event) => ui.activate("reporting-timings-259", event)}
                        >
                          <td data-native-key="reporting-timings-260">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-261", "us")}
                              data-native-key="reporting-timings-261"
                              checked={ui.checked("reporting-timings-261", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-261", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-262">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-263"
                            >
                              <span
                                className={ui.className("reporting-timings-264", "avt")}
                                title={"Rajender Reddy"}
                                style={{
                                  background: "#F29D1B",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-264"
                              >
                                {ui.text("reporting-timings-265", "RR")}
                              </span>
                              <span data-native-key="reporting-timings-266">
                                <b data-native-key="reporting-timings-267">
                                  {ui.text("reporting-timings-268", "Rajender Reddy")}
                                </b>
                                <small data-native-key="reporting-timings-269">
                                  {ui.text("reporting-timings-270", "Admin · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-271">
                            <b data-native-key="reporting-timings-272">
                              {ui.text("reporting-timings-273", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-274">
                            {ui.text("reporting-timings-275", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-276"
                          >
                            {ui.text("reporting-timings-277", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-278">
                            <b data-native-key="reporting-timings-279">
                              {ui.text("reporting-timings-280", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-281">
                            {ui.text("reporting-timings-282", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-283">
                            <span
                              className={ui.className("reporting-timings-284", "days")}
                              data-native-key="reporting-timings-284"
                            >
                              <span
                                className={ui.className("reporting-timings-285", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-285"
                              >
                                {ui.text("reporting-timings-286", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-287", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-287"
                              >
                                {ui.text("reporting-timings-288", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-289", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-289"
                              >
                                {ui.text("reporting-timings-290", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-291", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-291"
                              >
                                {ui.text("reporting-timings-292", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-293", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-293"
                              >
                                {ui.text("reporting-timings-294", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-295", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-295"
                              >
                                {ui.text("reporting-timings-296", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-297">
                                {ui.text("reporting-timings-298", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-299">
                            <button
                              className={ui.className("reporting-timings-300", "btn sm")}
                              data-ted={"Rajender Reddy"}
                              type={"button"}
                              data-native-key="reporting-timings-300"
                              onClick={(event) => ui.activate("reporting-timings-300", event)}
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
                                data-native-key="reporting-timings-301"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-302"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-303", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-304") && (
                        <tr
                          data-native-key="reporting-timings-304"
                          onClick={(event) => ui.activate("reporting-timings-304", event)}
                        >
                          <td data-native-key="reporting-timings-305">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-306", "us")}
                              data-native-key="reporting-timings-306"
                              checked={ui.checked("reporting-timings-306", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-306", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-307">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-308"
                            >
                              <span
                                className={ui.className("reporting-timings-309", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-309"
                              >
                                {ui.text("reporting-timings-310", "NK")}
                              </span>
                              <span data-native-key="reporting-timings-311">
                                <b data-native-key="reporting-timings-312">
                                  {ui.text("reporting-timings-313", "Naveen Kumar S")}
                                </b>
                                <small data-native-key="reporting-timings-314">
                                  {ui.text("reporting-timings-315", "Admin · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-316">
                            <b data-native-key="reporting-timings-317">
                              {ui.text("reporting-timings-318", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-319">
                            {ui.text("reporting-timings-320", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-321"
                          >
                            {ui.text("reporting-timings-322", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-323">
                            <b data-native-key="reporting-timings-324">
                              {ui.text("reporting-timings-325", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-326">
                            {ui.text("reporting-timings-327", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-328">
                            <span
                              className={ui.className("reporting-timings-329", "days")}
                              data-native-key="reporting-timings-329"
                            >
                              <span
                                className={ui.className("reporting-timings-330", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-330"
                              >
                                {ui.text("reporting-timings-331", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-332", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-332"
                              >
                                {ui.text("reporting-timings-333", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-334", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-334"
                              >
                                {ui.text("reporting-timings-335", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-336", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-336"
                              >
                                {ui.text("reporting-timings-337", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-338", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-338"
                              >
                                {ui.text("reporting-timings-339", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-340", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-340"
                              >
                                {ui.text("reporting-timings-341", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-342">
                                {ui.text("reporting-timings-343", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-344">
                            <button
                              className={ui.className("reporting-timings-345", "btn sm")}
                              data-ted={"Naveen Kumar S"}
                              type={"button"}
                              data-native-key="reporting-timings-345"
                              onClick={(event) => ui.activate("reporting-timings-345", event)}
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
                                data-native-key="reporting-timings-346"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-347"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-348", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-349") && (
                        <tr
                          data-native-key="reporting-timings-349"
                          onClick={(event) => ui.activate("reporting-timings-349", event)}
                        >
                          <td data-native-key="reporting-timings-350">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-351", "us")}
                              data-native-key="reporting-timings-351"
                              checked={ui.checked("reporting-timings-351", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-351", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-352">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-353"
                            >
                              <span
                                className={ui.className("reporting-timings-354", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-354"
                              >
                                {ui.text("reporting-timings-355", "D")}
                              </span>
                              <span data-native-key="reporting-timings-356">
                                <b data-native-key="reporting-timings-357">
                                  {ui.text("reporting-timings-358", "Dhiraj")}
                                </b>
                                <small data-native-key="reporting-timings-359">
                                  {ui.text("reporting-timings-360", "Manager · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-361">
                            <b data-native-key="reporting-timings-362">
                              {ui.text("reporting-timings-363", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-364">
                            {ui.text("reporting-timings-365", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-366"
                          >
                            {ui.text("reporting-timings-367", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-368">
                            <b data-native-key="reporting-timings-369">
                              {ui.text("reporting-timings-370", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-371">
                            {ui.text("reporting-timings-372", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-373">
                            <span
                              className={ui.className("reporting-timings-374", "days")}
                              data-native-key="reporting-timings-374"
                            >
                              <span
                                className={ui.className("reporting-timings-375", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-375"
                              >
                                {ui.text("reporting-timings-376", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-377", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-377"
                              >
                                {ui.text("reporting-timings-378", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-379", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-379"
                              >
                                {ui.text("reporting-timings-380", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-381", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-381"
                              >
                                {ui.text("reporting-timings-382", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-383", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-383"
                              >
                                {ui.text("reporting-timings-384", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-385", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-385"
                              >
                                {ui.text("reporting-timings-386", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-387">
                                {ui.text("reporting-timings-388", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-389">
                            <button
                              className={ui.className("reporting-timings-390", "btn sm")}
                              data-ted={"Dhiraj"}
                              type={"button"}
                              data-native-key="reporting-timings-390"
                              onClick={(event) => ui.activate("reporting-timings-390", event)}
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
                                data-native-key="reporting-timings-391"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-392"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-393", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-394") && (
                        <tr
                          data-native-key="reporting-timings-394"
                          onClick={(event) => ui.activate("reporting-timings-394", event)}
                        >
                          <td data-native-key="reporting-timings-395">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-396", "us")}
                              data-native-key="reporting-timings-396"
                              checked={ui.checked("reporting-timings-396", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-396", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-397">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-398"
                            >
                              <span
                                className={ui.className("reporting-timings-399", "avt")}
                                title={"Priya"}
                                style={{
                                  background: "#2F5D8A",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-399"
                              >
                                {ui.text("reporting-timings-400", "P")}
                              </span>
                              <span data-native-key="reporting-timings-401">
                                <b data-native-key="reporting-timings-402">
                                  {ui.text("reporting-timings-403", "Priya")}
                                </b>
                                <small data-native-key="reporting-timings-404">
                                  {ui.text("reporting-timings-405", "Manager · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-406">
                            <b data-native-key="reporting-timings-407">
                              {ui.text("reporting-timings-408", "10:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-409">
                            {ui.text("reporting-timings-410", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-411"
                          >
                            {ui.text("reporting-timings-412", "10:15 am")}
                          </td>
                          <td data-native-key="reporting-timings-413">
                            <b data-native-key="reporting-timings-414">
                              {ui.text("reporting-timings-415", "07:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-416">
                            {ui.text("reporting-timings-417", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-418">
                            <span
                              className={ui.className("reporting-timings-419", "days")}
                              data-native-key="reporting-timings-419"
                            >
                              <span
                                className={ui.className("reporting-timings-420", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-420"
                              >
                                {ui.text("reporting-timings-421", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-422", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-422"
                              >
                                {ui.text("reporting-timings-423", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-424", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-424"
                              >
                                {ui.text("reporting-timings-425", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-426", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-426"
                              >
                                {ui.text("reporting-timings-427", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-428", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-428"
                              >
                                {ui.text("reporting-timings-429", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-430", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-430"
                              >
                                {ui.text("reporting-timings-431", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-432">
                                {ui.text("reporting-timings-433", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-434">
                            <button
                              className={ui.className("reporting-timings-435", "btn sm")}
                              data-ted={"Priya"}
                              type={"button"}
                              data-native-key="reporting-timings-435"
                              onClick={(event) => ui.activate("reporting-timings-435", event)}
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
                                data-native-key="reporting-timings-436"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-437"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-438", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-439") && (
                        <tr
                          data-native-key="reporting-timings-439"
                          onClick={(event) => ui.activate("reporting-timings-439", event)}
                        >
                          <td data-native-key="reporting-timings-440">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-441", "us")}
                              data-native-key="reporting-timings-441"
                              checked={ui.checked("reporting-timings-441", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-441", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-442">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-443"
                            >
                              <span
                                className={ui.className("reporting-timings-444", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-444"
                              >
                                {ui.text("reporting-timings-445", "SV")}
                              </span>
                              <span data-native-key="reporting-timings-446">
                                <b data-native-key="reporting-timings-447">
                                  {ui.text("reporting-timings-448", "Sneha Verma")}
                                </b>
                                <small data-native-key="reporting-timings-449">
                                  {ui.text(
                                    "reporting-timings-450",
                                    "Member · Head office · LB Nagar · new timing from 01 Dec",
                                  )}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-451">
                            <b data-native-key="reporting-timings-452">
                              {ui.text("reporting-timings-453", "09:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-454">
                            {ui.text("reporting-timings-455", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-456"
                          >
                            {ui.text("reporting-timings-457", "09:10 am")}
                          </td>
                          <td data-native-key="reporting-timings-458">
                            <b data-native-key="reporting-timings-459">
                              {ui.text("reporting-timings-460", "06:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-461">
                            {ui.text("reporting-timings-462", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-463">
                            <span
                              className={ui.className("reporting-timings-464", "days")}
                              data-native-key="reporting-timings-464"
                            >
                              <span
                                className={ui.className("reporting-timings-465", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-465"
                              >
                                {ui.text("reporting-timings-466", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-467", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-467"
                              >
                                {ui.text("reporting-timings-468", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-469", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-469"
                              >
                                {ui.text("reporting-timings-470", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-471", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-471"
                              >
                                {ui.text("reporting-timings-472", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-473", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-473"
                              >
                                {ui.text("reporting-timings-474", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-475", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-475"
                              >
                                {ui.text("reporting-timings-476", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-477">
                                {ui.text("reporting-timings-478", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-479">
                            <button
                              className={ui.className("reporting-timings-480", "btn sm")}
                              data-ted={"Sneha Verma"}
                              type={"button"}
                              data-native-key="reporting-timings-480"
                              onClick={(event) => ui.activate("reporting-timings-480", event)}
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
                                data-native-key="reporting-timings-481"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-482"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-483", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-484") && (
                        <tr
                          data-native-key="reporting-timings-484"
                          onClick={(event) => ui.activate("reporting-timings-484", event)}
                        >
                          <td data-native-key="reporting-timings-485">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-486", "us")}
                              data-native-key="reporting-timings-486"
                              checked={ui.checked("reporting-timings-486", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-486", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-487">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-488"
                            >
                              <span
                                className={ui.className("reporting-timings-489", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-489"
                              >
                                {ui.text("reporting-timings-490", "A")}
                              </span>
                              <span data-native-key="reporting-timings-491">
                                <b data-native-key="reporting-timings-492">
                                  {ui.text("reporting-timings-493", "Akshay")}
                                </b>
                                <small data-native-key="reporting-timings-494">
                                  {ui.text(
                                    "reporting-timings-495",
                                    "Member · Jeedimetla branch · new timing from 01 Dec",
                                  )}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-496">
                            <b data-native-key="reporting-timings-497">
                              {ui.text("reporting-timings-498", "09:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-499">
                            {ui.text("reporting-timings-500", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-501"
                          >
                            {ui.text("reporting-timings-502", "09:10 am")}
                          </td>
                          <td data-native-key="reporting-timings-503">
                            <b data-native-key="reporting-timings-504">
                              {ui.text("reporting-timings-505", "06:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-506">
                            {ui.text("reporting-timings-507", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-508">
                            <span
                              className={ui.className("reporting-timings-509", "days")}
                              data-native-key="reporting-timings-509"
                            >
                              <span
                                className={ui.className("reporting-timings-510", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-510"
                              >
                                {ui.text("reporting-timings-511", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-512", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-512"
                              >
                                {ui.text("reporting-timings-513", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-514", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-514"
                              >
                                {ui.text("reporting-timings-515", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-516", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-516"
                              >
                                {ui.text("reporting-timings-517", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-518", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-518"
                              >
                                {ui.text("reporting-timings-519", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-520", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-520"
                              >
                                {ui.text("reporting-timings-521", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-522">
                                {ui.text("reporting-timings-523", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-524">
                            <button
                              className={ui.className("reporting-timings-525", "btn sm")}
                              data-ted={"Akshay"}
                              type={"button"}
                              data-native-key="reporting-timings-525"
                              onClick={(event) => ui.activate("reporting-timings-525", event)}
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
                                data-native-key="reporting-timings-526"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-527"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-528", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-529") && (
                        <tr
                          data-native-key="reporting-timings-529"
                          onClick={(event) => ui.activate("reporting-timings-529", event)}
                        >
                          <td data-native-key="reporting-timings-530">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-531", "us")}
                              data-native-key="reporting-timings-531"
                              checked={ui.checked("reporting-timings-531", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-531", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-532">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-533"
                            >
                              <span
                                className={ui.className("reporting-timings-534", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-534"
                              >
                                {ui.text("reporting-timings-535", "RK")}
                              </span>
                              <span data-native-key="reporting-timings-536">
                                <b data-native-key="reporting-timings-537">
                                  {ui.text("reporting-timings-538", "Ravi Kumar")}
                                </b>
                                <small data-native-key="reporting-timings-539">
                                  {ui.text("reporting-timings-540", "Member · Jeedimetla branch")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-541">
                            <b data-native-key="reporting-timings-542">
                              {ui.text("reporting-timings-543", "08:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-544">
                            {ui.text("reporting-timings-545", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-546"
                          >
                            {ui.text("reporting-timings-547", "08:40 am")}
                          </td>
                          <td data-native-key="reporting-timings-548">
                            <b data-native-key="reporting-timings-549">
                              {ui.text("reporting-timings-550", "05:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-551">
                            {ui.text("reporting-timings-552", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-553">
                            <span
                              className={ui.className("reporting-timings-554", "days")}
                              data-native-key="reporting-timings-554"
                            >
                              <span
                                className={ui.className("reporting-timings-555", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-555"
                              >
                                {ui.text("reporting-timings-556", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-557", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-557"
                              >
                                {ui.text("reporting-timings-558", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-559", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-559"
                              >
                                {ui.text("reporting-timings-560", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-561", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-561"
                              >
                                {ui.text("reporting-timings-562", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-563", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-563"
                              >
                                {ui.text("reporting-timings-564", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-565", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-565"
                              >
                                {ui.text("reporting-timings-566", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-567">
                                {ui.text("reporting-timings-568", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-569">
                            <button
                              className={ui.className("reporting-timings-570", "btn sm")}
                              data-ted={"Ravi Kumar"}
                              type={"button"}
                              data-native-key="reporting-timings-570"
                              onClick={(event) => ui.activate("reporting-timings-570", event)}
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
                                data-native-key="reporting-timings-571"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-572"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-573", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-574") && (
                        <tr
                          data-native-key="reporting-timings-574"
                          onClick={(event) => ui.activate("reporting-timings-574", event)}
                        >
                          <td data-native-key="reporting-timings-575">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-576", "us")}
                              data-native-key="reporting-timings-576"
                              checked={ui.checked("reporting-timings-576", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-576", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-577">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-578"
                            >
                              <span
                                className={ui.className("reporting-timings-579", "avt")}
                                title={"Anil"}
                                style={{
                                  background: "#C2410C",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-579"
                              >
                                {ui.text("reporting-timings-580", "A")}
                              </span>
                              <span data-native-key="reporting-timings-581">
                                <b data-native-key="reporting-timings-582">
                                  {ui.text("reporting-timings-583", "Anil")}
                                </b>
                                <small data-native-key="reporting-timings-584">
                                  {ui.text("reporting-timings-585", "Member · Pashamylaram Site Office")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-586">
                            <b data-native-key="reporting-timings-587">
                              {ui.text("reporting-timings-588", "08:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-589">
                            {ui.text("reporting-timings-590", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-591"
                          >
                            {ui.text("reporting-timings-592", "08:10 am")}
                          </td>
                          <td data-native-key="reporting-timings-593">
                            <b data-native-key="reporting-timings-594">
                              {ui.text("reporting-timings-595", "05:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-596">
                            {ui.text("reporting-timings-597", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-598">
                            <span
                              className={ui.className("reporting-timings-599", "days")}
                              data-native-key="reporting-timings-599"
                            >
                              <span
                                className={ui.className("reporting-timings-600", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-600"
                              >
                                {ui.text("reporting-timings-601", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-602", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-602"
                              >
                                {ui.text("reporting-timings-603", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-604", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-604"
                              >
                                {ui.text("reporting-timings-605", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-606", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-606"
                              >
                                {ui.text("reporting-timings-607", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-608", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-608"
                              >
                                {ui.text("reporting-timings-609", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-610", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-610"
                              >
                                {ui.text("reporting-timings-611", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-612">
                                {ui.text("reporting-timings-613", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-614">
                            <button
                              className={ui.className("reporting-timings-615", "btn sm")}
                              data-ted={"Anil"}
                              type={"button"}
                              data-native-key="reporting-timings-615"
                              onClick={(event) => ui.activate("reporting-timings-615", event)}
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
                                data-native-key="reporting-timings-616"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-617"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-618", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-619") && (
                        <tr
                          data-native-key="reporting-timings-619"
                          onClick={(event) => ui.activate("reporting-timings-619", event)}
                        >
                          <td data-native-key="reporting-timings-620">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-621", "us")}
                              data-native-key="reporting-timings-621"
                              checked={ui.checked("reporting-timings-621", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-621", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-622">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-623"
                            >
                              <span
                                className={ui.className("reporting-timings-624", "avt")}
                                title={"Swapnil Rawal"}
                                style={{
                                  background: "#2563EB",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-624"
                              >
                                {ui.text("reporting-timings-625", "SR")}
                              </span>
                              <span data-native-key="reporting-timings-626">
                                <b data-native-key="reporting-timings-627">
                                  {ui.text("reporting-timings-628", "Swapnil Rawal")}
                                </b>
                                <small data-native-key="reporting-timings-629">
                                  {ui.text("reporting-timings-630", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-631">
                            <b data-native-key="reporting-timings-632">
                              {ui.text("reporting-timings-633", "10:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-634">
                            {ui.text("reporting-timings-635", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-636"
                          >
                            {ui.text("reporting-timings-637", "10:15 am")}
                          </td>
                          <td data-native-key="reporting-timings-638">
                            <b data-native-key="reporting-timings-639">
                              {ui.text("reporting-timings-640", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-641">
                            {ui.text("reporting-timings-642", "8 h 30 min")}
                          </td>
                          <td data-native-key="reporting-timings-643">
                            <span
                              className={ui.className("reporting-timings-644", "days")}
                              data-native-key="reporting-timings-644"
                            >
                              <span
                                className={ui.className("reporting-timings-645", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-645"
                              >
                                {ui.text("reporting-timings-646", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-647", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-647"
                              >
                                {ui.text("reporting-timings-648", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-649", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-649"
                              >
                                {ui.text("reporting-timings-650", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-651", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-651"
                              >
                                {ui.text("reporting-timings-652", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-653", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-653"
                              >
                                {ui.text("reporting-timings-654", "F")}
                              </span>
                              <span title={"Sat"} data-native-key="reporting-timings-655">
                                {ui.text("reporting-timings-656", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-657">
                                {ui.text("reporting-timings-658", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-659">
                            <button
                              className={ui.className("reporting-timings-660", "btn sm")}
                              data-ted={"Swapnil Rawal"}
                              type={"button"}
                              data-native-key="reporting-timings-660"
                              onClick={(event) => ui.activate("reporting-timings-660", event)}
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
                                data-native-key="reporting-timings-661"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-662"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-663", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-664") && (
                        <tr
                          data-native-key="reporting-timings-664"
                          onClick={(event) => ui.activate("reporting-timings-664", event)}
                        >
                          <td data-native-key="reporting-timings-665">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-666", "us")}
                              data-native-key="reporting-timings-666"
                              checked={ui.checked("reporting-timings-666", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-666", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-667">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-668"
                            >
                              <span
                                className={ui.className("reporting-timings-669", "avt")}
                                title={"Ravi Teja"}
                                style={{
                                  background: "#B45309",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-669"
                              >
                                {ui.text("reporting-timings-670", "RT")}
                              </span>
                              <span data-native-key="reporting-timings-671">
                                <b data-native-key="reporting-timings-672">
                                  {ui.text("reporting-timings-673", "Ravi Teja")}
                                </b>
                                <small data-native-key="reporting-timings-674">
                                  {ui.text("reporting-timings-675", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-676">
                            <b data-native-key="reporting-timings-677">
                              {ui.text("reporting-timings-678", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-679">
                            {ui.text("reporting-timings-680", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-681"
                          >
                            {ui.text("reporting-timings-682", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-683">
                            <b data-native-key="reporting-timings-684">
                              {ui.text("reporting-timings-685", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-686">
                            {ui.text("reporting-timings-687", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-688">
                            <span
                              className={ui.className("reporting-timings-689", "days")}
                              data-native-key="reporting-timings-689"
                            >
                              <span
                                className={ui.className("reporting-timings-690", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-690"
                              >
                                {ui.text("reporting-timings-691", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-692", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-692"
                              >
                                {ui.text("reporting-timings-693", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-694", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-694"
                              >
                                {ui.text("reporting-timings-695", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-696", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-696"
                              >
                                {ui.text("reporting-timings-697", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-698", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-698"
                              >
                                {ui.text("reporting-timings-699", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-700", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-700"
                              >
                                {ui.text("reporting-timings-701", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-702">
                                {ui.text("reporting-timings-703", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-704">
                            <button
                              className={ui.className("reporting-timings-705", "btn sm")}
                              data-ted={"Ravi Teja"}
                              type={"button"}
                              data-native-key="reporting-timings-705"
                              onClick={(event) => ui.activate("reporting-timings-705", event)}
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
                                data-native-key="reporting-timings-706"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-707"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-708", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-709") && (
                        <tr
                          data-native-key="reporting-timings-709"
                          onClick={(event) => ui.activate("reporting-timings-709", event)}
                        >
                          <td data-native-key="reporting-timings-710">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-711", "us")}
                              data-native-key="reporting-timings-711"
                              checked={ui.checked("reporting-timings-711", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-711", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-712">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-713"
                            >
                              <span
                                className={ui.className("reporting-timings-714", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-714"
                              >
                                {ui.text("reporting-timings-715", "BN")}
                              </span>
                              <span data-native-key="reporting-timings-716">
                                <b data-native-key="reporting-timings-717">
                                  {ui.text("reporting-timings-718", "Bijay Nayak")}
                                </b>
                                <small data-native-key="reporting-timings-719">
                                  {ui.text("reporting-timings-720", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-721">
                            <b data-native-key="reporting-timings-722">
                              {ui.text("reporting-timings-723", "09:00 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-724">
                            {ui.text("reporting-timings-725", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-726"
                          >
                            {ui.text("reporting-timings-727", "09:10 am")}
                          </td>
                          <td data-native-key="reporting-timings-728">
                            <b data-native-key="reporting-timings-729">
                              {ui.text("reporting-timings-730", "06:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-731">
                            {ui.text("reporting-timings-732", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-733">
                            <span
                              className={ui.className("reporting-timings-734", "days")}
                              data-native-key="reporting-timings-734"
                            >
                              <span
                                className={ui.className("reporting-timings-735", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-735"
                              >
                                {ui.text("reporting-timings-736", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-737", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-737"
                              >
                                {ui.text("reporting-timings-738", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-739", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-739"
                              >
                                {ui.text("reporting-timings-740", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-741", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-741"
                              >
                                {ui.text("reporting-timings-742", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-743", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-743"
                              >
                                {ui.text("reporting-timings-744", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-745", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-745"
                              >
                                {ui.text("reporting-timings-746", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-747">
                                {ui.text("reporting-timings-748", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-749">
                            <button
                              className={ui.className("reporting-timings-750", "btn sm")}
                              data-ted={"Bijay Nayak"}
                              type={"button"}
                              data-native-key="reporting-timings-750"
                              onClick={(event) => ui.activate("reporting-timings-750", event)}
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
                                data-native-key="reporting-timings-751"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-752"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-753", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("reporting-timings-754") && (
                        <tr
                          data-native-key="reporting-timings-754"
                          onClick={(event) => ui.activate("reporting-timings-754", event)}
                        >
                          <td data-native-key="reporting-timings-755">
                            <input
                              type={"checkbox"}
                              className={ui.className("reporting-timings-756", "us")}
                              data-native-key="reporting-timings-756"
                              checked={ui.checked("reporting-timings-756", false)}
                              onChange={(event) =>
                                ui.change("reporting-timings-756", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="reporting-timings-757">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="reporting-timings-758"
                            >
                              <span
                                className={ui.className("reporting-timings-759", "avt")}
                                title={"Amit Patil"}
                                style={{
                                  background: "#9D174D",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="reporting-timings-759"
                              >
                                {ui.text("reporting-timings-760", "AP")}
                              </span>
                              <span data-native-key="reporting-timings-761">
                                <b data-native-key="reporting-timings-762">
                                  {ui.text("reporting-timings-763", "Amit Patil")}
                                </b>
                                <small data-native-key="reporting-timings-764">
                                  {ui.text("reporting-timings-765", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-766">
                            <b data-native-key="reporting-timings-767">
                              {ui.text("reporting-timings-768", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-769">
                            {ui.text("reporting-timings-770", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="reporting-timings-771"
                          >
                            {ui.text("reporting-timings-772", "09:45 am")}
                          </td>
                          <td data-native-key="reporting-timings-773">
                            <b data-native-key="reporting-timings-774">
                              {ui.text("reporting-timings-775", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="reporting-timings-776">
                            {ui.text("reporting-timings-777", "9 h ")}
                          </td>
                          <td data-native-key="reporting-timings-778">
                            <span
                              className={ui.className("reporting-timings-779", "days")}
                              data-native-key="reporting-timings-779"
                            >
                              <span
                                className={ui.className("reporting-timings-780", "on")}
                                title={"Mon"}
                                data-native-key="reporting-timings-780"
                              >
                                {ui.text("reporting-timings-781", "M")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-782", "on")}
                                title={"Tue"}
                                data-native-key="reporting-timings-782"
                              >
                                {ui.text("reporting-timings-783", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-784", "on")}
                                title={"Wed"}
                                data-native-key="reporting-timings-784"
                              >
                                {ui.text("reporting-timings-785", "W")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-786", "on")}
                                title={"Thu"}
                                data-native-key="reporting-timings-786"
                              >
                                {ui.text("reporting-timings-787", "T")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-788", "on")}
                                title={"Fri"}
                                data-native-key="reporting-timings-788"
                              >
                                {ui.text("reporting-timings-789", "F")}
                              </span>
                              <span
                                className={ui.className("reporting-timings-790", "on")}
                                title={"Sat"}
                                data-native-key="reporting-timings-790"
                              >
                                {ui.text("reporting-timings-791", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="reporting-timings-792">
                                {ui.text("reporting-timings-793", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="reporting-timings-794">
                            <button
                              className={ui.className("reporting-timings-795", "btn sm")}
                              data-ted={"Amit Patil"}
                              type={"button"}
                              data-native-key="reporting-timings-795"
                              onClick={(event) => ui.activate("reporting-timings-795", event)}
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
                                data-native-key="reporting-timings-796"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="reporting-timings-797"
                                ></path>
                              </svg>
                              {ui.text("reporting-timings-798", "Edit")}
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
          <div
            style={{ display: "grid", gridTemplateColumns: "minmax(0,1.3fr) minmax(0,1fr)", gap: "16px" }}
            data-native-key="reporting-timings-799"
          >
            <div
              className={ui.className("reporting-timings-800", "panel glance")}
              style={{ padding: "16px 18px" }}
              data-native-key="reporting-timings-800"
            >
              <h3
                data-native-key="reporting-timings-801"
                onClick={(event) => ui.fold("reporting-timings-801", event)}
              >
                {ui.text("reporting-timings-802", "Day at a glance")}
              </h3>
              <div
                className={ui.className("reporting-timings-803", "gr")}
                data-native-key="reporting-timings-803"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-804"
                >
                  <span
                    className={ui.className("reporting-timings-805", "avt")}
                    title={"Rajender Reddy"}
                    style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-805"
                  >
                    {ui.text("reporting-timings-806", "RR")}
                  </span>
                  {ui.text("reporting-timings-807", "Rajender Reddy")}
                </span>
                <div
                  className={ui.className("reporting-timings-808", "gt")}
                  data-native-key="reporting-timings-808"
                >
                  <div
                    className={ui.className("reporting-timings-809", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-809"
                  >
                    {ui.text("reporting-timings-810", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-811", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-811"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-812", "gr")}
                data-native-key="reporting-timings-812"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-813"
                >
                  <span
                    className={ui.className("reporting-timings-814", "avt")}
                    title={"Naveen Kumar S"}
                    style={{ background: "#6B5BD6", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-814"
                  >
                    {ui.text("reporting-timings-815", "NK")}
                  </span>
                  {ui.text("reporting-timings-816", "Naveen Kumar S")}
                </span>
                <div
                  className={ui.className("reporting-timings-817", "gt")}
                  data-native-key="reporting-timings-817"
                >
                  <div
                    className={ui.className("reporting-timings-818", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-818"
                  >
                    {ui.text("reporting-timings-819", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-820", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-820"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-821", "gr")}
                data-native-key="reporting-timings-821"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-822"
                >
                  <span
                    className={ui.className("reporting-timings-823", "avt")}
                    title={"Dhiraj"}
                    style={{ background: "#E0574F", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-823"
                  >
                    {ui.text("reporting-timings-824", "D")}
                  </span>
                  {ui.text("reporting-timings-825", "Dhiraj")}
                </span>
                <div
                  className={ui.className("reporting-timings-826", "gt")}
                  data-native-key="reporting-timings-826"
                >
                  <div
                    className={ui.className("reporting-timings-827", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-827"
                  >
                    {ui.text("reporting-timings-828", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-829", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-829"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-830", "gr")}
                data-native-key="reporting-timings-830"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-831"
                >
                  <span
                    className={ui.className("reporting-timings-832", "avt")}
                    title={"Priya"}
                    style={{ background: "#2F5D8A", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-832"
                  >
                    {ui.text("reporting-timings-833", "P")}
                  </span>
                  {ui.text("reporting-timings-834", "Priya")}
                </span>
                <div
                  className={ui.className("reporting-timings-835", "gt")}
                  data-native-key="reporting-timings-835"
                >
                  <div
                    className={ui.className("reporting-timings-836", "gs")}
                    style={{ left: "26.666666666666668%", width: "60%" }}
                    data-native-key="reporting-timings-836"
                  >
                    {ui.text("reporting-timings-837", "10:00 am – 07:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-838", "gg")}
                    style={{ left: "26.666666666666668%", width: "1.6666666666666643%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-838"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-839", "gr")}
                data-native-key="reporting-timings-839"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-840"
                >
                  <span
                    className={ui.className("reporting-timings-841", "avt")}
                    title={"Sneha Verma"}
                    style={{ background: "#3B82F6", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-841"
                  >
                    {ui.text("reporting-timings-842", "SV")}
                  </span>
                  {ui.text("reporting-timings-843", "Sneha Verma")}
                </span>
                <div
                  className={ui.className("reporting-timings-844", "gt")}
                  data-native-key="reporting-timings-844"
                >
                  <div
                    className={ui.className("reporting-timings-845", "gs")}
                    style={{ left: "20%", width: "60%" }}
                    data-native-key="reporting-timings-845"
                  >
                    {ui.text("reporting-timings-846", "09:00 am – 06:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-847", "gg")}
                    style={{ left: "20%", width: "1.1111111111111107%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-847"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-848", "gr")}
                data-native-key="reporting-timings-848"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-849"
                >
                  <span
                    className={ui.className("reporting-timings-850", "avt")}
                    title={"Akshay"}
                    style={{ background: "#A855F7", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-850"
                  >
                    {ui.text("reporting-timings-851", "A")}
                  </span>
                  {ui.text("reporting-timings-852", "Akshay")}
                </span>
                <div
                  className={ui.className("reporting-timings-853", "gt")}
                  data-native-key="reporting-timings-853"
                >
                  <div
                    className={ui.className("reporting-timings-854", "gs")}
                    style={{ left: "20%", width: "60%" }}
                    data-native-key="reporting-timings-854"
                  >
                    {ui.text("reporting-timings-855", "09:00 am – 06:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-856", "gg")}
                    style={{ left: "20%", width: "1.1111111111111107%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-856"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-857", "gr")}
                data-native-key="reporting-timings-857"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-858"
                >
                  <span
                    className={ui.className("reporting-timings-859", "avt")}
                    title={"Ravi Kumar"}
                    style={{ background: "#0F766E", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-859"
                  >
                    {ui.text("reporting-timings-860", "RK")}
                  </span>
                  {ui.text("reporting-timings-861", "Ravi Kumar")}
                </span>
                <div
                  className={ui.className("reporting-timings-862", "gt")}
                  data-native-key="reporting-timings-862"
                >
                  <div
                    className={ui.className("reporting-timings-863", "gs")}
                    style={{ left: "16.666666666666664%", width: "60.00000000000001%" }}
                    data-native-key="reporting-timings-863"
                  >
                    {ui.text("reporting-timings-864", "08:30 am – 05:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-865", "gg")}
                    style={{ left: "16.666666666666664%", width: "1.1111111111111143%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-865"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-866", "gr")}
                data-native-key="reporting-timings-866"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-867"
                >
                  <span
                    className={ui.className("reporting-timings-868", "avt")}
                    title={"Anil"}
                    style={{ background: "#C2410C", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-868"
                  >
                    {ui.text("reporting-timings-869", "A")}
                  </span>
                  {ui.text("reporting-timings-870", "Anil")}
                </span>
                <div
                  className={ui.className("reporting-timings-871", "gt")}
                  data-native-key="reporting-timings-871"
                >
                  <div
                    className={ui.className("reporting-timings-872", "gs")}
                    style={{ left: "13.333333333333334%", width: "59.99999999999999%" }}
                    data-native-key="reporting-timings-872"
                  >
                    {ui.text("reporting-timings-873", "08:00 am – 05:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-874", "gg")}
                    style={{ left: "13.333333333333334%", width: "1.111111111111109%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-874"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-875", "gr")}
                data-native-key="reporting-timings-875"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-876"
                >
                  <span
                    className={ui.className("reporting-timings-877", "avt")}
                    title={"Swapnil Rawal"}
                    style={{ background: "#2563EB", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-877"
                  >
                    {ui.text("reporting-timings-878", "SR")}
                  </span>
                  {ui.text("reporting-timings-879", "Swapnil Rawal")}
                </span>
                <div
                  className={ui.className("reporting-timings-880", "gt")}
                  data-native-key="reporting-timings-880"
                >
                  <div
                    className={ui.className("reporting-timings-881", "gs")}
                    style={{ left: "26.666666666666668%", width: "56.66666666666667%" }}
                    data-native-key="reporting-timings-881"
                  >
                    {ui.text("reporting-timings-882", "10:00 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-883", "gg")}
                    style={{ left: "26.666666666666668%", width: "1.6666666666666643%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-883"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-884", "gr")}
                data-native-key="reporting-timings-884"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-885"
                >
                  <span
                    className={ui.className("reporting-timings-886", "avt")}
                    title={"Ravi Teja"}
                    style={{ background: "#B45309", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-886"
                  >
                    {ui.text("reporting-timings-887", "RT")}
                  </span>
                  {ui.text("reporting-timings-888", "Ravi Teja")}
                </span>
                <div
                  className={ui.className("reporting-timings-889", "gt")}
                  data-native-key="reporting-timings-889"
                >
                  <div
                    className={ui.className("reporting-timings-890", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-890"
                  >
                    {ui.text("reporting-timings-891", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-892", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-892"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-893", "gr")}
                data-native-key="reporting-timings-893"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-894"
                >
                  <span
                    className={ui.className("reporting-timings-895", "avt")}
                    title={"Bijay Nayak"}
                    style={{ background: "#0E7490", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-895"
                  >
                    {ui.text("reporting-timings-896", "BN")}
                  </span>
                  {ui.text("reporting-timings-897", "Bijay Nayak")}
                </span>
                <div
                  className={ui.className("reporting-timings-898", "gt")}
                  data-native-key="reporting-timings-898"
                >
                  <div
                    className={ui.className("reporting-timings-899", "gs")}
                    style={{ left: "20%", width: "60%" }}
                    data-native-key="reporting-timings-899"
                  >
                    {ui.text("reporting-timings-900", "09:00 am – 06:00 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-901", "gg")}
                    style={{ left: "20%", width: "1.1111111111111107%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-901"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-902", "gr")}
                data-native-key="reporting-timings-902"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="reporting-timings-903"
                >
                  <span
                    className={ui.className("reporting-timings-904", "avt")}
                    title={"Amit Patil"}
                    style={{ background: "#9D174D", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="reporting-timings-904"
                  >
                    {ui.text("reporting-timings-905", "AP")}
                  </span>
                  {ui.text("reporting-timings-906", "Amit Patil")}
                </span>
                <div
                  className={ui.className("reporting-timings-907", "gt")}
                  data-native-key="reporting-timings-907"
                >
                  <div
                    className={ui.className("reporting-timings-908", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="reporting-timings-908"
                  >
                    {ui.text("reporting-timings-909", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("reporting-timings-910", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="reporting-timings-910"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-911", "gax")}
                data-native-key="reporting-timings-911"
              >
                <span data-native-key="reporting-timings-912"></span>
                <div data-native-key="reporting-timings-913">
                  <span data-native-key="reporting-timings-914">
                    {ui.text("reporting-timings-915", "6 am")}
                  </span>
                  <span data-native-key="reporting-timings-916">
                    {ui.text("reporting-timings-917", "9 am")}
                  </span>
                  <span data-native-key="reporting-timings-918">
                    {ui.text("reporting-timings-919", "12 pm")}
                  </span>
                  <span data-native-key="reporting-timings-920">
                    {ui.text("reporting-timings-921", "3 pm")}
                  </span>
                  <span data-native-key="reporting-timings-922">
                    {ui.text("reporting-timings-923", "6 pm")}
                  </span>
                  <span data-native-key="reporting-timings-924">
                    {ui.text("reporting-timings-925", "9 pm")}
                  </span>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-926", "lg2")}
                data-native-key="reporting-timings-926"
              >
                <span data-native-key="reporting-timings-927">
                  <i style={{ background: "var(--primary)" }} data-native-key="reporting-timings-928"></i>
                  {ui.text("reporting-timings-929", "Working hours")}
                </span>
                <span data-native-key="reporting-timings-930">
                  <i style={{ background: "var(--gold)" }} data-native-key="reporting-timings-931"></i>
                  {ui.text("reporting-timings-932", "Grace period")}
                </span>
              </div>
            </div>
            <div
              className={ui.className("reporting-timings-933", "panel")}
              style={{ padding: "16px 18px" }}
              data-native-key="reporting-timings-933"
            >
              <h3
                data-native-key="reporting-timings-934"
                onClick={(event) => ui.fold("reporting-timings-934", event)}
              >
                {ui.text("reporting-timings-935", "Check how a day will be marked")}
              </h3>
              <div
                style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gap: "8px" }}
                data-native-key="reporting-timings-936"
              >
                <div
                  className={ui.className("reporting-timings-937", "fl")}
                  data-native-key="reporting-timings-937"
                >
                  <label data-native-key="reporting-timings-938">
                    {ui.text("reporting-timings-939", "Person")}
                  </label>
                  <select
                    className={ui.className("reporting-timings-940", "sel")}
                    id={"ckr"}
                    data-native-key="reporting-timings-940"
                    value={ui.value("reporting-timings-940", "Sneha Verma")}
                    onChange={(event) => ui.change("reporting-timings-940", event.target.value, event)}
                  >
                    <option data-native-key="reporting-timings-941">
                      {ui.text("reporting-timings-942", "Rajender Reddy")}
                    </option>
                    <option data-native-key="reporting-timings-943">
                      {ui.text("reporting-timings-944", "Naveen Kumar S")}
                    </option>
                    <option data-native-key="reporting-timings-945">
                      {ui.text("reporting-timings-946", "Dhiraj")}
                    </option>
                    <option data-native-key="reporting-timings-947">
                      {ui.text("reporting-timings-948", "Priya")}
                    </option>
                    <option data-native-key="reporting-timings-949">
                      {ui.text("reporting-timings-950", "Sneha Verma")}
                    </option>
                    <option data-native-key="reporting-timings-951">
                      {ui.text("reporting-timings-952", "Akshay")}
                    </option>
                    <option data-native-key="reporting-timings-953">
                      {ui.text("reporting-timings-954", "Ravi Kumar")}
                    </option>
                    <option data-native-key="reporting-timings-955">
                      {ui.text("reporting-timings-956", "Anil")}
                    </option>
                    <option data-native-key="reporting-timings-957">
                      {ui.text("reporting-timings-958", "Swapnil Rawal")}
                    </option>
                    <option data-native-key="reporting-timings-959">
                      {ui.text("reporting-timings-960", "Ravi Teja")}
                    </option>
                    <option data-native-key="reporting-timings-961">
                      {ui.text("reporting-timings-962", "Bijay Nayak")}
                    </option>
                    <option data-native-key="reporting-timings-963">
                      {ui.text("reporting-timings-964", "Amit Patil")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("reporting-timings-965", "fl")}
                  data-native-key="reporting-timings-965"
                >
                  <label data-native-key="reporting-timings-966">
                    {ui.text("reporting-timings-967", "Check-in")}
                  </label>
                  <input
                    type={"time"}
                    className={ui.className("reporting-timings-968", "inp")}
                    id={"cki"}
                    data-native-key="reporting-timings-968"
                    value={ui.value("reporting-timings-968", "09:14")}
                    onChange={(event) => ui.change("reporting-timings-968", event.target.value, event)}
                  />
                </div>
                <div
                  className={ui.className("reporting-timings-969", "fl")}
                  data-native-key="reporting-timings-969"
                >
                  <label data-native-key="reporting-timings-970">
                    {ui.text("reporting-timings-971", "Check-out")}
                  </label>
                  <input
                    type={"time"}
                    className={ui.className("reporting-timings-972", "inp")}
                    id={"cko"}
                    data-native-key="reporting-timings-972"
                    value={ui.value("reporting-timings-972", "17:40")}
                    onChange={(event) => ui.change("reporting-timings-972", event.target.value, event)}
                  />
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-973", "note")}
                style={{ marginTop: "8px" }}
                data-native-key="reporting-timings-973"
              >
                {ui.text("reporting-timings-974", "Sneha Verma · 09:00 am – 06:00 pm · 10 min grace")}
              </div>
              <div
                className={ui.className("reporting-timings-975", "res late")}
                data-native-key="reporting-timings-975"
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
                  data-native-key="reporting-timings-976"
                >
                  <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-977"></path>
                </svg>
                {ui.text("reporting-timings-978", "Late by 14 min — Sneha’s grace ended at 09:10 am")}
              </div>
              <div
                className={ui.className("reporting-timings-979", "res late")}
                data-native-key="reporting-timings-979"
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
                  data-native-key="reporting-timings-980"
                >
                  <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="reporting-timings-981"></path>
                </svg>
                {ui.text("reporting-timings-982", "Early leave by 20 min — Sneha’s shift ends 06:00 pm")}
              </div>
            </div>
          </div>
          <div
            className={ui.className("reporting-timings-983", "panel")}
            style={{ padding: "16px 18px" }}
            data-native-key="reporting-timings-983"
          >
            <h3
              data-native-key="reporting-timings-984"
              onClick={(event) => ui.fold("reporting-timings-984", event)}
            >
              {ui.text("reporting-timings-985", "Change history")}
            </h3>
            <div
              className={ui.className("reporting-timings-986", "hist")}
              data-native-key="reporting-timings-986"
            >
              <div
                className={ui.className("reporting-timings-987", "hi")}
                data-native-key="reporting-timings-987"
              >
                <span
                  className={ui.className("reporting-timings-988", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="reporting-timings-988"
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
                    data-native-key="reporting-timings-989"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-990"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-991"></path>
                  </svg>
                </span>
                <div data-native-key="reporting-timings-992">
                  <b data-native-key="reporting-timings-993">
                    {ui.text("reporting-timings-994", "Rajender Reddy")}
                  </b>
                  {ui.text("reporting-timings-995", " changed ")}
                  <b data-native-key="reporting-timings-996">
                    {ui.text("reporting-timings-997", "Sneha Verma")}
                  </b>
                  {ui.text(
                    "reporting-timings-998",
                    " · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
                  )}
                  <small data-native-key="reporting-timings-999">
                    {ui.text("reporting-timings-1000", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
                  </small>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-1001", "hi")}
                data-native-key="reporting-timings-1001"
              >
                <span
                  className={ui.className("reporting-timings-1002", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="reporting-timings-1002"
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
                    data-native-key="reporting-timings-1003"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1004"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1005"></path>
                  </svg>
                </span>
                <div data-native-key="reporting-timings-1006">
                  <b data-native-key="reporting-timings-1007">
                    {ui.text("reporting-timings-1008", "Rajender Reddy")}
                  </b>
                  {ui.text("reporting-timings-1009", " changed ")}
                  <b data-native-key="reporting-timings-1010">
                    {ui.text("reporting-timings-1011", "Akshay")}
                  </b>
                  {ui.text(
                    "reporting-timings-1012",
                    " · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
                  )}
                  <small data-native-key="reporting-timings-1013">
                    {ui.text("reporting-timings-1014", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
                  </small>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-1015", "hi")}
                data-native-key="reporting-timings-1015"
              >
                <span
                  className={ui.className("reporting-timings-1016", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="reporting-timings-1016"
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
                    data-native-key="reporting-timings-1017"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1018"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1019"></path>
                  </svg>
                </span>
                <div data-native-key="reporting-timings-1020">
                  <b data-native-key="reporting-timings-1021">{ui.text("reporting-timings-1022", "Priya")}</b>
                  {ui.text("reporting-timings-1023", " changed ")}
                  <b data-native-key="reporting-timings-1024">{ui.text("reporting-timings-1025", "Anil")}</b>
                  {ui.text(
                    "reporting-timings-1026",
                    " · reporting time 09:00 am → 08:00 am · end time 06:00 pm → 05:00 pm (Pashamylaram site shift)",
                  )}
                  <small data-native-key="reporting-timings-1027">
                    {ui.text("reporting-timings-1028", "15 Nov 2026, 06:10 pm · applies from 17 Nov 2026")}
                  </small>
                </div>
              </div>
              <div
                className={ui.className("reporting-timings-1029", "hi")}
                data-native-key="reporting-timings-1029"
              >
                <span
                  className={ui.className("reporting-timings-1030", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="reporting-timings-1030"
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
                    data-native-key="reporting-timings-1031"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reporting-timings-1032"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="reporting-timings-1033"></path>
                  </svg>
                </span>
                <div data-native-key="reporting-timings-1034">
                  <b data-native-key="reporting-timings-1035">
                    {ui.text("reporting-timings-1036", "Naveen Kumar S")}
                  </b>
                  {ui.text("reporting-timings-1037", " changed ")}
                  <b data-native-key="reporting-timings-1038">
                    {ui.text("reporting-timings-1039", "Swapnil Rawal")}
                  </b>
                  {ui.text("reporting-timings-1040", " · end time 06:00 pm → 06:30 pm")}
                  <small data-native-key="reporting-timings-1041">
                    {ui.text("reporting-timings-1042", "02 Oct 2026, 11:05 am · applies from 05 Oct 2026")}
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("reporting-timings-1043", "\n")}
      </div>
      {ui.text("reporting-timings-1044", "\n")}
      <div
        className={ui.className("reporting-timings-1045", "toast")}
        id={"toast"}
        data-native-key="reporting-timings-1045"
      ></div>
      {ui.text("reporting-timings-1046", "\n\n\n\n")}
    </div>
  );
}

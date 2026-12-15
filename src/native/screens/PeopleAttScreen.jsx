// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleAttScreen({ ui, shell = false }) {
  if (shell) return (
<div className={ui.className("people-att-166", "wrap")} id={"view"} data-native-key="people-att-166">
          <div className={ui.className("people-att-167", "v4pg")} data-native-key="people-att-167">
            <div className={ui.className("people-att-168", "hd")} data-native-key="people-att-168">
              <div data-native-key="people-att-169">
                <h1 data-native-key="people-att-170">
                  {ui.heading("people-att-171", "Pe")}
                  <em data-native-key="people-att-172">{ui.text("people-att-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-att-174", "sub")} data-native-key="people-att-174">
                  {ui.text(
                    "people-att-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-att-176", "r")} data-native-key="people-att-176">
                <button
                  className={ui.className("people-att-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-att-177"
                  onClick={(event) => ui.activate("people-att-177", event)}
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
                    data-native-key="people-att-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-att-179"></path>
                  </svg>
                  {ui.text("people-att-180", "Download")}
                </button>
                <button
                  className={ui.className("people-att-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-att-181"
                  onClick={(event) => ui.activate("people-att-181", event)}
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
                    data-native-key="people-att-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-att-183"></path>
                  </svg>
                  {ui.text("people-att-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-att-185", "v4kp6")} data-native-key="people-att-185">
              <a
                href={"#"}
                className={ui.className("people-att-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-att-186"
                onClick={(event) => ui.activate("people-att-186", event)}
              >
                <small data-native-key="people-att-187">{ui.text("people-att-188", "In office")}</small>
                <b className={ui.className("people-att-189", "")} data-native-key="people-att-189">
                  {ui.text("people-att-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-att-191"
                onClick={(event) => ui.activate("people-att-191", event)}
              >
                <small data-native-key="people-att-192">{ui.text("people-att-193", "In the field")}</small>
                <b className={ui.className("people-att-194", "")} data-native-key="people-att-194">
                  {ui.text("people-att-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-att-196"
                onClick={(event) => ui.activate("people-att-196", event)}
              >
                <small data-native-key="people-att-197">{ui.text("people-att-198", "Late today")}</small>
                <b className={ui.className("people-att-199", "a")} data-native-key="people-att-199">
                  {ui.text("people-att-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-att-201"
                onClick={(event) => ui.activate("people-att-201", event)}
              >
                <small data-native-key="people-att-202">{ui.text("people-att-203", "On leave")}</small>
                <b className={ui.className("people-att-204", "b")} data-native-key="people-att-204">
                  {ui.text("people-att-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-att-206"
                onClick={(event) => ui.activate("people-att-206", event)}
              >
                <small data-native-key="people-att-207">{ui.text("people-att-208", "Not checked in")}</small>
                <b className={ui.className("people-att-209", "r")} data-native-key="people-att-209">
                  {ui.text("people-att-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-att-211"
                onClick={(event) => ui.activate("people-att-211", event)}
              >
                <small data-native-key="people-att-212">{ui.text("people-att-213", "Leave requests")}</small>
                <b className={ui.className("people-att-214", "a")} data-native-key="people-att-214">
                  {ui.text("people-att-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-att-216", "snav")} data-native-key="people-att-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                data-native-key="people-att-217"
                onClick={(event) => ui.activate("people-att-217", event)}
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
                  data-native-key="people-att-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-att-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-att-220"
                  ></path>
                </svg>
                {ui.text("people-att-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                className={ui.className("people-att-222", "on")}
                data-native-key="people-att-222"
                onClick={(event) => ui.activate("people-att-222", event)}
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
                  data-native-key="people-att-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-att-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-att-225"></path>
                </svg>
                {ui.text("people-att-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                data-native-key="people-att-227"
                onClick={(event) => ui.activate("people-att-227", event)}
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
                  data-native-key="people-att-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-att-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-att-230"></path>
                </svg>
                {ui.text("people-att-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                data-native-key="people-att-232"
                onClick={(event) => ui.activate("people-att-232", event)}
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
                  data-native-key="people-att-233"
                >
                  <rect
                    x={"9"}
                    y={"2"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-att-234"
                  ></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-att-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-att-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-att-237"></path>
                </svg>
                {ui.text("people-att-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-att-239"
                onClick={(event) => ui.activate("people-att-239", event)}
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
                  data-native-key="people-att-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-att-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-att-242"
                  ></path>
                </svg>
                {ui.text("people-att-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-att-244">
              <div className={ui.className("people-att-245", "fbar v4fb")} data-native-key="people-att-245">
                <button
                  className={ui.className("people-att-246", "btn sm")}
                  id={"ppprev"}
                  aria-label={"Previous day"}
                  type={"button"}
                  data-native-key="people-att-246"
                  onClick={(event) => ui.activate("people-att-246", event)}
                >
                  {ui.text("people-att-247", "‹")}
                </button>
                <input
                  type={"date"}
                  className={ui.className("people-att-248", "inp")}
                  id={"ppday"}
                  max={"2026-12-03"}
                  min={"2026-01-01"}
                  data-native-key="people-att-248"
                  value={ui.value("people-att-248", "2026-12-03")}
                  onChange={(event) => ui.change("people-att-248", event.target.value, event)}
                />
                <button
                  className={ui.className("people-att-249", "btn sm")}
                  id={"ppnext"}
                  aria-label={"Next day"}
                  disabled={ui.disabled("people-att-249", true)}
                  type={"button"}
                  data-native-key="people-att-249"
                  onClick={(event) => ui.activate("people-att-249", event)}
                >
                  {ui.text("people-att-250", "›")}
                </button>
                <b style={{ marginLeft: "6px" }} data-native-key="people-att-251">
                  {ui.text("people-att-252", "Thu 03 Dec 2026")}
                </b>
                <span className={ui.className("people-att-253", "note")} data-native-key="people-att-253">
                  {ui.text("people-att-254", "as of 08:05 pm")}
                </span>
                <span
                  className={ui.className("people-att-255", "note")}
                  style={{ marginLeft: "auto" }}
                  data-native-key="people-att-255"
                >
                  {ui.text("people-att-256", "Present 8 · Late 2 · On leave 1 · Absent 1")}
                </span>
                <button
                  className={ui.className("people-att-257", "btn sm")}
                  id={"ppattcsv"}
                  type={"button"}
                  data-native-key="people-att-257"
                  onClick={(event) => ui.activate("people-att-257", event)}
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
                    data-native-key="people-att-258"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-att-259"></path>
                  </svg>
                  {ui.text("people-att-260", "Download")}
                </button>
              </div>
              <div className={ui.className("people-att-261", "tw")} data-native-key="people-att-261">
                <table
                  className={ui.className("people-att-262", "at v4tbl")}
                  data-native-key="people-att-262"
                >
                  <tbody data-native-key="people-att-263">
                    {ui.rows(
                      "people-att-263",
                      <>
                        <tr
                          data-native-key="people-att-264"
                          onClick={(event) => ui.activate("people-att-264", event)}
                        >
                          <th
                            data-native-key="people-att-265"
                            onClick={(event) => ui.activate("people-att-265", event)}
                          >
                            {ui.text("people-att-266", "Person")}
                          </th>
                          <th
                            data-native-key="people-att-267"
                            onClick={(event) => ui.activate("people-att-267", event)}
                          >
                            {ui.text("people-att-268", "Status")}
                          </th>
                          <th
                            data-native-key="people-att-269"
                            onClick={(event) => ui.activate("people-att-269", event)}
                          >
                            {ui.text("people-att-270", "Check-in")}
                          </th>
                          <th
                            data-native-key="people-att-271"
                            onClick={(event) => ui.activate("people-att-271", event)}
                          >
                            {ui.text("people-att-272", "Check-out")}
                          </th>
                          <th
                            data-native-key="people-att-273"
                            onClick={(event) => ui.activate("people-att-273", event)}
                          >
                            {ui.text("people-att-274", "Reporting · grace")}
                          </th>
                          <th
                            data-native-key="people-att-275"
                            onClick={(event) => ui.activate("people-att-275", event)}
                          >
                            {ui.text("people-att-276", "Where")}
                          </th>
                          <th
                            data-native-key="people-att-277"
                            onClick={(event) => ui.activate("people-att-277", event)}
                          ></th>
                        </tr>
                        {ui.visible("people-att-278") && (
                          <tr
                            className={ui.className("people-att-278", "v4row")}
                            data-ppp={"Rajender Reddy"}
                            data-native-key="people-att-278"
                            onClick={(event) => ui.activate("people-att-278", event)}
                          >
                            <td data-native-key="people-att-279">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-280"
                              >
                                <span
                                  className={ui.className("people-att-281", "avt")}
                                  title={"Rajender Reddy"}
                                  style={{
                                    background: "#F29D1B",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-281"
                                >
                                  {ui.text("people-att-282", "RR")}
                                </span>
                                <b data-native-key="people-att-283">
                                  {ui.text("people-att-284", "Rajender Reddy")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-285">
                              <span
                                className={ui.className("people-att-286", "v4att g")}
                                data-native-key="people-att-286"
                              >
                                {ui.text("people-att-287", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-288">{ui.text("people-att-289", "09:18 am")}</td>
                            <td data-native-key="people-att-290">
                              <small data-native-key="people-att-291">
                                {ui.text("people-att-292", "on duty")}
                              </small>
                            </td>
                            <td data-native-key="people-att-293">
                              {ui.text("people-att-294", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-295">
                              {ui.text("people-att-296", "Head office · LB Nagar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-297"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-298") && (
                          <tr
                            className={ui.className("people-att-298", "v4row")}
                            data-ppp={"Naveen Kumar S"}
                            data-native-key="people-att-298"
                            onClick={(event) => ui.activate("people-att-298", event)}
                          >
                            <td data-native-key="people-att-299">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-300"
                              >
                                <span
                                  className={ui.className("people-att-301", "avt")}
                                  title={"Naveen Kumar S"}
                                  style={{
                                    background: "#6B5BD6",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-301"
                                >
                                  {ui.text("people-att-302", "NK")}
                                </span>
                                <b data-native-key="people-att-303">
                                  {ui.text("people-att-304", "Naveen Kumar S")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-305">
                              <span
                                className={ui.className("people-att-306", "v4att b")}
                                data-native-key="people-att-306"
                              >
                                {ui.text("people-att-307", "On leave")}
                              </span>
                              <small data-native-key="people-att-308">
                                {ui.text("people-att-309", "Casual Leave")}
                              </small>
                            </td>
                            <td data-native-key="people-att-310">{ui.text("people-att-311", "—")}</td>
                            <td data-native-key="people-att-312">{ui.text("people-att-313", "—")}</td>
                            <td data-native-key="people-att-314">
                              {ui.text("people-att-315", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-316">{ui.text("people-att-317", "—")}</td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-318"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-319") && (
                          <tr
                            className={ui.className("people-att-319", "v4row")}
                            data-ppp={"Dhiraj"}
                            data-native-key="people-att-319"
                            onClick={(event) => ui.activate("people-att-319", event)}
                          >
                            <td data-native-key="people-att-320">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-321"
                              >
                                <span
                                  className={ui.className("people-att-322", "avt")}
                                  title={"Dhiraj"}
                                  style={{
                                    background: "#E0574F",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-322"
                                >
                                  {ui.text("people-att-323", "D")}
                                </span>
                                <b data-native-key="people-att-324">{ui.text("people-att-325", "Dhiraj")}</b>
                              </span>
                            </td>
                            <td data-native-key="people-att-326">
                              <span
                                className={ui.className("people-att-327", "v4att a")}
                                data-native-key="people-att-327"
                              >
                                {ui.text("people-att-328", "Late · 22 min")}
                              </span>
                            </td>
                            <td data-native-key="people-att-329">{ui.text("people-att-330", "09:52 am")}</td>
                            <td data-native-key="people-att-331">{ui.text("people-att-332", "07:10 pm")}</td>
                            <td data-native-key="people-att-333">
                              {ui.text("people-att-334", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-335">
                              {ui.text("people-att-336", "Head office · LB Nagar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-337">
                              <button
                                className={ui.className("people-att-338", "btn sm")}
                                data-ppreg={"Dhiraj"}
                                type={"button"}
                                data-native-key="people-att-338"
                                onClick={(event) => ui.activate("people-att-338", event)}
                              >
                                {ui.text("people-att-339", "Regularise")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-att-340") && (
                          <tr
                            className={ui.className("people-att-340", "v4row")}
                            data-ppp={"Priya"}
                            data-native-key="people-att-340"
                            onClick={(event) => ui.activate("people-att-340", event)}
                          >
                            <td data-native-key="people-att-341">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-342"
                              >
                                <span
                                  className={ui.className("people-att-343", "avt")}
                                  title={"Priya"}
                                  style={{
                                    background: "#2F5D8A",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-343"
                                >
                                  {ui.text("people-att-344", "P")}
                                </span>
                                <b data-native-key="people-att-345">{ui.text("people-att-346", "Priya")}</b>
                              </span>
                            </td>
                            <td data-native-key="people-att-347">
                              <span
                                className={ui.className("people-att-348", "v4att g")}
                                data-native-key="people-att-348"
                              >
                                {ui.text("people-att-349", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-350">{ui.text("people-att-351", "09:30 am")}</td>
                            <td data-native-key="people-att-352">{ui.text("people-att-353", "07:30 pm")}</td>
                            <td data-native-key="people-att-354">
                              {ui.text("people-att-355", "10:00 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-356">
                              {ui.text("people-att-357", "Head office · LB Nagar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-358"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-359") && (
                          <tr
                            className={ui.className("people-att-359", "v4row")}
                            data-ppp={"Sneha Verma"}
                            data-native-key="people-att-359"
                            onClick={(event) => ui.activate("people-att-359", event)}
                          >
                            <td data-native-key="people-att-360">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-361"
                              >
                                <span
                                  className={ui.className("people-att-362", "avt")}
                                  title={"Sneha Verma"}
                                  style={{
                                    background: "#3B82F6",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-362"
                                >
                                  {ui.text("people-att-363", "SV")}
                                </span>
                                <b data-native-key="people-att-364">
                                  {ui.text("people-att-365", "Sneha Verma")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-366">
                              <span
                                className={ui.className("people-att-367", "v4att g")}
                                data-native-key="people-att-367"
                              >
                                {ui.text("people-att-368", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-369">{ui.text("people-att-370", "09:05 am")}</td>
                            <td data-native-key="people-att-371">
                              {ui.text("people-att-372", "05:40 pm")}
                              <small style={{ color: "var(--red)" }} data-native-key="people-att-373">
                                {ui.text("people-att-374", "20 min early")}
                              </small>
                            </td>
                            <td data-native-key="people-att-375">
                              {ui.text("people-att-376", "09:00 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-377">
                              {ui.text("people-att-378", "Field · Hyderabad")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-379"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-380") && (
                          <tr
                            className={ui.className("people-att-380", "v4row")}
                            data-ppp={"Akshay"}
                            data-native-key="people-att-380"
                            onClick={(event) => ui.activate("people-att-380", event)}
                          >
                            <td data-native-key="people-att-381">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-382"
                              >
                                <span
                                  className={ui.className("people-att-383", "avt")}
                                  title={"Akshay"}
                                  style={{
                                    background: "#A855F7",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-383"
                                >
                                  {ui.text("people-att-384", "A")}
                                </span>
                                <b data-native-key="people-att-385">{ui.text("people-att-386", "Akshay")}</b>
                              </span>
                            </td>
                            <td data-native-key="people-att-387">
                              <span
                                className={ui.className("people-att-388", "v4att g")}
                                data-native-key="people-att-388"
                              >
                                {ui.text("people-att-389", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-390">{ui.text("people-att-391", "08:56 am")}</td>
                            <td data-native-key="people-att-392">{ui.text("people-att-393", "06:12 pm")}</td>
                            <td data-native-key="people-att-394">
                              {ui.text("people-att-395", "09:00 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-396">
                              {ui.text("people-att-397", "Field · Hyderabad")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-398"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-399") && (
                          <tr
                            className={ui.className("people-att-399", "v4row")}
                            data-ppp={"Ravi Kumar"}
                            data-native-key="people-att-399"
                            onClick={(event) => ui.activate("people-att-399", event)}
                          >
                            <td data-native-key="people-att-400">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-401"
                              >
                                <span
                                  className={ui.className("people-att-402", "avt")}
                                  title={"Ravi Kumar"}
                                  style={{
                                    background: "#0F766E",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-402"
                                >
                                  {ui.text("people-att-403", "RK")}
                                </span>
                                <b data-native-key="people-att-404">
                                  {ui.text("people-att-405", "Ravi Kumar")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-406">
                              <span
                                className={ui.className("people-att-407", "v4att a")}
                                data-native-key="people-att-407"
                              >
                                {ui.text("people-att-408", "Late · 17 min")}
                              </span>
                            </td>
                            <td data-native-key="people-att-409">{ui.text("people-att-410", "08:47 am")}</td>
                            <td data-native-key="people-att-411">{ui.text("people-att-412", "05:35 pm")}</td>
                            <td data-native-key="people-att-413">
                              {ui.text("people-att-414", "08:30 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-415">
                              {ui.text("people-att-416", "Field · Hyderabad")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-417">
                              <button
                                className={ui.className("people-att-418", "btn sm")}
                                data-ppreg={"Ravi Kumar"}
                                type={"button"}
                                data-native-key="people-att-418"
                                onClick={(event) => ui.activate("people-att-418", event)}
                              >
                                {ui.text("people-att-419", "Regularise")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-att-420") && (
                          <tr
                            className={ui.className("people-att-420", "v4row")}
                            data-ppp={"Anil"}
                            data-native-key="people-att-420"
                            onClick={(event) => ui.activate("people-att-420", event)}
                          >
                            <td data-native-key="people-att-421">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-422"
                              >
                                <span
                                  className={ui.className("people-att-423", "avt")}
                                  title={"Anil"}
                                  style={{
                                    background: "#C2410C",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-423"
                                >
                                  {ui.text("people-att-424", "A")}
                                </span>
                                <b data-native-key="people-att-425">{ui.text("people-att-426", "Anil")}</b>
                              </span>
                            </td>
                            <td data-native-key="people-att-427">
                              <span
                                className={ui.className("people-att-428", "v4att g")}
                                data-native-key="people-att-428"
                              >
                                {ui.text("people-att-429", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-430">{ui.text("people-att-431", "07:55 am")}</td>
                            <td data-native-key="people-att-432">{ui.text("people-att-433", "05:05 pm")}</td>
                            <td data-native-key="people-att-434">
                              {ui.text("people-att-435", "08:00 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-436">
                              {ui.text("people-att-437", "Field · Sangareddy")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-438"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-439") && (
                          <tr
                            className={ui.className("people-att-439", "v4row")}
                            data-ppp={"Swapnil Rawal"}
                            data-native-key="people-att-439"
                            onClick={(event) => ui.activate("people-att-439", event)}
                          >
                            <td data-native-key="people-att-440">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-441"
                              >
                                <span
                                  className={ui.className("people-att-442", "avt")}
                                  title={"Swapnil Rawal"}
                                  style={{
                                    background: "#2563EB",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-442"
                                >
                                  {ui.text("people-att-443", "SR")}
                                </span>
                                <b data-native-key="people-att-444">
                                  {ui.text("people-att-445", "Swapnil Rawal")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-446">
                              <span
                                className={ui.className("people-att-447", "v4att g")}
                                data-native-key="people-att-447"
                              >
                                {ui.text("people-att-448", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-449">{ui.text("people-att-450", "08:52 am")}</td>
                            <td data-native-key="people-att-451">{ui.text("people-att-452", "06:35 pm")}</td>
                            <td data-native-key="people-att-453">
                              {ui.text("people-att-454", "10:00 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-455">
                              {ui.text("people-att-456", "Head office · LB Nagar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-457"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-458") && (
                          <tr
                            className={ui.className("people-att-458", "v4row")}
                            data-ppp={"Ravi Teja"}
                            data-native-key="people-att-458"
                            onClick={(event) => ui.activate("people-att-458", event)}
                          >
                            <td data-native-key="people-att-459">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-460"
                              >
                                <span
                                  className={ui.className("people-att-461", "avt")}
                                  title={"Ravi Teja"}
                                  style={{
                                    background: "#B45309",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-461"
                                >
                                  {ui.text("people-att-462", "RT")}
                                </span>
                                <b data-native-key="people-att-463">
                                  {ui.text("people-att-464", "Ravi Teja")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-465">
                              <span
                                className={ui.className("people-att-466", "v4att g")}
                                data-native-key="people-att-466"
                              >
                                {ui.text("people-att-467", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-468">{ui.text("people-att-469", "09:22 am")}</td>
                            <td data-native-key="people-att-470">{ui.text("people-att-471", "06:40 pm")}</td>
                            <td data-native-key="people-att-472">
                              {ui.text("people-att-473", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-474">
                              {ui.text("people-att-475", "Field · Bengaluru")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-476"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-477") && (
                          <tr
                            className={ui.className("people-att-477", "v4row")}
                            data-ppp={"Bijay Nayak"}
                            data-native-key="people-att-477"
                            onClick={(event) => ui.activate("people-att-477", event)}
                          >
                            <td data-native-key="people-att-478">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-479"
                              >
                                <span
                                  className={ui.className("people-att-480", "avt")}
                                  title={"Bijay Nayak"}
                                  style={{
                                    background: "#0E7490",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-480"
                                >
                                  {ui.text("people-att-481", "BN")}
                                </span>
                                <b data-native-key="people-att-482">
                                  {ui.text("people-att-483", "Bijay Nayak")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-484">
                              <span
                                className={ui.className("people-att-485", "v4att g")}
                                data-native-key="people-att-485"
                              >
                                {ui.text("people-att-486", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-487">{ui.text("people-att-488", "08:58 am")}</td>
                            <td data-native-key="people-att-489">{ui.text("people-att-490", "06:05 pm")}</td>
                            <td data-native-key="people-att-491">
                              {ui.text("people-att-492", "09:00 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-493">
                              {ui.text("people-att-494", "Field · Bhubaneswar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-495"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-496") && (
                          <tr
                            className={ui.className("people-att-496", "v4row")}
                            data-ppp={"Amit Patil"}
                            data-native-key="people-att-496"
                            onClick={(event) => ui.activate("people-att-496", event)}
                          >
                            <td data-native-key="people-att-497">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-498"
                              >
                                <span
                                  className={ui.className("people-att-499", "avt")}
                                  title={"Amit Patil"}
                                  style={{
                                    background: "#9D174D",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-499"
                                >
                                  {ui.text("people-att-500", "AP")}
                                </span>
                                <b data-native-key="people-att-501">
                                  {ui.text("people-att-502", "Amit Patil")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-503">
                              <span
                                className={ui.className("people-att-504", "v4att r")}
                                data-native-key="people-att-504"
                              >
                                {ui.text("people-att-505", "Absent")}
                              </span>
                            </td>
                            <td data-native-key="people-att-506">{ui.text("people-att-507", "—")}</td>
                            <td data-native-key="people-att-508">{ui.text("people-att-509", "—")}</td>
                            <td data-native-key="people-att-510">
                              {ui.text("people-att-511", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-512">{ui.text("people-att-513", "—")}</td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-514">
                              <button
                                className={ui.className("people-att-515", "btn sm")}
                                data-ppreg={"Amit Patil"}
                                type={"button"}
                                data-native-key="people-att-515"
                                onClick={(event) => ui.activate("people-att-515", event)}
                              >
                                {ui.text("people-att-516", "Regularise")}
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
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="people-att">
      <aside className={ui.className("people-att-1", "side")} data-native-key="people-att-1">
        {ui.text("people-att-2", "\n  ")}
        <div className={ui.className("people-att-3", "brand")} data-native-key="people-att-3">
          <img
            className={ui.className("people-att-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="people-att-4"
          />
        </div>
        {ui.text("people-att-5", "\n  ")}
        <nav
          className={ui.className("people-att-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="people-att-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="people-att-7"
            onClick={(event) => ui.activate("people-att-7", event)}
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
              data-native-key="people-att-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="people-att-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="people-att-10"></path>
            </svg>
            {ui.text("people-att-11", "Today")}
            <span className={ui.className("people-att-12", "nw")} data-native-key="people-att-12">
              {ui.text("people-att-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="people-att-14"
            onClick={(event) => ui.activate("people-att-14", event)}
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
              data-native-key="people-att-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="people-att-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="people-att-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="people-att-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="people-att-19"></rect>
            </svg>
            {ui.text("people-att-20", "Dashboard")}
            <span className={ui.className("people-att-21", "nw")} data-native-key="people-att-21">
              {ui.text("people-att-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="people-att-23"
            onClick={(event) => ui.activate("people-att-23", event)}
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
              data-native-key="people-att-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="people-att-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="people-att-26"></path>
            </svg>
            {ui.text("people-att-27", "Tasks")}
            <span
              className={ui.className("people-att-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="people-att-28"
              onClick={(event) => ui.activate("people-att-28", event)}
            >
              {ui.text("people-att-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="people-att-30"
            onClick={(event) => ui.activate("people-att-30", event)}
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
              data-native-key="people-att-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="people-att-32"></path>
            </svg>
            {ui.text("people-att-33", "Leads")}
            <span
              className={ui.className("people-att-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="people-att-34"
              onClick={(event) => ui.activate("people-att-34", event)}
            >
              {ui.text("people-att-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="people-att-36"
            onClick={(event) => ui.activate("people-att-36", event)}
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
              data-native-key="people-att-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="people-att-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="people-att-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="people-att-40"></circle>
            </svg>
            {ui.text("people-att-41", "Vendors")}
            <span
              className={ui.className("people-att-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="people-att-42"
              onClick={(event) => ui.activate("people-att-42", event)}
            >
              {ui.text("people-att-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="people-att-44"
            onClick={(event) => ui.activate("people-att-44", event)}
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
              data-native-key="people-att-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="people-att-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="people-att-47"></path>
            </svg>
            {ui.text("people-att-48", "Inventory")}
            <span className={ui.className("people-att-49", "nw")} data-native-key="people-att-49">
              {ui.text("people-att-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            className={ui.className("people-att-51", "on")}
            aria-current={"page"}
            title={"Opens the People tab"}
            data-native-key="people-att-51"
            onClick={(event) => ui.activate("people-att-51", event)}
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
              data-native-key="people-att-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="people-att-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="people-att-54"></path>
            </svg>
            {ui.text("people-att-55", "People")}
            <span className={ui.className("people-att-56", "nw")} data-native-key="people-att-56">
              {ui.text("people-att-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="people-att-58"
            onClick={(event) => ui.activate("people-att-58", event)}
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
              data-native-key="people-att-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="people-att-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="people-att-61"></path>
            </svg>
            {ui.text("people-att-62", "Leave")}
            <span className={ui.className("people-att-63", "nw")} data-native-key="people-att-63">
              {ui.text("people-att-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="people-att-65"
            onClick={(event) => ui.activate("people-att-65", event)}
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
              data-native-key="people-att-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="people-att-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="people-att-68"
              ></path>
            </svg>
            {ui.text("people-att-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="people-att-70"
            onClick={(event) => ui.activate("people-att-70", event)}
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
              data-native-key="people-att-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="people-att-72"
              ></path>
            </svg>
            {ui.text("people-att-73", "Announcements")}
            <span className={ui.className("people-att-74", "nw")} data-native-key="people-att-74">
              {ui.text("people-att-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="people-att-76"
            onClick={(event) => ui.activate("people-att-76", event)}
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
              data-native-key="people-att-77"
            >
              <path d={"M3 3v18h18"} data-native-key="people-att-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="people-att-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="people-att-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="people-att-81"></rect>
            </svg>
            {ui.text("people-att-82", "Reports")}
          </a>
          <h6 data-native-key="people-att-83">{ui.text("people-att-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="people-att-85"
            onClick={(event) => ui.activate("people-att-85", event)}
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
              data-native-key="people-att-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="people-att-87"
              ></path>
            </svg>
            {ui.text("people-att-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="people-att-89"
            onClick={(event) => ui.activate("people-att-89", event)}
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
              data-native-key="people-att-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="people-att-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="people-att-92"
              ></path>
            </svg>
            {ui.text("people-att-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="people-att-94"
            onClick={(event) => ui.activate("people-att-94", event)}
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
              data-native-key="people-att-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="people-att-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="people-att-97"></path>
            </svg>
            {ui.text("people-att-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="people-att-99"
            onClick={(event) => ui.activate("people-att-99", event)}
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
              data-native-key="people-att-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="people-att-101"
              ></path>
            </svg>
            {ui.text("people-att-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="people-att-103"
            onClick={(event) => ui.activate("people-att-103", event)}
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
              data-native-key="people-att-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="people-att-105"></path>
            </svg>
            {ui.text("people-att-106", "System activity")}
            <span className={ui.className("people-att-107", "nw")} data-native-key="people-att-107">
              {ui.text("people-att-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="people-att-109"
            onClick={(event) => ui.activate("people-att-109", event)}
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
              data-native-key="people-att-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="people-att-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="people-att-112"></path>
            </svg>
            {ui.text("people-att-113", "Reporting timings")}
            <span className={ui.className("people-att-114", "nw")} data-native-key="people-att-114">
              {ui.text("people-att-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="people-att-116"
            onClick={(event) => ui.activate("people-att-116", event)}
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
              data-native-key="people-att-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="people-att-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="people-att-119"
              ></path>
            </svg>
            {ui.text("people-att-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="people-att-121"
            onClick={(event) => ui.activate("people-att-121", event)}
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
              data-native-key="people-att-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="people-att-123"
              ></path>
            </svg>
            {ui.text("people-att-124", "Trash")}
            <span className={ui.className("people-att-125", "nw")} data-native-key="people-att-125">
              {ui.text("people-att-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("people-att-127", "\n  ")}
        <div
          className={ui.className("people-att-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="people-att-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("people-att-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="people-att-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="people-att-131">
            <div className={ui.className("people-att-132", "ws-name")} data-native-key="people-att-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("people-att-134", "ws-meta")} data-native-key="people-att-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("people-att-136", "\n")}
      </aside>
      {ui.text("people-att-137", "\n")}
      <div className={ui.className("people-att-138", "main")} data-native-key="people-att-138">
        {ui.text("people-att-139", "\n  ")}
        <header className={ui.className("people-att-140", "top")} data-native-key="people-att-140">
          {ui.text("people-att-141", "\n    ")}
          <div
            className={ui.className("people-att-142", "crumb")}
            id={"crumb"}
            data-native-key="people-att-142"
          >
            {ui.text("people-att-143", "Workspace › ")}
            <b data-native-key="people-att-144">{ui.text("people-att-145", "People")}</b>
          </div>
          {ui.text("people-att-146", "\n    ")}
          <div
            className={ui.className("people-att-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="people-att-147"
            onClick={(event) => ui.activate("people-att-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="people-att-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-att-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-att-150"></path>
            </svg>
            {ui.text("people-att-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("people-att-152", "\n    ")}
          {ui.text("people-att-153", "\n    ")}
          <div
            className={ui.className("people-att-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="people-att-154"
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
              data-native-key="people-att-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="people-att-156"
              ></path>
            </svg>
            <span
              className={ui.className("people-att-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="people-att-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="people-att-159">
              <b data-native-key="people-att-160">{ui.identity("name")}</b>
              <small data-native-key="people-att-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("people-att-164", "\n  ")}
        </header>
        {ui.text("people-att-165", "\n  ")}
        <div className={ui.className("people-att-166", "wrap")} id={"view"} data-native-key="people-att-166">
          <div className={ui.className("people-att-167", "v4pg")} data-native-key="people-att-167">
            <div className={ui.className("people-att-168", "hd")} data-native-key="people-att-168">
              <div data-native-key="people-att-169">
                <h1 data-native-key="people-att-170">
                  {ui.heading("people-att-171", "Pe")}
                  <em data-native-key="people-att-172">{ui.text("people-att-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-att-174", "sub")} data-native-key="people-att-174">
                  {ui.text(
                    "people-att-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-att-176", "r")} data-native-key="people-att-176">
                <button
                  className={ui.className("people-att-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-att-177"
                  onClick={(event) => ui.activate("people-att-177", event)}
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
                    data-native-key="people-att-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-att-179"></path>
                  </svg>
                  {ui.text("people-att-180", "Download")}
                </button>
                <button
                  className={ui.className("people-att-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-att-181"
                  onClick={(event) => ui.activate("people-att-181", event)}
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
                    data-native-key="people-att-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-att-183"></path>
                  </svg>
                  {ui.text("people-att-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-att-185", "v4kp6")} data-native-key="people-att-185">
              <a
                href={"#"}
                className={ui.className("people-att-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-att-186"
                onClick={(event) => ui.activate("people-att-186", event)}
              >
                <small data-native-key="people-att-187">{ui.text("people-att-188", "In office")}</small>
                <b className={ui.className("people-att-189", "")} data-native-key="people-att-189">
                  {ui.text("people-att-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-att-191"
                onClick={(event) => ui.activate("people-att-191", event)}
              >
                <small data-native-key="people-att-192">{ui.text("people-att-193", "In the field")}</small>
                <b className={ui.className("people-att-194", "")} data-native-key="people-att-194">
                  {ui.text("people-att-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-att-196"
                onClick={(event) => ui.activate("people-att-196", event)}
              >
                <small data-native-key="people-att-197">{ui.text("people-att-198", "Late today")}</small>
                <b className={ui.className("people-att-199", "a")} data-native-key="people-att-199">
                  {ui.text("people-att-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-att-201"
                onClick={(event) => ui.activate("people-att-201", event)}
              >
                <small data-native-key="people-att-202">{ui.text("people-att-203", "On leave")}</small>
                <b className={ui.className("people-att-204", "b")} data-native-key="people-att-204">
                  {ui.text("people-att-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-att-206"
                onClick={(event) => ui.activate("people-att-206", event)}
              >
                <small data-native-key="people-att-207">{ui.text("people-att-208", "Not checked in")}</small>
                <b className={ui.className("people-att-209", "r")} data-native-key="people-att-209">
                  {ui.text("people-att-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-att-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-att-211"
                onClick={(event) => ui.activate("people-att-211", event)}
              >
                <small data-native-key="people-att-212">{ui.text("people-att-213", "Leave requests")}</small>
                <b className={ui.className("people-att-214", "a")} data-native-key="people-att-214">
                  {ui.text("people-att-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-att-216", "snav")} data-native-key="people-att-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                data-native-key="people-att-217"
                onClick={(event) => ui.activate("people-att-217", event)}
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
                  data-native-key="people-att-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-att-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-att-220"
                  ></path>
                </svg>
                {ui.text("people-att-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                className={ui.className("people-att-222", "on")}
                data-native-key="people-att-222"
                onClick={(event) => ui.activate("people-att-222", event)}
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
                  data-native-key="people-att-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-att-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-att-225"></path>
                </svg>
                {ui.text("people-att-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                data-native-key="people-att-227"
                onClick={(event) => ui.activate("people-att-227", event)}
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
                  data-native-key="people-att-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-att-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-att-230"></path>
                </svg>
                {ui.text("people-att-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                data-native-key="people-att-232"
                onClick={(event) => ui.activate("people-att-232", event)}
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
                  data-native-key="people-att-233"
                >
                  <rect
                    x={"9"}
                    y={"2"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-att-234"
                  ></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-att-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-att-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-att-237"></path>
                </svg>
                {ui.text("people-att-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-att-239"
                onClick={(event) => ui.activate("people-att-239", event)}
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
                  data-native-key="people-att-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-att-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-att-242"
                  ></path>
                </svg>
                {ui.text("people-att-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-att-244">
              <div className={ui.className("people-att-245", "fbar v4fb")} data-native-key="people-att-245">
                <button
                  className={ui.className("people-att-246", "btn sm")}
                  id={"ppprev"}
                  aria-label={"Previous day"}
                  type={"button"}
                  data-native-key="people-att-246"
                  onClick={(event) => ui.activate("people-att-246", event)}
                >
                  {ui.text("people-att-247", "‹")}
                </button>
                <input
                  type={"date"}
                  className={ui.className("people-att-248", "inp")}
                  id={"ppday"}
                  max={"2026-12-03"}
                  min={"2026-01-01"}
                  data-native-key="people-att-248"
                  value={ui.value("people-att-248", "2026-12-03")}
                  onChange={(event) => ui.change("people-att-248", event.target.value, event)}
                />
                <button
                  className={ui.className("people-att-249", "btn sm")}
                  id={"ppnext"}
                  aria-label={"Next day"}
                  disabled={ui.disabled("people-att-249", true)}
                  type={"button"}
                  data-native-key="people-att-249"
                  onClick={(event) => ui.activate("people-att-249", event)}
                >
                  {ui.text("people-att-250", "›")}
                </button>
                <b style={{ marginLeft: "6px" }} data-native-key="people-att-251">
                  {ui.text("people-att-252", "Thu 03 Dec 2026")}
                </b>
                <span className={ui.className("people-att-253", "note")} data-native-key="people-att-253">
                  {ui.text("people-att-254", "as of 08:05 pm")}
                </span>
                <span
                  className={ui.className("people-att-255", "note")}
                  style={{ marginLeft: "auto" }}
                  data-native-key="people-att-255"
                >
                  {ui.text("people-att-256", "Present 8 · Late 2 · On leave 1 · Absent 1")}
                </span>
                <button
                  className={ui.className("people-att-257", "btn sm")}
                  id={"ppattcsv"}
                  type={"button"}
                  data-native-key="people-att-257"
                  onClick={(event) => ui.activate("people-att-257", event)}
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
                    data-native-key="people-att-258"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-att-259"></path>
                  </svg>
                  {ui.text("people-att-260", "Download")}
                </button>
              </div>
              <div className={ui.className("people-att-261", "tw")} data-native-key="people-att-261">
                <table
                  className={ui.className("people-att-262", "at v4tbl")}
                  data-native-key="people-att-262"
                >
                  <tbody data-native-key="people-att-263">
                    {ui.rows(
                      "people-att-263",
                      <>
                        <tr
                          data-native-key="people-att-264"
                          onClick={(event) => ui.activate("people-att-264", event)}
                        >
                          <th
                            data-native-key="people-att-265"
                            onClick={(event) => ui.activate("people-att-265", event)}
                          >
                            {ui.text("people-att-266", "Person")}
                          </th>
                          <th
                            data-native-key="people-att-267"
                            onClick={(event) => ui.activate("people-att-267", event)}
                          >
                            {ui.text("people-att-268", "Status")}
                          </th>
                          <th
                            data-native-key="people-att-269"
                            onClick={(event) => ui.activate("people-att-269", event)}
                          >
                            {ui.text("people-att-270", "Check-in")}
                          </th>
                          <th
                            data-native-key="people-att-271"
                            onClick={(event) => ui.activate("people-att-271", event)}
                          >
                            {ui.text("people-att-272", "Check-out")}
                          </th>
                          <th
                            data-native-key="people-att-273"
                            onClick={(event) => ui.activate("people-att-273", event)}
                          >
                            {ui.text("people-att-274", "Reporting · grace")}
                          </th>
                          <th
                            data-native-key="people-att-275"
                            onClick={(event) => ui.activate("people-att-275", event)}
                          >
                            {ui.text("people-att-276", "Where")}
                          </th>
                          <th
                            data-native-key="people-att-277"
                            onClick={(event) => ui.activate("people-att-277", event)}
                          ></th>
                        </tr>
                        {ui.visible("people-att-278") && (
                          <tr
                            className={ui.className("people-att-278", "v4row")}
                            data-ppp={"Rajender Reddy"}
                            data-native-key="people-att-278"
                            onClick={(event) => ui.activate("people-att-278", event)}
                          >
                            <td data-native-key="people-att-279">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-280"
                              >
                                <span
                                  className={ui.className("people-att-281", "avt")}
                                  title={"Rajender Reddy"}
                                  style={{
                                    background: "#F29D1B",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-281"
                                >
                                  {ui.text("people-att-282", "RR")}
                                </span>
                                <b data-native-key="people-att-283">
                                  {ui.text("people-att-284", "Rajender Reddy")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-285">
                              <span
                                className={ui.className("people-att-286", "v4att g")}
                                data-native-key="people-att-286"
                              >
                                {ui.text("people-att-287", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-288">{ui.text("people-att-289", "09:18 am")}</td>
                            <td data-native-key="people-att-290">
                              <small data-native-key="people-att-291">
                                {ui.text("people-att-292", "on duty")}
                              </small>
                            </td>
                            <td data-native-key="people-att-293">
                              {ui.text("people-att-294", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-295">
                              {ui.text("people-att-296", "Head office · LB Nagar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-297"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-298") && (
                          <tr
                            className={ui.className("people-att-298", "v4row")}
                            data-ppp={"Naveen Kumar S"}
                            data-native-key="people-att-298"
                            onClick={(event) => ui.activate("people-att-298", event)}
                          >
                            <td data-native-key="people-att-299">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-300"
                              >
                                <span
                                  className={ui.className("people-att-301", "avt")}
                                  title={"Naveen Kumar S"}
                                  style={{
                                    background: "#6B5BD6",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-301"
                                >
                                  {ui.text("people-att-302", "NK")}
                                </span>
                                <b data-native-key="people-att-303">
                                  {ui.text("people-att-304", "Naveen Kumar S")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-305">
                              <span
                                className={ui.className("people-att-306", "v4att b")}
                                data-native-key="people-att-306"
                              >
                                {ui.text("people-att-307", "On leave")}
                              </span>
                              <small data-native-key="people-att-308">
                                {ui.text("people-att-309", "Casual Leave")}
                              </small>
                            </td>
                            <td data-native-key="people-att-310">{ui.text("people-att-311", "—")}</td>
                            <td data-native-key="people-att-312">{ui.text("people-att-313", "—")}</td>
                            <td data-native-key="people-att-314">
                              {ui.text("people-att-315", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-316">{ui.text("people-att-317", "—")}</td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-318"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-319") && (
                          <tr
                            className={ui.className("people-att-319", "v4row")}
                            data-ppp={"Dhiraj"}
                            data-native-key="people-att-319"
                            onClick={(event) => ui.activate("people-att-319", event)}
                          >
                            <td data-native-key="people-att-320">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-321"
                              >
                                <span
                                  className={ui.className("people-att-322", "avt")}
                                  title={"Dhiraj"}
                                  style={{
                                    background: "#E0574F",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-322"
                                >
                                  {ui.text("people-att-323", "D")}
                                </span>
                                <b data-native-key="people-att-324">{ui.text("people-att-325", "Dhiraj")}</b>
                              </span>
                            </td>
                            <td data-native-key="people-att-326">
                              <span
                                className={ui.className("people-att-327", "v4att a")}
                                data-native-key="people-att-327"
                              >
                                {ui.text("people-att-328", "Late · 22 min")}
                              </span>
                            </td>
                            <td data-native-key="people-att-329">{ui.text("people-att-330", "09:52 am")}</td>
                            <td data-native-key="people-att-331">{ui.text("people-att-332", "07:10 pm")}</td>
                            <td data-native-key="people-att-333">
                              {ui.text("people-att-334", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-335">
                              {ui.text("people-att-336", "Head office · LB Nagar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-337">
                              <button
                                className={ui.className("people-att-338", "btn sm")}
                                data-ppreg={"Dhiraj"}
                                type={"button"}
                                data-native-key="people-att-338"
                                onClick={(event) => ui.activate("people-att-338", event)}
                              >
                                {ui.text("people-att-339", "Regularise")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-att-340") && (
                          <tr
                            className={ui.className("people-att-340", "v4row")}
                            data-ppp={"Priya"}
                            data-native-key="people-att-340"
                            onClick={(event) => ui.activate("people-att-340", event)}
                          >
                            <td data-native-key="people-att-341">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-342"
                              >
                                <span
                                  className={ui.className("people-att-343", "avt")}
                                  title={"Priya"}
                                  style={{
                                    background: "#2F5D8A",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-343"
                                >
                                  {ui.text("people-att-344", "P")}
                                </span>
                                <b data-native-key="people-att-345">{ui.text("people-att-346", "Priya")}</b>
                              </span>
                            </td>
                            <td data-native-key="people-att-347">
                              <span
                                className={ui.className("people-att-348", "v4att g")}
                                data-native-key="people-att-348"
                              >
                                {ui.text("people-att-349", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-350">{ui.text("people-att-351", "09:30 am")}</td>
                            <td data-native-key="people-att-352">{ui.text("people-att-353", "07:30 pm")}</td>
                            <td data-native-key="people-att-354">
                              {ui.text("people-att-355", "10:00 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-356">
                              {ui.text("people-att-357", "Head office · LB Nagar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-358"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-359") && (
                          <tr
                            className={ui.className("people-att-359", "v4row")}
                            data-ppp={"Sneha Verma"}
                            data-native-key="people-att-359"
                            onClick={(event) => ui.activate("people-att-359", event)}
                          >
                            <td data-native-key="people-att-360">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-361"
                              >
                                <span
                                  className={ui.className("people-att-362", "avt")}
                                  title={"Sneha Verma"}
                                  style={{
                                    background: "#3B82F6",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-362"
                                >
                                  {ui.text("people-att-363", "SV")}
                                </span>
                                <b data-native-key="people-att-364">
                                  {ui.text("people-att-365", "Sneha Verma")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-366">
                              <span
                                className={ui.className("people-att-367", "v4att g")}
                                data-native-key="people-att-367"
                              >
                                {ui.text("people-att-368", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-369">{ui.text("people-att-370", "09:05 am")}</td>
                            <td data-native-key="people-att-371">
                              {ui.text("people-att-372", "05:40 pm")}
                              <small style={{ color: "var(--red)" }} data-native-key="people-att-373">
                                {ui.text("people-att-374", "20 min early")}
                              </small>
                            </td>
                            <td data-native-key="people-att-375">
                              {ui.text("people-att-376", "09:00 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-377">
                              {ui.text("people-att-378", "Field · Hyderabad")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-379"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-380") && (
                          <tr
                            className={ui.className("people-att-380", "v4row")}
                            data-ppp={"Akshay"}
                            data-native-key="people-att-380"
                            onClick={(event) => ui.activate("people-att-380", event)}
                          >
                            <td data-native-key="people-att-381">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-382"
                              >
                                <span
                                  className={ui.className("people-att-383", "avt")}
                                  title={"Akshay"}
                                  style={{
                                    background: "#A855F7",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-383"
                                >
                                  {ui.text("people-att-384", "A")}
                                </span>
                                <b data-native-key="people-att-385">{ui.text("people-att-386", "Akshay")}</b>
                              </span>
                            </td>
                            <td data-native-key="people-att-387">
                              <span
                                className={ui.className("people-att-388", "v4att g")}
                                data-native-key="people-att-388"
                              >
                                {ui.text("people-att-389", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-390">{ui.text("people-att-391", "08:56 am")}</td>
                            <td data-native-key="people-att-392">{ui.text("people-att-393", "06:12 pm")}</td>
                            <td data-native-key="people-att-394">
                              {ui.text("people-att-395", "09:00 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-396">
                              {ui.text("people-att-397", "Field · Hyderabad")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-398"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-399") && (
                          <tr
                            className={ui.className("people-att-399", "v4row")}
                            data-ppp={"Ravi Kumar"}
                            data-native-key="people-att-399"
                            onClick={(event) => ui.activate("people-att-399", event)}
                          >
                            <td data-native-key="people-att-400">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-401"
                              >
                                <span
                                  className={ui.className("people-att-402", "avt")}
                                  title={"Ravi Kumar"}
                                  style={{
                                    background: "#0F766E",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-402"
                                >
                                  {ui.text("people-att-403", "RK")}
                                </span>
                                <b data-native-key="people-att-404">
                                  {ui.text("people-att-405", "Ravi Kumar")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-406">
                              <span
                                className={ui.className("people-att-407", "v4att a")}
                                data-native-key="people-att-407"
                              >
                                {ui.text("people-att-408", "Late · 17 min")}
                              </span>
                            </td>
                            <td data-native-key="people-att-409">{ui.text("people-att-410", "08:47 am")}</td>
                            <td data-native-key="people-att-411">{ui.text("people-att-412", "05:35 pm")}</td>
                            <td data-native-key="people-att-413">
                              {ui.text("people-att-414", "08:30 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-415">
                              {ui.text("people-att-416", "Field · Hyderabad")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-417">
                              <button
                                className={ui.className("people-att-418", "btn sm")}
                                data-ppreg={"Ravi Kumar"}
                                type={"button"}
                                data-native-key="people-att-418"
                                onClick={(event) => ui.activate("people-att-418", event)}
                              >
                                {ui.text("people-att-419", "Regularise")}
                              </button>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-att-420") && (
                          <tr
                            className={ui.className("people-att-420", "v4row")}
                            data-ppp={"Anil"}
                            data-native-key="people-att-420"
                            onClick={(event) => ui.activate("people-att-420", event)}
                          >
                            <td data-native-key="people-att-421">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-422"
                              >
                                <span
                                  className={ui.className("people-att-423", "avt")}
                                  title={"Anil"}
                                  style={{
                                    background: "#C2410C",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-423"
                                >
                                  {ui.text("people-att-424", "A")}
                                </span>
                                <b data-native-key="people-att-425">{ui.text("people-att-426", "Anil")}</b>
                              </span>
                            </td>
                            <td data-native-key="people-att-427">
                              <span
                                className={ui.className("people-att-428", "v4att g")}
                                data-native-key="people-att-428"
                              >
                                {ui.text("people-att-429", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-430">{ui.text("people-att-431", "07:55 am")}</td>
                            <td data-native-key="people-att-432">{ui.text("people-att-433", "05:05 pm")}</td>
                            <td data-native-key="people-att-434">
                              {ui.text("people-att-435", "08:00 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-436">
                              {ui.text("people-att-437", "Field · Sangareddy")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-438"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-439") && (
                          <tr
                            className={ui.className("people-att-439", "v4row")}
                            data-ppp={"Swapnil Rawal"}
                            data-native-key="people-att-439"
                            onClick={(event) => ui.activate("people-att-439", event)}
                          >
                            <td data-native-key="people-att-440">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-441"
                              >
                                <span
                                  className={ui.className("people-att-442", "avt")}
                                  title={"Swapnil Rawal"}
                                  style={{
                                    background: "#2563EB",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-442"
                                >
                                  {ui.text("people-att-443", "SR")}
                                </span>
                                <b data-native-key="people-att-444">
                                  {ui.text("people-att-445", "Swapnil Rawal")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-446">
                              <span
                                className={ui.className("people-att-447", "v4att g")}
                                data-native-key="people-att-447"
                              >
                                {ui.text("people-att-448", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-449">{ui.text("people-att-450", "08:52 am")}</td>
                            <td data-native-key="people-att-451">{ui.text("people-att-452", "06:35 pm")}</td>
                            <td data-native-key="people-att-453">
                              {ui.text("people-att-454", "10:00 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-455">
                              {ui.text("people-att-456", "Head office · LB Nagar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-457"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-458") && (
                          <tr
                            className={ui.className("people-att-458", "v4row")}
                            data-ppp={"Ravi Teja"}
                            data-native-key="people-att-458"
                            onClick={(event) => ui.activate("people-att-458", event)}
                          >
                            <td data-native-key="people-att-459">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-460"
                              >
                                <span
                                  className={ui.className("people-att-461", "avt")}
                                  title={"Ravi Teja"}
                                  style={{
                                    background: "#B45309",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-461"
                                >
                                  {ui.text("people-att-462", "RT")}
                                </span>
                                <b data-native-key="people-att-463">
                                  {ui.text("people-att-464", "Ravi Teja")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-465">
                              <span
                                className={ui.className("people-att-466", "v4att g")}
                                data-native-key="people-att-466"
                              >
                                {ui.text("people-att-467", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-468">{ui.text("people-att-469", "09:22 am")}</td>
                            <td data-native-key="people-att-470">{ui.text("people-att-471", "06:40 pm")}</td>
                            <td data-native-key="people-att-472">
                              {ui.text("people-att-473", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-474">
                              {ui.text("people-att-475", "Field · Bengaluru")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-476"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-477") && (
                          <tr
                            className={ui.className("people-att-477", "v4row")}
                            data-ppp={"Bijay Nayak"}
                            data-native-key="people-att-477"
                            onClick={(event) => ui.activate("people-att-477", event)}
                          >
                            <td data-native-key="people-att-478">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-479"
                              >
                                <span
                                  className={ui.className("people-att-480", "avt")}
                                  title={"Bijay Nayak"}
                                  style={{
                                    background: "#0E7490",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-480"
                                >
                                  {ui.text("people-att-481", "BN")}
                                </span>
                                <b data-native-key="people-att-482">
                                  {ui.text("people-att-483", "Bijay Nayak")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-484">
                              <span
                                className={ui.className("people-att-485", "v4att g")}
                                data-native-key="people-att-485"
                              >
                                {ui.text("people-att-486", "Present")}
                              </span>
                            </td>
                            <td data-native-key="people-att-487">{ui.text("people-att-488", "08:58 am")}</td>
                            <td data-native-key="people-att-489">{ui.text("people-att-490", "06:05 pm")}</td>
                            <td data-native-key="people-att-491">
                              {ui.text("people-att-492", "09:00 am · 10 min")}
                            </td>
                            <td data-native-key="people-att-493">
                              {ui.text("people-att-494", "Field · Bhubaneswar")}
                            </td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-495"></td>
                          </tr>
                        )}
                        {ui.visible("people-att-496") && (
                          <tr
                            className={ui.className("people-att-496", "v4row")}
                            data-ppp={"Amit Patil"}
                            data-native-key="people-att-496"
                            onClick={(event) => ui.activate("people-att-496", event)}
                          >
                            <td data-native-key="people-att-497">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-att-498"
                              >
                                <span
                                  className={ui.className("people-att-499", "avt")}
                                  title={"Amit Patil"}
                                  style={{
                                    background: "#9D174D",
                                    width: "26px",
                                    height: "26px",
                                    fontSize: "10px",
                                  }}
                                  data-native-key="people-att-499"
                                >
                                  {ui.text("people-att-500", "AP")}
                                </span>
                                <b data-native-key="people-att-501">
                                  {ui.text("people-att-502", "Amit Patil")}
                                </b>
                              </span>
                            </td>
                            <td data-native-key="people-att-503">
                              <span
                                className={ui.className("people-att-504", "v4att r")}
                                data-native-key="people-att-504"
                              >
                                {ui.text("people-att-505", "Absent")}
                              </span>
                            </td>
                            <td data-native-key="people-att-506">{ui.text("people-att-507", "—")}</td>
                            <td data-native-key="people-att-508">{ui.text("people-att-509", "—")}</td>
                            <td data-native-key="people-att-510">
                              {ui.text("people-att-511", "09:30 am · 15 min")}
                            </td>
                            <td data-native-key="people-att-512">{ui.text("people-att-513", "—")}</td>
                            <td style={{ textAlign: "right" }} data-native-key="people-att-514">
                              <button
                                className={ui.className("people-att-515", "btn sm")}
                                data-ppreg={"Amit Patil"}
                                type={"button"}
                                data-native-key="people-att-515"
                                onClick={(event) => ui.activate("people-att-515", event)}
                              >
                                {ui.text("people-att-516", "Regularise")}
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
          </div>
        </div>
        {ui.text("people-att-517", "\n")}
      </div>
      {ui.text("people-att-518", "\n")}
      <div
        className={ui.className("people-att-519", "toast")}
        id={"toast"}
        data-native-key="people-att-519"
      ></div>
      {ui.text("people-att-520", "\n\n\n\n")}
    </div>
  );
}

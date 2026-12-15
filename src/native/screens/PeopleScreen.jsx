// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleScreen({ ui, shell = false }) {
  if (shell) return (
<div className={ui.className("people-166", "wrap")} id={"view"} data-native-key="people-166">
          <div className={ui.className("people-167", "v4pg")} data-native-key="people-167">
            <div className={ui.className("people-168", "hd")} data-native-key="people-168">
              <div data-native-key="people-169">
                <h1 data-native-key="people-170">
                  {ui.heading("people-171", "Pe")}
                  <em data-native-key="people-172">{ui.text("people-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-174", "sub")} data-native-key="people-174">
                  {ui.text(
                    "people-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-176", "r")} data-native-key="people-176">
                <button
                  className={ui.className("people-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-177"
                  onClick={(event) => ui.activate("people-177", event)}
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
                    data-native-key="people-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-179"></path>
                  </svg>
                  {ui.text("people-180", "Download")}
                </button>
                <button
                  className={ui.className("people-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-181"
                  onClick={(event) => ui.activate("people-181", event)}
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
                    data-native-key="people-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-183"></path>
                  </svg>
                  {ui.text("people-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-185", "v4kp6")} data-native-key="people-185">
              <a
                href={"#"}
                className={ui.className("people-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-186"
                onClick={(event) => ui.activate("people-186", event)}
              >
                <small data-native-key="people-187">{ui.text("people-188", "In office")}</small>
                <b className={ui.className("people-189", "")} data-native-key="people-189">
                  {ui.text("people-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-191"
                onClick={(event) => ui.activate("people-191", event)}
              >
                <small data-native-key="people-192">{ui.text("people-193", "In the field")}</small>
                <b className={ui.className("people-194", "")} data-native-key="people-194">
                  {ui.text("people-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-196"
                onClick={(event) => ui.activate("people-196", event)}
              >
                <small data-native-key="people-197">{ui.text("people-198", "Late today")}</small>
                <b className={ui.className("people-199", "a")} data-native-key="people-199">
                  {ui.text("people-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-201"
                onClick={(event) => ui.activate("people-201", event)}
              >
                <small data-native-key="people-202">{ui.text("people-203", "On leave")}</small>
                <b className={ui.className("people-204", "b")} data-native-key="people-204">
                  {ui.text("people-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-206"
                onClick={(event) => ui.activate("people-206", event)}
              >
                <small data-native-key="people-207">{ui.text("people-208", "Not checked in")}</small>
                <b className={ui.className("people-209", "r")} data-native-key="people-209">
                  {ui.text("people-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-211"
                onClick={(event) => ui.activate("people-211", event)}
              >
                <small data-native-key="people-212">{ui.text("people-213", "Leave requests")}</small>
                <b className={ui.className("people-214", "a")} data-native-key="people-214">
                  {ui.text("people-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-216", "snav")} data-native-key="people-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                className={ui.className("people-217", "on")}
                data-native-key="people-217"
                onClick={(event) => ui.activate("people-217", event)}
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
                  data-native-key="people-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-220"
                  ></path>
                </svg>
                {ui.text("people-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                data-native-key="people-222"
                onClick={(event) => ui.activate("people-222", event)}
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
                  data-native-key="people-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-225"></path>
                </svg>
                {ui.text("people-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                data-native-key="people-227"
                onClick={(event) => ui.activate("people-227", event)}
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
                  data-native-key="people-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-230"></path>
                </svg>
                {ui.text("people-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                data-native-key="people-232"
                onClick={(event) => ui.activate("people-232", event)}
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
                  data-native-key="people-233"
                >
                  <rect x={"9"} y={"2"} width={"6"} height={"5"} rx={"1"} data-native-key="people-234"></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-237"></path>
                </svg>
                {ui.text("people-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-239"
                onClick={(event) => ui.activate("people-239", event)}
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
                  data-native-key="people-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-242"
                  ></path>
                </svg>
                {ui.text("people-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-244">
              <div className={ui.className("people-245", "fbar v4fb")} data-native-key="people-245">
                <label
                  className={ui.className("people-246", "pill")}
                  style={{ padding: "6px 12px" }}
                  data-native-key="people-246"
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
                    data-native-key="people-247"
                  >
                    <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-248"></circle>
                    <path d={"m20 20-3.5-3.5"} data-native-key="people-249"></path>
                  </svg>
                  <input
                    id={"ppq"}
                    placeholder={"Name, title or city"}
                    data-native-key="people-250"
                    value={ui.value("people-250", "")}
                    onChange={(event) => ui.change("people-250", event.target.value, event)}
                  />
                </label>
                <button
                  className={ui.className("people-251", "chip on")}
                  data-pprole={"All"}
                  type={"button"}
                  data-native-key="people-251"
                  onClick={(event) => ui.activate("people-251", event)}
                >
                  {ui.text("people-252", "Everyone")}
                </button>
                <button
                  className={ui.className("people-253", "chip")}
                  data-pprole={"Admin"}
                  type={"button"}
                  data-native-key="people-253"
                  onClick={(event) => ui.activate("people-253", event)}
                >
                  {ui.text("people-254", "Admins")}
                </button>
                <button
                  className={ui.className("people-255", "chip")}
                  data-pprole={"Manager"}
                  type={"button"}
                  data-native-key="people-255"
                  onClick={(event) => ui.activate("people-255", event)}
                >
                  {ui.text("people-256", "Managers")}
                </button>
                <button
                  className={ui.className("people-257", "chip")}
                  data-pprole={"Member"}
                  type={"button"}
                  data-native-key="people-257"
                  onClick={(event) => ui.activate("people-257", event)}
                >
                  {ui.text("people-258", "Members")}
                </button>
                <select
                  className={ui.className("people-259", "sel")}
                  id={"ppoff"}
                  data-native-key="people-259"
                  value={ui.value("people-259", "All")}
                  onChange={(event) => ui.change("people-259", event.target.value, event)}
                >
                  <option data-native-key="people-260">{ui.text("people-261", "All offices")}</option>
                  <option data-native-key="people-262">
                    {ui.text("people-263", "Head office · LB Nagar")}
                  </option>
                  <option data-native-key="people-264">{ui.text("people-265", "Jeedimetla branch")}</option>
                  <option data-native-key="people-266">
                    {ui.text("people-267", "Pashamylaram Site Office")}
                  </option>
                </select>
                <span
                  className={ui.className("people-268", "seg")}
                  style={{ marginLeft: "auto" }}
                  data-native-key="people-268"
                >
                  <button
                    data-ppview={"table"}
                    className={ui.className("people-269", "on")}
                    type={"button"}
                    data-native-key="people-269"
                    onClick={(event) => ui.activate("people-269", event)}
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
                      data-native-key="people-270"
                    >
                      <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="people-271"></path>
                    </svg>
                    {ui.text("people-272", " Table")}
                  </button>
                  <button
                    data-ppview={"cards"}
                    type={"button"}
                    data-native-key="people-273"
                    onClick={(event) => ui.activate("people-273", event)}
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
                      data-native-key="people-274"
                    >
                      <rect
                        x={"4"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-275"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-276"
                      ></rect>
                      <rect
                        x={"4"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-277"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-278"
                      ></rect>
                    </svg>
                    {ui.text("people-279", " Cards")}
                  </button>
                </span>
              </div>
              <div className={ui.className("people-280", "tw")} data-native-key="people-280">
                <table className={ui.className("people-281", "at v4tbl")} data-native-key="people-281">
                  <tbody data-native-key="people-282">
                    {ui.rows(
                      "people-282",
                      <>
                        <tr
                          data-native-key="people-283"
                          onClick={(event) => ui.activate("people-283", event)}
                        >
                          <th
                            data-native-key="people-284"
                            onClick={(event) => ui.activate("people-284", event)}
                          >
                            {ui.text("people-285", "Person")}
                          </th>
                          <th
                            data-native-key="people-286"
                            onClick={(event) => ui.activate("people-286", event)}
                          >
                            {ui.text("people-287", "Role")}
                          </th>
                          <th
                            data-native-key="people-288"
                            onClick={(event) => ui.activate("people-288", event)}
                          >
                            {ui.text("people-289", "Office · base")}
                          </th>
                          <th
                            data-native-key="people-290"
                            onClick={(event) => ui.activate("people-290", event)}
                          >
                            {ui.text("people-291", "Reports to")}
                          </th>
                          <th
                            data-native-key="people-292"
                            onClick={(event) => ui.activate("people-292", event)}
                          >
                            {ui.text("people-293", "Today")}
                          </th>
                          <th
                            data-native-key="people-294"
                            onClick={(event) => ui.activate("people-294", event)}
                          >
                            {ui.text("people-295", "Contact")}
                          </th>
                        </tr>
                        {ui.visible("people-296") && (
                          <tr
                            className={ui.className("people-296", "v4row")}
                            data-ppp={"Rajender Reddy"}
                            data-native-key="people-296"
                            onClick={(event) => ui.activate("people-296", event)}
                          >
                            <td data-native-key="people-297">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-298"
                              >
                                <span
                                  className={ui.className("people-299", "avt")}
                                  title={"Rajender Reddy"}
                                  style={{
                                    background: "#F29D1B",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-299"
                                >
                                  {ui.text("people-300", "RR")}
                                </span>
                                <span data-native-key="people-301">
                                  <b data-native-key="people-302">
                                    {ui.text("people-303", "Rajender Reddy")}
                                  </b>
                                  <small data-native-key="people-304">
                                    {ui.text("people-305", "Founder & Managing Director")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-306">
                              <span
                                className={ui.className("people-307", "role Admin")}
                                data-native-key="people-307"
                              >
                                {ui.text("people-308", "Admin")}
                              </span>
                            </td>
                            <td data-native-key="people-309">
                              {ui.text("people-310", "Head office · LB Nagar")}
                              <small data-native-key="people-311">
                                {ui.text("people-312", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-313">{ui.text("people-314", "—")}</td>
                            <td data-native-key="people-315">
                              <span
                                className={ui.className("people-316", "v4att g")}
                                data-native-key="people-316"
                              >
                                {ui.text("people-317", "Present")}
                              </span>
                              <small data-native-key="people-318">
                                {ui.text("people-319", "in 09:18 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-320", "v4ct")} data-native-key="people-320">
                              <a
                                href={"tel:+919000010001"}
                                title={"Call Rajender Reddy"}
                                data-native-key="people-321"
                                onClick={(event) => ui.activate("people-321", event)}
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
                                  data-native-key="people-322"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-323"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010001"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Rajender Reddy"}
                                data-native-key="people-324"
                                onClick={(event) => ui.activate("people-324", event)}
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
                                  data-native-key="people-325"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-326"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-327"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:rajender@clearenergy.ai"}
                                title={"Email Rajender Reddy"}
                                data-native-key="people-328"
                                onClick={(event) => ui.activate("people-328", event)}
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
                                  data-native-key="people-329"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-330"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-331"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-332") && (
                          <tr
                            className={ui.className("people-332", "v4row")}
                            data-ppp={"Naveen Kumar S"}
                            data-native-key="people-332"
                            onClick={(event) => ui.activate("people-332", event)}
                          >
                            <td data-native-key="people-333">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-334"
                              >
                                <span
                                  className={ui.className("people-335", "avt")}
                                  title={"Naveen Kumar S"}
                                  style={{
                                    background: "#6B5BD6",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-335"
                                >
                                  {ui.text("people-336", "NK")}
                                </span>
                                <span data-native-key="people-337">
                                  <b data-native-key="people-338">
                                    {ui.text("people-339", "Naveen Kumar S")}
                                  </b>
                                  <small data-native-key="people-340">
                                    {ui.text("people-341", "Head of Operations")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-342">
                              <span
                                className={ui.className("people-343", "role Admin")}
                                data-native-key="people-343"
                              >
                                {ui.text("people-344", "Admin")}
                              </span>
                            </td>
                            <td data-native-key="people-345">
                              {ui.text("people-346", "Head office · LB Nagar")}
                              <small data-native-key="people-347">
                                {ui.text("people-348", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-349">{ui.text("people-350", "—")}</td>
                            <td data-native-key="people-351">
                              <span
                                className={ui.className("people-352", "v4att b")}
                                data-native-key="people-352"
                              >
                                {ui.text("people-353", "On leave")}
                              </span>
                            </td>
                            <td className={ui.className("people-354", "v4ct")} data-native-key="people-354">
                              <a
                                href={"tel:+919000010002"}
                                title={"Call Naveen Kumar S"}
                                data-native-key="people-355"
                                onClick={(event) => ui.activate("people-355", event)}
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
                                  data-native-key="people-356"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-357"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010002"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Naveen Kumar S"}
                                data-native-key="people-358"
                                onClick={(event) => ui.activate("people-358", event)}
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
                                  data-native-key="people-359"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-360"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-361"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:naveen@clearenergy.ai"}
                                title={"Email Naveen Kumar S"}
                                data-native-key="people-362"
                                onClick={(event) => ui.activate("people-362", event)}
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
                                  data-native-key="people-363"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-364"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-365"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-366") && (
                          <tr
                            className={ui.className("people-366", "v4row")}
                            data-ppp={"Dhiraj"}
                            data-native-key="people-366"
                            onClick={(event) => ui.activate("people-366", event)}
                          >
                            <td data-native-key="people-367">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-368"
                              >
                                <span
                                  className={ui.className("people-369", "avt")}
                                  title={"Dhiraj"}
                                  style={{
                                    background: "#E0574F",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-369"
                                >
                                  {ui.text("people-370", "D")}
                                </span>
                                <span data-native-key="people-371">
                                  <b data-native-key="people-372">{ui.text("people-373", "Dhiraj")}</b>
                                  <small data-native-key="people-374">
                                    {ui.text("people-375", "Sales Manager · Industrial")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-376">
                              <span
                                className={ui.className("people-377", "role Manager")}
                                data-native-key="people-377"
                              >
                                {ui.text("people-378", "Manager")}
                              </span>
                            </td>
                            <td data-native-key="people-379">
                              {ui.text("people-380", "Head office · LB Nagar")}
                              <small data-native-key="people-381">
                                {ui.text("people-382", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-383">{ui.text("people-384", "Rajender Reddy")}</td>
                            <td data-native-key="people-385">
                              <span
                                className={ui.className("people-386", "v4att a")}
                                data-native-key="people-386"
                              >
                                {ui.text("people-387", "Late · 22 min")}
                              </span>
                              <small data-native-key="people-388">
                                {ui.text("people-389", "in 09:52 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-390", "v4ct")} data-native-key="people-390">
                              <a
                                href={"tel:+919000010003"}
                                title={"Call Dhiraj"}
                                data-native-key="people-391"
                                onClick={(event) => ui.activate("people-391", event)}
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
                                  data-native-key="people-392"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-393"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010003"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Dhiraj"}
                                data-native-key="people-394"
                                onClick={(event) => ui.activate("people-394", event)}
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
                                  data-native-key="people-395"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-396"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-397"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:dhiraj@clearenergy.ai"}
                                title={"Email Dhiraj"}
                                data-native-key="people-398"
                                onClick={(event) => ui.activate("people-398", event)}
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
                                  data-native-key="people-399"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-400"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-401"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-402") && (
                          <tr
                            className={ui.className("people-402", "v4row")}
                            data-ppp={"Priya"}
                            data-native-key="people-402"
                            onClick={(event) => ui.activate("people-402", event)}
                          >
                            <td data-native-key="people-403">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-404"
                              >
                                <span
                                  className={ui.className("people-405", "avt")}
                                  title={"Priya"}
                                  style={{
                                    background: "#2F5D8A",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-405"
                                >
                                  {ui.text("people-406", "P")}
                                </span>
                                <span data-native-key="people-407">
                                  <b data-native-key="people-408">{ui.text("people-409", "Priya")}</b>
                                  <small data-native-key="people-410">
                                    {ui.text("people-411", "Sales Manager · Commercial")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-412">
                              <span
                                className={ui.className("people-413", "role Manager")}
                                data-native-key="people-413"
                              >
                                {ui.text("people-414", "Manager")}
                              </span>
                            </td>
                            <td data-native-key="people-415">
                              {ui.text("people-416", "Head office · LB Nagar")}
                              <small data-native-key="people-417">
                                {ui.text("people-418", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-419">{ui.text("people-420", "Rajender Reddy")}</td>
                            <td data-native-key="people-421">
                              <span
                                className={ui.className("people-422", "v4att g")}
                                data-native-key="people-422"
                              >
                                {ui.text("people-423", "Present")}
                              </span>
                              <small data-native-key="people-424">
                                {ui.text("people-425", "in 09:30 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-426", "v4ct")} data-native-key="people-426">
                              <a
                                href={"tel:+919000010004"}
                                title={"Call Priya"}
                                data-native-key="people-427"
                                onClick={(event) => ui.activate("people-427", event)}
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
                                  data-native-key="people-428"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-429"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010004"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Priya"}
                                data-native-key="people-430"
                                onClick={(event) => ui.activate("people-430", event)}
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
                                  data-native-key="people-431"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-432"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-433"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:priya@clearenergy.ai"}
                                title={"Email Priya"}
                                data-native-key="people-434"
                                onClick={(event) => ui.activate("people-434", event)}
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
                                  data-native-key="people-435"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-436"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-437"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-438") && (
                          <tr
                            className={ui.className("people-438", "v4row")}
                            data-ppp={"Sneha Verma"}
                            data-native-key="people-438"
                            onClick={(event) => ui.activate("people-438", event)}
                          >
                            <td data-native-key="people-439">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-440"
                              >
                                <span
                                  className={ui.className("people-441", "avt")}
                                  title={"Sneha Verma"}
                                  style={{
                                    background: "#3B82F6",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-441"
                                >
                                  {ui.text("people-442", "SV")}
                                </span>
                                <span data-native-key="people-443">
                                  <b data-native-key="people-444">{ui.text("people-445", "Sneha Verma")}</b>
                                  <small data-native-key="people-446">
                                    {ui.text("people-447", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-448">
                              <span
                                className={ui.className("people-449", "role Member")}
                                data-native-key="people-449"
                              >
                                {ui.text("people-450", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-451">
                              {ui.text("people-452", "Head office · LB Nagar")}
                              <small data-native-key="people-453">
                                {ui.text("people-454", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-455">{ui.text("people-456", "Priya")}</td>
                            <td data-native-key="people-457">
                              <span
                                className={ui.className("people-458", "v4att g")}
                                data-native-key="people-458"
                              >
                                {ui.text("people-459", "Present")}
                              </span>
                              <small data-native-key="people-460">
                                {ui.text("people-461", "in 09:05 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-462", "v4ct")} data-native-key="people-462">
                              <a
                                href={"tel:+919000010005"}
                                title={"Call Sneha Verma"}
                                data-native-key="people-463"
                                onClick={(event) => ui.activate("people-463", event)}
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
                                  data-native-key="people-464"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-465"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010005"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Sneha Verma"}
                                data-native-key="people-466"
                                onClick={(event) => ui.activate("people-466", event)}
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
                                  data-native-key="people-467"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-468"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-469"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:sneha.verma@clearenergy.ai"}
                                title={"Email Sneha Verma"}
                                data-native-key="people-470"
                                onClick={(event) => ui.activate("people-470", event)}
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
                                  data-native-key="people-471"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-472"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-473"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-474") && (
                          <tr
                            className={ui.className("people-474", "v4row")}
                            data-ppp={"Akshay"}
                            data-native-key="people-474"
                            onClick={(event) => ui.activate("people-474", event)}
                          >
                            <td data-native-key="people-475">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-476"
                              >
                                <span
                                  className={ui.className("people-477", "avt")}
                                  title={"Akshay"}
                                  style={{
                                    background: "#A855F7",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-477"
                                >
                                  {ui.text("people-478", "A")}
                                </span>
                                <span data-native-key="people-479">
                                  <b data-native-key="people-480">{ui.text("people-481", "Akshay")}</b>
                                  <small data-native-key="people-482">
                                    {ui.text("people-483", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-484">
                              <span
                                className={ui.className("people-485", "role Member")}
                                data-native-key="people-485"
                              >
                                {ui.text("people-486", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-487">
                              {ui.text("people-488", "Jeedimetla branch")}
                              <small data-native-key="people-489">
                                {ui.text("people-490", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-491">{ui.text("people-492", "Dhiraj")}</td>
                            <td data-native-key="people-493">
                              <span
                                className={ui.className("people-494", "v4att g")}
                                data-native-key="people-494"
                              >
                                {ui.text("people-495", "Present")}
                              </span>
                              <small data-native-key="people-496">
                                {ui.text("people-497", "in 08:56 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-498", "v4ct")} data-native-key="people-498">
                              <a
                                href={"tel:+919000010006"}
                                title={"Call Akshay"}
                                data-native-key="people-499"
                                onClick={(event) => ui.activate("people-499", event)}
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
                                  data-native-key="people-500"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-501"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010006"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Akshay"}
                                data-native-key="people-502"
                                onClick={(event) => ui.activate("people-502", event)}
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
                                  data-native-key="people-503"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-504"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-505"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:akshay@clearenergy.ai"}
                                title={"Email Akshay"}
                                data-native-key="people-506"
                                onClick={(event) => ui.activate("people-506", event)}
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
                                  data-native-key="people-507"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-508"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-509"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-510") && (
                          <tr
                            className={ui.className("people-510", "v4row")}
                            data-ppp={"Ravi Kumar"}
                            data-native-key="people-510"
                            onClick={(event) => ui.activate("people-510", event)}
                          >
                            <td data-native-key="people-511">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-512"
                              >
                                <span
                                  className={ui.className("people-513", "avt")}
                                  title={"Ravi Kumar"}
                                  style={{
                                    background: "#0F766E",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-513"
                                >
                                  {ui.text("people-514", "RK")}
                                </span>
                                <span data-native-key="people-515">
                                  <b data-native-key="people-516">{ui.text("people-517", "Ravi Kumar")}</b>
                                  <small data-native-key="people-518">
                                    {ui.text("people-519", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-520">
                              <span
                                className={ui.className("people-521", "role Member")}
                                data-native-key="people-521"
                              >
                                {ui.text("people-522", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-523">
                              {ui.text("people-524", "Jeedimetla branch")}
                              <small data-native-key="people-525">
                                {ui.text("people-526", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-527">{ui.text("people-528", "Dhiraj")}</td>
                            <td data-native-key="people-529">
                              <span
                                className={ui.className("people-530", "v4att a")}
                                data-native-key="people-530"
                              >
                                {ui.text("people-531", "Late · 17 min")}
                              </span>
                              <small data-native-key="people-532">
                                {ui.text("people-533", "in 08:47 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-534", "v4ct")} data-native-key="people-534">
                              <a
                                href={"tel:+919000010007"}
                                title={"Call Ravi Kumar"}
                                data-native-key="people-535"
                                onClick={(event) => ui.activate("people-535", event)}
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
                                  data-native-key="people-536"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-537"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010007"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Ravi Kumar"}
                                data-native-key="people-538"
                                onClick={(event) => ui.activate("people-538", event)}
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
                                  data-native-key="people-539"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-540"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-541"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:ravi.kumar@clearenergy.ai"}
                                title={"Email Ravi Kumar"}
                                data-native-key="people-542"
                                onClick={(event) => ui.activate("people-542", event)}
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
                                  data-native-key="people-543"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-544"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-545"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-546") && (
                          <tr
                            className={ui.className("people-546", "v4row")}
                            data-ppp={"Anil"}
                            data-native-key="people-546"
                            onClick={(event) => ui.activate("people-546", event)}
                          >
                            <td data-native-key="people-547">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-548"
                              >
                                <span
                                  className={ui.className("people-549", "avt")}
                                  title={"Anil"}
                                  style={{
                                    background: "#C2410C",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-549"
                                >
                                  {ui.text("people-550", "A")}
                                </span>
                                <span data-native-key="people-551">
                                  <b data-native-key="people-552">{ui.text("people-553", "Anil")}</b>
                                  <small data-native-key="people-554">
                                    {ui.text("people-555", "Site Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-556">
                              <span
                                className={ui.className("people-557", "role Member")}
                                data-native-key="people-557"
                              >
                                {ui.text("people-558", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-559">
                              {ui.text("people-560", "Pashamylaram Site Office")}
                              <small data-native-key="people-561">
                                {ui.text("people-562", "Sangareddy, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-563">{ui.text("people-564", "Priya")}</td>
                            <td data-native-key="people-565">
                              <span
                                className={ui.className("people-566", "v4att g")}
                                data-native-key="people-566"
                              >
                                {ui.text("people-567", "Present")}
                              </span>
                              <small data-native-key="people-568">
                                {ui.text("people-569", "in 07:55 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-570", "v4ct")} data-native-key="people-570">
                              <a
                                href={"tel:+919000010008"}
                                title={"Call Anil"}
                                data-native-key="people-571"
                                onClick={(event) => ui.activate("people-571", event)}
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
                                  data-native-key="people-572"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-573"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010008"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Anil"}
                                data-native-key="people-574"
                                onClick={(event) => ui.activate("people-574", event)}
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
                                  data-native-key="people-575"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-576"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-577"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:anil@clearenergy.ai"}
                                title={"Email Anil"}
                                data-native-key="people-578"
                                onClick={(event) => ui.activate("people-578", event)}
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
                                  data-native-key="people-579"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-580"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-581"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-582") && (
                          <tr
                            className={ui.className("people-582", "v4row")}
                            data-ppp={"Swapnil Rawal"}
                            data-native-key="people-582"
                            onClick={(event) => ui.activate("people-582", event)}
                          >
                            <td data-native-key="people-583">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-584"
                              >
                                <span
                                  className={ui.className("people-585", "avt")}
                                  title={"Swapnil Rawal"}
                                  style={{
                                    background: "#2563EB",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-585"
                                >
                                  {ui.text("people-586", "SR")}
                                </span>
                                <span data-native-key="people-587">
                                  <b data-native-key="people-588">{ui.text("people-589", "Swapnil Rawal")}</b>
                                  <small data-native-key="people-590">
                                    {ui.text("people-591", "Accounts Executive")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-592">
                              <span
                                className={ui.className("people-593", "role Member")}
                                data-native-key="people-593"
                              >
                                {ui.text("people-594", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-595">
                              {ui.text("people-596", "Head office · LB Nagar")}
                              <small data-native-key="people-597">
                                {ui.text("people-598", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-599">{ui.text("people-600", "Priya")}</td>
                            <td data-native-key="people-601">
                              <span
                                className={ui.className("people-602", "v4att g")}
                                data-native-key="people-602"
                              >
                                {ui.text("people-603", "Present")}
                              </span>
                              <small data-native-key="people-604">
                                {ui.text("people-605", "in 08:52 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-606", "v4ct")} data-native-key="people-606">
                              <a
                                href={"tel:+919000010009"}
                                title={"Call Swapnil Rawal"}
                                data-native-key="people-607"
                                onClick={(event) => ui.activate("people-607", event)}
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
                                  data-native-key="people-608"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-609"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010009"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Swapnil Rawal"}
                                data-native-key="people-610"
                                onClick={(event) => ui.activate("people-610", event)}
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
                                  data-native-key="people-611"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-612"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-613"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:swapnil@clearenergy.ai"}
                                title={"Email Swapnil Rawal"}
                                data-native-key="people-614"
                                onClick={(event) => ui.activate("people-614", event)}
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
                                  data-native-key="people-615"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-616"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-617"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-618") && (
                          <tr
                            className={ui.className("people-618", "v4row")}
                            data-ppp={"Ravi Teja"}
                            data-native-key="people-618"
                            onClick={(event) => ui.activate("people-618", event)}
                          >
                            <td data-native-key="people-619">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-620"
                              >
                                <span
                                  className={ui.className("people-621", "avt")}
                                  title={"Ravi Teja"}
                                  style={{
                                    background: "#B45309",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-621"
                                >
                                  {ui.text("people-622", "RT")}
                                </span>
                                <span data-native-key="people-623">
                                  <b data-native-key="people-624">{ui.text("people-625", "Ravi Teja")}</b>
                                  <small data-native-key="people-626">
                                    {ui.text("people-627", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-628">
                              <span
                                className={ui.className("people-629", "role Member")}
                                data-native-key="people-629"
                              >
                                {ui.text("people-630", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-631">
                              {ui.text("people-632", "Head office · LB Nagar")}
                              <small data-native-key="people-633">
                                {ui.text("people-634", "Bengaluru, Karnataka")}
                              </small>
                            </td>
                            <td data-native-key="people-635">{ui.text("people-636", "Priya")}</td>
                            <td data-native-key="people-637">
                              <span
                                className={ui.className("people-638", "v4att g")}
                                data-native-key="people-638"
                              >
                                {ui.text("people-639", "Present")}
                              </span>
                              <small data-native-key="people-640">
                                {ui.text("people-641", "in 09:22 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-642", "v4ct")} data-native-key="people-642">
                              <a
                                href={"tel:+919000010010"}
                                title={"Call Ravi Teja"}
                                data-native-key="people-643"
                                onClick={(event) => ui.activate("people-643", event)}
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
                                  data-native-key="people-644"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-645"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010010"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Ravi Teja"}
                                data-native-key="people-646"
                                onClick={(event) => ui.activate("people-646", event)}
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
                                  data-native-key="people-647"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-648"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-649"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:ravi.teja@clearenergy.ai"}
                                title={"Email Ravi Teja"}
                                data-native-key="people-650"
                                onClick={(event) => ui.activate("people-650", event)}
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
                                  data-native-key="people-651"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-652"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-653"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-654") && (
                          <tr
                            className={ui.className("people-654", "v4row")}
                            data-ppp={"Bijay Nayak"}
                            data-native-key="people-654"
                            onClick={(event) => ui.activate("people-654", event)}
                          >
                            <td data-native-key="people-655">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-656"
                              >
                                <span
                                  className={ui.className("people-657", "avt")}
                                  title={"Bijay Nayak"}
                                  style={{
                                    background: "#0E7490",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-657"
                                >
                                  {ui.text("people-658", "BN")}
                                </span>
                                <span data-native-key="people-659">
                                  <b data-native-key="people-660">{ui.text("people-661", "Bijay Nayak")}</b>
                                  <small data-native-key="people-662">
                                    {ui.text("people-663", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-664">
                              <span
                                className={ui.className("people-665", "role Member")}
                                data-native-key="people-665"
                              >
                                {ui.text("people-666", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-667">
                              {ui.text("people-668", "Head office · LB Nagar")}
                              <small data-native-key="people-669">
                                {ui.text("people-670", "Bhubaneswar, Odisha")}
                              </small>
                            </td>
                            <td data-native-key="people-671">{ui.text("people-672", "Dhiraj")}</td>
                            <td data-native-key="people-673">
                              <span
                                className={ui.className("people-674", "v4att g")}
                                data-native-key="people-674"
                              >
                                {ui.text("people-675", "Present")}
                              </span>
                              <small data-native-key="people-676">
                                {ui.text("people-677", "in 08:58 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-678", "v4ct")} data-native-key="people-678">
                              <a
                                href={"tel:+919000010011"}
                                title={"Call Bijay Nayak"}
                                data-native-key="people-679"
                                onClick={(event) => ui.activate("people-679", event)}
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
                                  data-native-key="people-680"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-681"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010011"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Bijay Nayak"}
                                data-native-key="people-682"
                                onClick={(event) => ui.activate("people-682", event)}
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
                                  data-native-key="people-683"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-684"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-685"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:bijay@clearenergy.ai"}
                                title={"Email Bijay Nayak"}
                                data-native-key="people-686"
                                onClick={(event) => ui.activate("people-686", event)}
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
                                  data-native-key="people-687"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-688"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-689"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-690") && (
                          <tr
                            className={ui.className("people-690", "v4row")}
                            data-ppp={"Amit Patil"}
                            data-native-key="people-690"
                            onClick={(event) => ui.activate("people-690", event)}
                          >
                            <td data-native-key="people-691">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-692"
                              >
                                <span
                                  className={ui.className("people-693", "avt")}
                                  title={"Amit Patil"}
                                  style={{
                                    background: "#9D174D",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-693"
                                >
                                  {ui.text("people-694", "AP")}
                                </span>
                                <span data-native-key="people-695">
                                  <b data-native-key="people-696">{ui.text("people-697", "Amit Patil")}</b>
                                  <small data-native-key="people-698">
                                    {ui.text("people-699", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-700">
                              <span
                                className={ui.className("people-701", "role Member")}
                                data-native-key="people-701"
                              >
                                {ui.text("people-702", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-703">
                              {ui.text("people-704", "Head office · LB Nagar")}
                              <small data-native-key="people-705">
                                {ui.text("people-706", "Pune, Maharashtra")}
                              </small>
                            </td>
                            <td data-native-key="people-707">{ui.text("people-708", "Dhiraj")}</td>
                            <td data-native-key="people-709">
                              <span
                                className={ui.className("people-710", "v4att r")}
                                data-native-key="people-710"
                              >
                                {ui.text("people-711", "Absent")}
                              </span>
                            </td>
                            <td className={ui.className("people-712", "v4ct")} data-native-key="people-712">
                              <a
                                href={"tel:+919000010012"}
                                title={"Call Amit Patil"}
                                data-native-key="people-713"
                                onClick={(event) => ui.activate("people-713", event)}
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
                                  data-native-key="people-714"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-715"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010012"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Amit Patil"}
                                data-native-key="people-716"
                                onClick={(event) => ui.activate("people-716", event)}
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
                                  data-native-key="people-717"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-718"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-719"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:amit.patil@clearenergy.ai"}
                                title={"Email Amit Patil"}
                                data-native-key="people-720"
                                onClick={(event) => ui.activate("people-720", event)}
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
                                  data-native-key="people-721"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-722"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-723"></path>
                                </svg>
                              </a>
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
    <div className="native-document native-shared" data-native-screen="people">
      <aside className={ui.className("people-1", "side")} data-native-key="people-1">
        {ui.text("people-2", "\n  ")}
        <div className={ui.className("people-3", "brand")} data-native-key="people-3">
          <img
            className={ui.className("people-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="people-4"
          />
        </div>
        {ui.text("people-5", "\n  ")}
        <nav
          className={ui.className("people-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="people-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="people-7"
            onClick={(event) => ui.activate("people-7", event)}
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
              data-native-key="people-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="people-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="people-10"></path>
            </svg>
            {ui.text("people-11", "Today")}
            <span className={ui.className("people-12", "nw")} data-native-key="people-12">
              {ui.text("people-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="people-14"
            onClick={(event) => ui.activate("people-14", event)}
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
              data-native-key="people-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="people-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="people-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="people-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="people-19"></rect>
            </svg>
            {ui.text("people-20", "Dashboard")}
            <span className={ui.className("people-21", "nw")} data-native-key="people-21">
              {ui.text("people-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="people-23"
            onClick={(event) => ui.activate("people-23", event)}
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
              data-native-key="people-24"
            >
              <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="people-25"></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="people-26"></path>
            </svg>
            {ui.text("people-27", "Tasks")}
            <span
              className={ui.className("people-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="people-28"
              onClick={(event) => ui.activate("people-28", event)}
            >
              {ui.text("people-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="people-30"
            onClick={(event) => ui.activate("people-30", event)}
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
              data-native-key="people-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="people-32"></path>
            </svg>
            {ui.text("people-33", "Leads")}
            <span
              className={ui.className("people-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="people-34"
              onClick={(event) => ui.activate("people-34", event)}
            >
              {ui.text("people-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="people-36"
            onClick={(event) => ui.activate("people-36", event)}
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
              data-native-key="people-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="people-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="people-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="people-40"></circle>
            </svg>
            {ui.text("people-41", "Vendors")}
            <span
              className={ui.className("people-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="people-42"
              onClick={(event) => ui.activate("people-42", event)}
            >
              {ui.text("people-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="people-44"
            onClick={(event) => ui.activate("people-44", event)}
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
              data-native-key="people-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="people-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="people-47"></path>
            </svg>
            {ui.text("people-48", "Inventory")}
            <span className={ui.className("people-49", "nw")} data-native-key="people-49">
              {ui.text("people-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            className={ui.className("people-51", "on")}
            aria-current={"page"}
            title={"Opens the People tab"}
            data-native-key="people-51"
            onClick={(event) => ui.activate("people-51", event)}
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
              data-native-key="people-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="people-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="people-54"></path>
            </svg>
            {ui.text("people-55", "People")}
            <span className={ui.className("people-56", "nw")} data-native-key="people-56">
              {ui.text("people-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="people-58"
            onClick={(event) => ui.activate("people-58", event)}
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
              data-native-key="people-59"
            >
              <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="people-60"></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="people-61"></path>
            </svg>
            {ui.text("people-62", "Leave")}
            <span className={ui.className("people-63", "nw")} data-native-key="people-63">
              {ui.text("people-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="people-65"
            onClick={(event) => ui.activate("people-65", event)}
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
              data-native-key="people-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="people-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="people-68"
              ></path>
            </svg>
            {ui.text("people-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="people-70"
            onClick={(event) => ui.activate("people-70", event)}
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
              data-native-key="people-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="people-72"
              ></path>
            </svg>
            {ui.text("people-73", "Announcements")}
            <span className={ui.className("people-74", "nw")} data-native-key="people-74">
              {ui.text("people-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="people-76"
            onClick={(event) => ui.activate("people-76", event)}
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
              data-native-key="people-77"
            >
              <path d={"M3 3v18h18"} data-native-key="people-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="people-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="people-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="people-81"></rect>
            </svg>
            {ui.text("people-82", "Reports")}
          </a>
          <h6 data-native-key="people-83">{ui.text("people-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="people-85"
            onClick={(event) => ui.activate("people-85", event)}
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
              data-native-key="people-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="people-87"
              ></path>
            </svg>
            {ui.text("people-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="people-89"
            onClick={(event) => ui.activate("people-89", event)}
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
              data-native-key="people-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="people-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="people-92"
              ></path>
            </svg>
            {ui.text("people-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="people-94"
            onClick={(event) => ui.activate("people-94", event)}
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
              data-native-key="people-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="people-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="people-97"></path>
            </svg>
            {ui.text("people-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="people-99"
            onClick={(event) => ui.activate("people-99", event)}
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
              data-native-key="people-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="people-101"
              ></path>
            </svg>
            {ui.text("people-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="people-103"
            onClick={(event) => ui.activate("people-103", event)}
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
              data-native-key="people-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="people-105"></path>
            </svg>
            {ui.text("people-106", "System activity")}
            <span className={ui.className("people-107", "nw")} data-native-key="people-107">
              {ui.text("people-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="people-109"
            onClick={(event) => ui.activate("people-109", event)}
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
              data-native-key="people-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="people-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="people-112"></path>
            </svg>
            {ui.text("people-113", "Reporting timings")}
            <span className={ui.className("people-114", "nw")} data-native-key="people-114">
              {ui.text("people-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="people-116"
            onClick={(event) => ui.activate("people-116", event)}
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
              data-native-key="people-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="people-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="people-119"
              ></path>
            </svg>
            {ui.text("people-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="people-121"
            onClick={(event) => ui.activate("people-121", event)}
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
              data-native-key="people-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="people-123"
              ></path>
            </svg>
            {ui.text("people-124", "Trash")}
            <span className={ui.className("people-125", "nw")} data-native-key="people-125">
              {ui.text("people-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("people-127", "\n  ")}
        <div
          className={ui.className("people-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="people-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("people-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="people-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="people-131">
            <div className={ui.className("people-132", "ws-name")} data-native-key="people-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("people-134", "ws-meta")} data-native-key="people-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("people-136", "\n")}
      </aside>
      {ui.text("people-137", "\n")}
      <div className={ui.className("people-138", "main")} data-native-key="people-138">
        {ui.text("people-139", "\n  ")}
        <header className={ui.className("people-140", "top")} data-native-key="people-140">
          {ui.text("people-141", "\n    ")}
          <div className={ui.className("people-142", "crumb")} id={"crumb"} data-native-key="people-142">
            {ui.text("people-143", "Workspace › ")}
            <b data-native-key="people-144">{ui.text("people-145", "People")}</b>
          </div>
          {ui.text("people-146", "\n    ")}
          <div
            className={ui.className("people-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="people-147"
            onClick={(event) => ui.activate("people-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="people-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-150"></path>
            </svg>
            {ui.text("people-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("people-152", "\n    ")}
          {ui.text("people-153", "\n    ")}
          <div
            className={ui.className("people-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="people-154"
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
              data-native-key="people-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="people-156"
              ></path>
            </svg>
            <span
              className={ui.className("people-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="people-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="people-159">
              <b data-native-key="people-160">{ui.identity("name")}</b>
              <small data-native-key="people-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("people-164", "\n  ")}
        </header>
        {ui.text("people-165", "\n  ")}
        <div className={ui.className("people-166", "wrap")} id={"view"} data-native-key="people-166">
          <div className={ui.className("people-167", "v4pg")} data-native-key="people-167">
            <div className={ui.className("people-168", "hd")} data-native-key="people-168">
              <div data-native-key="people-169">
                <h1 data-native-key="people-170">
                  {ui.heading("people-171", "Pe")}
                  <em data-native-key="people-172">{ui.text("people-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-174", "sub")} data-native-key="people-174">
                  {ui.text(
                    "people-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-176", "r")} data-native-key="people-176">
                <button
                  className={ui.className("people-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-177"
                  onClick={(event) => ui.activate("people-177", event)}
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
                    data-native-key="people-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-179"></path>
                  </svg>
                  {ui.text("people-180", "Download")}
                </button>
                <button
                  className={ui.className("people-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-181"
                  onClick={(event) => ui.activate("people-181", event)}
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
                    data-native-key="people-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-183"></path>
                  </svg>
                  {ui.text("people-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-185", "v4kp6")} data-native-key="people-185">
              <a
                href={"#"}
                className={ui.className("people-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-186"
                onClick={(event) => ui.activate("people-186", event)}
              >
                <small data-native-key="people-187">{ui.text("people-188", "In office")}</small>
                <b className={ui.className("people-189", "")} data-native-key="people-189">
                  {ui.text("people-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-191"
                onClick={(event) => ui.activate("people-191", event)}
              >
                <small data-native-key="people-192">{ui.text("people-193", "In the field")}</small>
                <b className={ui.className("people-194", "")} data-native-key="people-194">
                  {ui.text("people-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-196"
                onClick={(event) => ui.activate("people-196", event)}
              >
                <small data-native-key="people-197">{ui.text("people-198", "Late today")}</small>
                <b className={ui.className("people-199", "a")} data-native-key="people-199">
                  {ui.text("people-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-201"
                onClick={(event) => ui.activate("people-201", event)}
              >
                <small data-native-key="people-202">{ui.text("people-203", "On leave")}</small>
                <b className={ui.className("people-204", "b")} data-native-key="people-204">
                  {ui.text("people-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-206"
                onClick={(event) => ui.activate("people-206", event)}
              >
                <small data-native-key="people-207">{ui.text("people-208", "Not checked in")}</small>
                <b className={ui.className("people-209", "r")} data-native-key="people-209">
                  {ui.text("people-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-211"
                onClick={(event) => ui.activate("people-211", event)}
              >
                <small data-native-key="people-212">{ui.text("people-213", "Leave requests")}</small>
                <b className={ui.className("people-214", "a")} data-native-key="people-214">
                  {ui.text("people-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-216", "snav")} data-native-key="people-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                className={ui.className("people-217", "on")}
                data-native-key="people-217"
                onClick={(event) => ui.activate("people-217", event)}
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
                  data-native-key="people-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-220"
                  ></path>
                </svg>
                {ui.text("people-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                data-native-key="people-222"
                onClick={(event) => ui.activate("people-222", event)}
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
                  data-native-key="people-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-225"></path>
                </svg>
                {ui.text("people-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                data-native-key="people-227"
                onClick={(event) => ui.activate("people-227", event)}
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
                  data-native-key="people-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-230"></path>
                </svg>
                {ui.text("people-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                data-native-key="people-232"
                onClick={(event) => ui.activate("people-232", event)}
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
                  data-native-key="people-233"
                >
                  <rect x={"9"} y={"2"} width={"6"} height={"5"} rx={"1"} data-native-key="people-234"></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-237"></path>
                </svg>
                {ui.text("people-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-239"
                onClick={(event) => ui.activate("people-239", event)}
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
                  data-native-key="people-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-242"
                  ></path>
                </svg>
                {ui.text("people-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-244">
              <div className={ui.className("people-245", "fbar v4fb")} data-native-key="people-245">
                <label
                  className={ui.className("people-246", "pill")}
                  style={{ padding: "6px 12px" }}
                  data-native-key="people-246"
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
                    data-native-key="people-247"
                  >
                    <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-248"></circle>
                    <path d={"m20 20-3.5-3.5"} data-native-key="people-249"></path>
                  </svg>
                  <input
                    id={"ppq"}
                    placeholder={"Name, title or city"}
                    data-native-key="people-250"
                    value={ui.value("people-250", "")}
                    onChange={(event) => ui.change("people-250", event.target.value, event)}
                  />
                </label>
                <button
                  className={ui.className("people-251", "chip on")}
                  data-pprole={"All"}
                  type={"button"}
                  data-native-key="people-251"
                  onClick={(event) => ui.activate("people-251", event)}
                >
                  {ui.text("people-252", "Everyone")}
                </button>
                <button
                  className={ui.className("people-253", "chip")}
                  data-pprole={"Admin"}
                  type={"button"}
                  data-native-key="people-253"
                  onClick={(event) => ui.activate("people-253", event)}
                >
                  {ui.text("people-254", "Admins")}
                </button>
                <button
                  className={ui.className("people-255", "chip")}
                  data-pprole={"Manager"}
                  type={"button"}
                  data-native-key="people-255"
                  onClick={(event) => ui.activate("people-255", event)}
                >
                  {ui.text("people-256", "Managers")}
                </button>
                <button
                  className={ui.className("people-257", "chip")}
                  data-pprole={"Member"}
                  type={"button"}
                  data-native-key="people-257"
                  onClick={(event) => ui.activate("people-257", event)}
                >
                  {ui.text("people-258", "Members")}
                </button>
                <select
                  className={ui.className("people-259", "sel")}
                  id={"ppoff"}
                  data-native-key="people-259"
                  value={ui.value("people-259", "All")}
                  onChange={(event) => ui.change("people-259", event.target.value, event)}
                >
                  <option data-native-key="people-260">{ui.text("people-261", "All offices")}</option>
                  <option data-native-key="people-262">
                    {ui.text("people-263", "Head office · LB Nagar")}
                  </option>
                  <option data-native-key="people-264">{ui.text("people-265", "Jeedimetla branch")}</option>
                  <option data-native-key="people-266">
                    {ui.text("people-267", "Pashamylaram Site Office")}
                  </option>
                </select>
                <span
                  className={ui.className("people-268", "seg")}
                  style={{ marginLeft: "auto" }}
                  data-native-key="people-268"
                >
                  <button
                    data-ppview={"table"}
                    className={ui.className("people-269", "on")}
                    type={"button"}
                    data-native-key="people-269"
                    onClick={(event) => ui.activate("people-269", event)}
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
                      data-native-key="people-270"
                    >
                      <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="people-271"></path>
                    </svg>
                    {ui.text("people-272", " Table")}
                  </button>
                  <button
                    data-ppview={"cards"}
                    type={"button"}
                    data-native-key="people-273"
                    onClick={(event) => ui.activate("people-273", event)}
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
                      data-native-key="people-274"
                    >
                      <rect
                        x={"4"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-275"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-276"
                      ></rect>
                      <rect
                        x={"4"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-277"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-278"
                      ></rect>
                    </svg>
                    {ui.text("people-279", " Cards")}
                  </button>
                </span>
              </div>
              <div className={ui.className("people-280", "tw")} data-native-key="people-280">
                <table className={ui.className("people-281", "at v4tbl")} data-native-key="people-281">
                  <tbody data-native-key="people-282">
                    {ui.rows(
                      "people-282",
                      <>
                        <tr
                          data-native-key="people-283"
                          onClick={(event) => ui.activate("people-283", event)}
                        >
                          <th
                            data-native-key="people-284"
                            onClick={(event) => ui.activate("people-284", event)}
                          >
                            {ui.text("people-285", "Person")}
                          </th>
                          <th
                            data-native-key="people-286"
                            onClick={(event) => ui.activate("people-286", event)}
                          >
                            {ui.text("people-287", "Role")}
                          </th>
                          <th
                            data-native-key="people-288"
                            onClick={(event) => ui.activate("people-288", event)}
                          >
                            {ui.text("people-289", "Office · base")}
                          </th>
                          <th
                            data-native-key="people-290"
                            onClick={(event) => ui.activate("people-290", event)}
                          >
                            {ui.text("people-291", "Reports to")}
                          </th>
                          <th
                            data-native-key="people-292"
                            onClick={(event) => ui.activate("people-292", event)}
                          >
                            {ui.text("people-293", "Today")}
                          </th>
                          <th
                            data-native-key="people-294"
                            onClick={(event) => ui.activate("people-294", event)}
                          >
                            {ui.text("people-295", "Contact")}
                          </th>
                        </tr>
                        {ui.visible("people-296") && (
                          <tr
                            className={ui.className("people-296", "v4row")}
                            data-ppp={"Rajender Reddy"}
                            data-native-key="people-296"
                            onClick={(event) => ui.activate("people-296", event)}
                          >
                            <td data-native-key="people-297">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-298"
                              >
                                <span
                                  className={ui.className("people-299", "avt")}
                                  title={"Rajender Reddy"}
                                  style={{
                                    background: "#F29D1B",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-299"
                                >
                                  {ui.text("people-300", "RR")}
                                </span>
                                <span data-native-key="people-301">
                                  <b data-native-key="people-302">
                                    {ui.text("people-303", "Rajender Reddy")}
                                  </b>
                                  <small data-native-key="people-304">
                                    {ui.text("people-305", "Founder & Managing Director")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-306">
                              <span
                                className={ui.className("people-307", "role Admin")}
                                data-native-key="people-307"
                              >
                                {ui.text("people-308", "Admin")}
                              </span>
                            </td>
                            <td data-native-key="people-309">
                              {ui.text("people-310", "Head office · LB Nagar")}
                              <small data-native-key="people-311">
                                {ui.text("people-312", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-313">{ui.text("people-314", "—")}</td>
                            <td data-native-key="people-315">
                              <span
                                className={ui.className("people-316", "v4att g")}
                                data-native-key="people-316"
                              >
                                {ui.text("people-317", "Present")}
                              </span>
                              <small data-native-key="people-318">
                                {ui.text("people-319", "in 09:18 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-320", "v4ct")} data-native-key="people-320">
                              <a
                                href={"tel:+919000010001"}
                                title={"Call Rajender Reddy"}
                                data-native-key="people-321"
                                onClick={(event) => ui.activate("people-321", event)}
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
                                  data-native-key="people-322"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-323"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010001"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Rajender Reddy"}
                                data-native-key="people-324"
                                onClick={(event) => ui.activate("people-324", event)}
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
                                  data-native-key="people-325"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-326"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-327"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:rajender@clearenergy.ai"}
                                title={"Email Rajender Reddy"}
                                data-native-key="people-328"
                                onClick={(event) => ui.activate("people-328", event)}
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
                                  data-native-key="people-329"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-330"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-331"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-332") && (
                          <tr
                            className={ui.className("people-332", "v4row")}
                            data-ppp={"Naveen Kumar S"}
                            data-native-key="people-332"
                            onClick={(event) => ui.activate("people-332", event)}
                          >
                            <td data-native-key="people-333">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-334"
                              >
                                <span
                                  className={ui.className("people-335", "avt")}
                                  title={"Naveen Kumar S"}
                                  style={{
                                    background: "#6B5BD6",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-335"
                                >
                                  {ui.text("people-336", "NK")}
                                </span>
                                <span data-native-key="people-337">
                                  <b data-native-key="people-338">
                                    {ui.text("people-339", "Naveen Kumar S")}
                                  </b>
                                  <small data-native-key="people-340">
                                    {ui.text("people-341", "Head of Operations")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-342">
                              <span
                                className={ui.className("people-343", "role Admin")}
                                data-native-key="people-343"
                              >
                                {ui.text("people-344", "Admin")}
                              </span>
                            </td>
                            <td data-native-key="people-345">
                              {ui.text("people-346", "Head office · LB Nagar")}
                              <small data-native-key="people-347">
                                {ui.text("people-348", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-349">{ui.text("people-350", "—")}</td>
                            <td data-native-key="people-351">
                              <span
                                className={ui.className("people-352", "v4att b")}
                                data-native-key="people-352"
                              >
                                {ui.text("people-353", "On leave")}
                              </span>
                            </td>
                            <td className={ui.className("people-354", "v4ct")} data-native-key="people-354">
                              <a
                                href={"tel:+919000010002"}
                                title={"Call Naveen Kumar S"}
                                data-native-key="people-355"
                                onClick={(event) => ui.activate("people-355", event)}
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
                                  data-native-key="people-356"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-357"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010002"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Naveen Kumar S"}
                                data-native-key="people-358"
                                onClick={(event) => ui.activate("people-358", event)}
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
                                  data-native-key="people-359"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-360"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-361"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:naveen@clearenergy.ai"}
                                title={"Email Naveen Kumar S"}
                                data-native-key="people-362"
                                onClick={(event) => ui.activate("people-362", event)}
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
                                  data-native-key="people-363"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-364"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-365"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-366") && (
                          <tr
                            className={ui.className("people-366", "v4row")}
                            data-ppp={"Dhiraj"}
                            data-native-key="people-366"
                            onClick={(event) => ui.activate("people-366", event)}
                          >
                            <td data-native-key="people-367">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-368"
                              >
                                <span
                                  className={ui.className("people-369", "avt")}
                                  title={"Dhiraj"}
                                  style={{
                                    background: "#E0574F",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-369"
                                >
                                  {ui.text("people-370", "D")}
                                </span>
                                <span data-native-key="people-371">
                                  <b data-native-key="people-372">{ui.text("people-373", "Dhiraj")}</b>
                                  <small data-native-key="people-374">
                                    {ui.text("people-375", "Sales Manager · Industrial")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-376">
                              <span
                                className={ui.className("people-377", "role Manager")}
                                data-native-key="people-377"
                              >
                                {ui.text("people-378", "Manager")}
                              </span>
                            </td>
                            <td data-native-key="people-379">
                              {ui.text("people-380", "Head office · LB Nagar")}
                              <small data-native-key="people-381">
                                {ui.text("people-382", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-383">{ui.text("people-384", "Rajender Reddy")}</td>
                            <td data-native-key="people-385">
                              <span
                                className={ui.className("people-386", "v4att a")}
                                data-native-key="people-386"
                              >
                                {ui.text("people-387", "Late · 22 min")}
                              </span>
                              <small data-native-key="people-388">
                                {ui.text("people-389", "in 09:52 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-390", "v4ct")} data-native-key="people-390">
                              <a
                                href={"tel:+919000010003"}
                                title={"Call Dhiraj"}
                                data-native-key="people-391"
                                onClick={(event) => ui.activate("people-391", event)}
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
                                  data-native-key="people-392"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-393"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010003"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Dhiraj"}
                                data-native-key="people-394"
                                onClick={(event) => ui.activate("people-394", event)}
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
                                  data-native-key="people-395"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-396"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-397"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:dhiraj@clearenergy.ai"}
                                title={"Email Dhiraj"}
                                data-native-key="people-398"
                                onClick={(event) => ui.activate("people-398", event)}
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
                                  data-native-key="people-399"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-400"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-401"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-402") && (
                          <tr
                            className={ui.className("people-402", "v4row")}
                            data-ppp={"Priya"}
                            data-native-key="people-402"
                            onClick={(event) => ui.activate("people-402", event)}
                          >
                            <td data-native-key="people-403">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-404"
                              >
                                <span
                                  className={ui.className("people-405", "avt")}
                                  title={"Priya"}
                                  style={{
                                    background: "#2F5D8A",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-405"
                                >
                                  {ui.text("people-406", "P")}
                                </span>
                                <span data-native-key="people-407">
                                  <b data-native-key="people-408">{ui.text("people-409", "Priya")}</b>
                                  <small data-native-key="people-410">
                                    {ui.text("people-411", "Sales Manager · Commercial")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-412">
                              <span
                                className={ui.className("people-413", "role Manager")}
                                data-native-key="people-413"
                              >
                                {ui.text("people-414", "Manager")}
                              </span>
                            </td>
                            <td data-native-key="people-415">
                              {ui.text("people-416", "Head office · LB Nagar")}
                              <small data-native-key="people-417">
                                {ui.text("people-418", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-419">{ui.text("people-420", "Rajender Reddy")}</td>
                            <td data-native-key="people-421">
                              <span
                                className={ui.className("people-422", "v4att g")}
                                data-native-key="people-422"
                              >
                                {ui.text("people-423", "Present")}
                              </span>
                              <small data-native-key="people-424">
                                {ui.text("people-425", "in 09:30 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-426", "v4ct")} data-native-key="people-426">
                              <a
                                href={"tel:+919000010004"}
                                title={"Call Priya"}
                                data-native-key="people-427"
                                onClick={(event) => ui.activate("people-427", event)}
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
                                  data-native-key="people-428"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-429"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010004"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Priya"}
                                data-native-key="people-430"
                                onClick={(event) => ui.activate("people-430", event)}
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
                                  data-native-key="people-431"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-432"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-433"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:priya@clearenergy.ai"}
                                title={"Email Priya"}
                                data-native-key="people-434"
                                onClick={(event) => ui.activate("people-434", event)}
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
                                  data-native-key="people-435"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-436"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-437"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-438") && (
                          <tr
                            className={ui.className("people-438", "v4row")}
                            data-ppp={"Sneha Verma"}
                            data-native-key="people-438"
                            onClick={(event) => ui.activate("people-438", event)}
                          >
                            <td data-native-key="people-439">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-440"
                              >
                                <span
                                  className={ui.className("people-441", "avt")}
                                  title={"Sneha Verma"}
                                  style={{
                                    background: "#3B82F6",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-441"
                                >
                                  {ui.text("people-442", "SV")}
                                </span>
                                <span data-native-key="people-443">
                                  <b data-native-key="people-444">{ui.text("people-445", "Sneha Verma")}</b>
                                  <small data-native-key="people-446">
                                    {ui.text("people-447", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-448">
                              <span
                                className={ui.className("people-449", "role Member")}
                                data-native-key="people-449"
                              >
                                {ui.text("people-450", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-451">
                              {ui.text("people-452", "Head office · LB Nagar")}
                              <small data-native-key="people-453">
                                {ui.text("people-454", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-455">{ui.text("people-456", "Priya")}</td>
                            <td data-native-key="people-457">
                              <span
                                className={ui.className("people-458", "v4att g")}
                                data-native-key="people-458"
                              >
                                {ui.text("people-459", "Present")}
                              </span>
                              <small data-native-key="people-460">
                                {ui.text("people-461", "in 09:05 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-462", "v4ct")} data-native-key="people-462">
                              <a
                                href={"tel:+919000010005"}
                                title={"Call Sneha Verma"}
                                data-native-key="people-463"
                                onClick={(event) => ui.activate("people-463", event)}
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
                                  data-native-key="people-464"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-465"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010005"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Sneha Verma"}
                                data-native-key="people-466"
                                onClick={(event) => ui.activate("people-466", event)}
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
                                  data-native-key="people-467"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-468"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-469"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:sneha.verma@clearenergy.ai"}
                                title={"Email Sneha Verma"}
                                data-native-key="people-470"
                                onClick={(event) => ui.activate("people-470", event)}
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
                                  data-native-key="people-471"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-472"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-473"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-474") && (
                          <tr
                            className={ui.className("people-474", "v4row")}
                            data-ppp={"Akshay"}
                            data-native-key="people-474"
                            onClick={(event) => ui.activate("people-474", event)}
                          >
                            <td data-native-key="people-475">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-476"
                              >
                                <span
                                  className={ui.className("people-477", "avt")}
                                  title={"Akshay"}
                                  style={{
                                    background: "#A855F7",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-477"
                                >
                                  {ui.text("people-478", "A")}
                                </span>
                                <span data-native-key="people-479">
                                  <b data-native-key="people-480">{ui.text("people-481", "Akshay")}</b>
                                  <small data-native-key="people-482">
                                    {ui.text("people-483", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-484">
                              <span
                                className={ui.className("people-485", "role Member")}
                                data-native-key="people-485"
                              >
                                {ui.text("people-486", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-487">
                              {ui.text("people-488", "Jeedimetla branch")}
                              <small data-native-key="people-489">
                                {ui.text("people-490", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-491">{ui.text("people-492", "Dhiraj")}</td>
                            <td data-native-key="people-493">
                              <span
                                className={ui.className("people-494", "v4att g")}
                                data-native-key="people-494"
                              >
                                {ui.text("people-495", "Present")}
                              </span>
                              <small data-native-key="people-496">
                                {ui.text("people-497", "in 08:56 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-498", "v4ct")} data-native-key="people-498">
                              <a
                                href={"tel:+919000010006"}
                                title={"Call Akshay"}
                                data-native-key="people-499"
                                onClick={(event) => ui.activate("people-499", event)}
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
                                  data-native-key="people-500"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-501"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010006"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Akshay"}
                                data-native-key="people-502"
                                onClick={(event) => ui.activate("people-502", event)}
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
                                  data-native-key="people-503"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-504"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-505"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:akshay@clearenergy.ai"}
                                title={"Email Akshay"}
                                data-native-key="people-506"
                                onClick={(event) => ui.activate("people-506", event)}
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
                                  data-native-key="people-507"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-508"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-509"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-510") && (
                          <tr
                            className={ui.className("people-510", "v4row")}
                            data-ppp={"Ravi Kumar"}
                            data-native-key="people-510"
                            onClick={(event) => ui.activate("people-510", event)}
                          >
                            <td data-native-key="people-511">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-512"
                              >
                                <span
                                  className={ui.className("people-513", "avt")}
                                  title={"Ravi Kumar"}
                                  style={{
                                    background: "#0F766E",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-513"
                                >
                                  {ui.text("people-514", "RK")}
                                </span>
                                <span data-native-key="people-515">
                                  <b data-native-key="people-516">{ui.text("people-517", "Ravi Kumar")}</b>
                                  <small data-native-key="people-518">
                                    {ui.text("people-519", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-520">
                              <span
                                className={ui.className("people-521", "role Member")}
                                data-native-key="people-521"
                              >
                                {ui.text("people-522", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-523">
                              {ui.text("people-524", "Jeedimetla branch")}
                              <small data-native-key="people-525">
                                {ui.text("people-526", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-527">{ui.text("people-528", "Dhiraj")}</td>
                            <td data-native-key="people-529">
                              <span
                                className={ui.className("people-530", "v4att a")}
                                data-native-key="people-530"
                              >
                                {ui.text("people-531", "Late · 17 min")}
                              </span>
                              <small data-native-key="people-532">
                                {ui.text("people-533", "in 08:47 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-534", "v4ct")} data-native-key="people-534">
                              <a
                                href={"tel:+919000010007"}
                                title={"Call Ravi Kumar"}
                                data-native-key="people-535"
                                onClick={(event) => ui.activate("people-535", event)}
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
                                  data-native-key="people-536"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-537"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010007"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Ravi Kumar"}
                                data-native-key="people-538"
                                onClick={(event) => ui.activate("people-538", event)}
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
                                  data-native-key="people-539"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-540"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-541"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:ravi.kumar@clearenergy.ai"}
                                title={"Email Ravi Kumar"}
                                data-native-key="people-542"
                                onClick={(event) => ui.activate("people-542", event)}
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
                                  data-native-key="people-543"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-544"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-545"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-546") && (
                          <tr
                            className={ui.className("people-546", "v4row")}
                            data-ppp={"Anil"}
                            data-native-key="people-546"
                            onClick={(event) => ui.activate("people-546", event)}
                          >
                            <td data-native-key="people-547">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-548"
                              >
                                <span
                                  className={ui.className("people-549", "avt")}
                                  title={"Anil"}
                                  style={{
                                    background: "#C2410C",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-549"
                                >
                                  {ui.text("people-550", "A")}
                                </span>
                                <span data-native-key="people-551">
                                  <b data-native-key="people-552">{ui.text("people-553", "Anil")}</b>
                                  <small data-native-key="people-554">
                                    {ui.text("people-555", "Site Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-556">
                              <span
                                className={ui.className("people-557", "role Member")}
                                data-native-key="people-557"
                              >
                                {ui.text("people-558", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-559">
                              {ui.text("people-560", "Pashamylaram Site Office")}
                              <small data-native-key="people-561">
                                {ui.text("people-562", "Sangareddy, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-563">{ui.text("people-564", "Priya")}</td>
                            <td data-native-key="people-565">
                              <span
                                className={ui.className("people-566", "v4att g")}
                                data-native-key="people-566"
                              >
                                {ui.text("people-567", "Present")}
                              </span>
                              <small data-native-key="people-568">
                                {ui.text("people-569", "in 07:55 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-570", "v4ct")} data-native-key="people-570">
                              <a
                                href={"tel:+919000010008"}
                                title={"Call Anil"}
                                data-native-key="people-571"
                                onClick={(event) => ui.activate("people-571", event)}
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
                                  data-native-key="people-572"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-573"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010008"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Anil"}
                                data-native-key="people-574"
                                onClick={(event) => ui.activate("people-574", event)}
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
                                  data-native-key="people-575"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-576"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-577"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:anil@clearenergy.ai"}
                                title={"Email Anil"}
                                data-native-key="people-578"
                                onClick={(event) => ui.activate("people-578", event)}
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
                                  data-native-key="people-579"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-580"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-581"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-582") && (
                          <tr
                            className={ui.className("people-582", "v4row")}
                            data-ppp={"Swapnil Rawal"}
                            data-native-key="people-582"
                            onClick={(event) => ui.activate("people-582", event)}
                          >
                            <td data-native-key="people-583">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-584"
                              >
                                <span
                                  className={ui.className("people-585", "avt")}
                                  title={"Swapnil Rawal"}
                                  style={{
                                    background: "#2563EB",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-585"
                                >
                                  {ui.text("people-586", "SR")}
                                </span>
                                <span data-native-key="people-587">
                                  <b data-native-key="people-588">{ui.text("people-589", "Swapnil Rawal")}</b>
                                  <small data-native-key="people-590">
                                    {ui.text("people-591", "Accounts Executive")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-592">
                              <span
                                className={ui.className("people-593", "role Member")}
                                data-native-key="people-593"
                              >
                                {ui.text("people-594", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-595">
                              {ui.text("people-596", "Head office · LB Nagar")}
                              <small data-native-key="people-597">
                                {ui.text("people-598", "Hyderabad, Telangana")}
                              </small>
                            </td>
                            <td data-native-key="people-599">{ui.text("people-600", "Priya")}</td>
                            <td data-native-key="people-601">
                              <span
                                className={ui.className("people-602", "v4att g")}
                                data-native-key="people-602"
                              >
                                {ui.text("people-603", "Present")}
                              </span>
                              <small data-native-key="people-604">
                                {ui.text("people-605", "in 08:52 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-606", "v4ct")} data-native-key="people-606">
                              <a
                                href={"tel:+919000010009"}
                                title={"Call Swapnil Rawal"}
                                data-native-key="people-607"
                                onClick={(event) => ui.activate("people-607", event)}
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
                                  data-native-key="people-608"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-609"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010009"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Swapnil Rawal"}
                                data-native-key="people-610"
                                onClick={(event) => ui.activate("people-610", event)}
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
                                  data-native-key="people-611"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-612"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-613"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:swapnil@clearenergy.ai"}
                                title={"Email Swapnil Rawal"}
                                data-native-key="people-614"
                                onClick={(event) => ui.activate("people-614", event)}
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
                                  data-native-key="people-615"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-616"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-617"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-618") && (
                          <tr
                            className={ui.className("people-618", "v4row")}
                            data-ppp={"Ravi Teja"}
                            data-native-key="people-618"
                            onClick={(event) => ui.activate("people-618", event)}
                          >
                            <td data-native-key="people-619">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-620"
                              >
                                <span
                                  className={ui.className("people-621", "avt")}
                                  title={"Ravi Teja"}
                                  style={{
                                    background: "#B45309",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-621"
                                >
                                  {ui.text("people-622", "RT")}
                                </span>
                                <span data-native-key="people-623">
                                  <b data-native-key="people-624">{ui.text("people-625", "Ravi Teja")}</b>
                                  <small data-native-key="people-626">
                                    {ui.text("people-627", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-628">
                              <span
                                className={ui.className("people-629", "role Member")}
                                data-native-key="people-629"
                              >
                                {ui.text("people-630", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-631">
                              {ui.text("people-632", "Head office · LB Nagar")}
                              <small data-native-key="people-633">
                                {ui.text("people-634", "Bengaluru, Karnataka")}
                              </small>
                            </td>
                            <td data-native-key="people-635">{ui.text("people-636", "Priya")}</td>
                            <td data-native-key="people-637">
                              <span
                                className={ui.className("people-638", "v4att g")}
                                data-native-key="people-638"
                              >
                                {ui.text("people-639", "Present")}
                              </span>
                              <small data-native-key="people-640">
                                {ui.text("people-641", "in 09:22 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-642", "v4ct")} data-native-key="people-642">
                              <a
                                href={"tel:+919000010010"}
                                title={"Call Ravi Teja"}
                                data-native-key="people-643"
                                onClick={(event) => ui.activate("people-643", event)}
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
                                  data-native-key="people-644"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-645"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010010"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Ravi Teja"}
                                data-native-key="people-646"
                                onClick={(event) => ui.activate("people-646", event)}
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
                                  data-native-key="people-647"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-648"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-649"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:ravi.teja@clearenergy.ai"}
                                title={"Email Ravi Teja"}
                                data-native-key="people-650"
                                onClick={(event) => ui.activate("people-650", event)}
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
                                  data-native-key="people-651"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-652"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-653"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-654") && (
                          <tr
                            className={ui.className("people-654", "v4row")}
                            data-ppp={"Bijay Nayak"}
                            data-native-key="people-654"
                            onClick={(event) => ui.activate("people-654", event)}
                          >
                            <td data-native-key="people-655">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-656"
                              >
                                <span
                                  className={ui.className("people-657", "avt")}
                                  title={"Bijay Nayak"}
                                  style={{
                                    background: "#0E7490",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-657"
                                >
                                  {ui.text("people-658", "BN")}
                                </span>
                                <span data-native-key="people-659">
                                  <b data-native-key="people-660">{ui.text("people-661", "Bijay Nayak")}</b>
                                  <small data-native-key="people-662">
                                    {ui.text("people-663", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-664">
                              <span
                                className={ui.className("people-665", "role Member")}
                                data-native-key="people-665"
                              >
                                {ui.text("people-666", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-667">
                              {ui.text("people-668", "Head office · LB Nagar")}
                              <small data-native-key="people-669">
                                {ui.text("people-670", "Bhubaneswar, Odisha")}
                              </small>
                            </td>
                            <td data-native-key="people-671">{ui.text("people-672", "Dhiraj")}</td>
                            <td data-native-key="people-673">
                              <span
                                className={ui.className("people-674", "v4att g")}
                                data-native-key="people-674"
                              >
                                {ui.text("people-675", "Present")}
                              </span>
                              <small data-native-key="people-676">
                                {ui.text("people-677", "in 08:58 am")}
                              </small>
                            </td>
                            <td className={ui.className("people-678", "v4ct")} data-native-key="people-678">
                              <a
                                href={"tel:+919000010011"}
                                title={"Call Bijay Nayak"}
                                data-native-key="people-679"
                                onClick={(event) => ui.activate("people-679", event)}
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
                                  data-native-key="people-680"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-681"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010011"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Bijay Nayak"}
                                data-native-key="people-682"
                                onClick={(event) => ui.activate("people-682", event)}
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
                                  data-native-key="people-683"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-684"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-685"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:bijay@clearenergy.ai"}
                                title={"Email Bijay Nayak"}
                                data-native-key="people-686"
                                onClick={(event) => ui.activate("people-686", event)}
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
                                  data-native-key="people-687"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-688"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-689"></path>
                                </svg>
                              </a>
                            </td>
                          </tr>
                        )}
                        {ui.visible("people-690") && (
                          <tr
                            className={ui.className("people-690", "v4row")}
                            data-ppp={"Amit Patil"}
                            data-native-key="people-690"
                            onClick={(event) => ui.activate("people-690", event)}
                          >
                            <td data-native-key="people-691">
                              <span
                                style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                                data-native-key="people-692"
                              >
                                <span
                                  className={ui.className("people-693", "avt")}
                                  title={"Amit Patil"}
                                  style={{
                                    background: "#9D174D",
                                    width: "30px",
                                    height: "30px",
                                    fontSize: "11px",
                                  }}
                                  data-native-key="people-693"
                                >
                                  {ui.text("people-694", "AP")}
                                </span>
                                <span data-native-key="people-695">
                                  <b data-native-key="people-696">{ui.text("people-697", "Amit Patil")}</b>
                                  <small data-native-key="people-698">
                                    {ui.text("people-699", "Field Sales Engineer")}
                                  </small>
                                </span>
                              </span>
                            </td>
                            <td data-native-key="people-700">
                              <span
                                className={ui.className("people-701", "role Member")}
                                data-native-key="people-701"
                              >
                                {ui.text("people-702", "Member")}
                              </span>
                            </td>
                            <td data-native-key="people-703">
                              {ui.text("people-704", "Head office · LB Nagar")}
                              <small data-native-key="people-705">
                                {ui.text("people-706", "Pune, Maharashtra")}
                              </small>
                            </td>
                            <td data-native-key="people-707">{ui.text("people-708", "Dhiraj")}</td>
                            <td data-native-key="people-709">
                              <span
                                className={ui.className("people-710", "v4att r")}
                                data-native-key="people-710"
                              >
                                {ui.text("people-711", "Absent")}
                              </span>
                            </td>
                            <td className={ui.className("people-712", "v4ct")} data-native-key="people-712">
                              <a
                                href={"tel:+919000010012"}
                                title={"Call Amit Patil"}
                                data-native-key="people-713"
                                onClick={(event) => ui.activate("people-713", event)}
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
                                  data-native-key="people-714"
                                >
                                  <path
                                    d={
                                      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                                    }
                                    data-native-key="people-715"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"https://wa.me/919000010012"}
                                target={"_blank"}
                                rel={"noopener"}
                                title={"WhatsApp Amit Patil"}
                                data-native-key="people-716"
                                onClick={(event) => ui.activate("people-716", event)}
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
                                  data-native-key="people-717"
                                >
                                  <path
                                    d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                                    data-native-key="people-718"
                                  ></path>
                                  <path
                                    d={
                                      "M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"
                                    }
                                    data-native-key="people-719"
                                  ></path>
                                </svg>
                              </a>
                              <a
                                href={"mailto:amit.patil@clearenergy.ai"}
                                title={"Email Amit Patil"}
                                data-native-key="people-720"
                                onClick={(event) => ui.activate("people-720", event)}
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
                                  data-native-key="people-721"
                                >
                                  <rect
                                    x={"3"}
                                    y={"5"}
                                    width={"18"}
                                    height={"14"}
                                    rx={"2"}
                                    data-native-key="people-722"
                                  ></rect>
                                  <path d={"m3 7 9 6 9-6"} data-native-key="people-723"></path>
                                </svg>
                              </a>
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
        {ui.text("people-724", "\n")}
      </div>
      {ui.text("people-725", "\n")}
      <div className={ui.className("people-726", "toast")} id={"toast"} data-native-key="people-726"></div>
      {ui.text("people-727", "\n\n\n\n")}
    </div>
  );
}

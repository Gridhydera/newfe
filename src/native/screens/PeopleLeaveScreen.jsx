// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleLeaveScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("people-leave-166", "wrap")}
          id={"view"}
          data-native-key="people-leave-166"
        >
          <div className={ui.className("people-leave-167", "v4pg")} data-native-key="people-leave-167">
            <div className={ui.className("people-leave-168", "hd")} data-native-key="people-leave-168">
              <div data-native-key="people-leave-169">
                <h1 data-native-key="people-leave-170">
                  {ui.heading("people-leave-171", "Pe")}
                  <em data-native-key="people-leave-172">{ui.text("people-leave-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-leave-174", "sub")} data-native-key="people-leave-174">
                  {ui.text(
                    "people-leave-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-leave-176", "r")} data-native-key="people-leave-176">
                <button
                  className={ui.className("people-leave-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-leave-177"
                  onClick={(event) => ui.activate("people-leave-177", event)}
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
                    data-native-key="people-leave-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-leave-179"></path>
                  </svg>
                  {ui.text("people-leave-180", "Download")}
                </button>
                <button
                  className={ui.className("people-leave-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-leave-181"
                  onClick={(event) => ui.activate("people-leave-181", event)}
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
                    data-native-key="people-leave-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-leave-183"></path>
                  </svg>
                  {ui.text("people-leave-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-leave-185", "v4kp6")} data-native-key="people-leave-185">
              <a
                href={"#"}
                className={ui.className("people-leave-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-leave-186"
                onClick={(event) => ui.activate("people-leave-186", event)}
              >
                <small data-native-key="people-leave-187">{ui.text("people-leave-188", "In office")}</small>
                <b className={ui.className("people-leave-189", "")} data-native-key="people-leave-189">
                  {ui.text("people-leave-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-leave-191"
                onClick={(event) => ui.activate("people-leave-191", event)}
              >
                <small data-native-key="people-leave-192">
                  {ui.text("people-leave-193", "In the field")}
                </small>
                <b className={ui.className("people-leave-194", "")} data-native-key="people-leave-194">
                  {ui.text("people-leave-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-leave-196"
                onClick={(event) => ui.activate("people-leave-196", event)}
              >
                <small data-native-key="people-leave-197">{ui.text("people-leave-198", "Late today")}</small>
                <b className={ui.className("people-leave-199", "a")} data-native-key="people-leave-199">
                  {ui.text("people-leave-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-leave-201"
                onClick={(event) => ui.activate("people-leave-201", event)}
              >
                <small data-native-key="people-leave-202">{ui.text("people-leave-203", "On leave")}</small>
                <b className={ui.className("people-leave-204", "b")} data-native-key="people-leave-204">
                  {ui.text("people-leave-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-leave-206"
                onClick={(event) => ui.activate("people-leave-206", event)}
              >
                <small data-native-key="people-leave-207">
                  {ui.text("people-leave-208", "Not checked in")}
                </small>
                <b className={ui.className("people-leave-209", "r")} data-native-key="people-leave-209">
                  {ui.text("people-leave-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-leave-211"
                onClick={(event) => ui.activate("people-leave-211", event)}
              >
                <small data-native-key="people-leave-212">
                  {ui.text("people-leave-213", "Leave requests")}
                </small>
                <b className={ui.className("people-leave-214", "a")} data-native-key="people-leave-214">
                  {ui.text("people-leave-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-leave-216", "snav")} data-native-key="people-leave-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                data-native-key="people-leave-217"
                onClick={(event) => ui.activate("people-leave-217", event)}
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
                  data-native-key="people-leave-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-leave-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-leave-220"
                  ></path>
                </svg>
                {ui.text("people-leave-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                data-native-key="people-leave-222"
                onClick={(event) => ui.activate("people-leave-222", event)}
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
                  data-native-key="people-leave-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-leave-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-leave-225"></path>
                </svg>
                {ui.text("people-leave-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                className={ui.className("people-leave-227", "on")}
                data-native-key="people-leave-227"
                onClick={(event) => ui.activate("people-leave-227", event)}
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
                  data-native-key="people-leave-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-leave-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-leave-230"></path>
                </svg>
                {ui.text("people-leave-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                data-native-key="people-leave-232"
                onClick={(event) => ui.activate("people-leave-232", event)}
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
                  data-native-key="people-leave-233"
                >
                  <rect
                    x={"9"}
                    y={"2"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-leave-234"
                  ></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-leave-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-leave-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-leave-237"></path>
                </svg>
                {ui.text("people-leave-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-leave-239"
                onClick={(event) => ui.activate("people-leave-239", event)}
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
                  data-native-key="people-leave-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-leave-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-leave-242"
                  ></path>
                </svg>
                {ui.text("people-leave-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-leave-244">
              <div className={ui.className("people-leave-245", "v4grid2")} data-native-key="people-leave-245">
                <div data-native-key="people-leave-246">
                  <section
                    className={ui.className("people-leave-247", "v4card")}
                    id={"pl-out"}
                    data-native-key="people-leave-247"
                  >
                    <div
                      className={ui.className("people-leave-248", "v4ch")}
                      data-native-key="people-leave-248"
                    >
                      <h3 data-native-key="people-leave-249">
                        {ui.text("people-leave-250", "Out today · 1")}
                      </h3>
                    </div>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-251", "v4wk")}
                      data-pplv={"LV-0396"}
                      data-native-key="people-leave-251"
                      onClick={(event) => ui.activate("people-leave-251", event)}
                    >
                      <span
                        className={ui.className("people-leave-252", "v4wd")}
                        data-native-key="people-leave-252"
                      >
                        <span
                          className={ui.className("people-leave-253", "avt")}
                          title={"Naveen Kumar S"}
                          style={{ background: "#6B5BD6", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="people-leave-253"
                        >
                          {ui.text("people-leave-254", "NK")}
                        </span>
                      </span>
                      <span data-native-key="people-leave-255">
                        <b data-native-key="people-leave-256">
                          {ui.text("people-leave-257", "Naveen Kumar S")}
                        </b>
                        {ui.text("people-leave-258", " · Casual Leave · back on 05 Dec")}
                      </span>
                    </a>
                  </section>
                  <section
                    className={ui.className("people-leave-259", "v4card")}
                    id={"pl-up"}
                    data-native-key="people-leave-259"
                  >
                    <div
                      className={ui.className("people-leave-260", "v4ch")}
                      data-native-key="people-leave-260"
                    >
                      <h3
                        data-native-key="people-leave-261"
                        onClick={(event) => ui.fold("people-leave-261", event)}
                      >
                        {ui.text("people-leave-262", "Upcoming · approved and pending")}
                      </h3>
                      <a
                        href={"#"}
                        className={ui.className("people-leave-263", "v4l")}
                        data-ppopen={"leave-appeals"}
                        data-native-key="people-leave-263"
                        onClick={(event) => ui.activate("people-leave-263", event)}
                      >
                        {ui.text("people-leave-264", "Leave requests →")}
                      </a>
                    </div>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-265", "v4wk")}
                      data-pplv={"LV-0396"}
                      data-native-key="people-leave-265"
                      onClick={(event) => ui.activate("people-leave-265", event)}
                    >
                      <span
                        className={ui.className("people-leave-266", "v4wd")}
                        data-native-key="people-leave-266"
                      >
                        <b data-native-key="people-leave-267">{ui.text("people-leave-268", "3")}</b>
                        {ui.text("people-leave-269", "Dec")}
                      </span>
                      <span data-native-key="people-leave-270">
                        <span
                          className={ui.className("people-leave-271", "avt")}
                          title={"Naveen Kumar S"}
                          style={{ background: "#6B5BD6", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="people-leave-271"
                        >
                          {ui.text("people-leave-272", "NK")}
                        </span>
                        {ui.text("people-leave-273", " ")}
                        <b data-native-key="people-leave-274">
                          {ui.text("people-leave-275", "Naveen Kumar S")}
                        </b>
                        {ui.text("people-leave-276", " · Casual Leave · 2 days ")}
                        <span
                          className={ui.className("people-leave-277", "ls Approved")}
                          data-native-key="people-leave-277"
                        >
                          {ui.text("people-leave-278", "Approved")}
                        </span>
                      </span>
                    </a>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-279", "v4wk")}
                      data-pplv={"LV-0381"}
                      data-native-key="people-leave-279"
                      onClick={(event) => ui.activate("people-leave-279", event)}
                    >
                      <span
                        className={ui.className("people-leave-280", "v4wd")}
                        data-native-key="people-leave-280"
                      >
                        <b data-native-key="people-leave-281">{ui.text("people-leave-282", "5")}</b>
                        {ui.text("people-leave-283", "Dec")}
                      </span>
                      <span data-native-key="people-leave-284">
                        <span
                          className={ui.className("people-leave-285", "avt")}
                          title={"Akshay"}
                          style={{ background: "#A855F7", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="people-leave-285"
                        >
                          {ui.text("people-leave-286", "A")}
                        </span>
                        {ui.text("people-leave-287", " ")}
                        <b data-native-key="people-leave-288">{ui.text("people-leave-289", "Akshay")}</b>
                        {ui.text("people-leave-290", " · Casual Leave · 1 day ")}
                        <span
                          className={ui.className("people-leave-291", "ls Approved")}
                          data-native-key="people-leave-291"
                        >
                          {ui.text("people-leave-292", "Approved")}
                        </span>
                      </span>
                    </a>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-293", "v4wk")}
                      data-pplv={"LV-0397"}
                      data-native-key="people-leave-293"
                      onClick={(event) => ui.activate("people-leave-293", event)}
                    >
                      <span
                        className={ui.className("people-leave-294", "v4wd")}
                        data-native-key="people-leave-294"
                      >
                        <b data-native-key="people-leave-295">{ui.text("people-leave-296", "10")}</b>
                        {ui.text("people-leave-297", "Dec")}
                      </span>
                      <span data-native-key="people-leave-298">
                        <span
                          className={ui.className("people-leave-299", "avt")}
                          title={"Akshay"}
                          style={{ background: "#A855F7", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="people-leave-299"
                        >
                          {ui.text("people-leave-300", "A")}
                        </span>
                        {ui.text("people-leave-301", " ")}
                        <b data-native-key="people-leave-302">{ui.text("people-leave-303", "Akshay")}</b>
                        {ui.text("people-leave-304", " · Work From Home · 1 day ")}
                        <span
                          className={ui.className("people-leave-305", "ls Pending")}
                          data-native-key="people-leave-305"
                        >
                          {ui.text("people-leave-306", "Pending")}
                        </span>
                      </span>
                    </a>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-307", "v4wk")}
                      data-pplv={"LV-0384"}
                      data-native-key="people-leave-307"
                      onClick={(event) => ui.activate("people-leave-307", event)}
                    >
                      <span
                        className={ui.className("people-leave-308", "v4wd")}
                        data-native-key="people-leave-308"
                      >
                        <b data-native-key="people-leave-309">{ui.text("people-leave-310", "22")}</b>
                        {ui.text("people-leave-311", "Dec")}
                      </span>
                      <span data-native-key="people-leave-312">
                        <span
                          className={ui.className("people-leave-313", "avt")}
                          title={"Priya"}
                          style={{ background: "#2F5D8A", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="people-leave-313"
                        >
                          {ui.text("people-leave-314", "P")}
                        </span>
                        {ui.text("people-leave-315", " ")}
                        <b data-native-key="people-leave-316">{ui.text("people-leave-317", "Priya")}</b>
                        {ui.text("people-leave-318", " · Earned Leave · 2 days ")}
                        <span
                          className={ui.className("people-leave-319", "ls Approved")}
                          data-native-key="people-leave-319"
                        >
                          {ui.text("people-leave-320", "Approved")}
                        </span>
                      </span>
                    </a>
                  </section>
                </div>
                <div data-native-key="people-leave-321">
                  <section
                    className={ui.className("people-leave-322", "v4card")}
                    id={"pl-bal"}
                    data-native-key="people-leave-322"
                  >
                    <div
                      className={ui.className("people-leave-323", "v4ch")}
                      data-native-key="people-leave-323"
                    >
                      <h3
                        data-native-key="people-leave-324"
                        onClick={(event) => ui.fold("people-leave-324", event)}
                      >
                        {ui.text("people-leave-325", "Balances · 2026")}
                      </h3>
                      <a
                        href={"#"}
                        className={ui.className("people-leave-326", "v4l")}
                        data-ppopen={"reporting-timings:leave"}
                        data-native-key="people-leave-326"
                        onClick={(event) => ui.activate("people-leave-326", event)}
                      >
                        {ui.text("people-leave-327", "Leave policy →")}
                      </a>
                    </div>
                    <div
                      className={ui.className("people-leave-328", "tw")}
                      data-native-key="people-leave-328"
                    >
                      <table
                        className={ui.className("people-leave-329", "at v4tbl")}
                        data-native-key="people-leave-329"
                      >
                        <tbody data-native-key="people-leave-330">
                          {ui.rows(
                            "people-leave-330",
                            <>
                              <tr
                                data-native-key="people-leave-331"
                                onClick={(event) => ui.activate("people-leave-331", event)}
                              >
                                <th
                                  data-native-key="people-leave-332"
                                  onClick={(event) => ui.activate("people-leave-332", event)}
                                >
                                  {ui.text("people-leave-333", "Person")}
                                </th>
                                <th
                                  className={ui.className("people-leave-334", "r")}
                                  data-native-key="people-leave-334"
                                  onClick={(event) => ui.activate("people-leave-334", event)}
                                >
                                  {ui.text("people-leave-335", "Casual")}
                                </th>
                                <th
                                  className={ui.className("people-leave-336", "r")}
                                  data-native-key="people-leave-336"
                                  onClick={(event) => ui.activate("people-leave-336", event)}
                                >
                                  {ui.text("people-leave-337", "Sick")}
                                </th>
                                <th
                                  className={ui.className("people-leave-338", "r")}
                                  data-native-key="people-leave-338"
                                  onClick={(event) => ui.activate("people-leave-338", event)}
                                >
                                  {ui.text("people-leave-339", "Earned")}
                                </th>
                                <th
                                  className={ui.className("people-leave-340", "r")}
                                  data-native-key="people-leave-340"
                                  onClick={(event) => ui.activate("people-leave-340", event)}
                                >
                                  {ui.text("people-leave-341", "Work From Home")}
                                </th>
                                <th
                                  className={ui.className("people-leave-342", "r")}
                                  data-native-key="people-leave-342"
                                  onClick={(event) => ui.activate("people-leave-342", event)}
                                >
                                  {ui.text("people-leave-343", "Emergency")}
                                </th>
                                <th
                                  className={ui.className("people-leave-344", "r")}
                                  data-native-key="people-leave-344"
                                  onClick={(event) => ui.activate("people-leave-344", event)}
                                >
                                  {ui.text("people-leave-345", "Comp-off")}
                                </th>
                              </tr>
                              {ui.visible("people-leave-346") && (
                                <tr
                                  className={ui.className("people-leave-346", "v4row")}
                                  data-ppp={"Rajender Reddy"}
                                  data-native-key="people-leave-346"
                                  onClick={(event) => ui.activate("people-leave-346", event)}
                                >
                                  <td data-native-key="people-leave-347">
                                    <b data-native-key="people-leave-348">
                                      {ui.text("people-leave-349", "Rajender Reddy")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-350", "r")}
                                    data-native-key="people-leave-350"
                                  >
                                    {ui.text("people-leave-351", "6")}
                                    <small data-native-key="people-leave-352">
                                      {ui.text("people-leave-353", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-354", "r")}
                                    data-native-key="people-leave-354"
                                  >
                                    {ui.text("people-leave-355", "6")}
                                    <small data-native-key="people-leave-356">
                                      {ui.text("people-leave-357", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-358", "r")}
                                    data-native-key="people-leave-358"
                                  >
                                    {ui.text("people-leave-359", "12")}
                                    <small data-native-key="people-leave-360">
                                      {ui.text("people-leave-361", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-362", "r")}
                                    data-native-key="people-leave-362"
                                  >
                                    {ui.text("people-leave-363", "1")}
                                    <small data-native-key="people-leave-364">
                                      {ui.text("people-leave-365", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-366", "r")}
                                    data-native-key="people-leave-366"
                                  >
                                    {ui.text("people-leave-367", "0")}
                                    <small data-native-key="people-leave-368">
                                      {ui.text("people-leave-369", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-370", "r")}
                                    data-native-key="people-leave-370"
                                  >
                                    {ui.text("people-leave-371", "0")}
                                    <small data-native-key="people-leave-372">
                                      {ui.text("people-leave-373", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-374") && (
                                <tr
                                  className={ui.className("people-leave-374", "v4row")}
                                  data-ppp={"Naveen Kumar S"}
                                  data-native-key="people-leave-374"
                                  onClick={(event) => ui.activate("people-leave-374", event)}
                                >
                                  <td data-native-key="people-leave-375">
                                    <b data-native-key="people-leave-376">
                                      {ui.text("people-leave-377", "Naveen Kumar S")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-378", "r")}
                                    data-native-key="people-leave-378"
                                  >
                                    {ui.text("people-leave-379", "4")}
                                    <small data-native-key="people-leave-380">
                                      {ui.text("people-leave-381", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-382", "r")}
                                    data-native-key="people-leave-382"
                                  >
                                    {ui.text("people-leave-383", "6")}
                                    <small data-native-key="people-leave-384">
                                      {ui.text("people-leave-385", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-386", "r")}
                                    data-native-key="people-leave-386"
                                  >
                                    {ui.text("people-leave-387", "12")}
                                    <small data-native-key="people-leave-388">
                                      {ui.text("people-leave-389", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-390", "r")}
                                    data-native-key="people-leave-390"
                                  >
                                    {ui.text("people-leave-391", "1")}
                                    <small data-native-key="people-leave-392">
                                      {ui.text("people-leave-393", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-394", "r")}
                                    data-native-key="people-leave-394"
                                  >
                                    {ui.text("people-leave-395", "0")}
                                    <small data-native-key="people-leave-396">
                                      {ui.text("people-leave-397", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-398", "r")}
                                    data-native-key="people-leave-398"
                                  >
                                    {ui.text("people-leave-399", "0")}
                                    <small data-native-key="people-leave-400">
                                      {ui.text("people-leave-401", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-402") && (
                                <tr
                                  className={ui.className("people-leave-402", "v4row")}
                                  data-ppp={"Dhiraj"}
                                  data-native-key="people-leave-402"
                                  onClick={(event) => ui.activate("people-leave-402", event)}
                                >
                                  <td data-native-key="people-leave-403">
                                    <b data-native-key="people-leave-404">
                                      {ui.text("people-leave-405", "Dhiraj")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-406", "r")}
                                    data-native-key="people-leave-406"
                                  >
                                    {ui.text("people-leave-407", "6")}
                                    <small data-native-key="people-leave-408">
                                      {ui.text("people-leave-409", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-410", "r")}
                                    data-native-key="people-leave-410"
                                  >
                                    {ui.text("people-leave-411", "6")}
                                    <small data-native-key="people-leave-412">
                                      {ui.text("people-leave-413", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-414", "r")}
                                    data-native-key="people-leave-414"
                                  >
                                    {ui.text("people-leave-415", "12")}
                                    <small data-native-key="people-leave-416">
                                      {ui.text("people-leave-417", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-418", "r")}
                                    data-native-key="people-leave-418"
                                  >
                                    {ui.text("people-leave-419", "1")}
                                    <small data-native-key="people-leave-420">
                                      {ui.text("people-leave-421", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-422", "r")}
                                    data-native-key="people-leave-422"
                                  >
                                    {ui.text("people-leave-423", "0")}
                                    <small data-native-key="people-leave-424">
                                      {ui.text("people-leave-425", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-426", "r")}
                                    data-native-key="people-leave-426"
                                  >
                                    {ui.text("people-leave-427", "0")}
                                    <small data-native-key="people-leave-428">
                                      {ui.text("people-leave-429", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-430") && (
                                <tr
                                  className={ui.className("people-leave-430", "v4row")}
                                  data-ppp={"Priya"}
                                  data-native-key="people-leave-430"
                                  onClick={(event) => ui.activate("people-leave-430", event)}
                                >
                                  <td data-native-key="people-leave-431">
                                    <b data-native-key="people-leave-432">
                                      {ui.text("people-leave-433", "Priya")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-434", "r")}
                                    data-native-key="people-leave-434"
                                  >
                                    {ui.text("people-leave-435", "6")}
                                    <small data-native-key="people-leave-436">
                                      {ui.text("people-leave-437", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-438", "r")}
                                    data-native-key="people-leave-438"
                                  >
                                    {ui.text("people-leave-439", "6")}
                                    <small data-native-key="people-leave-440">
                                      {ui.text("people-leave-441", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-442", "r")}
                                    data-native-key="people-leave-442"
                                  >
                                    {ui.text("people-leave-443", "10")}
                                    <small data-native-key="people-leave-444">
                                      {ui.text("people-leave-445", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-446", "r")}
                                    data-native-key="people-leave-446"
                                  >
                                    {ui.text("people-leave-447", "1")}
                                    <small data-native-key="people-leave-448">
                                      {ui.text("people-leave-449", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-450", "r")}
                                    data-native-key="people-leave-450"
                                  >
                                    {ui.text("people-leave-451", "0")}
                                    <small data-native-key="people-leave-452">
                                      {ui.text("people-leave-453", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-454", "r")}
                                    data-native-key="people-leave-454"
                                  >
                                    {ui.text("people-leave-455", "0")}
                                    <small data-native-key="people-leave-456">
                                      {ui.text("people-leave-457", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-458") && (
                                <tr
                                  className={ui.className("people-leave-458", "v4row")}
                                  data-ppp={"Sneha Verma"}
                                  data-native-key="people-leave-458"
                                  onClick={(event) => ui.activate("people-leave-458", event)}
                                >
                                  <td data-native-key="people-leave-459">
                                    <b data-native-key="people-leave-460">
                                      {ui.text("people-leave-461", "Sneha Verma")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-462", "r")}
                                    data-native-key="people-leave-462"
                                  >
                                    {ui.text("people-leave-463", "5")}
                                    <small data-native-key="people-leave-464">
                                      {ui.text("people-leave-465", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-466", "r")}
                                    data-native-key="people-leave-466"
                                  >
                                    {ui.text("people-leave-467", "6")}
                                    <small data-native-key="people-leave-468">
                                      {ui.text("people-leave-469", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-470", "r")}
                                    data-native-key="people-leave-470"
                                  >
                                    {ui.text("people-leave-471", "12")}
                                    <small data-native-key="people-leave-472">
                                      {ui.text("people-leave-473", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-474", "r")}
                                    data-native-key="people-leave-474"
                                  >
                                    {ui.text("people-leave-475", "1")}
                                    <small data-native-key="people-leave-476">
                                      {ui.text("people-leave-477", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-478", "r")}
                                    data-native-key="people-leave-478"
                                  >
                                    {ui.text("people-leave-479", "0")}
                                    <small data-native-key="people-leave-480">
                                      {ui.text("people-leave-481", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-482", "r")}
                                    data-native-key="people-leave-482"
                                  >
                                    {ui.text("people-leave-483", "0")}
                                    <small data-native-key="people-leave-484">
                                      {ui.text("people-leave-485", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-486") && (
                                <tr
                                  className={ui.className("people-leave-486", "v4row")}
                                  data-ppp={"Akshay"}
                                  data-native-key="people-leave-486"
                                  onClick={(event) => ui.activate("people-leave-486", event)}
                                >
                                  <td data-native-key="people-leave-487">
                                    <b data-native-key="people-leave-488">
                                      {ui.text("people-leave-489", "Akshay")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-490", "r")}
                                    data-native-key="people-leave-490"
                                  >
                                    {ui.text("people-leave-491", "5")}
                                    <small data-native-key="people-leave-492">
                                      {ui.text("people-leave-493", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-494", "r")}
                                    data-native-key="people-leave-494"
                                  >
                                    {ui.text("people-leave-495", "6")}
                                    <small data-native-key="people-leave-496">
                                      {ui.text("people-leave-497", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-498", "r")}
                                    data-native-key="people-leave-498"
                                  >
                                    {ui.text("people-leave-499", "12")}
                                    <small data-native-key="people-leave-500">
                                      {ui.text("people-leave-501", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-502", "r")}
                                    data-native-key="people-leave-502"
                                  >
                                    {ui.text("people-leave-503", "1")}
                                    <small data-native-key="people-leave-504">
                                      {ui.text("people-leave-505", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-506", "r")}
                                    data-native-key="people-leave-506"
                                  >
                                    {ui.text("people-leave-507", "0")}
                                    <small data-native-key="people-leave-508">
                                      {ui.text("people-leave-509", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-510", "r")}
                                    data-native-key="people-leave-510"
                                  >
                                    {ui.text("people-leave-511", "1")}
                                    <small data-native-key="people-leave-512">
                                      {ui.text("people-leave-513", "of 1")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-514") && (
                                <tr
                                  className={ui.className("people-leave-514", "v4row")}
                                  data-ppp={"Ravi Kumar"}
                                  data-native-key="people-leave-514"
                                  onClick={(event) => ui.activate("people-leave-514", event)}
                                >
                                  <td data-native-key="people-leave-515">
                                    <b data-native-key="people-leave-516">
                                      {ui.text("people-leave-517", "Ravi Kumar")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-518", "r")}
                                    data-native-key="people-leave-518"
                                  >
                                    {ui.text("people-leave-519", "6")}
                                    <small data-native-key="people-leave-520">
                                      {ui.text("people-leave-521", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-522", "r")}
                                    data-native-key="people-leave-522"
                                  >
                                    {ui.text("people-leave-523", "6")}
                                    <small data-native-key="people-leave-524">
                                      {ui.text("people-leave-525", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-526", "r")}
                                    data-native-key="people-leave-526"
                                  >
                                    {ui.text("people-leave-527", "12")}
                                    <small data-native-key="people-leave-528">
                                      {ui.text("people-leave-529", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-530", "r")}
                                    data-native-key="people-leave-530"
                                  >
                                    {ui.text("people-leave-531", "1")}
                                    <small data-native-key="people-leave-532">
                                      {ui.text("people-leave-533", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-534", "r")}
                                    data-native-key="people-leave-534"
                                  >
                                    {ui.text("people-leave-535", "0")}
                                    <small data-native-key="people-leave-536">
                                      {ui.text("people-leave-537", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-538", "r")}
                                    data-native-key="people-leave-538"
                                  >
                                    {ui.text("people-leave-539", "1")}
                                    <small data-native-key="people-leave-540">
                                      {ui.text("people-leave-541", "of 1")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-542") && (
                                <tr
                                  className={ui.className("people-leave-542", "v4row")}
                                  data-ppp={"Anil"}
                                  data-native-key="people-leave-542"
                                  onClick={(event) => ui.activate("people-leave-542", event)}
                                >
                                  <td data-native-key="people-leave-543">
                                    <b data-native-key="people-leave-544">
                                      {ui.text("people-leave-545", "Anil")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-546", "r")}
                                    data-native-key="people-leave-546"
                                  >
                                    {ui.text("people-leave-547", "6")}
                                    <small data-native-key="people-leave-548">
                                      {ui.text("people-leave-549", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-550", "r")}
                                    data-native-key="people-leave-550"
                                  >
                                    {ui.text("people-leave-551", "6")}
                                    <small data-native-key="people-leave-552">
                                      {ui.text("people-leave-553", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-554", "r")}
                                    data-native-key="people-leave-554"
                                  >
                                    {ui.text("people-leave-555", "12")}
                                    <small data-native-key="people-leave-556">
                                      {ui.text("people-leave-557", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-558", "r")}
                                    data-native-key="people-leave-558"
                                  >
                                    {ui.text("people-leave-559", "1")}
                                    <small data-native-key="people-leave-560">
                                      {ui.text("people-leave-561", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-562", "r")}
                                    data-native-key="people-leave-562"
                                  >
                                    {ui.text("people-leave-563", "0")}
                                    <small data-native-key="people-leave-564">
                                      {ui.text("people-leave-565", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-566", "r")}
                                    data-native-key="people-leave-566"
                                  >
                                    {ui.text("people-leave-567", "1")}
                                    <small data-native-key="people-leave-568">
                                      {ui.text("people-leave-569", "of 1")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-570") && (
                                <tr
                                  className={ui.className("people-leave-570", "v4row")}
                                  data-ppp={"Swapnil Rawal"}
                                  data-native-key="people-leave-570"
                                  onClick={(event) => ui.activate("people-leave-570", event)}
                                >
                                  <td data-native-key="people-leave-571">
                                    <b data-native-key="people-leave-572">
                                      {ui.text("people-leave-573", "Swapnil Rawal")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-574", "r")}
                                    data-native-key="people-leave-574"
                                  >
                                    {ui.text("people-leave-575", "5")}
                                    <small data-native-key="people-leave-576">
                                      {ui.text("people-leave-577", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-578", "r")}
                                    data-native-key="people-leave-578"
                                  >
                                    {ui.text("people-leave-579", "5")}
                                    <small data-native-key="people-leave-580">
                                      {ui.text("people-leave-581", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-582", "r")}
                                    data-native-key="people-leave-582"
                                  >
                                    {ui.text("people-leave-583", "12")}
                                    <small data-native-key="people-leave-584">
                                      {ui.text("people-leave-585", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-586", "r")}
                                    data-native-key="people-leave-586"
                                  >
                                    {ui.text("people-leave-587", "1")}
                                    <small data-native-key="people-leave-588">
                                      {ui.text("people-leave-589", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-590", "r")}
                                    data-native-key="people-leave-590"
                                  >
                                    {ui.text("people-leave-591", "0")}
                                    <small data-native-key="people-leave-592">
                                      {ui.text("people-leave-593", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-594", "r")}
                                    data-native-key="people-leave-594"
                                  >
                                    {ui.text("people-leave-595", "0")}
                                    <small data-native-key="people-leave-596">
                                      {ui.text("people-leave-597", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-598") && (
                                <tr
                                  className={ui.className("people-leave-598", "v4row")}
                                  data-ppp={"Ravi Teja"}
                                  data-native-key="people-leave-598"
                                  onClick={(event) => ui.activate("people-leave-598", event)}
                                >
                                  <td data-native-key="people-leave-599">
                                    <b data-native-key="people-leave-600">
                                      {ui.text("people-leave-601", "Ravi Teja")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-602", "r")}
                                    data-native-key="people-leave-602"
                                  >
                                    {ui.text("people-leave-603", "6")}
                                    <small data-native-key="people-leave-604">
                                      {ui.text("people-leave-605", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-606", "r")}
                                    data-native-key="people-leave-606"
                                  >
                                    {ui.text("people-leave-607", "6")}
                                    <small data-native-key="people-leave-608">
                                      {ui.text("people-leave-609", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-610", "r")}
                                    data-native-key="people-leave-610"
                                  >
                                    {ui.text("people-leave-611", "12")}
                                    <small data-native-key="people-leave-612">
                                      {ui.text("people-leave-613", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-614", "r")}
                                    data-native-key="people-leave-614"
                                  >
                                    {ui.text("people-leave-615", "1")}
                                    <small data-native-key="people-leave-616">
                                      {ui.text("people-leave-617", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-618", "r")}
                                    data-native-key="people-leave-618"
                                  >
                                    {ui.text("people-leave-619", "0")}
                                    <small data-native-key="people-leave-620">
                                      {ui.text("people-leave-621", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-622", "r")}
                                    data-native-key="people-leave-622"
                                  >
                                    {ui.text("people-leave-623", "0")}
                                    <small data-native-key="people-leave-624">
                                      {ui.text("people-leave-625", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-626") && (
                                <tr
                                  className={ui.className("people-leave-626", "v4row")}
                                  data-ppp={"Bijay Nayak"}
                                  data-native-key="people-leave-626"
                                  onClick={(event) => ui.activate("people-leave-626", event)}
                                >
                                  <td data-native-key="people-leave-627">
                                    <b data-native-key="people-leave-628">
                                      {ui.text("people-leave-629", "Bijay Nayak")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-630", "r")}
                                    data-native-key="people-leave-630"
                                  >
                                    {ui.text("people-leave-631", "6")}
                                    <small data-native-key="people-leave-632">
                                      {ui.text("people-leave-633", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-634", "r")}
                                    data-native-key="people-leave-634"
                                  >
                                    {ui.text("people-leave-635", "6")}
                                    <small data-native-key="people-leave-636">
                                      {ui.text("people-leave-637", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-638", "r")}
                                    data-native-key="people-leave-638"
                                  >
                                    {ui.text("people-leave-639", "12")}
                                    <small data-native-key="people-leave-640">
                                      {ui.text("people-leave-641", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-642", "r")}
                                    data-native-key="people-leave-642"
                                  >
                                    {ui.text("people-leave-643", "1")}
                                    <small data-native-key="people-leave-644">
                                      {ui.text("people-leave-645", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-646", "r")}
                                    data-native-key="people-leave-646"
                                  >
                                    {ui.text("people-leave-647", "0")}
                                    <small data-native-key="people-leave-648">
                                      {ui.text("people-leave-649", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-650", "r")}
                                    data-native-key="people-leave-650"
                                  >
                                    {ui.text("people-leave-651", "0")}
                                    <small data-native-key="people-leave-652">
                                      {ui.text("people-leave-653", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-654") && (
                                <tr
                                  className={ui.className("people-leave-654", "v4row")}
                                  data-ppp={"Amit Patil"}
                                  data-native-key="people-leave-654"
                                  onClick={(event) => ui.activate("people-leave-654", event)}
                                >
                                  <td data-native-key="people-leave-655">
                                    <b data-native-key="people-leave-656">
                                      {ui.text("people-leave-657", "Amit Patil")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-658", "r")}
                                    data-native-key="people-leave-658"
                                  >
                                    {ui.text("people-leave-659", "6")}
                                    <small data-native-key="people-leave-660">
                                      {ui.text("people-leave-661", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-662", "r")}
                                    data-native-key="people-leave-662"
                                  >
                                    {ui.text("people-leave-663", "6")}
                                    <small data-native-key="people-leave-664">
                                      {ui.text("people-leave-665", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-666", "r")}
                                    data-native-key="people-leave-666"
                                  >
                                    {ui.text("people-leave-667", "12")}
                                    <small data-native-key="people-leave-668">
                                      {ui.text("people-leave-669", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-670", "r")}
                                    data-native-key="people-leave-670"
                                  >
                                    {ui.text("people-leave-671", "1")}
                                    <small data-native-key="people-leave-672">
                                      {ui.text("people-leave-673", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-674", "r")}
                                    data-native-key="people-leave-674"
                                  >
                                    {ui.text("people-leave-675", "0")}
                                    <small data-native-key="people-leave-676">
                                      {ui.text("people-leave-677", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-678", "r")}
                                    data-native-key="people-leave-678"
                                  >
                                    {ui.text("people-leave-679", "0")}
                                    <small data-native-key="people-leave-680">
                                      {ui.text("people-leave-681", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                            </>,
                          )}
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <button
                    className={ui.className("people-leave-682", "btn pri")}
                    id={"ppapply"}
                    type={"button"}
                    data-native-key="people-leave-682"
                    onClick={(event) => ui.activate("people-leave-682", event)}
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
                      data-native-key="people-leave-683"
                    >
                      <path d={"M12 5v14M5 12h14"} data-native-key="people-leave-684"></path>
                    </svg>
                    {ui.text("people-leave-685", "Apply leave")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="people-leave">
      <aside className={ui.className("people-leave-1", "side")} data-native-key="people-leave-1">
        {ui.text("people-leave-2", "\n  ")}
        <div className={ui.className("people-leave-3", "brand")} data-native-key="people-leave-3">
          <img
            className={ui.className("people-leave-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="people-leave-4"
          />
        </div>
        {ui.text("people-leave-5", "\n  ")}
        <nav
          className={ui.className("people-leave-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="people-leave-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="people-leave-7"
            onClick={(event) => ui.activate("people-leave-7", event)}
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
              data-native-key="people-leave-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="people-leave-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="people-leave-10"></path>
            </svg>
            {ui.text("people-leave-11", "Today")}
            <span className={ui.className("people-leave-12", "nw")} data-native-key="people-leave-12">
              {ui.text("people-leave-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="people-leave-14"
            onClick={(event) => ui.activate("people-leave-14", event)}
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
              data-native-key="people-leave-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="people-leave-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="people-leave-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="people-leave-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="people-leave-19"></rect>
            </svg>
            {ui.text("people-leave-20", "Dashboard")}
            <span className={ui.className("people-leave-21", "nw")} data-native-key="people-leave-21">
              {ui.text("people-leave-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="people-leave-23"
            onClick={(event) => ui.activate("people-leave-23", event)}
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
              data-native-key="people-leave-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="people-leave-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="people-leave-26"></path>
            </svg>
            {ui.text("people-leave-27", "Tasks")}
            <span
              className={ui.className("people-leave-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="people-leave-28"
              onClick={(event) => ui.activate("people-leave-28", event)}
            >
              {ui.text("people-leave-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="people-leave-30"
            onClick={(event) => ui.activate("people-leave-30", event)}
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
              data-native-key="people-leave-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="people-leave-32"></path>
            </svg>
            {ui.text("people-leave-33", "Leads")}
            <span
              className={ui.className("people-leave-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="people-leave-34"
              onClick={(event) => ui.activate("people-leave-34", event)}
            >
              {ui.text("people-leave-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="people-leave-36"
            onClick={(event) => ui.activate("people-leave-36", event)}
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
              data-native-key="people-leave-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="people-leave-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="people-leave-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="people-leave-40"></circle>
            </svg>
            {ui.text("people-leave-41", "Vendors")}
            <span
              className={ui.className("people-leave-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="people-leave-42"
              onClick={(event) => ui.activate("people-leave-42", event)}
            >
              {ui.text("people-leave-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="people-leave-44"
            onClick={(event) => ui.activate("people-leave-44", event)}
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
              data-native-key="people-leave-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="people-leave-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="people-leave-47"></path>
            </svg>
            {ui.text("people-leave-48", "Inventory")}
            <span className={ui.className("people-leave-49", "nw")} data-native-key="people-leave-49">
              {ui.text("people-leave-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            className={ui.className("people-leave-51", "on")}
            aria-current={"page"}
            title={"Opens the People tab"}
            data-native-key="people-leave-51"
            onClick={(event) => ui.activate("people-leave-51", event)}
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
              data-native-key="people-leave-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="people-leave-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="people-leave-54"></path>
            </svg>
            {ui.text("people-leave-55", "People")}
            <span className={ui.className("people-leave-56", "nw")} data-native-key="people-leave-56">
              {ui.text("people-leave-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="people-leave-58"
            onClick={(event) => ui.activate("people-leave-58", event)}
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
              data-native-key="people-leave-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="people-leave-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="people-leave-61"></path>
            </svg>
            {ui.text("people-leave-62", "Leave")}
            <span className={ui.className("people-leave-63", "nw")} data-native-key="people-leave-63">
              {ui.text("people-leave-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="people-leave-65"
            onClick={(event) => ui.activate("people-leave-65", event)}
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
              data-native-key="people-leave-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="people-leave-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="people-leave-68"
              ></path>
            </svg>
            {ui.text("people-leave-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="people-leave-70"
            onClick={(event) => ui.activate("people-leave-70", event)}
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
              data-native-key="people-leave-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="people-leave-72"
              ></path>
            </svg>
            {ui.text("people-leave-73", "Announcements")}
            <span className={ui.className("people-leave-74", "nw")} data-native-key="people-leave-74">
              {ui.text("people-leave-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="people-leave-76"
            onClick={(event) => ui.activate("people-leave-76", event)}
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
              data-native-key="people-leave-77"
            >
              <path d={"M3 3v18h18"} data-native-key="people-leave-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="people-leave-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="people-leave-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="people-leave-81"></rect>
            </svg>
            {ui.text("people-leave-82", "Reports")}
          </a>
          <h6 data-native-key="people-leave-83">{ui.text("people-leave-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="people-leave-85"
            onClick={(event) => ui.activate("people-leave-85", event)}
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
              data-native-key="people-leave-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="people-leave-87"
              ></path>
            </svg>
            {ui.text("people-leave-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="people-leave-89"
            onClick={(event) => ui.activate("people-leave-89", event)}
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
              data-native-key="people-leave-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="people-leave-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="people-leave-92"
              ></path>
            </svg>
            {ui.text("people-leave-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="people-leave-94"
            onClick={(event) => ui.activate("people-leave-94", event)}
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
              data-native-key="people-leave-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="people-leave-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="people-leave-97"></path>
            </svg>
            {ui.text("people-leave-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="people-leave-99"
            onClick={(event) => ui.activate("people-leave-99", event)}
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
              data-native-key="people-leave-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="people-leave-101"
              ></path>
            </svg>
            {ui.text("people-leave-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="people-leave-103"
            onClick={(event) => ui.activate("people-leave-103", event)}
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
              data-native-key="people-leave-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="people-leave-105"></path>
            </svg>
            {ui.text("people-leave-106", "System activity")}
            <span className={ui.className("people-leave-107", "nw")} data-native-key="people-leave-107">
              {ui.text("people-leave-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="people-leave-109"
            onClick={(event) => ui.activate("people-leave-109", event)}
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
              data-native-key="people-leave-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="people-leave-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="people-leave-112"></path>
            </svg>
            {ui.text("people-leave-113", "Reporting timings")}
            <span className={ui.className("people-leave-114", "nw")} data-native-key="people-leave-114">
              {ui.text("people-leave-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="people-leave-116"
            onClick={(event) => ui.activate("people-leave-116", event)}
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
              data-native-key="people-leave-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="people-leave-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="people-leave-119"
              ></path>
            </svg>
            {ui.text("people-leave-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="people-leave-121"
            onClick={(event) => ui.activate("people-leave-121", event)}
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
              data-native-key="people-leave-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="people-leave-123"
              ></path>
            </svg>
            {ui.text("people-leave-124", "Trash")}
            <span className={ui.className("people-leave-125", "nw")} data-native-key="people-leave-125">
              {ui.text("people-leave-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("people-leave-127", "\n  ")}
        <div
          className={ui.className("people-leave-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="people-leave-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("people-leave-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="people-leave-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="people-leave-131">
            <div className={ui.className("people-leave-132", "ws-name")} data-native-key="people-leave-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("people-leave-134", "ws-meta")} data-native-key="people-leave-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("people-leave-136", "\n")}
      </aside>
      {ui.text("people-leave-137", "\n")}
      <div className={ui.className("people-leave-138", "main")} data-native-key="people-leave-138">
        {ui.text("people-leave-139", "\n  ")}
        <header className={ui.className("people-leave-140", "top")} data-native-key="people-leave-140">
          {ui.text("people-leave-141", "\n    ")}
          <div
            className={ui.className("people-leave-142", "crumb")}
            id={"crumb"}
            data-native-key="people-leave-142"
          >
            {ui.text("people-leave-143", "Workspace › ")}
            <b data-native-key="people-leave-144">{ui.text("people-leave-145", "People")}</b>
          </div>
          {ui.text("people-leave-146", "\n    ")}
          <div
            className={ui.className("people-leave-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="people-leave-147"
            onClick={(event) => ui.activate("people-leave-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="people-leave-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-leave-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-leave-150"></path>
            </svg>
            {ui.text("people-leave-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("people-leave-152", "\n    ")}
          {ui.text("people-leave-153", "\n    ")}
          <div
            className={ui.className("people-leave-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="people-leave-154"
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
              data-native-key="people-leave-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="people-leave-156"
              ></path>
            </svg>
            <span
              className={ui.className("people-leave-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="people-leave-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="people-leave-159">
              <b data-native-key="people-leave-160">{ui.identity("name")}</b>
              <small data-native-key="people-leave-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("people-leave-164", "\n  ")}
        </header>
        {ui.text("people-leave-165", "\n  ")}
        <div
          className={ui.className("people-leave-166", "wrap")}
          id={"view"}
          data-native-key="people-leave-166"
        >
          <div className={ui.className("people-leave-167", "v4pg")} data-native-key="people-leave-167">
            <div className={ui.className("people-leave-168", "hd")} data-native-key="people-leave-168">
              <div data-native-key="people-leave-169">
                <h1 data-native-key="people-leave-170">
                  {ui.heading("people-leave-171", "Pe")}
                  <em data-native-key="people-leave-172">{ui.text("people-leave-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-leave-174", "sub")} data-native-key="people-leave-174">
                  {ui.text(
                    "people-leave-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-leave-176", "r")} data-native-key="people-leave-176">
                <button
                  className={ui.className("people-leave-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-leave-177"
                  onClick={(event) => ui.activate("people-leave-177", event)}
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
                    data-native-key="people-leave-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-leave-179"></path>
                  </svg>
                  {ui.text("people-leave-180", "Download")}
                </button>
                <button
                  className={ui.className("people-leave-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-leave-181"
                  onClick={(event) => ui.activate("people-leave-181", event)}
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
                    data-native-key="people-leave-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-leave-183"></path>
                  </svg>
                  {ui.text("people-leave-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-leave-185", "v4kp6")} data-native-key="people-leave-185">
              <a
                href={"#"}
                className={ui.className("people-leave-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-leave-186"
                onClick={(event) => ui.activate("people-leave-186", event)}
              >
                <small data-native-key="people-leave-187">{ui.text("people-leave-188", "In office")}</small>
                <b className={ui.className("people-leave-189", "")} data-native-key="people-leave-189">
                  {ui.text("people-leave-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-leave-191"
                onClick={(event) => ui.activate("people-leave-191", event)}
              >
                <small data-native-key="people-leave-192">
                  {ui.text("people-leave-193", "In the field")}
                </small>
                <b className={ui.className("people-leave-194", "")} data-native-key="people-leave-194">
                  {ui.text("people-leave-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-leave-196"
                onClick={(event) => ui.activate("people-leave-196", event)}
              >
                <small data-native-key="people-leave-197">{ui.text("people-leave-198", "Late today")}</small>
                <b className={ui.className("people-leave-199", "a")} data-native-key="people-leave-199">
                  {ui.text("people-leave-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-leave-201"
                onClick={(event) => ui.activate("people-leave-201", event)}
              >
                <small data-native-key="people-leave-202">{ui.text("people-leave-203", "On leave")}</small>
                <b className={ui.className("people-leave-204", "b")} data-native-key="people-leave-204">
                  {ui.text("people-leave-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-leave-206"
                onClick={(event) => ui.activate("people-leave-206", event)}
              >
                <small data-native-key="people-leave-207">
                  {ui.text("people-leave-208", "Not checked in")}
                </small>
                <b className={ui.className("people-leave-209", "r")} data-native-key="people-leave-209">
                  {ui.text("people-leave-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-leave-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-leave-211"
                onClick={(event) => ui.activate("people-leave-211", event)}
              >
                <small data-native-key="people-leave-212">
                  {ui.text("people-leave-213", "Leave requests")}
                </small>
                <b className={ui.className("people-leave-214", "a")} data-native-key="people-leave-214">
                  {ui.text("people-leave-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-leave-216", "snav")} data-native-key="people-leave-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                data-native-key="people-leave-217"
                onClick={(event) => ui.activate("people-leave-217", event)}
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
                  data-native-key="people-leave-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-leave-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-leave-220"
                  ></path>
                </svg>
                {ui.text("people-leave-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                data-native-key="people-leave-222"
                onClick={(event) => ui.activate("people-leave-222", event)}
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
                  data-native-key="people-leave-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-leave-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-leave-225"></path>
                </svg>
                {ui.text("people-leave-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                className={ui.className("people-leave-227", "on")}
                data-native-key="people-leave-227"
                onClick={(event) => ui.activate("people-leave-227", event)}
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
                  data-native-key="people-leave-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-leave-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-leave-230"></path>
                </svg>
                {ui.text("people-leave-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                data-native-key="people-leave-232"
                onClick={(event) => ui.activate("people-leave-232", event)}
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
                  data-native-key="people-leave-233"
                >
                  <rect
                    x={"9"}
                    y={"2"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-leave-234"
                  ></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-leave-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-leave-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-leave-237"></path>
                </svg>
                {ui.text("people-leave-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-leave-239"
                onClick={(event) => ui.activate("people-leave-239", event)}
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
                  data-native-key="people-leave-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-leave-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-leave-242"
                  ></path>
                </svg>
                {ui.text("people-leave-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-leave-244">
              <div className={ui.className("people-leave-245", "v4grid2")} data-native-key="people-leave-245">
                <div data-native-key="people-leave-246">
                  <section
                    className={ui.className("people-leave-247", "v4card")}
                    id={"pl-out"}
                    data-native-key="people-leave-247"
                  >
                    <div
                      className={ui.className("people-leave-248", "v4ch")}
                      data-native-key="people-leave-248"
                    >
                      <h3 data-native-key="people-leave-249">
                        {ui.text("people-leave-250", "Out today · 1")}
                      </h3>
                    </div>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-251", "v4wk")}
                      data-pplv={"LV-0396"}
                      data-native-key="people-leave-251"
                      onClick={(event) => ui.activate("people-leave-251", event)}
                    >
                      <span
                        className={ui.className("people-leave-252", "v4wd")}
                        data-native-key="people-leave-252"
                      >
                        <span
                          className={ui.className("people-leave-253", "avt")}
                          title={"Naveen Kumar S"}
                          style={{ background: "#6B5BD6", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="people-leave-253"
                        >
                          {ui.text("people-leave-254", "NK")}
                        </span>
                      </span>
                      <span data-native-key="people-leave-255">
                        <b data-native-key="people-leave-256">
                          {ui.text("people-leave-257", "Naveen Kumar S")}
                        </b>
                        {ui.text("people-leave-258", " · Casual Leave · back on 05 Dec")}
                      </span>
                    </a>
                  </section>
                  <section
                    className={ui.className("people-leave-259", "v4card")}
                    id={"pl-up"}
                    data-native-key="people-leave-259"
                  >
                    <div
                      className={ui.className("people-leave-260", "v4ch")}
                      data-native-key="people-leave-260"
                    >
                      <h3
                        data-native-key="people-leave-261"
                        onClick={(event) => ui.fold("people-leave-261", event)}
                      >
                        {ui.text("people-leave-262", "Upcoming · approved and pending")}
                      </h3>
                      <a
                        href={"#"}
                        className={ui.className("people-leave-263", "v4l")}
                        data-ppopen={"leave-appeals"}
                        data-native-key="people-leave-263"
                        onClick={(event) => ui.activate("people-leave-263", event)}
                      >
                        {ui.text("people-leave-264", "Leave requests →")}
                      </a>
                    </div>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-265", "v4wk")}
                      data-pplv={"LV-0396"}
                      data-native-key="people-leave-265"
                      onClick={(event) => ui.activate("people-leave-265", event)}
                    >
                      <span
                        className={ui.className("people-leave-266", "v4wd")}
                        data-native-key="people-leave-266"
                      >
                        <b data-native-key="people-leave-267">{ui.text("people-leave-268", "3")}</b>
                        {ui.text("people-leave-269", "Dec")}
                      </span>
                      <span data-native-key="people-leave-270">
                        <span
                          className={ui.className("people-leave-271", "avt")}
                          title={"Naveen Kumar S"}
                          style={{ background: "#6B5BD6", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="people-leave-271"
                        >
                          {ui.text("people-leave-272", "NK")}
                        </span>
                        {ui.text("people-leave-273", " ")}
                        <b data-native-key="people-leave-274">
                          {ui.text("people-leave-275", "Naveen Kumar S")}
                        </b>
                        {ui.text("people-leave-276", " · Casual Leave · 2 days ")}
                        <span
                          className={ui.className("people-leave-277", "ls Approved")}
                          data-native-key="people-leave-277"
                        >
                          {ui.text("people-leave-278", "Approved")}
                        </span>
                      </span>
                    </a>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-279", "v4wk")}
                      data-pplv={"LV-0381"}
                      data-native-key="people-leave-279"
                      onClick={(event) => ui.activate("people-leave-279", event)}
                    >
                      <span
                        className={ui.className("people-leave-280", "v4wd")}
                        data-native-key="people-leave-280"
                      >
                        <b data-native-key="people-leave-281">{ui.text("people-leave-282", "5")}</b>
                        {ui.text("people-leave-283", "Dec")}
                      </span>
                      <span data-native-key="people-leave-284">
                        <span
                          className={ui.className("people-leave-285", "avt")}
                          title={"Akshay"}
                          style={{ background: "#A855F7", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="people-leave-285"
                        >
                          {ui.text("people-leave-286", "A")}
                        </span>
                        {ui.text("people-leave-287", " ")}
                        <b data-native-key="people-leave-288">{ui.text("people-leave-289", "Akshay")}</b>
                        {ui.text("people-leave-290", " · Casual Leave · 1 day ")}
                        <span
                          className={ui.className("people-leave-291", "ls Approved")}
                          data-native-key="people-leave-291"
                        >
                          {ui.text("people-leave-292", "Approved")}
                        </span>
                      </span>
                    </a>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-293", "v4wk")}
                      data-pplv={"LV-0397"}
                      data-native-key="people-leave-293"
                      onClick={(event) => ui.activate("people-leave-293", event)}
                    >
                      <span
                        className={ui.className("people-leave-294", "v4wd")}
                        data-native-key="people-leave-294"
                      >
                        <b data-native-key="people-leave-295">{ui.text("people-leave-296", "10")}</b>
                        {ui.text("people-leave-297", "Dec")}
                      </span>
                      <span data-native-key="people-leave-298">
                        <span
                          className={ui.className("people-leave-299", "avt")}
                          title={"Akshay"}
                          style={{ background: "#A855F7", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="people-leave-299"
                        >
                          {ui.text("people-leave-300", "A")}
                        </span>
                        {ui.text("people-leave-301", " ")}
                        <b data-native-key="people-leave-302">{ui.text("people-leave-303", "Akshay")}</b>
                        {ui.text("people-leave-304", " · Work From Home · 1 day ")}
                        <span
                          className={ui.className("people-leave-305", "ls Pending")}
                          data-native-key="people-leave-305"
                        >
                          {ui.text("people-leave-306", "Pending")}
                        </span>
                      </span>
                    </a>
                    <a
                      href={"#"}
                      className={ui.className("people-leave-307", "v4wk")}
                      data-pplv={"LV-0384"}
                      data-native-key="people-leave-307"
                      onClick={(event) => ui.activate("people-leave-307", event)}
                    >
                      <span
                        className={ui.className("people-leave-308", "v4wd")}
                        data-native-key="people-leave-308"
                      >
                        <b data-native-key="people-leave-309">{ui.text("people-leave-310", "22")}</b>
                        {ui.text("people-leave-311", "Dec")}
                      </span>
                      <span data-native-key="people-leave-312">
                        <span
                          className={ui.className("people-leave-313", "avt")}
                          title={"Priya"}
                          style={{ background: "#2F5D8A", width: "20px", height: "20px", fontSize: "8px" }}
                          data-native-key="people-leave-313"
                        >
                          {ui.text("people-leave-314", "P")}
                        </span>
                        {ui.text("people-leave-315", " ")}
                        <b data-native-key="people-leave-316">{ui.text("people-leave-317", "Priya")}</b>
                        {ui.text("people-leave-318", " · Earned Leave · 2 days ")}
                        <span
                          className={ui.className("people-leave-319", "ls Approved")}
                          data-native-key="people-leave-319"
                        >
                          {ui.text("people-leave-320", "Approved")}
                        </span>
                      </span>
                    </a>
                  </section>
                </div>
                <div data-native-key="people-leave-321">
                  <section
                    className={ui.className("people-leave-322", "v4card")}
                    id={"pl-bal"}
                    data-native-key="people-leave-322"
                  >
                    <div
                      className={ui.className("people-leave-323", "v4ch")}
                      data-native-key="people-leave-323"
                    >
                      <h3
                        data-native-key="people-leave-324"
                        onClick={(event) => ui.fold("people-leave-324", event)}
                      >
                        {ui.text("people-leave-325", "Balances · 2026")}
                      </h3>
                      <a
                        href={"#"}
                        className={ui.className("people-leave-326", "v4l")}
                        data-ppopen={"reporting-timings:leave"}
                        data-native-key="people-leave-326"
                        onClick={(event) => ui.activate("people-leave-326", event)}
                      >
                        {ui.text("people-leave-327", "Leave policy →")}
                      </a>
                    </div>
                    <div
                      className={ui.className("people-leave-328", "tw")}
                      data-native-key="people-leave-328"
                    >
                      <table
                        className={ui.className("people-leave-329", "at v4tbl")}
                        data-native-key="people-leave-329"
                      >
                        <tbody data-native-key="people-leave-330">
                          {ui.rows(
                            "people-leave-330",
                            <>
                              <tr
                                data-native-key="people-leave-331"
                                onClick={(event) => ui.activate("people-leave-331", event)}
                              >
                                <th
                                  data-native-key="people-leave-332"
                                  onClick={(event) => ui.activate("people-leave-332", event)}
                                >
                                  {ui.text("people-leave-333", "Person")}
                                </th>
                                <th
                                  className={ui.className("people-leave-334", "r")}
                                  data-native-key="people-leave-334"
                                  onClick={(event) => ui.activate("people-leave-334", event)}
                                >
                                  {ui.text("people-leave-335", "Casual")}
                                </th>
                                <th
                                  className={ui.className("people-leave-336", "r")}
                                  data-native-key="people-leave-336"
                                  onClick={(event) => ui.activate("people-leave-336", event)}
                                >
                                  {ui.text("people-leave-337", "Sick")}
                                </th>
                                <th
                                  className={ui.className("people-leave-338", "r")}
                                  data-native-key="people-leave-338"
                                  onClick={(event) => ui.activate("people-leave-338", event)}
                                >
                                  {ui.text("people-leave-339", "Earned")}
                                </th>
                                <th
                                  className={ui.className("people-leave-340", "r")}
                                  data-native-key="people-leave-340"
                                  onClick={(event) => ui.activate("people-leave-340", event)}
                                >
                                  {ui.text("people-leave-341", "Work From Home")}
                                </th>
                                <th
                                  className={ui.className("people-leave-342", "r")}
                                  data-native-key="people-leave-342"
                                  onClick={(event) => ui.activate("people-leave-342", event)}
                                >
                                  {ui.text("people-leave-343", "Emergency")}
                                </th>
                                <th
                                  className={ui.className("people-leave-344", "r")}
                                  data-native-key="people-leave-344"
                                  onClick={(event) => ui.activate("people-leave-344", event)}
                                >
                                  {ui.text("people-leave-345", "Comp-off")}
                                </th>
                              </tr>
                              {ui.visible("people-leave-346") && (
                                <tr
                                  className={ui.className("people-leave-346", "v4row")}
                                  data-ppp={"Rajender Reddy"}
                                  data-native-key="people-leave-346"
                                  onClick={(event) => ui.activate("people-leave-346", event)}
                                >
                                  <td data-native-key="people-leave-347">
                                    <b data-native-key="people-leave-348">
                                      {ui.text("people-leave-349", "Rajender Reddy")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-350", "r")}
                                    data-native-key="people-leave-350"
                                  >
                                    {ui.text("people-leave-351", "6")}
                                    <small data-native-key="people-leave-352">
                                      {ui.text("people-leave-353", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-354", "r")}
                                    data-native-key="people-leave-354"
                                  >
                                    {ui.text("people-leave-355", "6")}
                                    <small data-native-key="people-leave-356">
                                      {ui.text("people-leave-357", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-358", "r")}
                                    data-native-key="people-leave-358"
                                  >
                                    {ui.text("people-leave-359", "12")}
                                    <small data-native-key="people-leave-360">
                                      {ui.text("people-leave-361", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-362", "r")}
                                    data-native-key="people-leave-362"
                                  >
                                    {ui.text("people-leave-363", "1")}
                                    <small data-native-key="people-leave-364">
                                      {ui.text("people-leave-365", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-366", "r")}
                                    data-native-key="people-leave-366"
                                  >
                                    {ui.text("people-leave-367", "0")}
                                    <small data-native-key="people-leave-368">
                                      {ui.text("people-leave-369", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-370", "r")}
                                    data-native-key="people-leave-370"
                                  >
                                    {ui.text("people-leave-371", "0")}
                                    <small data-native-key="people-leave-372">
                                      {ui.text("people-leave-373", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-374") && (
                                <tr
                                  className={ui.className("people-leave-374", "v4row")}
                                  data-ppp={"Naveen Kumar S"}
                                  data-native-key="people-leave-374"
                                  onClick={(event) => ui.activate("people-leave-374", event)}
                                >
                                  <td data-native-key="people-leave-375">
                                    <b data-native-key="people-leave-376">
                                      {ui.text("people-leave-377", "Naveen Kumar S")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-378", "r")}
                                    data-native-key="people-leave-378"
                                  >
                                    {ui.text("people-leave-379", "4")}
                                    <small data-native-key="people-leave-380">
                                      {ui.text("people-leave-381", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-382", "r")}
                                    data-native-key="people-leave-382"
                                  >
                                    {ui.text("people-leave-383", "6")}
                                    <small data-native-key="people-leave-384">
                                      {ui.text("people-leave-385", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-386", "r")}
                                    data-native-key="people-leave-386"
                                  >
                                    {ui.text("people-leave-387", "12")}
                                    <small data-native-key="people-leave-388">
                                      {ui.text("people-leave-389", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-390", "r")}
                                    data-native-key="people-leave-390"
                                  >
                                    {ui.text("people-leave-391", "1")}
                                    <small data-native-key="people-leave-392">
                                      {ui.text("people-leave-393", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-394", "r")}
                                    data-native-key="people-leave-394"
                                  >
                                    {ui.text("people-leave-395", "0")}
                                    <small data-native-key="people-leave-396">
                                      {ui.text("people-leave-397", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-398", "r")}
                                    data-native-key="people-leave-398"
                                  >
                                    {ui.text("people-leave-399", "0")}
                                    <small data-native-key="people-leave-400">
                                      {ui.text("people-leave-401", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-402") && (
                                <tr
                                  className={ui.className("people-leave-402", "v4row")}
                                  data-ppp={"Dhiraj"}
                                  data-native-key="people-leave-402"
                                  onClick={(event) => ui.activate("people-leave-402", event)}
                                >
                                  <td data-native-key="people-leave-403">
                                    <b data-native-key="people-leave-404">
                                      {ui.text("people-leave-405", "Dhiraj")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-406", "r")}
                                    data-native-key="people-leave-406"
                                  >
                                    {ui.text("people-leave-407", "6")}
                                    <small data-native-key="people-leave-408">
                                      {ui.text("people-leave-409", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-410", "r")}
                                    data-native-key="people-leave-410"
                                  >
                                    {ui.text("people-leave-411", "6")}
                                    <small data-native-key="people-leave-412">
                                      {ui.text("people-leave-413", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-414", "r")}
                                    data-native-key="people-leave-414"
                                  >
                                    {ui.text("people-leave-415", "12")}
                                    <small data-native-key="people-leave-416">
                                      {ui.text("people-leave-417", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-418", "r")}
                                    data-native-key="people-leave-418"
                                  >
                                    {ui.text("people-leave-419", "1")}
                                    <small data-native-key="people-leave-420">
                                      {ui.text("people-leave-421", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-422", "r")}
                                    data-native-key="people-leave-422"
                                  >
                                    {ui.text("people-leave-423", "0")}
                                    <small data-native-key="people-leave-424">
                                      {ui.text("people-leave-425", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-426", "r")}
                                    data-native-key="people-leave-426"
                                  >
                                    {ui.text("people-leave-427", "0")}
                                    <small data-native-key="people-leave-428">
                                      {ui.text("people-leave-429", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-430") && (
                                <tr
                                  className={ui.className("people-leave-430", "v4row")}
                                  data-ppp={"Priya"}
                                  data-native-key="people-leave-430"
                                  onClick={(event) => ui.activate("people-leave-430", event)}
                                >
                                  <td data-native-key="people-leave-431">
                                    <b data-native-key="people-leave-432">
                                      {ui.text("people-leave-433", "Priya")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-434", "r")}
                                    data-native-key="people-leave-434"
                                  >
                                    {ui.text("people-leave-435", "6")}
                                    <small data-native-key="people-leave-436">
                                      {ui.text("people-leave-437", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-438", "r")}
                                    data-native-key="people-leave-438"
                                  >
                                    {ui.text("people-leave-439", "6")}
                                    <small data-native-key="people-leave-440">
                                      {ui.text("people-leave-441", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-442", "r")}
                                    data-native-key="people-leave-442"
                                  >
                                    {ui.text("people-leave-443", "10")}
                                    <small data-native-key="people-leave-444">
                                      {ui.text("people-leave-445", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-446", "r")}
                                    data-native-key="people-leave-446"
                                  >
                                    {ui.text("people-leave-447", "1")}
                                    <small data-native-key="people-leave-448">
                                      {ui.text("people-leave-449", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-450", "r")}
                                    data-native-key="people-leave-450"
                                  >
                                    {ui.text("people-leave-451", "0")}
                                    <small data-native-key="people-leave-452">
                                      {ui.text("people-leave-453", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-454", "r")}
                                    data-native-key="people-leave-454"
                                  >
                                    {ui.text("people-leave-455", "0")}
                                    <small data-native-key="people-leave-456">
                                      {ui.text("people-leave-457", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-458") && (
                                <tr
                                  className={ui.className("people-leave-458", "v4row")}
                                  data-ppp={"Sneha Verma"}
                                  data-native-key="people-leave-458"
                                  onClick={(event) => ui.activate("people-leave-458", event)}
                                >
                                  <td data-native-key="people-leave-459">
                                    <b data-native-key="people-leave-460">
                                      {ui.text("people-leave-461", "Sneha Verma")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-462", "r")}
                                    data-native-key="people-leave-462"
                                  >
                                    {ui.text("people-leave-463", "5")}
                                    <small data-native-key="people-leave-464">
                                      {ui.text("people-leave-465", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-466", "r")}
                                    data-native-key="people-leave-466"
                                  >
                                    {ui.text("people-leave-467", "6")}
                                    <small data-native-key="people-leave-468">
                                      {ui.text("people-leave-469", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-470", "r")}
                                    data-native-key="people-leave-470"
                                  >
                                    {ui.text("people-leave-471", "12")}
                                    <small data-native-key="people-leave-472">
                                      {ui.text("people-leave-473", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-474", "r")}
                                    data-native-key="people-leave-474"
                                  >
                                    {ui.text("people-leave-475", "1")}
                                    <small data-native-key="people-leave-476">
                                      {ui.text("people-leave-477", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-478", "r")}
                                    data-native-key="people-leave-478"
                                  >
                                    {ui.text("people-leave-479", "0")}
                                    <small data-native-key="people-leave-480">
                                      {ui.text("people-leave-481", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-482", "r")}
                                    data-native-key="people-leave-482"
                                  >
                                    {ui.text("people-leave-483", "0")}
                                    <small data-native-key="people-leave-484">
                                      {ui.text("people-leave-485", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-486") && (
                                <tr
                                  className={ui.className("people-leave-486", "v4row")}
                                  data-ppp={"Akshay"}
                                  data-native-key="people-leave-486"
                                  onClick={(event) => ui.activate("people-leave-486", event)}
                                >
                                  <td data-native-key="people-leave-487">
                                    <b data-native-key="people-leave-488">
                                      {ui.text("people-leave-489", "Akshay")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-490", "r")}
                                    data-native-key="people-leave-490"
                                  >
                                    {ui.text("people-leave-491", "5")}
                                    <small data-native-key="people-leave-492">
                                      {ui.text("people-leave-493", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-494", "r")}
                                    data-native-key="people-leave-494"
                                  >
                                    {ui.text("people-leave-495", "6")}
                                    <small data-native-key="people-leave-496">
                                      {ui.text("people-leave-497", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-498", "r")}
                                    data-native-key="people-leave-498"
                                  >
                                    {ui.text("people-leave-499", "12")}
                                    <small data-native-key="people-leave-500">
                                      {ui.text("people-leave-501", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-502", "r")}
                                    data-native-key="people-leave-502"
                                  >
                                    {ui.text("people-leave-503", "1")}
                                    <small data-native-key="people-leave-504">
                                      {ui.text("people-leave-505", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-506", "r")}
                                    data-native-key="people-leave-506"
                                  >
                                    {ui.text("people-leave-507", "0")}
                                    <small data-native-key="people-leave-508">
                                      {ui.text("people-leave-509", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-510", "r")}
                                    data-native-key="people-leave-510"
                                  >
                                    {ui.text("people-leave-511", "1")}
                                    <small data-native-key="people-leave-512">
                                      {ui.text("people-leave-513", "of 1")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-514") && (
                                <tr
                                  className={ui.className("people-leave-514", "v4row")}
                                  data-ppp={"Ravi Kumar"}
                                  data-native-key="people-leave-514"
                                  onClick={(event) => ui.activate("people-leave-514", event)}
                                >
                                  <td data-native-key="people-leave-515">
                                    <b data-native-key="people-leave-516">
                                      {ui.text("people-leave-517", "Ravi Kumar")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-518", "r")}
                                    data-native-key="people-leave-518"
                                  >
                                    {ui.text("people-leave-519", "6")}
                                    <small data-native-key="people-leave-520">
                                      {ui.text("people-leave-521", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-522", "r")}
                                    data-native-key="people-leave-522"
                                  >
                                    {ui.text("people-leave-523", "6")}
                                    <small data-native-key="people-leave-524">
                                      {ui.text("people-leave-525", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-526", "r")}
                                    data-native-key="people-leave-526"
                                  >
                                    {ui.text("people-leave-527", "12")}
                                    <small data-native-key="people-leave-528">
                                      {ui.text("people-leave-529", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-530", "r")}
                                    data-native-key="people-leave-530"
                                  >
                                    {ui.text("people-leave-531", "1")}
                                    <small data-native-key="people-leave-532">
                                      {ui.text("people-leave-533", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-534", "r")}
                                    data-native-key="people-leave-534"
                                  >
                                    {ui.text("people-leave-535", "0")}
                                    <small data-native-key="people-leave-536">
                                      {ui.text("people-leave-537", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-538", "r")}
                                    data-native-key="people-leave-538"
                                  >
                                    {ui.text("people-leave-539", "1")}
                                    <small data-native-key="people-leave-540">
                                      {ui.text("people-leave-541", "of 1")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-542") && (
                                <tr
                                  className={ui.className("people-leave-542", "v4row")}
                                  data-ppp={"Anil"}
                                  data-native-key="people-leave-542"
                                  onClick={(event) => ui.activate("people-leave-542", event)}
                                >
                                  <td data-native-key="people-leave-543">
                                    <b data-native-key="people-leave-544">
                                      {ui.text("people-leave-545", "Anil")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-546", "r")}
                                    data-native-key="people-leave-546"
                                  >
                                    {ui.text("people-leave-547", "6")}
                                    <small data-native-key="people-leave-548">
                                      {ui.text("people-leave-549", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-550", "r")}
                                    data-native-key="people-leave-550"
                                  >
                                    {ui.text("people-leave-551", "6")}
                                    <small data-native-key="people-leave-552">
                                      {ui.text("people-leave-553", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-554", "r")}
                                    data-native-key="people-leave-554"
                                  >
                                    {ui.text("people-leave-555", "12")}
                                    <small data-native-key="people-leave-556">
                                      {ui.text("people-leave-557", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-558", "r")}
                                    data-native-key="people-leave-558"
                                  >
                                    {ui.text("people-leave-559", "1")}
                                    <small data-native-key="people-leave-560">
                                      {ui.text("people-leave-561", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-562", "r")}
                                    data-native-key="people-leave-562"
                                  >
                                    {ui.text("people-leave-563", "0")}
                                    <small data-native-key="people-leave-564">
                                      {ui.text("people-leave-565", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-566", "r")}
                                    data-native-key="people-leave-566"
                                  >
                                    {ui.text("people-leave-567", "1")}
                                    <small data-native-key="people-leave-568">
                                      {ui.text("people-leave-569", "of 1")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-570") && (
                                <tr
                                  className={ui.className("people-leave-570", "v4row")}
                                  data-ppp={"Swapnil Rawal"}
                                  data-native-key="people-leave-570"
                                  onClick={(event) => ui.activate("people-leave-570", event)}
                                >
                                  <td data-native-key="people-leave-571">
                                    <b data-native-key="people-leave-572">
                                      {ui.text("people-leave-573", "Swapnil Rawal")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-574", "r")}
                                    data-native-key="people-leave-574"
                                  >
                                    {ui.text("people-leave-575", "5")}
                                    <small data-native-key="people-leave-576">
                                      {ui.text("people-leave-577", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-578", "r")}
                                    data-native-key="people-leave-578"
                                  >
                                    {ui.text("people-leave-579", "5")}
                                    <small data-native-key="people-leave-580">
                                      {ui.text("people-leave-581", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-582", "r")}
                                    data-native-key="people-leave-582"
                                  >
                                    {ui.text("people-leave-583", "12")}
                                    <small data-native-key="people-leave-584">
                                      {ui.text("people-leave-585", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-586", "r")}
                                    data-native-key="people-leave-586"
                                  >
                                    {ui.text("people-leave-587", "1")}
                                    <small data-native-key="people-leave-588">
                                      {ui.text("people-leave-589", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-590", "r")}
                                    data-native-key="people-leave-590"
                                  >
                                    {ui.text("people-leave-591", "0")}
                                    <small data-native-key="people-leave-592">
                                      {ui.text("people-leave-593", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-594", "r")}
                                    data-native-key="people-leave-594"
                                  >
                                    {ui.text("people-leave-595", "0")}
                                    <small data-native-key="people-leave-596">
                                      {ui.text("people-leave-597", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-598") && (
                                <tr
                                  className={ui.className("people-leave-598", "v4row")}
                                  data-ppp={"Ravi Teja"}
                                  data-native-key="people-leave-598"
                                  onClick={(event) => ui.activate("people-leave-598", event)}
                                >
                                  <td data-native-key="people-leave-599">
                                    <b data-native-key="people-leave-600">
                                      {ui.text("people-leave-601", "Ravi Teja")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-602", "r")}
                                    data-native-key="people-leave-602"
                                  >
                                    {ui.text("people-leave-603", "6")}
                                    <small data-native-key="people-leave-604">
                                      {ui.text("people-leave-605", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-606", "r")}
                                    data-native-key="people-leave-606"
                                  >
                                    {ui.text("people-leave-607", "6")}
                                    <small data-native-key="people-leave-608">
                                      {ui.text("people-leave-609", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-610", "r")}
                                    data-native-key="people-leave-610"
                                  >
                                    {ui.text("people-leave-611", "12")}
                                    <small data-native-key="people-leave-612">
                                      {ui.text("people-leave-613", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-614", "r")}
                                    data-native-key="people-leave-614"
                                  >
                                    {ui.text("people-leave-615", "1")}
                                    <small data-native-key="people-leave-616">
                                      {ui.text("people-leave-617", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-618", "r")}
                                    data-native-key="people-leave-618"
                                  >
                                    {ui.text("people-leave-619", "0")}
                                    <small data-native-key="people-leave-620">
                                      {ui.text("people-leave-621", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-622", "r")}
                                    data-native-key="people-leave-622"
                                  >
                                    {ui.text("people-leave-623", "0")}
                                    <small data-native-key="people-leave-624">
                                      {ui.text("people-leave-625", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-626") && (
                                <tr
                                  className={ui.className("people-leave-626", "v4row")}
                                  data-ppp={"Bijay Nayak"}
                                  data-native-key="people-leave-626"
                                  onClick={(event) => ui.activate("people-leave-626", event)}
                                >
                                  <td data-native-key="people-leave-627">
                                    <b data-native-key="people-leave-628">
                                      {ui.text("people-leave-629", "Bijay Nayak")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-630", "r")}
                                    data-native-key="people-leave-630"
                                  >
                                    {ui.text("people-leave-631", "6")}
                                    <small data-native-key="people-leave-632">
                                      {ui.text("people-leave-633", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-634", "r")}
                                    data-native-key="people-leave-634"
                                  >
                                    {ui.text("people-leave-635", "6")}
                                    <small data-native-key="people-leave-636">
                                      {ui.text("people-leave-637", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-638", "r")}
                                    data-native-key="people-leave-638"
                                  >
                                    {ui.text("people-leave-639", "12")}
                                    <small data-native-key="people-leave-640">
                                      {ui.text("people-leave-641", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-642", "r")}
                                    data-native-key="people-leave-642"
                                  >
                                    {ui.text("people-leave-643", "1")}
                                    <small data-native-key="people-leave-644">
                                      {ui.text("people-leave-645", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-646", "r")}
                                    data-native-key="people-leave-646"
                                  >
                                    {ui.text("people-leave-647", "0")}
                                    <small data-native-key="people-leave-648">
                                      {ui.text("people-leave-649", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-650", "r")}
                                    data-native-key="people-leave-650"
                                  >
                                    {ui.text("people-leave-651", "0")}
                                    <small data-native-key="people-leave-652">
                                      {ui.text("people-leave-653", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                              {ui.visible("people-leave-654") && (
                                <tr
                                  className={ui.className("people-leave-654", "v4row")}
                                  data-ppp={"Amit Patil"}
                                  data-native-key="people-leave-654"
                                  onClick={(event) => ui.activate("people-leave-654", event)}
                                >
                                  <td data-native-key="people-leave-655">
                                    <b data-native-key="people-leave-656">
                                      {ui.text("people-leave-657", "Amit Patil")}
                                    </b>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-658", "r")}
                                    data-native-key="people-leave-658"
                                  >
                                    {ui.text("people-leave-659", "6")}
                                    <small data-native-key="people-leave-660">
                                      {ui.text("people-leave-661", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-662", "r")}
                                    data-native-key="people-leave-662"
                                  >
                                    {ui.text("people-leave-663", "6")}
                                    <small data-native-key="people-leave-664">
                                      {ui.text("people-leave-665", "of 6")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-666", "r")}
                                    data-native-key="people-leave-666"
                                  >
                                    {ui.text("people-leave-667", "12")}
                                    <small data-native-key="people-leave-668">
                                      {ui.text("people-leave-669", "of 12")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-670", "r")}
                                    data-native-key="people-leave-670"
                                  >
                                    {ui.text("people-leave-671", "1")}
                                    <small data-native-key="people-leave-672">
                                      {ui.text("people-leave-673", "of 1")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-674", "r")}
                                    data-native-key="people-leave-674"
                                  >
                                    {ui.text("people-leave-675", "0")}
                                    <small data-native-key="people-leave-676">
                                      {ui.text("people-leave-677", "of 0")}
                                    </small>
                                  </td>
                                  <td
                                    className={ui.className("people-leave-678", "r")}
                                    data-native-key="people-leave-678"
                                  >
                                    {ui.text("people-leave-679", "0")}
                                    <small data-native-key="people-leave-680">
                                      {ui.text("people-leave-681", "of 0")}
                                    </small>
                                  </td>
                                </tr>
                              )}
                            </>,
                          )}
                        </tbody>
                      </table>
                    </div>
                  </section>
                  <button
                    className={ui.className("people-leave-682", "btn pri")}
                    id={"ppapply"}
                    type={"button"}
                    data-native-key="people-leave-682"
                    onClick={(event) => ui.activate("people-leave-682", event)}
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
                      data-native-key="people-leave-683"
                    >
                      <path d={"M12 5v14M5 12h14"} data-native-key="people-leave-684"></path>
                    </svg>
                    {ui.text("people-leave-685", "Apply leave")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("people-leave-686", "\n")}
      </div>
      {ui.text("people-leave-687", "\n")}
      <div
        className={ui.className("people-leave-688", "toast")}
        id={"toast"}
        data-native-key="people-leave-688"
      ></div>
      {ui.text("people-leave-689", "\n\n\n\n")}
    </div>
  );
}

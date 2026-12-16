// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleOrgScreen({ ui, shell = false }) {
  if (shell) return (
<div className={ui.className("people-org-166", "wrap")} id={"view"} data-native-key="people-org-166">
          <div className={ui.className("people-org-167", "v4pg")} data-native-key="people-org-167">
            <div className={ui.className("people-org-168", "hd")} data-native-key="people-org-168">
              <div data-native-key="people-org-169">
                <h1 data-native-key="people-org-170">
                  {ui.heading("people-org-171", "Pe")}
                  <em data-native-key="people-org-172">{ui.text("people-org-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-org-174", "sub")} data-native-key="people-org-174">
                  {ui.text(
                    "people-org-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-org-176", "r")} data-native-key="people-org-176">
                <button
                  className={ui.className("people-org-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-org-177"
                  onClick={(event) => ui.activate("people-org-177", event)}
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
                    data-native-key="people-org-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-org-179"></path>
                  </svg>
                  {ui.text("people-org-180", "Download")}
                </button>
                <button
                  className={ui.className("people-org-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-org-181"
                  onClick={(event) => ui.activate("people-org-181", event)}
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
                    data-native-key="people-org-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-org-183"></path>
                  </svg>
                  {ui.text("people-org-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-org-185", "v4kp6")} data-native-key="people-org-185">
              <a
                href={"#"}
                className={ui.className("people-org-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-org-186"
                onClick={(event) => ui.activate("people-org-186", event)}
              >
                <small data-native-key="people-org-187">{ui.text("people-org-188", "In office")}</small>
                <b className={ui.className("people-org-189", "")} data-native-key="people-org-189">
                  {ui.text("people-org-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-org-191"
                onClick={(event) => ui.activate("people-org-191", event)}
              >
                <small data-native-key="people-org-192">{ui.text("people-org-193", "In the field")}</small>
                <b className={ui.className("people-org-194", "")} data-native-key="people-org-194">
                  {ui.text("people-org-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-org-196"
                onClick={(event) => ui.activate("people-org-196", event)}
              >
                <small data-native-key="people-org-197">{ui.text("people-org-198", "Late today")}</small>
                <b className={ui.className("people-org-199", "a")} data-native-key="people-org-199">
                  {ui.text("people-org-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-org-201"
                onClick={(event) => ui.activate("people-org-201", event)}
              >
                <small data-native-key="people-org-202">{ui.text("people-org-203", "On leave")}</small>
                <b className={ui.className("people-org-204", "b")} data-native-key="people-org-204">
                  {ui.text("people-org-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-org-206"
                onClick={(event) => ui.activate("people-org-206", event)}
              >
                <small data-native-key="people-org-207">{ui.text("people-org-208", "Not checked in")}</small>
                <b className={ui.className("people-org-209", "r")} data-native-key="people-org-209">
                  {ui.text("people-org-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-org-211"
                onClick={(event) => ui.activate("people-org-211", event)}
              >
                <small data-native-key="people-org-212">{ui.text("people-org-213", "Leave requests")}</small>
                <b className={ui.className("people-org-214", "a")} data-native-key="people-org-214">
                  {ui.text("people-org-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-org-216", "snav")} data-native-key="people-org-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                data-native-key="people-org-217"
                onClick={(event) => ui.activate("people-org-217", event)}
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
                  data-native-key="people-org-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-org-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-org-220"
                  ></path>
                </svg>
                {ui.text("people-org-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                data-native-key="people-org-222"
                onClick={(event) => ui.activate("people-org-222", event)}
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
                  data-native-key="people-org-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-org-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-org-225"></path>
                </svg>
                {ui.text("people-org-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                data-native-key="people-org-227"
                onClick={(event) => ui.activate("people-org-227", event)}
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
                  data-native-key="people-org-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-org-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-org-230"></path>
                </svg>
                {ui.text("people-org-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                className={ui.className("people-org-232", "on")}
                data-native-key="people-org-232"
                onClick={(event) => ui.activate("people-org-232", event)}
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
                  data-native-key="people-org-233"
                >
                  <rect
                    x={"9"}
                    y={"2"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-org-234"
                  ></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-org-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-org-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-org-237"></path>
                </svg>
                {ui.text("people-org-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-org-239"
                onClick={(event) => ui.activate("people-org-239", event)}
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
                  data-native-key="people-org-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-org-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-org-242"
                  ></path>
                </svg>
                {ui.text("people-org-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-org-244">
              <div
                className={ui.className("people-org-245", "note")}
                style={{ marginBottom: "10px" }}
                data-native-key="people-org-245"
              >
                {ui.text("people-org-246", "Built from “Reports to” in Settings › Roles & permissions. ")}
                <a
                  href={"#"}
                  className={ui.className("people-org-247", "v4l")}
                  data-ppopen={"reporting-timings:roles"}
                  data-native-key="people-org-247"
                  onClick={(event) => ui.activate("people-org-247", event)}
                >
                  {ui.text("people-org-248", "Change who reports to whom →")}
                </a>
              </div>
              <div className={ui.className("people-org-249", "v4org")} data-native-key="people-org-249">
                <ul data-native-key="people-org-250">
                  <li data-native-key="people-org-251">
                    <a
                      href={"#"}
                      className={ui.className("people-org-252", "v4on")}
                      data-ppp={"Rajender Reddy"}
                      data-native-key="people-org-252"
                      onClick={(event) => ui.activate("people-org-252", event)}
                    >
                      <span
                        className={ui.className("people-org-253", "avt")}
                        title={"Rajender Reddy"}
                        style={{ background: "#F29D1B", width: "30px", height: "30px", fontSize: "11px" }}
                        data-native-key="people-org-253"
                      >
                        {ui.text("people-org-254", "RR")}
                      </span>
                      <span data-native-key="people-org-255">
                        <b data-native-key="people-org-256">{ui.text("people-org-257", "Rajender Reddy")}</b>
                        <small data-native-key="people-org-258">
                          {ui.text("people-org-259", "Founder & Managing Director")}
                        </small>
                        <span
                          className={ui.className("people-org-260", "v4att g")}
                          data-native-key="people-org-260"
                        >
                          {ui.text("people-org-261", "Present")}
                        </span>
                      </span>
                    </a>
                    <ul data-native-key="people-org-262">
                      <li data-native-key="people-org-263">
                        <a
                          href={"#"}
                          className={ui.className("people-org-264", "v4on")}
                          data-ppp={"Dhiraj"}
                          data-native-key="people-org-264"
                          onClick={(event) => ui.activate("people-org-264", event)}
                        >
                          <span
                            className={ui.className("people-org-265", "avt")}
                            title={"Dhiraj"}
                            style={{ background: "#E0574F", width: "30px", height: "30px", fontSize: "11px" }}
                            data-native-key="people-org-265"
                          >
                            {ui.text("people-org-266", "D")}
                          </span>
                          <span data-native-key="people-org-267">
                            <b data-native-key="people-org-268">{ui.text("people-org-269", "Dhiraj")}</b>
                            <small data-native-key="people-org-270">
                              {ui.text("people-org-271", "Sales Manager · Industrial")}
                            </small>
                            <span
                              className={ui.className("people-org-272", "v4att a")}
                              data-native-key="people-org-272"
                            >
                              {ui.text("people-org-273", "Late · 22 min")}
                            </span>
                          </span>
                        </a>
                        <ul data-native-key="people-org-274">
                          <li data-native-key="people-org-275">
                            <a
                              href={"#"}
                              className={ui.className("people-org-276", "v4on")}
                              data-ppp={"Akshay"}
                              data-native-key="people-org-276"
                              onClick={(event) => ui.activate("people-org-276", event)}
                            >
                              <span
                                className={ui.className("people-org-277", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-277"
                              >
                                {ui.text("people-org-278", "A")}
                              </span>
                              <span data-native-key="people-org-279">
                                <b data-native-key="people-org-280">{ui.text("people-org-281", "Akshay")}</b>
                                <small data-native-key="people-org-282">
                                  {ui.text("people-org-283", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-284", "v4att g")}
                                  data-native-key="people-org-284"
                                >
                                  {ui.text("people-org-285", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-286">
                            <a
                              href={"#"}
                              className={ui.className("people-org-287", "v4on")}
                              data-ppp={"Ravi Kumar"}
                              data-native-key="people-org-287"
                              onClick={(event) => ui.activate("people-org-287", event)}
                            >
                              <span
                                className={ui.className("people-org-288", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-288"
                              >
                                {ui.text("people-org-289", "RK")}
                              </span>
                              <span data-native-key="people-org-290">
                                <b data-native-key="people-org-291">
                                  {ui.text("people-org-292", "Ravi Kumar")}
                                </b>
                                <small data-native-key="people-org-293">
                                  {ui.text("people-org-294", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-295", "v4att a")}
                                  data-native-key="people-org-295"
                                >
                                  {ui.text("people-org-296", "Late · 17 min")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-297">
                            <a
                              href={"#"}
                              className={ui.className("people-org-298", "v4on")}
                              data-ppp={"Bijay Nayak"}
                              data-native-key="people-org-298"
                              onClick={(event) => ui.activate("people-org-298", event)}
                            >
                              <span
                                className={ui.className("people-org-299", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-299"
                              >
                                {ui.text("people-org-300", "BN")}
                              </span>
                              <span data-native-key="people-org-301">
                                <b data-native-key="people-org-302">
                                  {ui.text("people-org-303", "Bijay Nayak")}
                                </b>
                                <small data-native-key="people-org-304">
                                  {ui.text("people-org-305", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-306", "v4att g")}
                                  data-native-key="people-org-306"
                                >
                                  {ui.text("people-org-307", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-308">
                            <a
                              href={"#"}
                              className={ui.className("people-org-309", "v4on")}
                              data-ppp={"Amit Patil"}
                              data-native-key="people-org-309"
                              onClick={(event) => ui.activate("people-org-309", event)}
                            >
                              <span
                                className={ui.className("people-org-310", "avt")}
                                title={"Amit Patil"}
                                style={{
                                  background: "#9D174D",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-310"
                              >
                                {ui.text("people-org-311", "AP")}
                              </span>
                              <span data-native-key="people-org-312">
                                <b data-native-key="people-org-313">
                                  {ui.text("people-org-314", "Amit Patil")}
                                </b>
                                <small data-native-key="people-org-315">
                                  {ui.text("people-org-316", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-317", "v4att r")}
                                  data-native-key="people-org-317"
                                >
                                  {ui.text("people-org-318", "Absent")}
                                </span>
                              </span>
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li data-native-key="people-org-319">
                        <a
                          href={"#"}
                          className={ui.className("people-org-320", "v4on")}
                          data-ppp={"Priya"}
                          data-native-key="people-org-320"
                          onClick={(event) => ui.activate("people-org-320", event)}
                        >
                          <span
                            className={ui.className("people-org-321", "avt")}
                            title={"Priya"}
                            style={{ background: "#2F5D8A", width: "30px", height: "30px", fontSize: "11px" }}
                            data-native-key="people-org-321"
                          >
                            {ui.text("people-org-322", "P")}
                          </span>
                          <span data-native-key="people-org-323">
                            <b data-native-key="people-org-324">{ui.text("people-org-325", "Priya")}</b>
                            <small data-native-key="people-org-326">
                              {ui.text("people-org-327", "Sales Manager · Commercial")}
                            </small>
                            <span
                              className={ui.className("people-org-328", "v4att g")}
                              data-native-key="people-org-328"
                            >
                              {ui.text("people-org-329", "Present")}
                            </span>
                          </span>
                        </a>
                        <ul data-native-key="people-org-330">
                          <li data-native-key="people-org-331">
                            <a
                              href={"#"}
                              className={ui.className("people-org-332", "v4on")}
                              data-ppp={"Sneha Verma"}
                              data-native-key="people-org-332"
                              onClick={(event) => ui.activate("people-org-332", event)}
                            >
                              <span
                                className={ui.className("people-org-333", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-333"
                              >
                                {ui.text("people-org-334", "SV")}
                              </span>
                              <span data-native-key="people-org-335">
                                <b data-native-key="people-org-336">
                                  {ui.text("people-org-337", "Sneha Verma")}
                                </b>
                                <small data-native-key="people-org-338">
                                  {ui.text("people-org-339", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-340", "v4att g")}
                                  data-native-key="people-org-340"
                                >
                                  {ui.text("people-org-341", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-342">
                            <a
                              href={"#"}
                              className={ui.className("people-org-343", "v4on")}
                              data-ppp={"Anil"}
                              data-native-key="people-org-343"
                              onClick={(event) => ui.activate("people-org-343", event)}
                            >
                              <span
                                className={ui.className("people-org-344", "avt")}
                                title={"Anil"}
                                style={{
                                  background: "#C2410C",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-344"
                              >
                                {ui.text("people-org-345", "A")}
                              </span>
                              <span data-native-key="people-org-346">
                                <b data-native-key="people-org-347">{ui.text("people-org-348", "Anil")}</b>
                                <small data-native-key="people-org-349">
                                  {ui.text("people-org-350", "Site Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-351", "v4att g")}
                                  data-native-key="people-org-351"
                                >
                                  {ui.text("people-org-352", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-353">
                            <a
                              href={"#"}
                              className={ui.className("people-org-354", "v4on")}
                              data-ppp={"Swapnil Rawal"}
                              data-native-key="people-org-354"
                              onClick={(event) => ui.activate("people-org-354", event)}
                            >
                              <span
                                className={ui.className("people-org-355", "avt")}
                                title={"Swapnil Rawal"}
                                style={{
                                  background: "#2563EB",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-355"
                              >
                                {ui.text("people-org-356", "SR")}
                              </span>
                              <span data-native-key="people-org-357">
                                <b data-native-key="people-org-358">
                                  {ui.text("people-org-359", "Swapnil Rawal")}
                                </b>
                                <small data-native-key="people-org-360">
                                  {ui.text("people-org-361", "Accounts Executive")}
                                </small>
                                <span
                                  className={ui.className("people-org-362", "v4att g")}
                                  data-native-key="people-org-362"
                                >
                                  {ui.text("people-org-363", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-364">
                            <a
                              href={"#"}
                              className={ui.className("people-org-365", "v4on")}
                              data-ppp={"Ravi Teja"}
                              data-native-key="people-org-365"
                              onClick={(event) => ui.activate("people-org-365", event)}
                            >
                              <span
                                className={ui.className("people-org-366", "avt")}
                                title={"Ravi Teja"}
                                style={{
                                  background: "#B45309",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-366"
                              >
                                {ui.text("people-org-367", "RT")}
                              </span>
                              <span data-native-key="people-org-368">
                                <b data-native-key="people-org-369">
                                  {ui.text("people-org-370", "Ravi Teja")}
                                </b>
                                <small data-native-key="people-org-371">
                                  {ui.text("people-org-372", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-373", "v4att g")}
                                  data-native-key="people-org-373"
                                >
                                  {ui.text("people-org-374", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                  <li data-native-key="people-org-375">
                    <a
                      href={"#"}
                      className={ui.className("people-org-376", "v4on")}
                      data-ppp={"Naveen Kumar S"}
                      data-native-key="people-org-376"
                      onClick={(event) => ui.activate("people-org-376", event)}
                    >
                      <span
                        className={ui.className("people-org-377", "avt")}
                        title={"Naveen Kumar S"}
                        style={{ background: "#6B5BD6", width: "30px", height: "30px", fontSize: "11px" }}
                        data-native-key="people-org-377"
                      >
                        {ui.text("people-org-378", "NK")}
                      </span>
                      <span data-native-key="people-org-379">
                        <b data-native-key="people-org-380">{ui.text("people-org-381", "Naveen Kumar S")}</b>
                        <small data-native-key="people-org-382">
                          {ui.text("people-org-383", "Head of Operations")}
                        </small>
                        <span
                          className={ui.className("people-org-384", "v4att b")}
                          data-native-key="people-org-384"
                        >
                          {ui.text("people-org-385", "On leave")}
                        </span>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="people-org">
      <aside className={ui.className("people-org-1", "side")} data-native-key="people-org-1">
        {ui.text("people-org-2", "\n  ")}
        <div className={ui.className("people-org-3", "brand")} data-native-key="people-org-3">
          <img
            className={ui.className("people-org-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="people-org-4"
          />
        </div>
        {ui.text("people-org-5", "\n  ")}
        <nav
          className={ui.className("people-org-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="people-org-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="people-org-7"
            onClick={(event) => ui.activate("people-org-7", event)}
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
              data-native-key="people-org-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="people-org-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="people-org-10"></path>
            </svg>
            {ui.text("people-org-11", "Today")}
            <span className={ui.className("people-org-12", "nw")} data-native-key="people-org-12">
              {ui.text("people-org-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="people-org-14"
            onClick={(event) => ui.activate("people-org-14", event)}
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
              data-native-key="people-org-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="people-org-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="people-org-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="people-org-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="people-org-19"></rect>
            </svg>
            {ui.text("people-org-20", "Dashboard")}
            <span className={ui.className("people-org-21", "nw")} data-native-key="people-org-21">
              {ui.text("people-org-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="people-org-23"
            onClick={(event) => ui.activate("people-org-23", event)}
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
              data-native-key="people-org-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="people-org-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="people-org-26"></path>
            </svg>
            {ui.text("people-org-27", "Tasks")}
            <span
              className={ui.className("people-org-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="people-org-28"
              onClick={(event) => ui.activate("people-org-28", event)}
            >
              {ui.text("people-org-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="people-org-30"
            onClick={(event) => ui.activate("people-org-30", event)}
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
              data-native-key="people-org-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="people-org-32"></path>
            </svg>
            {ui.text("people-org-33", "Leads")}
            <span
              className={ui.className("people-org-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="people-org-34"
              onClick={(event) => ui.activate("people-org-34", event)}
            >
              {ui.text("people-org-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="people-org-36"
            onClick={(event) => ui.activate("people-org-36", event)}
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
              data-native-key="people-org-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="people-org-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="people-org-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="people-org-40"></circle>
            </svg>
            {ui.text("people-org-41", "Vendors")}
            <span
              className={ui.className("people-org-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="people-org-42"
              onClick={(event) => ui.activate("people-org-42", event)}
            >
              {ui.text("people-org-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="people-org-44"
            onClick={(event) => ui.activate("people-org-44", event)}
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
              data-native-key="people-org-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="people-org-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="people-org-47"></path>
            </svg>
            {ui.text("people-org-48", "Inventory")}
            <span className={ui.className("people-org-49", "nw")} data-native-key="people-org-49">
              {ui.text("people-org-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            className={ui.className("people-org-51", "on")}
            aria-current={"page"}
            title={"Opens the People tab"}
            data-native-key="people-org-51"
            onClick={(event) => ui.activate("people-org-51", event)}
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
              data-native-key="people-org-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="people-org-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="people-org-54"></path>
            </svg>
            {ui.text("people-org-55", "People")}
            <span className={ui.className("people-org-56", "nw")} data-native-key="people-org-56">
              {ui.text("people-org-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="people-org-58"
            onClick={(event) => ui.activate("people-org-58", event)}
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
              data-native-key="people-org-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="people-org-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="people-org-61"></path>
            </svg>
            {ui.text("people-org-62", "Leave")}
            <span className={ui.className("people-org-63", "nw")} data-native-key="people-org-63">
              {ui.text("people-org-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="people-org-65"
            onClick={(event) => ui.activate("people-org-65", event)}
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
              data-native-key="people-org-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="people-org-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="people-org-68"
              ></path>
            </svg>
            {ui.text("people-org-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="people-org-70"
            onClick={(event) => ui.activate("people-org-70", event)}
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
              data-native-key="people-org-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="people-org-72"
              ></path>
            </svg>
            {ui.text("people-org-73", "Announcements")}
            <span className={ui.className("people-org-74", "nw")} data-native-key="people-org-74">
              {ui.text("people-org-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="people-org-76"
            onClick={(event) => ui.activate("people-org-76", event)}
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
              data-native-key="people-org-77"
            >
              <path d={"M3 3v18h18"} data-native-key="people-org-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="people-org-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="people-org-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="people-org-81"></rect>
            </svg>
            {ui.text("people-org-82", "Reports")}
          </a>
          <h6 data-native-key="people-org-83">{ui.text("people-org-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="people-org-85"
            onClick={(event) => ui.activate("people-org-85", event)}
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
              data-native-key="people-org-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="people-org-87"
              ></path>
            </svg>
            {ui.text("people-org-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="people-org-89"
            onClick={(event) => ui.activate("people-org-89", event)}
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
              data-native-key="people-org-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="people-org-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="people-org-92"
              ></path>
            </svg>
            {ui.text("people-org-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="people-org-94"
            onClick={(event) => ui.activate("people-org-94", event)}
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
              data-native-key="people-org-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="people-org-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="people-org-97"></path>
            </svg>
            {ui.text("people-org-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="people-org-99"
            onClick={(event) => ui.activate("people-org-99", event)}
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
              data-native-key="people-org-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="people-org-101"
              ></path>
            </svg>
            {ui.text("people-org-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="people-org-103"
            onClick={(event) => ui.activate("people-org-103", event)}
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
              data-native-key="people-org-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="people-org-105"></path>
            </svg>
            {ui.text("people-org-106", "System activity")}
            <span className={ui.className("people-org-107", "nw")} data-native-key="people-org-107">
              {ui.text("people-org-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="people-org-109"
            onClick={(event) => ui.activate("people-org-109", event)}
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
              data-native-key="people-org-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="people-org-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="people-org-112"></path>
            </svg>
            {ui.text("people-org-113", "Reporting timings")}
            <span className={ui.className("people-org-114", "nw")} data-native-key="people-org-114">
              {ui.text("people-org-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="people-org-116"
            onClick={(event) => ui.activate("people-org-116", event)}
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
              data-native-key="people-org-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="people-org-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="people-org-119"
              ></path>
            </svg>
            {ui.text("people-org-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="people-org-121"
            onClick={(event) => ui.activate("people-org-121", event)}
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
              data-native-key="people-org-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="people-org-123"
              ></path>
            </svg>
            {ui.text("people-org-124", "Trash")}
            <span className={ui.className("people-org-125", "nw")} data-native-key="people-org-125">
              {ui.text("people-org-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("people-org-127", "\n  ")}
        <div
          className={ui.className("people-org-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="people-org-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("people-org-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="people-org-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="people-org-131">
            <div className={ui.className("people-org-132", "ws-name")} data-native-key="people-org-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("people-org-134", "ws-meta")} data-native-key="people-org-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("people-org-136", "\n")}
      </aside>
      {ui.text("people-org-137", "\n")}
      <div className={ui.className("people-org-138", "main")} data-native-key="people-org-138">
        {ui.text("people-org-139", "\n  ")}
        <header className={ui.className("people-org-140", "top")} data-native-key="people-org-140">
          {ui.text("people-org-141", "\n    ")}
          <div
            className={ui.className("people-org-142", "crumb")}
            id={"crumb"}
            data-native-key="people-org-142"
          >
            {ui.text("people-org-143", "Workspace › ")}
            <b data-native-key="people-org-144">{ui.text("people-org-145", "People")}</b>
          </div>
          {ui.text("people-org-146", "\n    ")}
          <div
            className={ui.className("people-org-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="people-org-147"
            onClick={(event) => ui.activate("people-org-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="people-org-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-org-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-org-150"></path>
            </svg>
            {ui.text("people-org-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("people-org-152", "\n    ")}
          {ui.text("people-org-153", "\n    ")}
          <div
            className={ui.className("people-org-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="people-org-154"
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
              data-native-key="people-org-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="people-org-156"
              ></path>
            </svg>
            <span
              className={ui.className("people-org-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="people-org-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="people-org-159">
              <b data-native-key="people-org-160">{ui.identity("name")}</b>
              <small data-native-key="people-org-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("people-org-164", "\n  ")}
        </header>
        {ui.text("people-org-165", "\n  ")}
        <div className={ui.className("people-org-166", "wrap")} id={"view"} data-native-key="people-org-166">
          <div className={ui.className("people-org-167", "v4pg")} data-native-key="people-org-167">
            <div className={ui.className("people-org-168", "hd")} data-native-key="people-org-168">
              <div data-native-key="people-org-169">
                <h1 data-native-key="people-org-170">
                  {ui.heading("people-org-171", "Pe")}
                  <em data-native-key="people-org-172">{ui.text("people-org-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-org-174", "sub")} data-native-key="people-org-174">
                  {ui.text(
                    "people-org-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-org-176", "r")} data-native-key="people-org-176">
                <button
                  className={ui.className("people-org-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-org-177"
                  onClick={(event) => ui.activate("people-org-177", event)}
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
                    data-native-key="people-org-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-org-179"></path>
                  </svg>
                  {ui.text("people-org-180", "Download")}
                </button>
                <button
                  className={ui.className("people-org-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-org-181"
                  onClick={(event) => ui.activate("people-org-181", event)}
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
                    data-native-key="people-org-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-org-183"></path>
                  </svg>
                  {ui.text("people-org-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-org-185", "v4kp6")} data-native-key="people-org-185">
              <a
                href={"#"}
                className={ui.className("people-org-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-org-186"
                onClick={(event) => ui.activate("people-org-186", event)}
              >
                <small data-native-key="people-org-187">{ui.text("people-org-188", "In office")}</small>
                <b className={ui.className("people-org-189", "")} data-native-key="people-org-189">
                  {ui.text("people-org-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-org-191"
                onClick={(event) => ui.activate("people-org-191", event)}
              >
                <small data-native-key="people-org-192">{ui.text("people-org-193", "In the field")}</small>
                <b className={ui.className("people-org-194", "")} data-native-key="people-org-194">
                  {ui.text("people-org-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-org-196"
                onClick={(event) => ui.activate("people-org-196", event)}
              >
                <small data-native-key="people-org-197">{ui.text("people-org-198", "Late today")}</small>
                <b className={ui.className("people-org-199", "a")} data-native-key="people-org-199">
                  {ui.text("people-org-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-org-201"
                onClick={(event) => ui.activate("people-org-201", event)}
              >
                <small data-native-key="people-org-202">{ui.text("people-org-203", "On leave")}</small>
                <b className={ui.className("people-org-204", "b")} data-native-key="people-org-204">
                  {ui.text("people-org-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-org-206"
                onClick={(event) => ui.activate("people-org-206", event)}
              >
                <small data-native-key="people-org-207">{ui.text("people-org-208", "Not checked in")}</small>
                <b className={ui.className("people-org-209", "r")} data-native-key="people-org-209">
                  {ui.text("people-org-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-org-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-org-211"
                onClick={(event) => ui.activate("people-org-211", event)}
              >
                <small data-native-key="people-org-212">{ui.text("people-org-213", "Leave requests")}</small>
                <b className={ui.className("people-org-214", "a")} data-native-key="people-org-214">
                  {ui.text("people-org-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-org-216", "snav")} data-native-key="people-org-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                data-native-key="people-org-217"
                onClick={(event) => ui.activate("people-org-217", event)}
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
                  data-native-key="people-org-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-org-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-org-220"
                  ></path>
                </svg>
                {ui.text("people-org-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                data-native-key="people-org-222"
                onClick={(event) => ui.activate("people-org-222", event)}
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
                  data-native-key="people-org-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-org-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-org-225"></path>
                </svg>
                {ui.text("people-org-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                data-native-key="people-org-227"
                onClick={(event) => ui.activate("people-org-227", event)}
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
                  data-native-key="people-org-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-org-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-org-230"></path>
                </svg>
                {ui.text("people-org-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                className={ui.className("people-org-232", "on")}
                data-native-key="people-org-232"
                onClick={(event) => ui.activate("people-org-232", event)}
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
                  data-native-key="people-org-233"
                >
                  <rect
                    x={"9"}
                    y={"2"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-org-234"
                  ></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-org-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-org-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-org-237"></path>
                </svg>
                {ui.text("people-org-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-org-239"
                onClick={(event) => ui.activate("people-org-239", event)}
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
                  data-native-key="people-org-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-org-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-org-242"
                  ></path>
                </svg>
                {ui.text("people-org-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-org-244">
              <div
                className={ui.className("people-org-245", "note")}
                style={{ marginBottom: "10px" }}
                data-native-key="people-org-245"
              >
                {ui.text("people-org-246", "Built from “Reports to” in Settings › Roles & permissions. ")}
                <a
                  href={"#"}
                  className={ui.className("people-org-247", "v4l")}
                  data-ppopen={"reporting-timings:roles"}
                  data-native-key="people-org-247"
                  onClick={(event) => ui.activate("people-org-247", event)}
                >
                  {ui.text("people-org-248", "Change who reports to whom →")}
                </a>
              </div>
              <div className={ui.className("people-org-249", "v4org")} data-native-key="people-org-249">
                <ul data-native-key="people-org-250">
                  <li data-native-key="people-org-251">
                    <a
                      href={"#"}
                      className={ui.className("people-org-252", "v4on")}
                      data-ppp={"Rajender Reddy"}
                      data-native-key="people-org-252"
                      onClick={(event) => ui.activate("people-org-252", event)}
                    >
                      <span
                        className={ui.className("people-org-253", "avt")}
                        title={"Rajender Reddy"}
                        style={{ background: "#F29D1B", width: "30px", height: "30px", fontSize: "11px" }}
                        data-native-key="people-org-253"
                      >
                        {ui.text("people-org-254", "RR")}
                      </span>
                      <span data-native-key="people-org-255">
                        <b data-native-key="people-org-256">{ui.text("people-org-257", "Rajender Reddy")}</b>
                        <small data-native-key="people-org-258">
                          {ui.text("people-org-259", "Founder & Managing Director")}
                        </small>
                        <span
                          className={ui.className("people-org-260", "v4att g")}
                          data-native-key="people-org-260"
                        >
                          {ui.text("people-org-261", "Present")}
                        </span>
                      </span>
                    </a>
                    <ul data-native-key="people-org-262">
                      <li data-native-key="people-org-263">
                        <a
                          href={"#"}
                          className={ui.className("people-org-264", "v4on")}
                          data-ppp={"Dhiraj"}
                          data-native-key="people-org-264"
                          onClick={(event) => ui.activate("people-org-264", event)}
                        >
                          <span
                            className={ui.className("people-org-265", "avt")}
                            title={"Dhiraj"}
                            style={{ background: "#E0574F", width: "30px", height: "30px", fontSize: "11px" }}
                            data-native-key="people-org-265"
                          >
                            {ui.text("people-org-266", "D")}
                          </span>
                          <span data-native-key="people-org-267">
                            <b data-native-key="people-org-268">{ui.text("people-org-269", "Dhiraj")}</b>
                            <small data-native-key="people-org-270">
                              {ui.text("people-org-271", "Sales Manager · Industrial")}
                            </small>
                            <span
                              className={ui.className("people-org-272", "v4att a")}
                              data-native-key="people-org-272"
                            >
                              {ui.text("people-org-273", "Late · 22 min")}
                            </span>
                          </span>
                        </a>
                        <ul data-native-key="people-org-274">
                          <li data-native-key="people-org-275">
                            <a
                              href={"#"}
                              className={ui.className("people-org-276", "v4on")}
                              data-ppp={"Akshay"}
                              data-native-key="people-org-276"
                              onClick={(event) => ui.activate("people-org-276", event)}
                            >
                              <span
                                className={ui.className("people-org-277", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-277"
                              >
                                {ui.text("people-org-278", "A")}
                              </span>
                              <span data-native-key="people-org-279">
                                <b data-native-key="people-org-280">{ui.text("people-org-281", "Akshay")}</b>
                                <small data-native-key="people-org-282">
                                  {ui.text("people-org-283", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-284", "v4att g")}
                                  data-native-key="people-org-284"
                                >
                                  {ui.text("people-org-285", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-286">
                            <a
                              href={"#"}
                              className={ui.className("people-org-287", "v4on")}
                              data-ppp={"Ravi Kumar"}
                              data-native-key="people-org-287"
                              onClick={(event) => ui.activate("people-org-287", event)}
                            >
                              <span
                                className={ui.className("people-org-288", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-288"
                              >
                                {ui.text("people-org-289", "RK")}
                              </span>
                              <span data-native-key="people-org-290">
                                <b data-native-key="people-org-291">
                                  {ui.text("people-org-292", "Ravi Kumar")}
                                </b>
                                <small data-native-key="people-org-293">
                                  {ui.text("people-org-294", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-295", "v4att a")}
                                  data-native-key="people-org-295"
                                >
                                  {ui.text("people-org-296", "Late · 17 min")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-297">
                            <a
                              href={"#"}
                              className={ui.className("people-org-298", "v4on")}
                              data-ppp={"Bijay Nayak"}
                              data-native-key="people-org-298"
                              onClick={(event) => ui.activate("people-org-298", event)}
                            >
                              <span
                                className={ui.className("people-org-299", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-299"
                              >
                                {ui.text("people-org-300", "BN")}
                              </span>
                              <span data-native-key="people-org-301">
                                <b data-native-key="people-org-302">
                                  {ui.text("people-org-303", "Bijay Nayak")}
                                </b>
                                <small data-native-key="people-org-304">
                                  {ui.text("people-org-305", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-306", "v4att g")}
                                  data-native-key="people-org-306"
                                >
                                  {ui.text("people-org-307", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-308">
                            <a
                              href={"#"}
                              className={ui.className("people-org-309", "v4on")}
                              data-ppp={"Amit Patil"}
                              data-native-key="people-org-309"
                              onClick={(event) => ui.activate("people-org-309", event)}
                            >
                              <span
                                className={ui.className("people-org-310", "avt")}
                                title={"Amit Patil"}
                                style={{
                                  background: "#9D174D",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-310"
                              >
                                {ui.text("people-org-311", "AP")}
                              </span>
                              <span data-native-key="people-org-312">
                                <b data-native-key="people-org-313">
                                  {ui.text("people-org-314", "Amit Patil")}
                                </b>
                                <small data-native-key="people-org-315">
                                  {ui.text("people-org-316", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-317", "v4att r")}
                                  data-native-key="people-org-317"
                                >
                                  {ui.text("people-org-318", "Absent")}
                                </span>
                              </span>
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li data-native-key="people-org-319">
                        <a
                          href={"#"}
                          className={ui.className("people-org-320", "v4on")}
                          data-ppp={"Priya"}
                          data-native-key="people-org-320"
                          onClick={(event) => ui.activate("people-org-320", event)}
                        >
                          <span
                            className={ui.className("people-org-321", "avt")}
                            title={"Priya"}
                            style={{ background: "#2F5D8A", width: "30px", height: "30px", fontSize: "11px" }}
                            data-native-key="people-org-321"
                          >
                            {ui.text("people-org-322", "P")}
                          </span>
                          <span data-native-key="people-org-323">
                            <b data-native-key="people-org-324">{ui.text("people-org-325", "Priya")}</b>
                            <small data-native-key="people-org-326">
                              {ui.text("people-org-327", "Sales Manager · Commercial")}
                            </small>
                            <span
                              className={ui.className("people-org-328", "v4att g")}
                              data-native-key="people-org-328"
                            >
                              {ui.text("people-org-329", "Present")}
                            </span>
                          </span>
                        </a>
                        <ul data-native-key="people-org-330">
                          <li data-native-key="people-org-331">
                            <a
                              href={"#"}
                              className={ui.className("people-org-332", "v4on")}
                              data-ppp={"Sneha Verma"}
                              data-native-key="people-org-332"
                              onClick={(event) => ui.activate("people-org-332", event)}
                            >
                              <span
                                className={ui.className("people-org-333", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-333"
                              >
                                {ui.text("people-org-334", "SV")}
                              </span>
                              <span data-native-key="people-org-335">
                                <b data-native-key="people-org-336">
                                  {ui.text("people-org-337", "Sneha Verma")}
                                </b>
                                <small data-native-key="people-org-338">
                                  {ui.text("people-org-339", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-340", "v4att g")}
                                  data-native-key="people-org-340"
                                >
                                  {ui.text("people-org-341", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-342">
                            <a
                              href={"#"}
                              className={ui.className("people-org-343", "v4on")}
                              data-ppp={"Anil"}
                              data-native-key="people-org-343"
                              onClick={(event) => ui.activate("people-org-343", event)}
                            >
                              <span
                                className={ui.className("people-org-344", "avt")}
                                title={"Anil"}
                                style={{
                                  background: "#C2410C",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-344"
                              >
                                {ui.text("people-org-345", "A")}
                              </span>
                              <span data-native-key="people-org-346">
                                <b data-native-key="people-org-347">{ui.text("people-org-348", "Anil")}</b>
                                <small data-native-key="people-org-349">
                                  {ui.text("people-org-350", "Site Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-351", "v4att g")}
                                  data-native-key="people-org-351"
                                >
                                  {ui.text("people-org-352", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-353">
                            <a
                              href={"#"}
                              className={ui.className("people-org-354", "v4on")}
                              data-ppp={"Swapnil Rawal"}
                              data-native-key="people-org-354"
                              onClick={(event) => ui.activate("people-org-354", event)}
                            >
                              <span
                                className={ui.className("people-org-355", "avt")}
                                title={"Swapnil Rawal"}
                                style={{
                                  background: "#2563EB",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-355"
                              >
                                {ui.text("people-org-356", "SR")}
                              </span>
                              <span data-native-key="people-org-357">
                                <b data-native-key="people-org-358">
                                  {ui.text("people-org-359", "Swapnil Rawal")}
                                </b>
                                <small data-native-key="people-org-360">
                                  {ui.text("people-org-361", "Accounts Executive")}
                                </small>
                                <span
                                  className={ui.className("people-org-362", "v4att g")}
                                  data-native-key="people-org-362"
                                >
                                  {ui.text("people-org-363", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                          <li data-native-key="people-org-364">
                            <a
                              href={"#"}
                              className={ui.className("people-org-365", "v4on")}
                              data-ppp={"Ravi Teja"}
                              data-native-key="people-org-365"
                              onClick={(event) => ui.activate("people-org-365", event)}
                            >
                              <span
                                className={ui.className("people-org-366", "avt")}
                                title={"Ravi Teja"}
                                style={{
                                  background: "#B45309",
                                  width: "30px",
                                  height: "30px",
                                  fontSize: "11px",
                                }}
                                data-native-key="people-org-366"
                              >
                                {ui.text("people-org-367", "RT")}
                              </span>
                              <span data-native-key="people-org-368">
                                <b data-native-key="people-org-369">
                                  {ui.text("people-org-370", "Ravi Teja")}
                                </b>
                                <small data-native-key="people-org-371">
                                  {ui.text("people-org-372", "Field Sales Engineer")}
                                </small>
                                <span
                                  className={ui.className("people-org-373", "v4att g")}
                                  data-native-key="people-org-373"
                                >
                                  {ui.text("people-org-374", "Present")}
                                </span>
                              </span>
                            </a>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                  <li data-native-key="people-org-375">
                    <a
                      href={"#"}
                      className={ui.className("people-org-376", "v4on")}
                      data-ppp={"Naveen Kumar S"}
                      data-native-key="people-org-376"
                      onClick={(event) => ui.activate("people-org-376", event)}
                    >
                      <span
                        className={ui.className("people-org-377", "avt")}
                        title={"Naveen Kumar S"}
                        style={{ background: "#6B5BD6", width: "30px", height: "30px", fontSize: "11px" }}
                        data-native-key="people-org-377"
                      >
                        {ui.text("people-org-378", "NK")}
                      </span>
                      <span data-native-key="people-org-379">
                        <b data-native-key="people-org-380">{ui.text("people-org-381", "Naveen Kumar S")}</b>
                        <small data-native-key="people-org-382">
                          {ui.text("people-org-383", "Head of Operations")}
                        </small>
                        <span
                          className={ui.className("people-org-384", "v4att b")}
                          data-native-key="people-org-384"
                        >
                          {ui.text("people-org-385", "On leave")}
                        </span>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {ui.text("people-org-386", "\n")}
      </div>
      {ui.text("people-org-387", "\n")}
      <div
        className={ui.className("people-org-388", "toast")}
        id={"toast"}
        data-native-key="people-org-388"
      ></div>
      {ui.text("people-org-389", "\n\n\n\n")}
    </div>
  );
}

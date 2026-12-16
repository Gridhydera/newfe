// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleCardsScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("people-cards-166", "wrap")}
          id={"view"}
          data-native-key="people-cards-166"
        >
          <div className={ui.className("people-cards-167", "v4pg")} data-native-key="people-cards-167">
            <div className={ui.className("people-cards-168", "hd")} data-native-key="people-cards-168">
              <div data-native-key="people-cards-169">
                <h1 data-native-key="people-cards-170">
                  {ui.heading("people-cards-171", "Pe")}
                  <em data-native-key="people-cards-172">{ui.text("people-cards-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-cards-174", "sub")} data-native-key="people-cards-174">
                  {ui.text(
                    "people-cards-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-cards-176", "r")} data-native-key="people-cards-176">
                <button
                  className={ui.className("people-cards-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-cards-177"
                  onClick={(event) => ui.activate("people-cards-177", event)}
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
                    data-native-key="people-cards-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-cards-179"></path>
                  </svg>
                  {ui.text("people-cards-180", "Download")}
                </button>
                <button
                  className={ui.className("people-cards-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-cards-181"
                  onClick={(event) => ui.activate("people-cards-181", event)}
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
                    data-native-key="people-cards-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-cards-183"></path>
                  </svg>
                  {ui.text("people-cards-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-cards-185", "v4kp6")} data-native-key="people-cards-185">
              <a
                href={"#"}
                className={ui.className("people-cards-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-cards-186"
                onClick={(event) => ui.activate("people-cards-186", event)}
              >
                <small data-native-key="people-cards-187">{ui.text("people-cards-188", "In office")}</small>
                <b className={ui.className("people-cards-189", "")} data-native-key="people-cards-189">
                  {ui.text("people-cards-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-cards-191"
                onClick={(event) => ui.activate("people-cards-191", event)}
              >
                <small data-native-key="people-cards-192">
                  {ui.text("people-cards-193", "In the field")}
                </small>
                <b className={ui.className("people-cards-194", "")} data-native-key="people-cards-194">
                  {ui.text("people-cards-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-cards-196"
                onClick={(event) => ui.activate("people-cards-196", event)}
              >
                <small data-native-key="people-cards-197">{ui.text("people-cards-198", "Late today")}</small>
                <b className={ui.className("people-cards-199", "a")} data-native-key="people-cards-199">
                  {ui.text("people-cards-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-cards-201"
                onClick={(event) => ui.activate("people-cards-201", event)}
              >
                <small data-native-key="people-cards-202">{ui.text("people-cards-203", "On leave")}</small>
                <b className={ui.className("people-cards-204", "b")} data-native-key="people-cards-204">
                  {ui.text("people-cards-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-cards-206"
                onClick={(event) => ui.activate("people-cards-206", event)}
              >
                <small data-native-key="people-cards-207">
                  {ui.text("people-cards-208", "Not checked in")}
                </small>
                <b className={ui.className("people-cards-209", "r")} data-native-key="people-cards-209">
                  {ui.text("people-cards-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-cards-211"
                onClick={(event) => ui.activate("people-cards-211", event)}
              >
                <small data-native-key="people-cards-212">
                  {ui.text("people-cards-213", "Leave requests")}
                </small>
                <b className={ui.className("people-cards-214", "a")} data-native-key="people-cards-214">
                  {ui.text("people-cards-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-cards-216", "snav")} data-native-key="people-cards-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                className={ui.className("people-cards-217", "on")}
                data-native-key="people-cards-217"
                onClick={(event) => ui.activate("people-cards-217", event)}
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
                  data-native-key="people-cards-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-cards-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-cards-220"
                  ></path>
                </svg>
                {ui.text("people-cards-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                data-native-key="people-cards-222"
                onClick={(event) => ui.activate("people-cards-222", event)}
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
                  data-native-key="people-cards-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-cards-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-cards-225"></path>
                </svg>
                {ui.text("people-cards-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                data-native-key="people-cards-227"
                onClick={(event) => ui.activate("people-cards-227", event)}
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
                  data-native-key="people-cards-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-cards-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-cards-230"></path>
                </svg>
                {ui.text("people-cards-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                data-native-key="people-cards-232"
                onClick={(event) => ui.activate("people-cards-232", event)}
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
                  data-native-key="people-cards-233"
                >
                  <rect
                    x={"9"}
                    y={"2"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-cards-234"
                  ></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-cards-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-cards-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-cards-237"></path>
                </svg>
                {ui.text("people-cards-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-cards-239"
                onClick={(event) => ui.activate("people-cards-239", event)}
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
                  data-native-key="people-cards-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-cards-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-cards-242"
                  ></path>
                </svg>
                {ui.text("people-cards-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-cards-244">
              <div
                className={ui.className("people-cards-245", "fbar v4fb")}
                data-native-key="people-cards-245"
              >
                <label
                  className={ui.className("people-cards-246", "pill")}
                  style={{ padding: "6px 12px" }}
                  data-native-key="people-cards-246"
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
                    data-native-key="people-cards-247"
                  >
                    <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-cards-248"></circle>
                    <path d={"m20 20-3.5-3.5"} data-native-key="people-cards-249"></path>
                  </svg>
                  <input
                    id={"ppq"}
                    placeholder={"Name, title or city"}
                    data-native-key="people-cards-250"
                    value={ui.value("people-cards-250", "")}
                    onChange={(event) => ui.change("people-cards-250", event.target.value, event)}
                  />
                </label>
                <button
                  className={ui.className("people-cards-251", "chip on")}
                  data-pprole={"All"}
                  type={"button"}
                  data-native-key="people-cards-251"
                  onClick={(event) => ui.activate("people-cards-251", event)}
                >
                  {ui.text("people-cards-252", "Everyone")}
                </button>
                <button
                  className={ui.className("people-cards-253", "chip")}
                  data-pprole={"Admin"}
                  type={"button"}
                  data-native-key="people-cards-253"
                  onClick={(event) => ui.activate("people-cards-253", event)}
                >
                  {ui.text("people-cards-254", "Admins")}
                </button>
                <button
                  className={ui.className("people-cards-255", "chip")}
                  data-pprole={"Manager"}
                  type={"button"}
                  data-native-key="people-cards-255"
                  onClick={(event) => ui.activate("people-cards-255", event)}
                >
                  {ui.text("people-cards-256", "Managers")}
                </button>
                <button
                  className={ui.className("people-cards-257", "chip")}
                  data-pprole={"Member"}
                  type={"button"}
                  data-native-key="people-cards-257"
                  onClick={(event) => ui.activate("people-cards-257", event)}
                >
                  {ui.text("people-cards-258", "Members")}
                </button>
                <select
                  className={ui.className("people-cards-259", "sel")}
                  id={"ppoff"}
                  data-native-key="people-cards-259"
                  value={ui.value("people-cards-259", "All")}
                  onChange={(event) => ui.change("people-cards-259", event.target.value, event)}
                >
                  <option data-native-key="people-cards-260">
                    {ui.text("people-cards-261", "All offices")}
                  </option>
                  <option data-native-key="people-cards-262">
                    {ui.text("people-cards-263", "Head office · LB Nagar")}
                  </option>
                  <option data-native-key="people-cards-264">
                    {ui.text("people-cards-265", "Jeedimetla branch")}
                  </option>
                  <option data-native-key="people-cards-266">
                    {ui.text("people-cards-267", "Pashamylaram Site Office")}
                  </option>
                </select>
                <span
                  className={ui.className("people-cards-268", "seg")}
                  style={{ marginLeft: "auto" }}
                  data-native-key="people-cards-268"
                >
                  <button
                    data-ppview={"table"}
                    type={"button"}
                    data-native-key="people-cards-269"
                    onClick={(event) => ui.activate("people-cards-269", event)}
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
                      data-native-key="people-cards-270"
                    >
                      <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="people-cards-271"></path>
                    </svg>
                    {ui.text("people-cards-272", " Table")}
                  </button>
                  <button
                    data-ppview={"cards"}
                    className={ui.className("people-cards-273", "on")}
                    type={"button"}
                    data-native-key="people-cards-273"
                    onClick={(event) => ui.activate("people-cards-273", event)}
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
                      data-native-key="people-cards-274"
                    >
                      <rect
                        x={"4"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-cards-275"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-cards-276"
                      ></rect>
                      <rect
                        x={"4"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-cards-277"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-cards-278"
                      ></rect>
                    </svg>
                    {ui.text("people-cards-279", " Cards")}
                  </button>
                </span>
              </div>
              <div className={ui.className("people-cards-280", "v4cards")} data-native-key="people-cards-280">
                <a
                  href={"#"}
                  className={ui.className("people-cards-281", "v4pc")}
                  data-ppp={"Rajender Reddy"}
                  data-native-key="people-cards-281"
                  onClick={(event) => ui.activate("people-cards-281", event)}
                >
                  <span
                    className={ui.className("people-cards-282", "avt")}
                    title={"Rajender Reddy"}
                    style={{ background: "#F29D1B", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-282"
                  >
                    {ui.text("people-cards-283", "RR")}
                  </span>
                  <b data-native-key="people-cards-284">{ui.text("people-cards-285", "Rajender Reddy")}</b>
                  <small data-native-key="people-cards-286">
                    {ui.text("people-cards-287", "Founder & Managing Director")}
                  </small>
                  <small data-native-key="people-cards-288">
                    {ui.text("people-cards-289", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-290", "v4att g")}
                    data-native-key="people-cards-290"
                  >
                    {ui.text("people-cards-291", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-292", "v4pc")}
                  data-ppp={"Naveen Kumar S"}
                  data-native-key="people-cards-292"
                  onClick={(event) => ui.activate("people-cards-292", event)}
                >
                  <span
                    className={ui.className("people-cards-293", "avt")}
                    title={"Naveen Kumar S"}
                    style={{ background: "#6B5BD6", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-293"
                  >
                    {ui.text("people-cards-294", "NK")}
                  </span>
                  <b data-native-key="people-cards-295">{ui.text("people-cards-296", "Naveen Kumar S")}</b>
                  <small data-native-key="people-cards-297">
                    {ui.text("people-cards-298", "Head of Operations")}
                  </small>
                  <small data-native-key="people-cards-299">
                    {ui.text("people-cards-300", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-301", "v4att b")}
                    data-native-key="people-cards-301"
                  >
                    {ui.text("people-cards-302", "On leave")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-303", "v4pc")}
                  data-ppp={"Dhiraj"}
                  data-native-key="people-cards-303"
                  onClick={(event) => ui.activate("people-cards-303", event)}
                >
                  <span
                    className={ui.className("people-cards-304", "avt")}
                    title={"Dhiraj"}
                    style={{ background: "#E0574F", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-304"
                  >
                    {ui.text("people-cards-305", "D")}
                  </span>
                  <b data-native-key="people-cards-306">{ui.text("people-cards-307", "Dhiraj")}</b>
                  <small data-native-key="people-cards-308">
                    {ui.text("people-cards-309", "Sales Manager · Industrial")}
                  </small>
                  <small data-native-key="people-cards-310">
                    {ui.text("people-cards-311", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-312", "v4att a")}
                    data-native-key="people-cards-312"
                  >
                    {ui.text("people-cards-313", "Late · 22 min")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-314", "v4pc")}
                  data-ppp={"Priya"}
                  data-native-key="people-cards-314"
                  onClick={(event) => ui.activate("people-cards-314", event)}
                >
                  <span
                    className={ui.className("people-cards-315", "avt")}
                    title={"Priya"}
                    style={{ background: "#2F5D8A", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-315"
                  >
                    {ui.text("people-cards-316", "P")}
                  </span>
                  <b data-native-key="people-cards-317">{ui.text("people-cards-318", "Priya")}</b>
                  <small data-native-key="people-cards-319">
                    {ui.text("people-cards-320", "Sales Manager · Commercial")}
                  </small>
                  <small data-native-key="people-cards-321">
                    {ui.text("people-cards-322", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-323", "v4att g")}
                    data-native-key="people-cards-323"
                  >
                    {ui.text("people-cards-324", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-325", "v4pc")}
                  data-ppp={"Sneha Verma"}
                  data-native-key="people-cards-325"
                  onClick={(event) => ui.activate("people-cards-325", event)}
                >
                  <span
                    className={ui.className("people-cards-326", "avt")}
                    title={"Sneha Verma"}
                    style={{ background: "#3B82F6", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-326"
                  >
                    {ui.text("people-cards-327", "SV")}
                  </span>
                  <b data-native-key="people-cards-328">{ui.text("people-cards-329", "Sneha Verma")}</b>
                  <small data-native-key="people-cards-330">
                    {ui.text("people-cards-331", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-332">
                    {ui.text("people-cards-333", "Field · Hyderabad")}
                  </small>
                  <span
                    className={ui.className("people-cards-334", "v4att g")}
                    data-native-key="people-cards-334"
                  >
                    {ui.text("people-cards-335", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-336", "v4pc")}
                  data-ppp={"Akshay"}
                  data-native-key="people-cards-336"
                  onClick={(event) => ui.activate("people-cards-336", event)}
                >
                  <span
                    className={ui.className("people-cards-337", "avt")}
                    title={"Akshay"}
                    style={{ background: "#A855F7", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-337"
                  >
                    {ui.text("people-cards-338", "A")}
                  </span>
                  <b data-native-key="people-cards-339">{ui.text("people-cards-340", "Akshay")}</b>
                  <small data-native-key="people-cards-341">
                    {ui.text("people-cards-342", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-343">
                    {ui.text("people-cards-344", "Field · Hyderabad")}
                  </small>
                  <span
                    className={ui.className("people-cards-345", "v4att g")}
                    data-native-key="people-cards-345"
                  >
                    {ui.text("people-cards-346", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-347", "v4pc")}
                  data-ppp={"Ravi Kumar"}
                  data-native-key="people-cards-347"
                  onClick={(event) => ui.activate("people-cards-347", event)}
                >
                  <span
                    className={ui.className("people-cards-348", "avt")}
                    title={"Ravi Kumar"}
                    style={{ background: "#0F766E", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-348"
                  >
                    {ui.text("people-cards-349", "RK")}
                  </span>
                  <b data-native-key="people-cards-350">{ui.text("people-cards-351", "Ravi Kumar")}</b>
                  <small data-native-key="people-cards-352">
                    {ui.text("people-cards-353", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-354">
                    {ui.text("people-cards-355", "Field · Hyderabad")}
                  </small>
                  <span
                    className={ui.className("people-cards-356", "v4att a")}
                    data-native-key="people-cards-356"
                  >
                    {ui.text("people-cards-357", "Late · 17 min")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-358", "v4pc")}
                  data-ppp={"Anil"}
                  data-native-key="people-cards-358"
                  onClick={(event) => ui.activate("people-cards-358", event)}
                >
                  <span
                    className={ui.className("people-cards-359", "avt")}
                    title={"Anil"}
                    style={{ background: "#C2410C", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-359"
                  >
                    {ui.text("people-cards-360", "A")}
                  </span>
                  <b data-native-key="people-cards-361">{ui.text("people-cards-362", "Anil")}</b>
                  <small data-native-key="people-cards-363">
                    {ui.text("people-cards-364", "Site Engineer")}
                  </small>
                  <small data-native-key="people-cards-365">
                    {ui.text("people-cards-366", "Field · Sangareddy")}
                  </small>
                  <span
                    className={ui.className("people-cards-367", "v4att g")}
                    data-native-key="people-cards-367"
                  >
                    {ui.text("people-cards-368", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-369", "v4pc")}
                  data-ppp={"Swapnil Rawal"}
                  data-native-key="people-cards-369"
                  onClick={(event) => ui.activate("people-cards-369", event)}
                >
                  <span
                    className={ui.className("people-cards-370", "avt")}
                    title={"Swapnil Rawal"}
                    style={{ background: "#2563EB", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-370"
                  >
                    {ui.text("people-cards-371", "SR")}
                  </span>
                  <b data-native-key="people-cards-372">{ui.text("people-cards-373", "Swapnil Rawal")}</b>
                  <small data-native-key="people-cards-374">
                    {ui.text("people-cards-375", "Accounts Executive")}
                  </small>
                  <small data-native-key="people-cards-376">
                    {ui.text("people-cards-377", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-378", "v4att g")}
                    data-native-key="people-cards-378"
                  >
                    {ui.text("people-cards-379", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-380", "v4pc")}
                  data-ppp={"Ravi Teja"}
                  data-native-key="people-cards-380"
                  onClick={(event) => ui.activate("people-cards-380", event)}
                >
                  <span
                    className={ui.className("people-cards-381", "avt")}
                    title={"Ravi Teja"}
                    style={{ background: "#B45309", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-381"
                  >
                    {ui.text("people-cards-382", "RT")}
                  </span>
                  <b data-native-key="people-cards-383">{ui.text("people-cards-384", "Ravi Teja")}</b>
                  <small data-native-key="people-cards-385">
                    {ui.text("people-cards-386", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-387">
                    {ui.text("people-cards-388", "Field · Bengaluru")}
                  </small>
                  <span
                    className={ui.className("people-cards-389", "v4att g")}
                    data-native-key="people-cards-389"
                  >
                    {ui.text("people-cards-390", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-391", "v4pc")}
                  data-ppp={"Bijay Nayak"}
                  data-native-key="people-cards-391"
                  onClick={(event) => ui.activate("people-cards-391", event)}
                >
                  <span
                    className={ui.className("people-cards-392", "avt")}
                    title={"Bijay Nayak"}
                    style={{ background: "#0E7490", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-392"
                  >
                    {ui.text("people-cards-393", "BN")}
                  </span>
                  <b data-native-key="people-cards-394">{ui.text("people-cards-395", "Bijay Nayak")}</b>
                  <small data-native-key="people-cards-396">
                    {ui.text("people-cards-397", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-398">
                    {ui.text("people-cards-399", "Field · Bhubaneswar")}
                  </small>
                  <span
                    className={ui.className("people-cards-400", "v4att g")}
                    data-native-key="people-cards-400"
                  >
                    {ui.text("people-cards-401", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-402", "v4pc")}
                  data-ppp={"Amit Patil"}
                  data-native-key="people-cards-402"
                  onClick={(event) => ui.activate("people-cards-402", event)}
                >
                  <span
                    className={ui.className("people-cards-403", "avt")}
                    title={"Amit Patil"}
                    style={{ background: "#9D174D", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-403"
                  >
                    {ui.text("people-cards-404", "AP")}
                  </span>
                  <b data-native-key="people-cards-405">{ui.text("people-cards-406", "Amit Patil")}</b>
                  <small data-native-key="people-cards-407">
                    {ui.text("people-cards-408", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-409">
                    {ui.text("people-cards-410", "Field · Pune")}
                  </small>
                  <span
                    className={ui.className("people-cards-411", "v4att r")}
                    data-native-key="people-cards-411"
                  >
                    {ui.text("people-cards-412", "Absent")}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="people-cards">
      <aside className={ui.className("people-cards-1", "side")} data-native-key="people-cards-1">
        {ui.text("people-cards-2", "\n  ")}
        <div className={ui.className("people-cards-3", "brand")} data-native-key="people-cards-3">
          <img
            className={ui.className("people-cards-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="people-cards-4"
          />
        </div>
        {ui.text("people-cards-5", "\n  ")}
        <nav
          className={ui.className("people-cards-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="people-cards-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="people-cards-7"
            onClick={(event) => ui.activate("people-cards-7", event)}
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
              data-native-key="people-cards-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="people-cards-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="people-cards-10"></path>
            </svg>
            {ui.text("people-cards-11", "Today")}
            <span className={ui.className("people-cards-12", "nw")} data-native-key="people-cards-12">
              {ui.text("people-cards-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="people-cards-14"
            onClick={(event) => ui.activate("people-cards-14", event)}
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
              data-native-key="people-cards-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="people-cards-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="people-cards-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="people-cards-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="people-cards-19"></rect>
            </svg>
            {ui.text("people-cards-20", "Dashboard")}
            <span className={ui.className("people-cards-21", "nw")} data-native-key="people-cards-21">
              {ui.text("people-cards-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="people-cards-23"
            onClick={(event) => ui.activate("people-cards-23", event)}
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
              data-native-key="people-cards-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="people-cards-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="people-cards-26"></path>
            </svg>
            {ui.text("people-cards-27", "Tasks")}
            <span
              className={ui.className("people-cards-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="people-cards-28"
              onClick={(event) => ui.activate("people-cards-28", event)}
            >
              {ui.text("people-cards-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="people-cards-30"
            onClick={(event) => ui.activate("people-cards-30", event)}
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
              data-native-key="people-cards-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="people-cards-32"></path>
            </svg>
            {ui.text("people-cards-33", "Leads")}
            <span
              className={ui.className("people-cards-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="people-cards-34"
              onClick={(event) => ui.activate("people-cards-34", event)}
            >
              {ui.text("people-cards-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="people-cards-36"
            onClick={(event) => ui.activate("people-cards-36", event)}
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
              data-native-key="people-cards-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="people-cards-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="people-cards-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="people-cards-40"></circle>
            </svg>
            {ui.text("people-cards-41", "Vendors")}
            <span
              className={ui.className("people-cards-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="people-cards-42"
              onClick={(event) => ui.activate("people-cards-42", event)}
            >
              {ui.text("people-cards-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="people-cards-44"
            onClick={(event) => ui.activate("people-cards-44", event)}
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
              data-native-key="people-cards-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="people-cards-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="people-cards-47"></path>
            </svg>
            {ui.text("people-cards-48", "Inventory")}
            <span className={ui.className("people-cards-49", "nw")} data-native-key="people-cards-49">
              {ui.text("people-cards-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            className={ui.className("people-cards-51", "on")}
            aria-current={"page"}
            title={"Opens the People tab"}
            data-native-key="people-cards-51"
            onClick={(event) => ui.activate("people-cards-51", event)}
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
              data-native-key="people-cards-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="people-cards-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="people-cards-54"></path>
            </svg>
            {ui.text("people-cards-55", "People")}
            <span className={ui.className("people-cards-56", "nw")} data-native-key="people-cards-56">
              {ui.text("people-cards-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="people-cards-58"
            onClick={(event) => ui.activate("people-cards-58", event)}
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
              data-native-key="people-cards-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="people-cards-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="people-cards-61"></path>
            </svg>
            {ui.text("people-cards-62", "Leave")}
            <span className={ui.className("people-cards-63", "nw")} data-native-key="people-cards-63">
              {ui.text("people-cards-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="people-cards-65"
            onClick={(event) => ui.activate("people-cards-65", event)}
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
              data-native-key="people-cards-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="people-cards-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="people-cards-68"
              ></path>
            </svg>
            {ui.text("people-cards-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="people-cards-70"
            onClick={(event) => ui.activate("people-cards-70", event)}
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
              data-native-key="people-cards-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="people-cards-72"
              ></path>
            </svg>
            {ui.text("people-cards-73", "Announcements")}
            <span className={ui.className("people-cards-74", "nw")} data-native-key="people-cards-74">
              {ui.text("people-cards-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="people-cards-76"
            onClick={(event) => ui.activate("people-cards-76", event)}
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
              data-native-key="people-cards-77"
            >
              <path d={"M3 3v18h18"} data-native-key="people-cards-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="people-cards-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="people-cards-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="people-cards-81"></rect>
            </svg>
            {ui.text("people-cards-82", "Reports")}
          </a>
          <h6 data-native-key="people-cards-83">{ui.text("people-cards-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="people-cards-85"
            onClick={(event) => ui.activate("people-cards-85", event)}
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
              data-native-key="people-cards-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="people-cards-87"
              ></path>
            </svg>
            {ui.text("people-cards-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="people-cards-89"
            onClick={(event) => ui.activate("people-cards-89", event)}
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
              data-native-key="people-cards-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="people-cards-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="people-cards-92"
              ></path>
            </svg>
            {ui.text("people-cards-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="people-cards-94"
            onClick={(event) => ui.activate("people-cards-94", event)}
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
              data-native-key="people-cards-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="people-cards-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="people-cards-97"></path>
            </svg>
            {ui.text("people-cards-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="people-cards-99"
            onClick={(event) => ui.activate("people-cards-99", event)}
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
              data-native-key="people-cards-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="people-cards-101"
              ></path>
            </svg>
            {ui.text("people-cards-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="people-cards-103"
            onClick={(event) => ui.activate("people-cards-103", event)}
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
              data-native-key="people-cards-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="people-cards-105"></path>
            </svg>
            {ui.text("people-cards-106", "System activity")}
            <span className={ui.className("people-cards-107", "nw")} data-native-key="people-cards-107">
              {ui.text("people-cards-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="people-cards-109"
            onClick={(event) => ui.activate("people-cards-109", event)}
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
              data-native-key="people-cards-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="people-cards-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="people-cards-112"></path>
            </svg>
            {ui.text("people-cards-113", "Reporting timings")}
            <span className={ui.className("people-cards-114", "nw")} data-native-key="people-cards-114">
              {ui.text("people-cards-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="people-cards-116"
            onClick={(event) => ui.activate("people-cards-116", event)}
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
              data-native-key="people-cards-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="people-cards-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="people-cards-119"
              ></path>
            </svg>
            {ui.text("people-cards-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="people-cards-121"
            onClick={(event) => ui.activate("people-cards-121", event)}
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
              data-native-key="people-cards-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="people-cards-123"
              ></path>
            </svg>
            {ui.text("people-cards-124", "Trash")}
            <span className={ui.className("people-cards-125", "nw")} data-native-key="people-cards-125">
              {ui.text("people-cards-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("people-cards-127", "\n  ")}
        <div
          className={ui.className("people-cards-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="people-cards-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("people-cards-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="people-cards-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="people-cards-131">
            <div className={ui.className("people-cards-132", "ws-name")} data-native-key="people-cards-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("people-cards-134", "ws-meta")} data-native-key="people-cards-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("people-cards-136", "\n")}
      </aside>
      {ui.text("people-cards-137", "\n")}
      <div className={ui.className("people-cards-138", "main")} data-native-key="people-cards-138">
        {ui.text("people-cards-139", "\n  ")}
        <header className={ui.className("people-cards-140", "top")} data-native-key="people-cards-140">
          {ui.text("people-cards-141", "\n    ")}
          <div
            className={ui.className("people-cards-142", "crumb")}
            id={"crumb"}
            data-native-key="people-cards-142"
          >
            {ui.text("people-cards-143", "Workspace › ")}
            <b data-native-key="people-cards-144">{ui.text("people-cards-145", "People")}</b>
          </div>
          {ui.text("people-cards-146", "\n    ")}
          <div
            className={ui.className("people-cards-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="people-cards-147"
            onClick={(event) => ui.activate("people-cards-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="people-cards-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-cards-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-cards-150"></path>
            </svg>
            {ui.text("people-cards-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("people-cards-152", "\n    ")}
          {ui.text("people-cards-153", "\n    ")}
          <div
            className={ui.className("people-cards-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="people-cards-154"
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
              data-native-key="people-cards-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="people-cards-156"
              ></path>
            </svg>
            <span
              className={ui.className("people-cards-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="people-cards-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="people-cards-159">
              <b data-native-key="people-cards-160">{ui.identity("name")}</b>
              <small data-native-key="people-cards-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("people-cards-164", "\n  ")}
        </header>
        {ui.text("people-cards-165", "\n  ")}
        <div
          className={ui.className("people-cards-166", "wrap")}
          id={"view"}
          data-native-key="people-cards-166"
        >
          <div className={ui.className("people-cards-167", "v4pg")} data-native-key="people-cards-167">
            <div className={ui.className("people-cards-168", "hd")} data-native-key="people-cards-168">
              <div data-native-key="people-cards-169">
                <h1 data-native-key="people-cards-170">
                  {ui.heading("people-cards-171", "Pe")}
                  <em data-native-key="people-cards-172">{ui.text("people-cards-173", "ople.")}</em>
                </h1>
                <div className={ui.className("people-cards-174", "sub")} data-native-key="people-cards-174">
                  {ui.text(
                    "people-cards-175",
                    "12 people · 3 offices and the field team in 4 states · 03 Dec 2026",
                  )}
                </div>
              </div>
              <div className={ui.className("people-cards-176", "r")} data-native-key="people-cards-176">
                <button
                  className={ui.className("people-cards-177", "btn")}
                  id={"ppcsv"}
                  type={"button"}
                  data-native-key="people-cards-177"
                  onClick={(event) => ui.activate("people-cards-177", event)}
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
                    data-native-key="people-cards-178"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="people-cards-179"></path>
                  </svg>
                  {ui.text("people-cards-180", "Download")}
                </button>
                <button
                  className={ui.className("people-cards-181", "btn pri")}
                  id={"ppadd"}
                  type={"button"}
                  data-native-key="people-cards-181"
                  onClick={(event) => ui.activate("people-cards-181", event)}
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
                    data-native-key="people-cards-182"
                  >
                    <path d={"M12 5v14M5 12h14"} data-native-key="people-cards-183"></path>
                  </svg>
                  {ui.text("people-cards-184", "Add member")}
                </button>
              </div>
            </div>
            <div className={ui.className("people-cards-185", "v4kp6")} data-native-key="people-cards-185">
              <a
                href={"#"}
                className={ui.className("people-cards-186", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-cards-186"
                onClick={(event) => ui.activate("people-cards-186", event)}
              >
                <small data-native-key="people-cards-187">{ui.text("people-cards-188", "In office")}</small>
                <b className={ui.className("people-cards-189", "")} data-native-key="people-cards-189">
                  {ui.text("people-cards-190", "4")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-191", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-cards-191"
                onClick={(event) => ui.activate("people-cards-191", event)}
              >
                <small data-native-key="people-cards-192">
                  {ui.text("people-cards-193", "In the field")}
                </small>
                <b className={ui.className("people-cards-194", "")} data-native-key="people-cards-194">
                  {ui.text("people-cards-195", "6")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-196", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-cards-196"
                onClick={(event) => ui.activate("people-cards-196", event)}
              >
                <small data-native-key="people-cards-197">{ui.text("people-cards-198", "Late today")}</small>
                <b className={ui.className("people-cards-199", "a")} data-native-key="people-cards-199">
                  {ui.text("people-cards-200", "2")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-201", "v4kp sm")}
                data-ppgo={"leave"}
                data-native-key="people-cards-201"
                onClick={(event) => ui.activate("people-cards-201", event)}
              >
                <small data-native-key="people-cards-202">{ui.text("people-cards-203", "On leave")}</small>
                <b className={ui.className("people-cards-204", "b")} data-native-key="people-cards-204">
                  {ui.text("people-cards-205", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-206", "v4kp sm")}
                data-ppgo={"att"}
                data-native-key="people-cards-206"
                onClick={(event) => ui.activate("people-cards-206", event)}
              >
                <small data-native-key="people-cards-207">
                  {ui.text("people-cards-208", "Not checked in")}
                </small>
                <b className={ui.className("people-cards-209", "r")} data-native-key="people-cards-209">
                  {ui.text("people-cards-210", "1")}
                </b>
              </a>
              <a
                href={"#"}
                className={ui.className("people-cards-211", "v4kp sm")}
                data-ppgo={"leave-appeals"}
                data-native-key="people-cards-211"
                onClick={(event) => ui.activate("people-cards-211", event)}
              >
                <small data-native-key="people-cards-212">
                  {ui.text("people-cards-213", "Leave requests")}
                </small>
                <b className={ui.className("people-cards-214", "a")} data-native-key="people-cards-214">
                  {ui.text("people-cards-215", "2")}
                </b>
              </a>
            </div>
            <nav className={ui.className("people-cards-216", "snav")} data-native-key="people-cards-216">
              <a
                href={"#"}
                data-pptab={"dir"}
                className={ui.className("people-cards-217", "on")}
                data-native-key="people-cards-217"
                onClick={(event) => ui.activate("people-cards-217", event)}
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
                  data-native-key="people-cards-218"
                >
                  <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="people-cards-219"></circle>
                  <path
                    d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                    data-native-key="people-cards-220"
                  ></path>
                </svg>
                {ui.text("people-cards-221", "Directory")}
              </a>
              <a
                href={"#"}
                data-pptab={"att"}
                data-native-key="people-cards-222"
                onClick={(event) => ui.activate("people-cards-222", event)}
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
                  data-native-key="people-cards-223"
                >
                  <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-cards-224"></circle>
                  <path d={"M12 7v5l3 2"} data-native-key="people-cards-225"></path>
                </svg>
                {ui.text("people-cards-226", "Attendance")}
              </a>
              <a
                href={"#"}
                data-pptab={"leave"}
                data-native-key="people-cards-227"
                onClick={(event) => ui.activate("people-cards-227", event)}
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
                  data-native-key="people-cards-228"
                >
                  <rect
                    x={"4"}
                    y={"5"}
                    width={"16"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="people-cards-229"
                  ></rect>
                  <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="people-cards-230"></path>
                </svg>
                {ui.text("people-cards-231", "Leaves")}
              </a>
              <a
                href={"#"}
                data-pptab={"org"}
                data-native-key="people-cards-232"
                onClick={(event) => ui.activate("people-cards-232", event)}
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
                  data-native-key="people-cards-233"
                >
                  <rect
                    x={"9"}
                    y={"2"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-cards-234"
                  ></rect>
                  <rect
                    x={"2"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-cards-235"
                  ></rect>
                  <rect
                    x={"16"}
                    y={"16"}
                    width={"6"}
                    height={"5"}
                    rx={"1"}
                    data-native-key="people-cards-236"
                  ></rect>
                  <path d={"M12 7v4M5 16v-3h14v3"} data-native-key="people-cards-237"></path>
                </svg>
                {ui.text("people-cards-238", "Org chart")}
              </a>
              <a
                href={"#"}
                data-pptab={"cal"}
                data-native-key="people-cards-239"
                onClick={(event) => ui.activate("people-cards-239", event)}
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
                  data-native-key="people-cards-240"
                >
                  <circle cx={"12"} cy={"12"} r={"4"} data-native-key="people-cards-241"></circle>
                  <path
                    d={
                      "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    }
                    data-native-key="people-cards-242"
                  ></path>
                </svg>
                {ui.text("people-cards-243", "Office calendar")}
              </a>
            </nav>
            <div id={"ppbody"} data-native-key="people-cards-244">
              <div
                className={ui.className("people-cards-245", "fbar v4fb")}
                data-native-key="people-cards-245"
              >
                <label
                  className={ui.className("people-cards-246", "pill")}
                  style={{ padding: "6px 12px" }}
                  data-native-key="people-cards-246"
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
                    data-native-key="people-cards-247"
                  >
                    <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-cards-248"></circle>
                    <path d={"m20 20-3.5-3.5"} data-native-key="people-cards-249"></path>
                  </svg>
                  <input
                    id={"ppq"}
                    placeholder={"Name, title or city"}
                    data-native-key="people-cards-250"
                    value={ui.value("people-cards-250", "")}
                    onChange={(event) => ui.change("people-cards-250", event.target.value, event)}
                  />
                </label>
                <button
                  className={ui.className("people-cards-251", "chip on")}
                  data-pprole={"All"}
                  type={"button"}
                  data-native-key="people-cards-251"
                  onClick={(event) => ui.activate("people-cards-251", event)}
                >
                  {ui.text("people-cards-252", "Everyone")}
                </button>
                <button
                  className={ui.className("people-cards-253", "chip")}
                  data-pprole={"Admin"}
                  type={"button"}
                  data-native-key="people-cards-253"
                  onClick={(event) => ui.activate("people-cards-253", event)}
                >
                  {ui.text("people-cards-254", "Admins")}
                </button>
                <button
                  className={ui.className("people-cards-255", "chip")}
                  data-pprole={"Manager"}
                  type={"button"}
                  data-native-key="people-cards-255"
                  onClick={(event) => ui.activate("people-cards-255", event)}
                >
                  {ui.text("people-cards-256", "Managers")}
                </button>
                <button
                  className={ui.className("people-cards-257", "chip")}
                  data-pprole={"Member"}
                  type={"button"}
                  data-native-key="people-cards-257"
                  onClick={(event) => ui.activate("people-cards-257", event)}
                >
                  {ui.text("people-cards-258", "Members")}
                </button>
                <select
                  className={ui.className("people-cards-259", "sel")}
                  id={"ppoff"}
                  data-native-key="people-cards-259"
                  value={ui.value("people-cards-259", "All")}
                  onChange={(event) => ui.change("people-cards-259", event.target.value, event)}
                >
                  <option data-native-key="people-cards-260">
                    {ui.text("people-cards-261", "All offices")}
                  </option>
                  <option data-native-key="people-cards-262">
                    {ui.text("people-cards-263", "Head office · LB Nagar")}
                  </option>
                  <option data-native-key="people-cards-264">
                    {ui.text("people-cards-265", "Jeedimetla branch")}
                  </option>
                  <option data-native-key="people-cards-266">
                    {ui.text("people-cards-267", "Pashamylaram Site Office")}
                  </option>
                </select>
                <span
                  className={ui.className("people-cards-268", "seg")}
                  style={{ marginLeft: "auto" }}
                  data-native-key="people-cards-268"
                >
                  <button
                    data-ppview={"table"}
                    type={"button"}
                    data-native-key="people-cards-269"
                    onClick={(event) => ui.activate("people-cards-269", event)}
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
                      data-native-key="people-cards-270"
                    >
                      <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="people-cards-271"></path>
                    </svg>
                    {ui.text("people-cards-272", " Table")}
                  </button>
                  <button
                    data-ppview={"cards"}
                    className={ui.className("people-cards-273", "on")}
                    type={"button"}
                    data-native-key="people-cards-273"
                    onClick={(event) => ui.activate("people-cards-273", event)}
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
                      data-native-key="people-cards-274"
                    >
                      <rect
                        x={"4"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-cards-275"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-cards-276"
                      ></rect>
                      <rect
                        x={"4"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-cards-277"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="people-cards-278"
                      ></rect>
                    </svg>
                    {ui.text("people-cards-279", " Cards")}
                  </button>
                </span>
              </div>
              <div className={ui.className("people-cards-280", "v4cards")} data-native-key="people-cards-280">
                <a
                  href={"#"}
                  className={ui.className("people-cards-281", "v4pc")}
                  data-ppp={"Rajender Reddy"}
                  data-native-key="people-cards-281"
                  onClick={(event) => ui.activate("people-cards-281", event)}
                >
                  <span
                    className={ui.className("people-cards-282", "avt")}
                    title={"Rajender Reddy"}
                    style={{ background: "#F29D1B", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-282"
                  >
                    {ui.text("people-cards-283", "RR")}
                  </span>
                  <b data-native-key="people-cards-284">{ui.text("people-cards-285", "Rajender Reddy")}</b>
                  <small data-native-key="people-cards-286">
                    {ui.text("people-cards-287", "Founder & Managing Director")}
                  </small>
                  <small data-native-key="people-cards-288">
                    {ui.text("people-cards-289", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-290", "v4att g")}
                    data-native-key="people-cards-290"
                  >
                    {ui.text("people-cards-291", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-292", "v4pc")}
                  data-ppp={"Naveen Kumar S"}
                  data-native-key="people-cards-292"
                  onClick={(event) => ui.activate("people-cards-292", event)}
                >
                  <span
                    className={ui.className("people-cards-293", "avt")}
                    title={"Naveen Kumar S"}
                    style={{ background: "#6B5BD6", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-293"
                  >
                    {ui.text("people-cards-294", "NK")}
                  </span>
                  <b data-native-key="people-cards-295">{ui.text("people-cards-296", "Naveen Kumar S")}</b>
                  <small data-native-key="people-cards-297">
                    {ui.text("people-cards-298", "Head of Operations")}
                  </small>
                  <small data-native-key="people-cards-299">
                    {ui.text("people-cards-300", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-301", "v4att b")}
                    data-native-key="people-cards-301"
                  >
                    {ui.text("people-cards-302", "On leave")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-303", "v4pc")}
                  data-ppp={"Dhiraj"}
                  data-native-key="people-cards-303"
                  onClick={(event) => ui.activate("people-cards-303", event)}
                >
                  <span
                    className={ui.className("people-cards-304", "avt")}
                    title={"Dhiraj"}
                    style={{ background: "#E0574F", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-304"
                  >
                    {ui.text("people-cards-305", "D")}
                  </span>
                  <b data-native-key="people-cards-306">{ui.text("people-cards-307", "Dhiraj")}</b>
                  <small data-native-key="people-cards-308">
                    {ui.text("people-cards-309", "Sales Manager · Industrial")}
                  </small>
                  <small data-native-key="people-cards-310">
                    {ui.text("people-cards-311", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-312", "v4att a")}
                    data-native-key="people-cards-312"
                  >
                    {ui.text("people-cards-313", "Late · 22 min")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-314", "v4pc")}
                  data-ppp={"Priya"}
                  data-native-key="people-cards-314"
                  onClick={(event) => ui.activate("people-cards-314", event)}
                >
                  <span
                    className={ui.className("people-cards-315", "avt")}
                    title={"Priya"}
                    style={{ background: "#2F5D8A", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-315"
                  >
                    {ui.text("people-cards-316", "P")}
                  </span>
                  <b data-native-key="people-cards-317">{ui.text("people-cards-318", "Priya")}</b>
                  <small data-native-key="people-cards-319">
                    {ui.text("people-cards-320", "Sales Manager · Commercial")}
                  </small>
                  <small data-native-key="people-cards-321">
                    {ui.text("people-cards-322", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-323", "v4att g")}
                    data-native-key="people-cards-323"
                  >
                    {ui.text("people-cards-324", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-325", "v4pc")}
                  data-ppp={"Sneha Verma"}
                  data-native-key="people-cards-325"
                  onClick={(event) => ui.activate("people-cards-325", event)}
                >
                  <span
                    className={ui.className("people-cards-326", "avt")}
                    title={"Sneha Verma"}
                    style={{ background: "#3B82F6", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-326"
                  >
                    {ui.text("people-cards-327", "SV")}
                  </span>
                  <b data-native-key="people-cards-328">{ui.text("people-cards-329", "Sneha Verma")}</b>
                  <small data-native-key="people-cards-330">
                    {ui.text("people-cards-331", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-332">
                    {ui.text("people-cards-333", "Field · Hyderabad")}
                  </small>
                  <span
                    className={ui.className("people-cards-334", "v4att g")}
                    data-native-key="people-cards-334"
                  >
                    {ui.text("people-cards-335", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-336", "v4pc")}
                  data-ppp={"Akshay"}
                  data-native-key="people-cards-336"
                  onClick={(event) => ui.activate("people-cards-336", event)}
                >
                  <span
                    className={ui.className("people-cards-337", "avt")}
                    title={"Akshay"}
                    style={{ background: "#A855F7", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-337"
                  >
                    {ui.text("people-cards-338", "A")}
                  </span>
                  <b data-native-key="people-cards-339">{ui.text("people-cards-340", "Akshay")}</b>
                  <small data-native-key="people-cards-341">
                    {ui.text("people-cards-342", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-343">
                    {ui.text("people-cards-344", "Field · Hyderabad")}
                  </small>
                  <span
                    className={ui.className("people-cards-345", "v4att g")}
                    data-native-key="people-cards-345"
                  >
                    {ui.text("people-cards-346", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-347", "v4pc")}
                  data-ppp={"Ravi Kumar"}
                  data-native-key="people-cards-347"
                  onClick={(event) => ui.activate("people-cards-347", event)}
                >
                  <span
                    className={ui.className("people-cards-348", "avt")}
                    title={"Ravi Kumar"}
                    style={{ background: "#0F766E", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-348"
                  >
                    {ui.text("people-cards-349", "RK")}
                  </span>
                  <b data-native-key="people-cards-350">{ui.text("people-cards-351", "Ravi Kumar")}</b>
                  <small data-native-key="people-cards-352">
                    {ui.text("people-cards-353", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-354">
                    {ui.text("people-cards-355", "Field · Hyderabad")}
                  </small>
                  <span
                    className={ui.className("people-cards-356", "v4att a")}
                    data-native-key="people-cards-356"
                  >
                    {ui.text("people-cards-357", "Late · 17 min")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-358", "v4pc")}
                  data-ppp={"Anil"}
                  data-native-key="people-cards-358"
                  onClick={(event) => ui.activate("people-cards-358", event)}
                >
                  <span
                    className={ui.className("people-cards-359", "avt")}
                    title={"Anil"}
                    style={{ background: "#C2410C", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-359"
                  >
                    {ui.text("people-cards-360", "A")}
                  </span>
                  <b data-native-key="people-cards-361">{ui.text("people-cards-362", "Anil")}</b>
                  <small data-native-key="people-cards-363">
                    {ui.text("people-cards-364", "Site Engineer")}
                  </small>
                  <small data-native-key="people-cards-365">
                    {ui.text("people-cards-366", "Field · Sangareddy")}
                  </small>
                  <span
                    className={ui.className("people-cards-367", "v4att g")}
                    data-native-key="people-cards-367"
                  >
                    {ui.text("people-cards-368", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-369", "v4pc")}
                  data-ppp={"Swapnil Rawal"}
                  data-native-key="people-cards-369"
                  onClick={(event) => ui.activate("people-cards-369", event)}
                >
                  <span
                    className={ui.className("people-cards-370", "avt")}
                    title={"Swapnil Rawal"}
                    style={{ background: "#2563EB", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-370"
                  >
                    {ui.text("people-cards-371", "SR")}
                  </span>
                  <b data-native-key="people-cards-372">{ui.text("people-cards-373", "Swapnil Rawal")}</b>
                  <small data-native-key="people-cards-374">
                    {ui.text("people-cards-375", "Accounts Executive")}
                  </small>
                  <small data-native-key="people-cards-376">
                    {ui.text("people-cards-377", "Head office · LB Nagar")}
                  </small>
                  <span
                    className={ui.className("people-cards-378", "v4att g")}
                    data-native-key="people-cards-378"
                  >
                    {ui.text("people-cards-379", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-380", "v4pc")}
                  data-ppp={"Ravi Teja"}
                  data-native-key="people-cards-380"
                  onClick={(event) => ui.activate("people-cards-380", event)}
                >
                  <span
                    className={ui.className("people-cards-381", "avt")}
                    title={"Ravi Teja"}
                    style={{ background: "#B45309", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-381"
                  >
                    {ui.text("people-cards-382", "RT")}
                  </span>
                  <b data-native-key="people-cards-383">{ui.text("people-cards-384", "Ravi Teja")}</b>
                  <small data-native-key="people-cards-385">
                    {ui.text("people-cards-386", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-387">
                    {ui.text("people-cards-388", "Field · Bengaluru")}
                  </small>
                  <span
                    className={ui.className("people-cards-389", "v4att g")}
                    data-native-key="people-cards-389"
                  >
                    {ui.text("people-cards-390", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-391", "v4pc")}
                  data-ppp={"Bijay Nayak"}
                  data-native-key="people-cards-391"
                  onClick={(event) => ui.activate("people-cards-391", event)}
                >
                  <span
                    className={ui.className("people-cards-392", "avt")}
                    title={"Bijay Nayak"}
                    style={{ background: "#0E7490", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-392"
                  >
                    {ui.text("people-cards-393", "BN")}
                  </span>
                  <b data-native-key="people-cards-394">{ui.text("people-cards-395", "Bijay Nayak")}</b>
                  <small data-native-key="people-cards-396">
                    {ui.text("people-cards-397", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-398">
                    {ui.text("people-cards-399", "Field · Bhubaneswar")}
                  </small>
                  <span
                    className={ui.className("people-cards-400", "v4att g")}
                    data-native-key="people-cards-400"
                  >
                    {ui.text("people-cards-401", "Present")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-cards-402", "v4pc")}
                  data-ppp={"Amit Patil"}
                  data-native-key="people-cards-402"
                  onClick={(event) => ui.activate("people-cards-402", event)}
                >
                  <span
                    className={ui.className("people-cards-403", "avt")}
                    title={"Amit Patil"}
                    style={{ background: "#9D174D", width: "44px", height: "44px", fontSize: "17px" }}
                    data-native-key="people-cards-403"
                  >
                    {ui.text("people-cards-404", "AP")}
                  </span>
                  <b data-native-key="people-cards-405">{ui.text("people-cards-406", "Amit Patil")}</b>
                  <small data-native-key="people-cards-407">
                    {ui.text("people-cards-408", "Field Sales Engineer")}
                  </small>
                  <small data-native-key="people-cards-409">
                    {ui.text("people-cards-410", "Field · Pune")}
                  </small>
                  <span
                    className={ui.className("people-cards-411", "v4att r")}
                    data-native-key="people-cards-411"
                  >
                    {ui.text("people-cards-412", "Absent")}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
        {ui.text("people-cards-413", "\n")}
      </div>
      {ui.text("people-cards-414", "\n")}
      <div
        className={ui.className("people-cards-415", "toast")}
        id={"toast"}
        data-native-key="people-cards-415"
      ></div>
      {ui.text("people-cards-416", "\n\n\n\n")}
    </div>
  );
}

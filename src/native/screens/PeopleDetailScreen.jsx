// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PeopleDetailScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("people-detail-169", "wrap")}
          id={"view"}
          data-native-key="people-detail-169"
        >
          <div className={ui.className("people-detail-170", "v4pg")} data-native-key="people-detail-170">
            <button
              className={ui.className("people-detail-171", "back")}
              data-back={"1"}
              type={"button"}
              data-native-key="people-detail-171"
              onClick={(event) => ui.activate("people-detail-171", event)}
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
                data-native-key="people-detail-172"
              >
                <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="people-detail-173"></path>
              </svg>
              {ui.text("people-detail-174", " ← Back to People")}
            </button>
            <div className={ui.className("people-detail-175", "v4prof")} data-native-key="people-detail-175">
              <div className={ui.className("people-detail-176", "v4ph")} data-native-key="people-detail-176">
                <span
                  className={ui.className("people-detail-177", "avt")}
                  title={"Sneha Verma"}
                  style={{ background: "#3B82F6", width: "64px", height: "64px", fontSize: "24px" }}
                  data-native-key="people-detail-177"
                >
                  {ui.text("people-detail-178", "SV")}
                </span>
                <div data-native-key="people-detail-179">
                  <h1 data-native-key="people-detail-180">
                    {ui.heading("people-detail-181", "Sneha Verma")}
                  </h1>
                  <div
                    className={ui.className("people-detail-182", "sub")}
                    data-native-key="people-detail-182"
                  >
                    {ui.text("people-detail-183", "Field Sales Engineer · ")}
                    <span
                      className={ui.className("people-detail-184", "role Member")}
                      data-native-key="people-detail-184"
                    >
                      {ui.text("people-detail-185", "Member")}
                    </span>
                    {ui.text("people-detail-186", " · Head office · LB Nagar · Hyderabad, Telangana")}
                  </div>
                  <div
                    className={ui.className("people-detail-187", "sub")}
                    data-native-key="people-detail-187"
                  >
                    {ui.text("people-detail-188", "Reports to ")}
                    <b data-native-key="people-detail-189">{ui.text("people-detail-190", "Priya")}</b>
                    {ui.text("people-detail-191", " · joined 06 Mar 2023 · today ")}
                    <span
                      className={ui.className("people-detail-192", "v4att g")}
                      data-native-key="people-detail-192"
                    >
                      {ui.text("people-detail-193", "Present")}
                    </span>
                  </div>
                </div>
                <div
                  className={ui.className("people-detail-194", "v4pa")}
                  data-native-key="people-detail-194"
                >
                  <a
                    className={ui.className("people-detail-195", "btn")}
                    href={"tel:+919000010005"}
                    data-native-key="people-detail-195"
                    onClick={(event) => ui.activate("people-detail-195", event)}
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
                      data-native-key="people-detail-196"
                    >
                      <path
                        d={
                          "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                        }
                        data-native-key="people-detail-197"
                      ></path>
                    </svg>
                    {ui.text("people-detail-198", "Call")}
                  </a>
                  <a
                    className={ui.className("people-detail-199", "btn")}
                    href={"https://wa.me/919000010005"}
                    target={"_blank"}
                    rel={"noopener"}
                    data-native-key="people-detail-199"
                    onClick={(event) => ui.activate("people-detail-199", event)}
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
                      data-native-key="people-detail-200"
                    >
                      <path
                        d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                        data-native-key="people-detail-201"
                      ></path>
                      <path
                        d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                        data-native-key="people-detail-202"
                      ></path>
                    </svg>
                    {ui.text("people-detail-203", "WhatsApp")}
                  </a>
                  <a
                    className={ui.className("people-detail-204", "btn")}
                    href={"mailto:sneha.verma@clearenergy.ai"}
                    data-native-key="people-detail-204"
                    onClick={(event) => ui.activate("people-detail-204", event)}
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
                      data-native-key="people-detail-205"
                    >
                      <rect
                        x={"3"}
                        y={"5"}
                        width={"18"}
                        height={"14"}
                        rx={"2"}
                        data-native-key="people-detail-206"
                      ></rect>
                      <path d={"m3 7 9 6 9-6"} data-native-key="people-detail-207"></path>
                    </svg>
                    {ui.text("people-detail-208", "Email")}
                  </a>
                  <button
                    className={ui.className("people-detail-209", "btn")}
                    id={"pfedit"}
                    type={"button"}
                    data-native-key="people-detail-209"
                    onClick={(event) => ui.activate("people-detail-209", event)}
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
                      data-native-key="people-detail-210"
                    >
                      <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="people-detail-211"></path>
                    </svg>
                    {ui.text("people-detail-212", "Edit details")}
                  </button>
                  <button
                    className={ui.className("people-detail-213", "btn")}
                    data-pfopen={"reporting-timings:roles"}
                    type={"button"}
                    data-native-key="people-detail-213"
                    onClick={(event) => ui.activate("people-detail-213", event)}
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
                      data-native-key="people-detail-214"
                    >
                      <path
                        d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                        data-native-key="people-detail-215"
                      ></path>
                    </svg>
                    {ui.text("people-detail-216", "Role")}
                  </button>
                  <button
                    className={ui.className("people-detail-217", "btn")}
                    data-pfopen={"reporting-timings:timings"}
                    type={"button"}
                    data-native-key="people-detail-217"
                    onClick={(event) => ui.activate("people-detail-217", event)}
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
                      data-native-key="people-detail-218"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-219"></circle>
                      <path d={"M12 7v5l3 2"} data-native-key="people-detail-220"></path>
                    </svg>
                    {ui.text("people-detail-221", "Reporting timing")}
                  </button>
                </div>
              </div>
              <nav className={ui.className("people-detail-222", "snav")} data-native-key="people-detail-222">
                <a
                  href={"#"}
                  data-pft={"over"}
                  className={ui.className("people-detail-223", "on")}
                  data-native-key="people-detail-223"
                  onClick={(event) => ui.activate("people-detail-223", event)}
                >
                  {ui.text("people-detail-224", "Overview")}
                </a>
                <a
                  href={"#"}
                  data-pft={"att"}
                  data-native-key="people-detail-225"
                  onClick={(event) => ui.activate("people-detail-225", event)}
                >
                  {ui.text("people-detail-226", "Attendance")}
                </a>
                <a
                  href={"#"}
                  data-pft={"leave"}
                  data-native-key="people-detail-227"
                  onClick={(event) => ui.activate("people-detail-227", event)}
                >
                  {ui.text("people-detail-228", "Leaves · 2")}
                </a>
                <a
                  href={"#"}
                  data-pft={"tasks"}
                  data-native-key="people-detail-229"
                  onClick={(event) => ui.activate("people-detail-229", event)}
                >
                  {ui.text("people-detail-230", "Tasks · 11")}
                </a>
              </nav>
            </div>
            <div className={ui.className("people-detail-231", "v4pb")} data-native-key="people-detail-231">
              <div className={ui.className("people-detail-232", "v4kp4")} data-native-key="people-detail-232">
                <div
                  className={ui.className("people-detail-233", "v4kp sm static")}
                  data-native-key="people-detail-233"
                >
                  <small data-native-key="people-detail-234">
                    {ui.text("people-detail-235", "Attendance · Dec")}
                  </small>
                  <b data-native-key="people-detail-236">{ui.text("people-detail-237", "100 %")}</b>
                  <div
                    className={ui.className("people-detail-238", "note")}
                    data-native-key="people-detail-238"
                  >
                    {ui.text("people-detail-239", "0 late · 0 absent")}
                  </div>
                </div>
                <div
                  className={ui.className("people-detail-240", "v4kp sm static")}
                  data-native-key="people-detail-240"
                >
                  <small data-native-key="people-detail-241">
                    {ui.text("people-detail-242", "Attendance · Nov")}
                  </small>
                  <b data-native-key="people-detail-243">{ui.text("people-detail-244", "92 %")}</b>
                  <div
                    className={ui.className("people-detail-245", "note")}
                    data-native-key="people-detail-245"
                  >
                    {ui.text("people-detail-246", "2 late · 0 leave")}
                  </div>
                </div>
                <div
                  className={ui.className("people-detail-247", "v4kp sm static")}
                  data-native-key="people-detail-247"
                >
                  <small data-native-key="people-detail-248">
                    {ui.text("people-detail-249", "Open tasks")}
                  </small>
                  <b data-native-key="people-detail-250">{ui.text("people-detail-251", "11")}</b>
                  <div
                    className={ui.className("people-detail-252", "note")}
                    data-native-key="people-detail-252"
                  >
                    {ui.text("people-detail-253", "2 overdue")}
                  </div>
                </div>
                <div
                  className={ui.className("people-detail-254", "v4kp sm static")}
                  data-native-key="people-detail-254"
                >
                  <small data-native-key="people-detail-255">
                    {ui.text("people-detail-256", "Leave left · casual")}
                  </small>
                  <b data-native-key="people-detail-257">{ui.text("people-detail-258", "5 days")}</b>
                  <div
                    className={ui.className("people-detail-259", "note")}
                    data-native-key="people-detail-259"
                  >
                    {ui.text("people-detail-260", "of 6")}
                  </div>
                </div>
              </div>
              <section
                className={ui.className("people-detail-261", "v4card")}
                id={"pf-sales"}
                data-native-key="people-detail-261"
              >
                <div
                  className={ui.className("people-detail-262", "v4ch")}
                  data-native-key="people-detail-262"
                >
                  <h3
                    data-native-key="people-detail-263"
                    onClick={(event) => ui.fold("people-detail-263", event)}
                  >
                    {ui.text("people-detail-264", "Sales · last 6 months")}
                  </h3>
                  <a
                    href={"#"}
                    className={ui.className("people-detail-265", "v4l")}
                    data-pfopen={"reports"}
                    data-native-key="people-detail-265"
                    onClick={(event) => ui.activate("people-detail-265", event)}
                  >
                    {ui.text("people-detail-266", "Reports →")}
                  </a>
                </div>
                <div
                  className={ui.className("people-detail-267", "v4kp4")}
                  data-native-key="people-detail-267"
                >
                  <div
                    className={ui.className("people-detail-268", "v4kp sm static")}
                    data-native-key="people-detail-268"
                  >
                    <small data-native-key="people-detail-269">
                      {ui.text("people-detail-270", "Leads created")}
                    </small>
                    <b data-native-key="people-detail-271">{ui.text("people-detail-272", "84")}</b>
                  </div>
                  <div
                    className={ui.className("people-detail-273", "v4kp sm static")}
                    data-native-key="people-detail-273"
                  >
                    <small data-native-key="people-detail-274">
                      {ui.text("people-detail-275", "Proposals")}
                    </small>
                    <b data-native-key="people-detail-276">{ui.text("people-detail-277", "26")}</b>
                  </div>
                  <div
                    className={ui.className("people-detail-278", "v4kp sm static")}
                    data-native-key="people-detail-278"
                  >
                    <small data-native-key="people-detail-279">{ui.text("people-detail-280", "Won")}</small>
                    <b data-native-key="people-detail-281">{ui.text("people-detail-282", "9")}</b>
                  </div>
                  <div
                    className={ui.className("people-detail-283", "v4kp sm static")}
                    data-native-key="people-detail-283"
                  >
                    <small data-native-key="people-detail-284">
                      {ui.text("people-detail-285", "Site visits")}
                    </small>
                    <b data-native-key="people-detail-286">{ui.text("people-detail-287", "146")}</b>
                  </div>
                </div>
              </section>
              <section
                className={ui.className("people-detail-288", "v4card")}
                id={"pf-leads"}
                data-native-key="people-detail-288"
              >
                <div
                  className={ui.className("people-detail-289", "v4ch")}
                  data-native-key="people-detail-289"
                >
                  <h3
                    data-native-key="people-detail-290"
                    onClick={(event) => ui.fold("people-detail-290", event)}
                  >
                    {ui.text("people-detail-291", "Leads owned · 14")}
                  </h3>
                  <a
                    href={"#"}
                    className={ui.className("people-detail-292", "v4l")}
                    data-pfopen={"lead-followups"}
                    data-native-key="people-detail-292"
                    onClick={(event) => ui.activate("people-detail-292", event)}
                  >
                    {ui.text("people-detail-293", "Follow-ups →")}
                  </a>
                </div>
                <a
                  href={"#"}
                  className={ui.className("people-detail-294", "v4wk")}
                  data-pflead={"L-0412"}
                  data-native-key="people-detail-294"
                  onClick={(event) => ui.activate("people-detail-294", event)}
                >
                  <span
                    className={ui.className("people-detail-295", "v4wd")}
                    data-native-key="people-detail-295"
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
                      data-native-key="people-detail-296"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-297"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-298"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-299"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-300">
                    <b data-native-key="people-detail-301">
                      {ui.text("people-detail-302", "K2 Infragen Ltd")}
                    </b>
                    {ui.text("people-detail-303", " · Negotiation · follow-up 04 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-304", "v4wk")}
                  data-pflead={"L-0398"}
                  data-native-key="people-detail-304"
                  onClick={(event) => ui.activate("people-detail-304", event)}
                >
                  <span
                    className={ui.className("people-detail-305", "v4wd")}
                    data-native-key="people-detail-305"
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
                      data-native-key="people-detail-306"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-307"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-308"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-309"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-310">
                    <b data-native-key="people-detail-311">
                      {ui.text("people-detail-312", "KNR Constructions Ltd")}
                    </b>
                    {ui.text("people-detail-313", " · Proposal Sent · follow-up 02 Dec ")}
                    <span
                      className={ui.className("people-detail-314", "v4att r")}
                      data-native-key="people-detail-314"
                    >
                      {ui.text("people-detail-315", "overdue")}
                    </span>
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-316", "v4wk")}
                  data-pflead={"L-0421"}
                  data-native-key="people-detail-316"
                  onClick={(event) => ui.activate("people-detail-316", event)}
                >
                  <span
                    className={ui.className("people-detail-317", "v4wd")}
                    data-native-key="people-detail-317"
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
                      data-native-key="people-detail-318"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-319"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-320"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-321"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-322">
                    <b data-native-key="people-detail-323">
                      {ui.text("people-detail-324", "SLMI Infra Projects Pvt Ltd")}
                    </b>
                    {ui.text("people-detail-325", " · Proposal Sent · follow-up 03 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-326", "v4wk")}
                  data-pflead={"L-0301"}
                  data-native-key="people-detail-326"
                  onClick={(event) => ui.activate("people-detail-326", event)}
                >
                  <span
                    className={ui.className("people-detail-327", "v4wd")}
                    data-native-key="people-detail-327"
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
                      data-native-key="people-detail-328"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-329"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-330"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-331"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-332">
                    <b data-native-key="people-detail-333">
                      {ui.text("people-detail-334", "Telangana Foods")}
                    </b>
                    {ui.text("people-detail-335", " · Won · follow-up —")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-336", "v4wk")}
                  data-pflead={"L-0288"}
                  data-native-key="people-detail-336"
                  onClick={(event) => ui.activate("people-detail-336", event)}
                >
                  <span
                    className={ui.className("people-detail-337", "v4wd")}
                    data-native-key="people-detail-337"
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
                      data-native-key="people-detail-338"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-339"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-340"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-341"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-342">
                    <b data-native-key="people-detail-343">
                      {ui.text("people-detail-344", "Unibic Biscuits")}
                    </b>
                    {ui.text("people-detail-345", " · Won · follow-up —")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-346", "v4wk")}
                  data-pflead={"L-0447"}
                  data-native-key="people-detail-346"
                  onClick={(event) => ui.activate("people-detail-346", event)}
                >
                  <span
                    className={ui.className("people-detail-347", "v4wd")}
                    data-native-key="people-detail-347"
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
                      data-native-key="people-detail-348"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-349"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-350"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-351"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-352">
                    <b data-native-key="people-detail-353">
                      {ui.text("people-detail-354", "Deccan Alloys Pvt Ltd")}
                    </b>
                    {ui.text("people-detail-355", " · Negotiation · follow-up 05 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-356", "v4wk")}
                  data-pflead={"L-0161"}
                  data-native-key="people-detail-356"
                  onClick={(event) => ui.activate("people-detail-356", event)}
                >
                  <span
                    className={ui.className("people-detail-357", "v4wd")}
                    data-native-key="people-detail-357"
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
                      data-native-key="people-detail-358"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-359"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-360"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-361"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-362">
                    <b data-native-key="people-detail-363">{ui.text("people-detail-364", "MRK Castings")}</b>
                    {ui.text("people-detail-365", " · Negotiation · follow-up 04 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-366", "v4wk")}
                  data-pflead={"L-0458"}
                  data-native-key="people-detail-366"
                  onClick={(event) => ui.activate("people-detail-366", event)}
                >
                  <span
                    className={ui.className("people-detail-367", "v4wd")}
                    data-native-key="people-detail-367"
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
                      data-native-key="people-detail-368"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-369"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-370"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-371"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-372">
                    <b data-native-key="people-detail-373">
                      {ui.text("people-detail-374", "Dwarka Tiffins")}
                    </b>
                    {ui.text("people-detail-375", " · Negotiation · follow-up 28 Nov ")}
                    <span
                      className={ui.className("people-detail-376", "v4att r")}
                      data-native-key="people-detail-376"
                    >
                      {ui.text("people-detail-377", "overdue")}
                    </span>
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-378", "v4wk")}
                  data-pflead={"L-0461"}
                  data-native-key="people-detail-378"
                  onClick={(event) => ui.activate("people-detail-378", event)}
                >
                  <span
                    className={ui.className("people-detail-379", "v4wd")}
                    data-native-key="people-detail-379"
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
                      data-native-key="people-detail-380"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-381"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-382"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-383"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-384">
                    <b data-native-key="people-detail-385">{ui.text("people-detail-386", "Sangam Dhaba")}</b>
                    {ui.text("people-detail-387", " · Contacted · follow-up 05 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-388", "v4wk")}
                  data-pflead={"L-0463"}
                  data-native-key="people-detail-388"
                  onClick={(event) => ui.activate("people-detail-388", event)}
                >
                  <span
                    className={ui.className("people-detail-389", "v4wd")}
                    data-native-key="people-detail-389"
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
                      data-native-key="people-detail-390"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-391"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-392"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-393"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-394">
                    <b data-native-key="people-detail-395">
                      {ui.text("people-detail-396", "Khadyam Tiffins")}
                    </b>
                    {ui.text("people-detail-397", " · Qualified · follow-up 10 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-398", "v4wk")}
                  data-pflead={"L-0402"}
                  data-native-key="people-detail-398"
                  onClick={(event) => ui.activate("people-detail-398", event)}
                >
                  <span
                    className={ui.className("people-detail-399", "v4wd")}
                    data-native-key="people-detail-399"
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
                      data-native-key="people-detail-400"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-401"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-402"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-403"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-404">
                    <b data-native-key="people-detail-405">
                      {ui.text("people-detail-406", "Karachi Bakery")}
                    </b>
                    {ui.text("people-detail-407", " · Won · follow-up —")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-408", "v4wk")}
                  data-pflead={"L-0542"}
                  data-native-key="people-detail-408"
                  onClick={(event) => ui.activate("people-detail-408", event)}
                >
                  <span
                    className={ui.className("people-detail-409", "v4wd")}
                    data-native-key="people-detail-409"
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
                      data-native-key="people-detail-410"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-411"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-412"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-413"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-414">
                    <b data-native-key="people-detail-415">
                      {ui.text("people-detail-416", "Annapurna Caterers")}
                    </b>
                    {ui.text("people-detail-417", " · Proposal Sent · follow-up 05 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-418", "v4wk")}
                  data-pflead={"L-0545"}
                  data-native-key="people-detail-418"
                  onClick={(event) => ui.activate("people-detail-418", event)}
                >
                  <span
                    className={ui.className("people-detail-419", "v4wd")}
                    data-native-key="people-detail-419"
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
                      data-native-key="people-detail-420"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-421"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-422"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-423"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-424">
                    <b data-native-key="people-detail-425">
                      {ui.text("people-detail-426", "Sri Lakshmi Dairy Products Pvt Ltd")}
                    </b>
                    {ui.text("people-detail-427", " · Site Survey · follow-up 06 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-428", "v4wk")}
                  data-pflead={"L-0550"}
                  data-native-key="people-detail-428"
                  onClick={(event) => ui.activate("people-detail-428", event)}
                >
                  <span
                    className={ui.className("people-detail-429", "v4wd")}
                    data-native-key="people-detail-429"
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
                      data-native-key="people-detail-430"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-431"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-432"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-433"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-434">
                    <b data-native-key="people-detail-435">
                      {ui.text("people-detail-436", "Nizam Biscuits Pvt Ltd")}
                    </b>
                    {ui.text("people-detail-437", " · Negotiation · follow-up 05 Dec")}
                  </span>
                </a>
              </section>
            </div>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="people-detail">
      <aside className={ui.className("people-detail-1", "side")} data-native-key="people-detail-1">
        {ui.text("people-detail-2", "\n  ")}
        <div className={ui.className("people-detail-3", "brand")} data-native-key="people-detail-3">
          <img
            className={ui.className("people-detail-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="people-detail-4"
          />
        </div>
        {ui.text("people-detail-5", "\n  ")}
        <nav
          className={ui.className("people-detail-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="people-detail-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="people-detail-7"
            onClick={(event) => ui.activate("people-detail-7", event)}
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
              data-native-key="people-detail-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="people-detail-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="people-detail-10"></path>
            </svg>
            {ui.text("people-detail-11", "Today")}
            <span className={ui.className("people-detail-12", "nw")} data-native-key="people-detail-12">
              {ui.text("people-detail-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="people-detail-14"
            onClick={(event) => ui.activate("people-detail-14", event)}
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
              data-native-key="people-detail-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="people-detail-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="people-detail-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="people-detail-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="people-detail-19"></rect>
            </svg>
            {ui.text("people-detail-20", "Dashboard")}
            <span className={ui.className("people-detail-21", "nw")} data-native-key="people-detail-21">
              {ui.text("people-detail-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="people-detail-23"
            onClick={(event) => ui.activate("people-detail-23", event)}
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
              data-native-key="people-detail-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="people-detail-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="people-detail-26"></path>
            </svg>
            {ui.text("people-detail-27", "Tasks")}
            <span
              className={ui.className("people-detail-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="people-detail-28"
              onClick={(event) => ui.activate("people-detail-28", event)}
            >
              {ui.text("people-detail-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="people-detail-30"
            onClick={(event) => ui.activate("people-detail-30", event)}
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
              data-native-key="people-detail-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="people-detail-32"></path>
            </svg>
            {ui.text("people-detail-33", "Leads")}
            <span
              className={ui.className("people-detail-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="people-detail-34"
              onClick={(event) => ui.activate("people-detail-34", event)}
            >
              {ui.text("people-detail-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="people-detail-36"
            onClick={(event) => ui.activate("people-detail-36", event)}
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
              data-native-key="people-detail-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="people-detail-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="people-detail-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="people-detail-40"></circle>
            </svg>
            {ui.text("people-detail-41", "Vendors")}
            <span
              className={ui.className("people-detail-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="people-detail-42"
              onClick={(event) => ui.activate("people-detail-42", event)}
            >
              {ui.text("people-detail-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="people-detail-44"
            onClick={(event) => ui.activate("people-detail-44", event)}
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
              data-native-key="people-detail-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="people-detail-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="people-detail-47"></path>
            </svg>
            {ui.text("people-detail-48", "Inventory")}
            <span className={ui.className("people-detail-49", "nw")} data-native-key="people-detail-49">
              {ui.text("people-detail-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            className={ui.className("people-detail-51", "on")}
            aria-current={"page"}
            title={"Opens the People tab"}
            data-native-key="people-detail-51"
            onClick={(event) => ui.activate("people-detail-51", event)}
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
              data-native-key="people-detail-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="people-detail-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="people-detail-54"></path>
            </svg>
            {ui.text("people-detail-55", "People")}
            <span className={ui.className("people-detail-56", "nw")} data-native-key="people-detail-56">
              {ui.text("people-detail-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="people-detail-58"
            onClick={(event) => ui.activate("people-detail-58", event)}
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
              data-native-key="people-detail-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="people-detail-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="people-detail-61"></path>
            </svg>
            {ui.text("people-detail-62", "Leave")}
            <span className={ui.className("people-detail-63", "nw")} data-native-key="people-detail-63">
              {ui.text("people-detail-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="people-detail-65"
            onClick={(event) => ui.activate("people-detail-65", event)}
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
              data-native-key="people-detail-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="people-detail-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="people-detail-68"
              ></path>
            </svg>
            {ui.text("people-detail-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="people-detail-70"
            onClick={(event) => ui.activate("people-detail-70", event)}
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
              data-native-key="people-detail-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="people-detail-72"
              ></path>
            </svg>
            {ui.text("people-detail-73", "Announcements")}
            <span className={ui.className("people-detail-74", "nw")} data-native-key="people-detail-74">
              {ui.text("people-detail-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="people-detail-76"
            onClick={(event) => ui.activate("people-detail-76", event)}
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
              data-native-key="people-detail-77"
            >
              <path d={"M3 3v18h18"} data-native-key="people-detail-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="people-detail-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="people-detail-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="people-detail-81"></rect>
            </svg>
            {ui.text("people-detail-82", "Reports")}
          </a>
          <h6 data-native-key="people-detail-83">{ui.text("people-detail-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="people-detail-85"
            onClick={(event) => ui.activate("people-detail-85", event)}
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
              data-native-key="people-detail-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="people-detail-87"
              ></path>
            </svg>
            {ui.text("people-detail-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="people-detail-89"
            onClick={(event) => ui.activate("people-detail-89", event)}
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
              data-native-key="people-detail-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="people-detail-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="people-detail-92"
              ></path>
            </svg>
            {ui.text("people-detail-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="people-detail-94"
            onClick={(event) => ui.activate("people-detail-94", event)}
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
              data-native-key="people-detail-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="people-detail-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="people-detail-97"></path>
            </svg>
            {ui.text("people-detail-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="people-detail-99"
            onClick={(event) => ui.activate("people-detail-99", event)}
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
              data-native-key="people-detail-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="people-detail-101"
              ></path>
            </svg>
            {ui.text("people-detail-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="people-detail-103"
            onClick={(event) => ui.activate("people-detail-103", event)}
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
              data-native-key="people-detail-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="people-detail-105"></path>
            </svg>
            {ui.text("people-detail-106", "System activity")}
            <span className={ui.className("people-detail-107", "nw")} data-native-key="people-detail-107">
              {ui.text("people-detail-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="people-detail-109"
            onClick={(event) => ui.activate("people-detail-109", event)}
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
              data-native-key="people-detail-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="people-detail-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="people-detail-112"></path>
            </svg>
            {ui.text("people-detail-113", "Reporting timings")}
            <span className={ui.className("people-detail-114", "nw")} data-native-key="people-detail-114">
              {ui.text("people-detail-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="people-detail-116"
            onClick={(event) => ui.activate("people-detail-116", event)}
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
              data-native-key="people-detail-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="people-detail-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="people-detail-119"
              ></path>
            </svg>
            {ui.text("people-detail-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="people-detail-121"
            onClick={(event) => ui.activate("people-detail-121", event)}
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
              data-native-key="people-detail-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="people-detail-123"
              ></path>
            </svg>
            {ui.text("people-detail-124", "Trash")}
            <span className={ui.className("people-detail-125", "nw")} data-native-key="people-detail-125">
              {ui.text("people-detail-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("people-detail-127", "\n  ")}
        <div
          className={ui.className("people-detail-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="people-detail-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("people-detail-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="people-detail-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="people-detail-131">
            <div className={ui.className("people-detail-132", "ws-name")} data-native-key="people-detail-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("people-detail-134", "ws-meta")} data-native-key="people-detail-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("people-detail-136", "\n")}
      </aside>
      {ui.text("people-detail-137", "\n")}
      <div className={ui.className("people-detail-138", "main")} data-native-key="people-detail-138">
        {ui.text("people-detail-139", "\n  ")}
        <header className={ui.className("people-detail-140", "top")} data-native-key="people-detail-140">
          {ui.text("people-detail-141", "\n    ")}
          <div
            className={ui.className("people-detail-142", "crumb")}
            id={"crumb"}
            data-native-key="people-detail-142"
          >
            {ui.text("people-detail-143", "Workspace › ")}
            <a
              href={"#"}
              data-lv={"0"}
              data-native-key="people-detail-144"
              onClick={(event) => ui.activate("people-detail-144", event)}
            >
              {ui.text("people-detail-145", "People")}
            </a>
            {ui.text("people-detail-146", " › ")}
            <b data-native-key="people-detail-147">{ui.text("people-detail-148", "Sneha Verma")}</b>
          </div>
          {ui.text("people-detail-149", "\n    ")}
          <div
            className={ui.className("people-detail-150", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="people-detail-150"
            onClick={(event) => ui.activate("people-detail-150", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="people-detail-151"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="people-detail-152"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="people-detail-153"></path>
            </svg>
            {ui.text("people-detail-154", "Search tasks, leads, people…")}
          </div>
          {ui.text("people-detail-155", "\n    ")}
          {ui.text("people-detail-156", "\n    ")}
          <div
            className={ui.className("people-detail-157", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="people-detail-157"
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
              data-native-key="people-detail-158"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="people-detail-159"
              ></path>
            </svg>
            <span
              className={ui.className("people-detail-160", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="people-detail-160"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="people-detail-162">
              <b data-native-key="people-detail-163">{ui.identity("name")}</b>
              <small data-native-key="people-detail-165">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("people-detail-167", "\n  ")}
        </header>
        {ui.text("people-detail-168", "\n  ")}
        <div
          className={ui.className("people-detail-169", "wrap")}
          id={"view"}
          data-native-key="people-detail-169"
        >
          <div className={ui.className("people-detail-170", "v4pg")} data-native-key="people-detail-170">
            <button
              className={ui.className("people-detail-171", "back")}
              data-back={"1"}
              type={"button"}
              data-native-key="people-detail-171"
              onClick={(event) => ui.activate("people-detail-171", event)}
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
                data-native-key="people-detail-172"
              >
                <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="people-detail-173"></path>
              </svg>
              {ui.text("people-detail-174", " ← Back to People")}
            </button>
            <div className={ui.className("people-detail-175", "v4prof")} data-native-key="people-detail-175">
              <div className={ui.className("people-detail-176", "v4ph")} data-native-key="people-detail-176">
                <span
                  className={ui.className("people-detail-177", "avt")}
                  title={"Sneha Verma"}
                  style={{ background: "#3B82F6", width: "64px", height: "64px", fontSize: "24px" }}
                  data-native-key="people-detail-177"
                >
                  {ui.text("people-detail-178", "SV")}
                </span>
                <div data-native-key="people-detail-179">
                  <h1 data-native-key="people-detail-180">
                    {ui.heading("people-detail-181", "Sneha Verma")}
                  </h1>
                  <div
                    className={ui.className("people-detail-182", "sub")}
                    data-native-key="people-detail-182"
                  >
                    {ui.text("people-detail-183", "Field Sales Engineer · ")}
                    <span
                      className={ui.className("people-detail-184", "role Member")}
                      data-native-key="people-detail-184"
                    >
                      {ui.text("people-detail-185", "Member")}
                    </span>
                    {ui.text("people-detail-186", " · Head office · LB Nagar · Hyderabad, Telangana")}
                  </div>
                  <div
                    className={ui.className("people-detail-187", "sub")}
                    data-native-key="people-detail-187"
                  >
                    {ui.text("people-detail-188", "Reports to ")}
                    <b data-native-key="people-detail-189">{ui.text("people-detail-190", "Priya")}</b>
                    {ui.text("people-detail-191", " · joined 06 Mar 2023 · today ")}
                    <span
                      className={ui.className("people-detail-192", "v4att g")}
                      data-native-key="people-detail-192"
                    >
                      {ui.text("people-detail-193", "Present")}
                    </span>
                  </div>
                </div>
                <div
                  className={ui.className("people-detail-194", "v4pa")}
                  data-native-key="people-detail-194"
                >
                  <a
                    className={ui.className("people-detail-195", "btn")}
                    href={ui.peopleContact("phone") ? `tel:${ui.peopleContact("phone")}` : undefined}
                    data-native-key="people-detail-195"
                    onClick={(event) => ui.activate("people-detail-195", event)}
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
                      data-native-key="people-detail-196"
                    >
                      <path
                        d={
                          "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                        }
                        data-native-key="people-detail-197"
                      ></path>
                    </svg>
                    {ui.text("people-detail-198", "Call")}
                  </a>
                  <a
                    className={ui.className("people-detail-199", "btn")}
                    href={ui.peopleContact("phone") ? `https://wa.me/${ui.peopleContact("phone").replace(/\D/g, "")}` : undefined}
                    target={"_blank"}
                    rel={"noopener"}
                    data-native-key="people-detail-199"
                    onClick={(event) => ui.activate("people-detail-199", event)}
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
                      data-native-key="people-detail-200"
                    >
                      <path
                        d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                        data-native-key="people-detail-201"
                      ></path>
                      <path
                        d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                        data-native-key="people-detail-202"
                      ></path>
                    </svg>
                    {ui.text("people-detail-203", "WhatsApp")}
                  </a>
                  <a
                    className={ui.className("people-detail-204", "btn")}
                    href={ui.peopleContact("email") ? `mailto:${ui.peopleContact("email")}` : undefined}
                    data-native-key="people-detail-204"
                    onClick={(event) => ui.activate("people-detail-204", event)}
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
                      data-native-key="people-detail-205"
                    >
                      <rect
                        x={"3"}
                        y={"5"}
                        width={"18"}
                        height={"14"}
                        rx={"2"}
                        data-native-key="people-detail-206"
                      ></rect>
                      <path d={"m3 7 9 6 9-6"} data-native-key="people-detail-207"></path>
                    </svg>
                    {ui.text("people-detail-208", "Email")}
                  </a>
                  <button
                    className={ui.className("people-detail-209", "btn")}
                    id={"pfedit"}
                    type={"button"}
                    data-native-key="people-detail-209"
                    onClick={(event) => ui.activate("people-detail-209", event)}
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
                      data-native-key="people-detail-210"
                    >
                      <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="people-detail-211"></path>
                    </svg>
                    {ui.text("people-detail-212", "Edit details")}
                  </button>
                  <button
                    className={ui.className("people-detail-213", "btn")}
                    data-pfopen={"reporting-timings:roles"}
                    type={"button"}
                    data-native-key="people-detail-213"
                    onClick={(event) => ui.activate("people-detail-213", event)}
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
                      data-native-key="people-detail-214"
                    >
                      <path
                        d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                        data-native-key="people-detail-215"
                      ></path>
                    </svg>
                    {ui.text("people-detail-216", "Role")}
                  </button>
                  <button
                    className={ui.className("people-detail-217", "btn")}
                    data-pfopen={"reporting-timings:timings"}
                    type={"button"}
                    data-native-key="people-detail-217"
                    onClick={(event) => ui.activate("people-detail-217", event)}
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
                      data-native-key="people-detail-218"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-219"></circle>
                      <path d={"M12 7v5l3 2"} data-native-key="people-detail-220"></path>
                    </svg>
                    {ui.text("people-detail-221", "Reporting timing")}
                  </button>
                </div>
              </div>
              <nav className={ui.className("people-detail-222", "snav")} data-native-key="people-detail-222">
                <a
                  href={"#"}
                  data-pft={"over"}
                  className={ui.className("people-detail-223", "on")}
                  data-native-key="people-detail-223"
                  onClick={(event) => ui.activate("people-detail-223", event)}
                >
                  {ui.text("people-detail-224", "Overview")}
                </a>
                <a
                  href={"#"}
                  data-pft={"att"}
                  data-native-key="people-detail-225"
                  onClick={(event) => ui.activate("people-detail-225", event)}
                >
                  {ui.text("people-detail-226", "Attendance")}
                </a>
                <a
                  href={"#"}
                  data-pft={"leave"}
                  data-native-key="people-detail-227"
                  onClick={(event) => ui.activate("people-detail-227", event)}
                >
                  {ui.text("people-detail-228", "Leaves · 2")}
                </a>
                <a
                  href={"#"}
                  data-pft={"tasks"}
                  data-native-key="people-detail-229"
                  onClick={(event) => ui.activate("people-detail-229", event)}
                >
                  {ui.text("people-detail-230", "Tasks · 11")}
                </a>
              </nav>
            </div>
            <div className={ui.className("people-detail-231", "v4pb")} data-native-key="people-detail-231">
              <div className={ui.className("people-detail-232", "v4kp4")} data-native-key="people-detail-232">
                <div
                  className={ui.className("people-detail-233", "v4kp sm static")}
                  data-native-key="people-detail-233"
                >
                  <small data-native-key="people-detail-234">
                    {ui.text("people-detail-235", "Attendance · Dec")}
                  </small>
                  <b data-native-key="people-detail-236">{ui.text("people-detail-237", "100 %")}</b>
                  <div
                    className={ui.className("people-detail-238", "note")}
                    data-native-key="people-detail-238"
                  >
                    {ui.text("people-detail-239", "0 late · 0 absent")}
                  </div>
                </div>
                <div
                  className={ui.className("people-detail-240", "v4kp sm static")}
                  data-native-key="people-detail-240"
                >
                  <small data-native-key="people-detail-241">
                    {ui.text("people-detail-242", "Attendance · Nov")}
                  </small>
                  <b data-native-key="people-detail-243">{ui.text("people-detail-244", "92 %")}</b>
                  <div
                    className={ui.className("people-detail-245", "note")}
                    data-native-key="people-detail-245"
                  >
                    {ui.text("people-detail-246", "2 late · 0 leave")}
                  </div>
                </div>
                <div
                  className={ui.className("people-detail-247", "v4kp sm static")}
                  data-native-key="people-detail-247"
                >
                  <small data-native-key="people-detail-248">
                    {ui.text("people-detail-249", "Open tasks")}
                  </small>
                  <b data-native-key="people-detail-250">{ui.text("people-detail-251", "11")}</b>
                  <div
                    className={ui.className("people-detail-252", "note")}
                    data-native-key="people-detail-252"
                  >
                    {ui.text("people-detail-253", "2 overdue")}
                  </div>
                </div>
                <div
                  className={ui.className("people-detail-254", "v4kp sm static")}
                  data-native-key="people-detail-254"
                >
                  <small data-native-key="people-detail-255">
                    {ui.text("people-detail-256", "Leave left · casual")}
                  </small>
                  <b data-native-key="people-detail-257">{ui.text("people-detail-258", "5 days")}</b>
                  <div
                    className={ui.className("people-detail-259", "note")}
                    data-native-key="people-detail-259"
                  >
                    {ui.text("people-detail-260", "of 6")}
                  </div>
                </div>
              </div>
              <section
                className={ui.className("people-detail-261", "v4card")}
                id={"pf-sales"}
                data-native-key="people-detail-261"
              >
                <div
                  className={ui.className("people-detail-262", "v4ch")}
                  data-native-key="people-detail-262"
                >
                  <h3
                    data-native-key="people-detail-263"
                    onClick={(event) => ui.fold("people-detail-263", event)}
                  >
                    {ui.text("people-detail-264", "Sales · last 6 months")}
                  </h3>
                  <a
                    href={"#"}
                    className={ui.className("people-detail-265", "v4l")}
                    data-pfopen={"reports"}
                    data-native-key="people-detail-265"
                    onClick={(event) => ui.activate("people-detail-265", event)}
                  >
                    {ui.text("people-detail-266", "Reports →")}
                  </a>
                </div>
                <div
                  className={ui.className("people-detail-267", "v4kp4")}
                  data-native-key="people-detail-267"
                >
                  <div
                    className={ui.className("people-detail-268", "v4kp sm static")}
                    data-native-key="people-detail-268"
                  >
                    <small data-native-key="people-detail-269">
                      {ui.text("people-detail-270", "Leads created")}
                    </small>
                    <b data-native-key="people-detail-271">{ui.text("people-detail-272", "84")}</b>
                  </div>
                  <div
                    className={ui.className("people-detail-273", "v4kp sm static")}
                    data-native-key="people-detail-273"
                  >
                    <small data-native-key="people-detail-274">
                      {ui.text("people-detail-275", "Proposals")}
                    </small>
                    <b data-native-key="people-detail-276">{ui.text("people-detail-277", "26")}</b>
                  </div>
                  <div
                    className={ui.className("people-detail-278", "v4kp sm static")}
                    data-native-key="people-detail-278"
                  >
                    <small data-native-key="people-detail-279">{ui.text("people-detail-280", "Won")}</small>
                    <b data-native-key="people-detail-281">{ui.text("people-detail-282", "9")}</b>
                  </div>
                  <div
                    className={ui.className("people-detail-283", "v4kp sm static")}
                    data-native-key="people-detail-283"
                  >
                    <small data-native-key="people-detail-284">
                      {ui.text("people-detail-285", "Site visits")}
                    </small>
                    <b data-native-key="people-detail-286">{ui.text("people-detail-287", "146")}</b>
                  </div>
                </div>
              </section>
              <section
                className={ui.className("people-detail-288", "v4card")}
                id={"pf-leads"}
                data-native-key="people-detail-288"
              >
                <div
                  className={ui.className("people-detail-289", "v4ch")}
                  data-native-key="people-detail-289"
                >
                  <h3
                    data-native-key="people-detail-290"
                    onClick={(event) => ui.fold("people-detail-290", event)}
                  >
                    {ui.text("people-detail-291", "Leads owned · 14")}
                  </h3>
                  <a
                    href={"#"}
                    className={ui.className("people-detail-292", "v4l")}
                    data-pfopen={"lead-followups"}
                    data-native-key="people-detail-292"
                    onClick={(event) => ui.activate("people-detail-292", event)}
                  >
                    {ui.text("people-detail-293", "Follow-ups →")}
                  </a>
                </div>
                <a
                  href={"#"}
                  className={ui.className("people-detail-294", "v4wk")}
                  data-pflead={"L-0412"}
                  data-native-key="people-detail-294"
                  onClick={(event) => ui.activate("people-detail-294", event)}
                >
                  <span
                    className={ui.className("people-detail-295", "v4wd")}
                    data-native-key="people-detail-295"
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
                      data-native-key="people-detail-296"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-297"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-298"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-299"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-300">
                    <b data-native-key="people-detail-301">
                      {ui.text("people-detail-302", "K2 Infragen Ltd")}
                    </b>
                    {ui.text("people-detail-303", " · Negotiation · follow-up 04 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-304", "v4wk")}
                  data-pflead={"L-0398"}
                  data-native-key="people-detail-304"
                  onClick={(event) => ui.activate("people-detail-304", event)}
                >
                  <span
                    className={ui.className("people-detail-305", "v4wd")}
                    data-native-key="people-detail-305"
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
                      data-native-key="people-detail-306"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-307"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-308"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-309"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-310">
                    <b data-native-key="people-detail-311">
                      {ui.text("people-detail-312", "KNR Constructions Ltd")}
                    </b>
                    {ui.text("people-detail-313", " · Proposal Sent · follow-up 02 Dec ")}
                    <span
                      className={ui.className("people-detail-314", "v4att r")}
                      data-native-key="people-detail-314"
                    >
                      {ui.text("people-detail-315", "overdue")}
                    </span>
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-316", "v4wk")}
                  data-pflead={"L-0421"}
                  data-native-key="people-detail-316"
                  onClick={(event) => ui.activate("people-detail-316", event)}
                >
                  <span
                    className={ui.className("people-detail-317", "v4wd")}
                    data-native-key="people-detail-317"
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
                      data-native-key="people-detail-318"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-319"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-320"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-321"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-322">
                    <b data-native-key="people-detail-323">
                      {ui.text("people-detail-324", "SLMI Infra Projects Pvt Ltd")}
                    </b>
                    {ui.text("people-detail-325", " · Proposal Sent · follow-up 03 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-326", "v4wk")}
                  data-pflead={"L-0301"}
                  data-native-key="people-detail-326"
                  onClick={(event) => ui.activate("people-detail-326", event)}
                >
                  <span
                    className={ui.className("people-detail-327", "v4wd")}
                    data-native-key="people-detail-327"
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
                      data-native-key="people-detail-328"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-329"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-330"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-331"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-332">
                    <b data-native-key="people-detail-333">
                      {ui.text("people-detail-334", "Telangana Foods")}
                    </b>
                    {ui.text("people-detail-335", " · Won · follow-up —")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-336", "v4wk")}
                  data-pflead={"L-0288"}
                  data-native-key="people-detail-336"
                  onClick={(event) => ui.activate("people-detail-336", event)}
                >
                  <span
                    className={ui.className("people-detail-337", "v4wd")}
                    data-native-key="people-detail-337"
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
                      data-native-key="people-detail-338"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-339"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-340"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-341"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-342">
                    <b data-native-key="people-detail-343">
                      {ui.text("people-detail-344", "Unibic Biscuits")}
                    </b>
                    {ui.text("people-detail-345", " · Won · follow-up —")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-346", "v4wk")}
                  data-pflead={"L-0447"}
                  data-native-key="people-detail-346"
                  onClick={(event) => ui.activate("people-detail-346", event)}
                >
                  <span
                    className={ui.className("people-detail-347", "v4wd")}
                    data-native-key="people-detail-347"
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
                      data-native-key="people-detail-348"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-349"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-350"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-351"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-352">
                    <b data-native-key="people-detail-353">
                      {ui.text("people-detail-354", "Deccan Alloys Pvt Ltd")}
                    </b>
                    {ui.text("people-detail-355", " · Negotiation · follow-up 05 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-356", "v4wk")}
                  data-pflead={"L-0161"}
                  data-native-key="people-detail-356"
                  onClick={(event) => ui.activate("people-detail-356", event)}
                >
                  <span
                    className={ui.className("people-detail-357", "v4wd")}
                    data-native-key="people-detail-357"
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
                      data-native-key="people-detail-358"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-359"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-360"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-361"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-362">
                    <b data-native-key="people-detail-363">{ui.text("people-detail-364", "MRK Castings")}</b>
                    {ui.text("people-detail-365", " · Negotiation · follow-up 04 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-366", "v4wk")}
                  data-pflead={"L-0458"}
                  data-native-key="people-detail-366"
                  onClick={(event) => ui.activate("people-detail-366", event)}
                >
                  <span
                    className={ui.className("people-detail-367", "v4wd")}
                    data-native-key="people-detail-367"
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
                      data-native-key="people-detail-368"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-369"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-370"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-371"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-372">
                    <b data-native-key="people-detail-373">
                      {ui.text("people-detail-374", "Dwarka Tiffins")}
                    </b>
                    {ui.text("people-detail-375", " · Negotiation · follow-up 28 Nov ")}
                    <span
                      className={ui.className("people-detail-376", "v4att r")}
                      data-native-key="people-detail-376"
                    >
                      {ui.text("people-detail-377", "overdue")}
                    </span>
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-378", "v4wk")}
                  data-pflead={"L-0461"}
                  data-native-key="people-detail-378"
                  onClick={(event) => ui.activate("people-detail-378", event)}
                >
                  <span
                    className={ui.className("people-detail-379", "v4wd")}
                    data-native-key="people-detail-379"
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
                      data-native-key="people-detail-380"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-381"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-382"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-383"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-384">
                    <b data-native-key="people-detail-385">{ui.text("people-detail-386", "Sangam Dhaba")}</b>
                    {ui.text("people-detail-387", " · Contacted · follow-up 05 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-388", "v4wk")}
                  data-pflead={"L-0463"}
                  data-native-key="people-detail-388"
                  onClick={(event) => ui.activate("people-detail-388", event)}
                >
                  <span
                    className={ui.className("people-detail-389", "v4wd")}
                    data-native-key="people-detail-389"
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
                      data-native-key="people-detail-390"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-391"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-392"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-393"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-394">
                    <b data-native-key="people-detail-395">
                      {ui.text("people-detail-396", "Khadyam Tiffins")}
                    </b>
                    {ui.text("people-detail-397", " · Qualified · follow-up 10 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-398", "v4wk")}
                  data-pflead={"L-0402"}
                  data-native-key="people-detail-398"
                  onClick={(event) => ui.activate("people-detail-398", event)}
                >
                  <span
                    className={ui.className("people-detail-399", "v4wd")}
                    data-native-key="people-detail-399"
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
                      data-native-key="people-detail-400"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-401"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-402"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-403"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-404">
                    <b data-native-key="people-detail-405">
                      {ui.text("people-detail-406", "Karachi Bakery")}
                    </b>
                    {ui.text("people-detail-407", " · Won · follow-up —")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-408", "v4wk")}
                  data-pflead={"L-0542"}
                  data-native-key="people-detail-408"
                  onClick={(event) => ui.activate("people-detail-408", event)}
                >
                  <span
                    className={ui.className("people-detail-409", "v4wd")}
                    data-native-key="people-detail-409"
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
                      data-native-key="people-detail-410"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-411"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-412"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-413"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-414">
                    <b data-native-key="people-detail-415">
                      {ui.text("people-detail-416", "Annapurna Caterers")}
                    </b>
                    {ui.text("people-detail-417", " · Proposal Sent · follow-up 05 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-418", "v4wk")}
                  data-pflead={"L-0545"}
                  data-native-key="people-detail-418"
                  onClick={(event) => ui.activate("people-detail-418", event)}
                >
                  <span
                    className={ui.className("people-detail-419", "v4wd")}
                    data-native-key="people-detail-419"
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
                      data-native-key="people-detail-420"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-421"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-422"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-423"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-424">
                    <b data-native-key="people-detail-425">
                      {ui.text("people-detail-426", "Sri Lakshmi Dairy Products Pvt Ltd")}
                    </b>
                    {ui.text("people-detail-427", " · Site Survey · follow-up 06 Dec")}
                  </span>
                </a>
                <a
                  href={"#"}
                  className={ui.className("people-detail-428", "v4wk")}
                  data-pflead={"L-0550"}
                  data-native-key="people-detail-428"
                  onClick={(event) => ui.activate("people-detail-428", event)}
                >
                  <span
                    className={ui.className("people-detail-429", "v4wd")}
                    data-native-key="people-detail-429"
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
                      data-native-key="people-detail-430"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="people-detail-431"></circle>
                      <circle cx={"12"} cy={"12"} r={"5"} data-native-key="people-detail-432"></circle>
                      <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="people-detail-433"></circle>
                    </svg>
                  </span>
                  <span data-native-key="people-detail-434">
                    <b data-native-key="people-detail-435">
                      {ui.text("people-detail-436", "Nizam Biscuits Pvt Ltd")}
                    </b>
                    {ui.text("people-detail-437", " · Negotiation · follow-up 05 Dec")}
                  </span>
                </a>
              </section>
            </div>
          </div>
        </div>
        {ui.text("people-detail-438", "\n")}
      </div>
      {ui.text("people-detail-439", "\n")}
      <div
        className={ui.className("people-detail-440", "toast")}
        id={"toast"}
        data-native-key="people-detail-440"
      ></div>
      {ui.text("people-detail-441", "\n\n\n\n")}
    </div>
  );
}

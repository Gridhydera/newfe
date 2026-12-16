// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function AnnouncementsNewScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("announcements-new-169", "wrap")}
          id={"view"}
          data-native-key="announcements-new-169"
        >
          <button
            className={ui.className("announcements-new-170", "back")}
            data-back={"1"}
            type={"button"}
            data-native-key="announcements-new-170"
            onClick={(event) => ui.activate("announcements-new-170", event)}
          >
            {ui.text("announcements-new-171", "← Back to Announcements")}
          </button>
          <div
            className={ui.className("announcements-new-172", "hd")}
            data-native-key="announcements-new-172"
          >
            <div data-native-key="announcements-new-173">
              <h1 data-native-key="announcements-new-174">
                {ui.heading("announcements-new-175", "New ")}
                <em data-native-key="announcements-new-176">
                  {ui.text("announcements-new-177", "announcement.")}
                </em>
              </h1>
              <div
                className={ui.className("announcements-new-178", "sub")}
                data-native-key="announcements-new-178"
              >
                {ui.text(
                  "announcements-new-179",
                  "Write once, choose who gets it and on which channels. The previews update as you type.",
                )}
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-new-180", "cols2")}
            style={{ gridTemplateColumns: "minmax(0,1fr) 340px" }}
            data-native-key="announcements-new-180"
          >
            <div
              className={ui.className("announcements-new-181", "panel aform")}
              style={{ padding: "18px 20px" }}
              data-native-key="announcements-new-181"
            >
              <div
                className={ui.className("announcements-new-182", "fr")}
                data-native-key="announcements-new-182"
              >
                <label data-native-key="announcements-new-183">
                  {ui.text("announcements-new-184", "Title")}
                </label>
                <input
                  className={ui.className("announcements-new-185", "inp")}
                  id={"adt"}
                  maxLength={"80"}
                  placeholder={"e.g. Office closed on 25 Dec"}
                  data-native-key="announcements-new-185"
                  value={ui.value("announcements-new-185", "")}
                  onChange={(event) => ui.change("announcements-new-185", event.target.value, event)}
                />
              </div>
              <div
                className={ui.className("announcements-new-186", "fr")}
                data-native-key="announcements-new-186"
              >
                <label data-native-key="announcements-new-187">
                  {ui.text("announcements-new-188", "Message")}
                </label>
                <div
                  className={ui.className("announcements-new-189", "rtb")}
                  data-native-key="announcements-new-189"
                >
                  <button
                    data-fmt={"b"}
                    title={"Bold"}
                    type={"button"}
                    data-native-key="announcements-new-190"
                    onClick={(event) => ui.activate("announcements-new-190", event)}
                  >
                    {ui.text("announcements-new-191", "B")}
                  </button>
                  <button
                    data-fmt={"i"}
                    title={"Italic"}
                    style={{ fontStyle: "italic", fontFamily: "Georgia,serif" }}
                    type={"button"}
                    data-native-key="announcements-new-192"
                    onClick={(event) => ui.activate("announcements-new-192", event)}
                  >
                    {ui.text("announcements-new-193", "I")}
                  </button>
                  <button
                    data-fmt={"l"}
                    title={"List"}
                    type={"button"}
                    data-native-key="announcements-new-194"
                    onClick={(event) => ui.activate("announcements-new-194", event)}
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
                      data-native-key="announcements-new-195"
                    >
                      <path
                        d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
                        data-native-key="announcements-new-196"
                      ></path>
                    </svg>
                  </button>
                </div>
                <textarea
                  className={ui.className("announcements-new-197", "inp")}
                  id={"adb"}
                  rows={"6"}
                  placeholder={"Write the announcement…"}
                  data-native-key="announcements-new-197"
                  value={ui.value("announcements-new-197", "")}
                  onChange={(event) => ui.change("announcements-new-197", event.target.value, event)}
                ></textarea>
                <div
                  style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "8px" }}
                  data-native-key="announcements-new-198"
                >
                  <button
                    className={ui.className("announcements-new-199", "btn sm")}
                    id={"adatt"}
                    type={"button"}
                    data-native-key="announcements-new-199"
                    onClick={(event) => ui.activate("announcements-new-199", event)}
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
                      data-native-key="announcements-new-200"
                    >
                      <path
                        d={"m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"}
                        data-native-key="announcements-new-201"
                      ></path>
                    </svg>
                    {ui.text("announcements-new-202", "Attach image or PDF")}
                  </button>
                  <span id={"adfile"} data-native-key="announcements-new-203"></span>
                  <input
                    type={"file"}
                    id={"adf"}
                    hidden={true}
                    data-native-key="announcements-new-204"
                    onChange={(event) => ui.file("announcements-new-204", event.target.files)}
                  />
                </div>
              </div>
              <div
                className={ui.className("announcements-new-205", "fr")}
                data-native-key="announcements-new-205"
              >
                <label data-native-key="announcements-new-206">
                  {ui.text("announcements-new-207", "Who gets it")}
                </label>
                <div
                  style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}
                  data-native-key="announcements-new-208"
                >
                  <button
                    className={ui.className("announcements-new-209", "tgl on")}
                    data-mode={"all"}
                    type={"button"}
                    data-native-key="announcements-new-209"
                    onClick={(event) => ui.activate("announcements-new-209", event)}
                  >
                    {ui.text("announcements-new-210", "Everyone")}
                  </button>
                  <button
                    className={ui.className("announcements-new-211", "tgl")}
                    data-mode={"roles"}
                    type={"button"}
                    data-native-key="announcements-new-211"
                    onClick={(event) => ui.activate("announcements-new-211", event)}
                  >
                    {ui.text("announcements-new-212", "By role")}
                  </button>
                  <button
                    className={ui.className("announcements-new-213", "tgl")}
                    data-mode={"offices"}
                    type={"button"}
                    data-native-key="announcements-new-213"
                    onClick={(event) => ui.activate("announcements-new-213", event)}
                  >
                    {ui.text("announcements-new-214", "By office")}
                  </button>
                  <button
                    className={ui.className("announcements-new-215", "tgl")}
                    data-mode={"people"}
                    type={"button"}
                    data-native-key="announcements-new-215"
                    onClick={(event) => ui.activate("announcements-new-215", event)}
                  >
                    {ui.text("announcements-new-216", "Specific people")}
                  </button>
                </div>
                <div
                  className={ui.className("announcements-new-217", "note")}
                  style={{ marginTop: "8px" }}
                  id={"adcount"}
                  data-native-key="announcements-new-217"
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
                    data-native-key="announcements-new-218"
                  >
                    <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-new-219"></circle>
                    <path
                      d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                      data-native-key="announcements-new-220"
                    ></path>
                  </svg>
                  {ui.text("announcements-new-221", " ")}
                  <b style={{ color: "var(--ink)" }} data-native-key="announcements-new-222">
                    {ui.text("announcements-new-223", "12")}
                  </b>
                  {ui.text("announcements-new-224", " people will receive this")}
                </div>
              </div>
              <div
                className={ui.className("announcements-new-225", "fr")}
                data-native-key="announcements-new-225"
              >
                <label data-native-key="announcements-new-226">
                  {ui.text("announcements-new-227", "Send on")}
                </label>
                <div
                  className={ui.className("announcements-new-228", "chcard")}
                  data-native-key="announcements-new-228"
                >
                  <div
                    className={ui.className("announcements-new-229", "chc on")}
                    data-ch={"App"}
                    data-native-key="announcements-new-229"
                    onClick={(event) => ui.activate("announcements-new-229", event)}
                  >
                    <span
                      className={ui.className("announcements-new-230", "ck")}
                      data-native-key="announcements-new-230"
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
                        data-native-key="announcements-new-231"
                      >
                        <path d={"m5 13 4 4L19 7"} data-native-key="announcements-new-232"></path>
                      </svg>
                    </span>
                    <b data-native-key="announcements-new-233">
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="announcements-new-234"
                      >
                        <rect
                          x={"7"}
                          y={"2"}
                          width={"10"}
                          height={"20"}
                          rx={"2"}
                          data-native-key="announcements-new-235"
                        ></rect>
                        <path d={"M11 18h2"} data-native-key="announcements-new-236"></path>
                      </svg>
                      {ui.text("announcements-new-237", "App notification")}
                    </b>
                    <small data-native-key="announcements-new-238">
                      {ui.text("announcements-new-239", "Push notification and a card in Announcements")}
                    </small>
                  </div>
                  <div
                    className={ui.className("announcements-new-240", "chc on")}
                    data-ch={"Email"}
                    data-native-key="announcements-new-240"
                    onClick={(event) => ui.activate("announcements-new-240", event)}
                  >
                    <span
                      className={ui.className("announcements-new-241", "ck")}
                      data-native-key="announcements-new-241"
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
                        data-native-key="announcements-new-242"
                      >
                        <path d={"m5 13 4 4L19 7"} data-native-key="announcements-new-243"></path>
                      </svg>
                    </span>
                    <b data-native-key="announcements-new-244">
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="announcements-new-245"
                      >
                        <rect
                          x={"3"}
                          y={"5"}
                          width={"18"}
                          height={"14"}
                          rx={"2"}
                          data-native-key="announcements-new-246"
                        ></rect>
                        <path d={"m3 7 9 6 9-6"} data-native-key="announcements-new-247"></path>
                      </svg>
                      {ui.text("announcements-new-248", "Email")}
                    </b>
                    <small data-native-key="announcements-new-249">
                      {ui.text("announcements-new-250", "To each person’s work email")}
                    </small>
                  </div>
                  <div
                    className={ui.className("announcements-new-251", "chc on")}
                    data-ch={"WhatsApp"}
                    data-native-key="announcements-new-251"
                    onClick={(event) => ui.activate("announcements-new-251", event)}
                  >
                    <span
                      className={ui.className("announcements-new-252", "ck")}
                      data-native-key="announcements-new-252"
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
                        data-native-key="announcements-new-253"
                      >
                        <path d={"m5 13 4 4L19 7"} data-native-key="announcements-new-254"></path>
                      </svg>
                    </span>
                    <b data-native-key="announcements-new-255">
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="announcements-new-256"
                      >
                        <path
                          d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                          data-native-key="announcements-new-257"
                        ></path>
                        <path
                          d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                          data-native-key="announcements-new-258"
                        ></path>
                      </svg>
                      {ui.text("announcements-new-259", "WhatsApp")}
                    </b>
                    <small data-native-key="announcements-new-260">
                      {ui.text("announcements-new-261", "From the Clear Energy WhatsApp Business number")}
                    </small>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("announcements-new-262", "fr")}
                data-native-key="announcements-new-262"
              >
                <label data-native-key="announcements-new-263">
                  {ui.text("announcements-new-264", "Options")}
                </label>
                <div
                  style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}
                  data-native-key="announcements-new-265"
                >
                  <button
                    className={ui.className("announcements-new-266", "tgl")}
                    id={"adpin"}
                    type={"button"}
                    data-native-key="announcements-new-266"
                    onClick={(event) => ui.activate("announcements-new-266", event)}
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
                      data-native-key="announcements-new-267"
                    >
                      <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="announcements-new-268"></path>
                    </svg>
                    {ui.text("announcements-new-269", "Pin at the top of the app for 7 days")}
                  </button>
                  <button
                    className={ui.className("announcements-new-270", "tgl")}
                    id={"adack"}
                    type={"button"}
                    data-native-key="announcements-new-270"
                    onClick={(event) => ui.activate("announcements-new-270", event)}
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
                      data-native-key="announcements-new-271"
                    >
                      <path d={"m5 13 4 4L19 7"} data-native-key="announcements-new-272"></path>
                    </svg>
                    {ui.text("announcements-new-273", "Ask people to acknowledge")}
                  </button>
                </div>
              </div>
              <div
                className={ui.className("announcements-new-274", "fr")}
                data-native-key="announcements-new-274"
              >
                <label data-native-key="announcements-new-275">
                  {ui.text("announcements-new-276", "When")}
                </label>
                <div
                  style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}
                  data-native-key="announcements-new-277"
                >
                  <button
                    className={ui.className("announcements-new-278", "tgl on")}
                    data-when={"now"}
                    type={"button"}
                    data-native-key="announcements-new-278"
                    onClick={(event) => ui.activate("announcements-new-278", event)}
                  >
                    {ui.text("announcements-new-279", "Send now")}
                  </button>
                  <button
                    className={ui.className("announcements-new-280", "tgl")}
                    data-when={"later"}
                    type={"button"}
                    data-native-key="announcements-new-280"
                    onClick={(event) => ui.activate("announcements-new-280", event)}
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
                      data-native-key="announcements-new-281"
                    >
                      <rect
                        x={"4"}
                        y={"5"}
                        width={"16"}
                        height={"16"}
                        rx={"2"}
                        data-native-key="announcements-new-282"
                      ></rect>
                      <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="announcements-new-283"></path>
                    </svg>
                    {ui.text("announcements-new-284", "Schedule")}
                  </button>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "14px",
                }}
                data-native-key="announcements-new-285"
              >
                <button
                  className={ui.className("announcements-new-286", "btn pri")}
                  id={"adsend"}
                  type={"button"}
                  data-native-key="announcements-new-286"
                  onClick={(event) => ui.activate("announcements-new-286", event)}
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
                    data-native-key="announcements-new-287"
                  >
                    <path
                      d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                      data-native-key="announcements-new-288"
                    ></path>
                  </svg>
                  {ui.text("announcements-new-289", "Send now")}
                </button>
                <button
                  className={ui.className("announcements-new-290", "btn")}
                  id={"addraft"}
                  type={"button"}
                  data-native-key="announcements-new-290"
                  onClick={(event) => ui.activate("announcements-new-290", event)}
                >
                  {ui.text("announcements-new-291", "Save draft")}
                </button>
                <button
                  className={ui.className("announcements-new-292", "btn ghost")}
                  data-back={"1"}
                  type={"button"}
                  data-native-key="announcements-new-292"
                  onClick={(event) => ui.activate("announcements-new-292", event)}
                >
                  {ui.text("announcements-new-293", "Cancel")}
                </button>
              </div>
            </div>
            <aside
              className={ui.className("announcements-new-294", "prevs")}
              id={"adprev"}
              data-native-key="announcements-new-294"
            >
              <div
                className={ui.className("announcements-new-295", "pv")}
                data-native-key="announcements-new-295"
              >
                <h5 data-native-key="announcements-new-296">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="announcements-new-297"
                  >
                    <rect
                      x={"7"}
                      y={"2"}
                      width={"10"}
                      height={"20"}
                      rx={"2"}
                      data-native-key="announcements-new-298"
                    ></rect>
                    <path d={"M11 18h2"} data-native-key="announcements-new-299"></path>
                  </svg>
                  {ui.text("announcements-new-300", "App notification")}
                </h5>
                <div
                  className={ui.className("announcements-new-301", "phone")}
                  data-native-key="announcements-new-301"
                >
                  <div
                    className={ui.className("announcements-new-302", "tm")}
                    data-native-key="announcements-new-302"
                  >
                    {ui.text("announcements-new-303", "9:41")}
                  </div>
                  <div
                    className={ui.className("announcements-new-304", "notif")}
                    data-native-key="announcements-new-304"
                  >
                    <div
                      className={ui.className("announcements-new-305", "nh")}
                      data-native-key="announcements-new-305"
                    >
                      <img
                        src={"/assets/89cf749235ef1a9bbc.png"}
                        alt={""}
                        data-native-key="announcements-new-306"
                      />
                      {ui.text("announcements-new-307", "GRID · now")}
                    </div>
                    <b data-native-key="announcements-new-308">
                      {ui.text("announcements-new-309", "Your announcement title")}
                    </b>
                    {ui.text("announcements-new-310", "Your message will appear here.")}
                  </div>
                </div>
              </div>
              <div
                className={ui.className("announcements-new-311", "pv")}
                data-native-key="announcements-new-311"
              >
                <h5 data-native-key="announcements-new-312">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="announcements-new-313"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"14"}
                      rx={"2"}
                      data-native-key="announcements-new-314"
                    ></rect>
                    <path d={"m3 7 9 6 9-6"} data-native-key="announcements-new-315"></path>
                  </svg>
                  {ui.text("announcements-new-316", "Email")}
                </h5>
                <div
                  className={ui.className("announcements-new-317", "mail")}
                  data-native-key="announcements-new-317"
                >
                  <div
                    className={ui.className("announcements-new-318", "mh2")}
                    data-native-key="announcements-new-318"
                  >
                    <b data-native-key="announcements-new-319">{ui.text("announcements-new-320", "From:")}</b>
                    {ui.text("announcements-new-321", " Grid · Clear Energy <grid@clearenergy.ai>")}
                    <br data-native-key="announcements-new-322" />
                    <b data-native-key="announcements-new-323">
                      {ui.text("announcements-new-324", "Subject:")}
                    </b>
                    {ui.text("announcements-new-325", " Your announcement title")}
                  </div>
                  <div
                    className={ui.className("announcements-new-326", "mb")}
                    data-native-key="announcements-new-326"
                  >
                    <div
                      className={ui.className("announcements-new-327", "lg")}
                      data-native-key="announcements-new-327"
                    >
                      <img
                        src={"/assets/89cf749235ef1a9bbc.png"}
                        alt={""}
                        data-native-key="announcements-new-328"
                      />
                    </div>
                    {ui.text("announcements-new-329", "Your message will appear here.")}
                  </div>
                </div>
              </div>
              <div
                className={ui.className("announcements-new-330", "pv")}
                data-native-key="announcements-new-330"
              >
                <h5 data-native-key="announcements-new-331">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="announcements-new-332"
                  >
                    <path
                      d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                      data-native-key="announcements-new-333"
                    ></path>
                    <path
                      d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                      data-native-key="announcements-new-334"
                    ></path>
                  </svg>
                  {ui.text("announcements-new-335", "WhatsApp")}
                </h5>
                <div
                  className={ui.className("announcements-new-336", "wa")}
                  data-native-key="announcements-new-336"
                >
                  <div
                    className={ui.className("announcements-new-337", "wh")}
                    data-native-key="announcements-new-337"
                  >
                    <svg
                      width={"14"}
                      height={"14"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#fff"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="announcements-new-338"
                    >
                      <path
                        d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                        data-native-key="announcements-new-339"
                      ></path>
                      <path
                        d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                        data-native-key="announcements-new-340"
                      ></path>
                    </svg>
                    {ui.text("announcements-new-341", "Clear Energy · Business account")}
                  </div>
                  <div
                    className={ui.className("announcements-new-342", "wab")}
                    data-native-key="announcements-new-342"
                  >
                    <b data-native-key="announcements-new-343">
                      {ui.text("announcements-new-344", "Your announcement title")}
                    </b>
                    <br data-native-key="announcements-new-345" />
                    {ui.text("announcements-new-346", "Your message will appear here.")}
                    <div
                      className={ui.className("announcements-new-347", "wt")}
                      data-native-key="announcements-new-347"
                    >
                      {ui.text("announcements-new-348", "9:41 am")}
                    </div>
                  </div>
                  <div
                    className={ui.className("announcements-new-349", "tpl")}
                    data-native-key="announcements-new-349"
                  >
                    {ui.text(
                      "announcements-new-350",
                      "Sent with the approved “announcement” template · 1 person not opted in will get app + email only",
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="announcements-new">
      <aside className={ui.className("announcements-new-1", "side")} data-native-key="announcements-new-1">
        {ui.text("announcements-new-2", "\n  ")}
        <div className={ui.className("announcements-new-3", "brand")} data-native-key="announcements-new-3">
          <img
            className={ui.className("announcements-new-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="announcements-new-4"
          />
        </div>
        {ui.text("announcements-new-5", "\n  ")}
        <nav
          className={ui.className("announcements-new-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="announcements-new-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="announcements-new-7"
            onClick={(event) => ui.activate("announcements-new-7", event)}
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
              data-native-key="announcements-new-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="announcements-new-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="announcements-new-10"></path>
            </svg>
            {ui.text("announcements-new-11", "Today")}
            <span
              className={ui.className("announcements-new-12", "nw")}
              data-native-key="announcements-new-12"
            >
              {ui.text("announcements-new-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="announcements-new-14"
            onClick={(event) => ui.activate("announcements-new-14", event)}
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
              data-native-key="announcements-new-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="announcements-new-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="announcements-new-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="announcements-new-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="announcements-new-19"></rect>
            </svg>
            {ui.text("announcements-new-20", "Dashboard")}
            <span
              className={ui.className("announcements-new-21", "nw")}
              data-native-key="announcements-new-21"
            >
              {ui.text("announcements-new-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="announcements-new-23"
            onClick={(event) => ui.activate("announcements-new-23", event)}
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
              data-native-key="announcements-new-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="announcements-new-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="announcements-new-26"></path>
            </svg>
            {ui.text("announcements-new-27", "Tasks")}
            <span
              className={ui.className("announcements-new-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="announcements-new-28"
              onClick={(event) => ui.activate("announcements-new-28", event)}
            >
              {ui.text("announcements-new-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="announcements-new-30"
            onClick={(event) => ui.activate("announcements-new-30", event)}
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
              data-native-key="announcements-new-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="announcements-new-32"></path>
            </svg>
            {ui.text("announcements-new-33", "Leads")}
            <span
              className={ui.className("announcements-new-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="announcements-new-34"
              onClick={(event) => ui.activate("announcements-new-34", event)}
            >
              {ui.text("announcements-new-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="announcements-new-36"
            onClick={(event) => ui.activate("announcements-new-36", event)}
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
              data-native-key="announcements-new-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="announcements-new-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="announcements-new-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="announcements-new-40"></circle>
            </svg>
            {ui.text("announcements-new-41", "Vendors")}
            <span
              className={ui.className("announcements-new-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="announcements-new-42"
              onClick={(event) => ui.activate("announcements-new-42", event)}
            >
              {ui.text("announcements-new-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="announcements-new-44"
            onClick={(event) => ui.activate("announcements-new-44", event)}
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
              data-native-key="announcements-new-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="announcements-new-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="announcements-new-47"></path>
            </svg>
            {ui.text("announcements-new-48", "Inventory")}
            <span
              className={ui.className("announcements-new-49", "nw")}
              data-native-key="announcements-new-49"
            >
              {ui.text("announcements-new-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="announcements-new-51"
            onClick={(event) => ui.activate("announcements-new-51", event)}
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
              data-native-key="announcements-new-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="announcements-new-53"></circle>
              <path
                d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                data-native-key="announcements-new-54"
              ></path>
            </svg>
            {ui.text("announcements-new-55", "People")}
            <span
              className={ui.className("announcements-new-56", "nw")}
              data-native-key="announcements-new-56"
            >
              {ui.text("announcements-new-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="announcements-new-58"
            onClick={(event) => ui.activate("announcements-new-58", event)}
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
              data-native-key="announcements-new-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="announcements-new-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="announcements-new-61"></path>
            </svg>
            {ui.text("announcements-new-62", "Leave")}
            <span
              className={ui.className("announcements-new-63", "nw")}
              data-native-key="announcements-new-63"
            >
              {ui.text("announcements-new-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="announcements-new-65"
            onClick={(event) => ui.activate("announcements-new-65", event)}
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
              data-native-key="announcements-new-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="announcements-new-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="announcements-new-68"
              ></path>
            </svg>
            {ui.text("announcements-new-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            className={ui.className("announcements-new-70", "on")}
            aria-current={"page"}
            title={"Opens the Announcements tab"}
            data-native-key="announcements-new-70"
            onClick={(event) => ui.activate("announcements-new-70", event)}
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
              data-native-key="announcements-new-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="announcements-new-72"
              ></path>
            </svg>
            {ui.text("announcements-new-73", "Announcements")}
            <span
              className={ui.className("announcements-new-74", "nw")}
              data-native-key="announcements-new-74"
            >
              {ui.text("announcements-new-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="announcements-new-76"
            onClick={(event) => ui.activate("announcements-new-76", event)}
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
              data-native-key="announcements-new-77"
            >
              <path d={"M3 3v18h18"} data-native-key="announcements-new-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="announcements-new-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="announcements-new-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="announcements-new-81"></rect>
            </svg>
            {ui.text("announcements-new-82", "Reports")}
          </a>
          <h6 data-native-key="announcements-new-83">{ui.text("announcements-new-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="announcements-new-85"
            onClick={(event) => ui.activate("announcements-new-85", event)}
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
              data-native-key="announcements-new-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="announcements-new-87"
              ></path>
            </svg>
            {ui.text("announcements-new-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="announcements-new-89"
            onClick={(event) => ui.activate("announcements-new-89", event)}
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
              data-native-key="announcements-new-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="announcements-new-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="announcements-new-92"
              ></path>
            </svg>
            {ui.text("announcements-new-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="announcements-new-94"
            onClick={(event) => ui.activate("announcements-new-94", event)}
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
              data-native-key="announcements-new-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="announcements-new-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="announcements-new-97"></path>
            </svg>
            {ui.text("announcements-new-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="announcements-new-99"
            onClick={(event) => ui.activate("announcements-new-99", event)}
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
              data-native-key="announcements-new-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="announcements-new-101"
              ></path>
            </svg>
            {ui.text("announcements-new-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="announcements-new-103"
            onClick={(event) => ui.activate("announcements-new-103", event)}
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
              data-native-key="announcements-new-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="announcements-new-105"></path>
            </svg>
            {ui.text("announcements-new-106", "System activity")}
            <span
              className={ui.className("announcements-new-107", "nw")}
              data-native-key="announcements-new-107"
            >
              {ui.text("announcements-new-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="announcements-new-109"
            onClick={(event) => ui.activate("announcements-new-109", event)}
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
              data-native-key="announcements-new-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="announcements-new-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="announcements-new-112"></path>
            </svg>
            {ui.text("announcements-new-113", "Reporting timings")}
            <span
              className={ui.className("announcements-new-114", "nw")}
              data-native-key="announcements-new-114"
            >
              {ui.text("announcements-new-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="announcements-new-116"
            onClick={(event) => ui.activate("announcements-new-116", event)}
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
              data-native-key="announcements-new-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="announcements-new-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="announcements-new-119"
              ></path>
            </svg>
            {ui.text("announcements-new-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="announcements-new-121"
            onClick={(event) => ui.activate("announcements-new-121", event)}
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
              data-native-key="announcements-new-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="announcements-new-123"
              ></path>
            </svg>
            {ui.text("announcements-new-124", "Trash")}
            <span
              className={ui.className("announcements-new-125", "nw")}
              data-native-key="announcements-new-125"
            >
              {ui.text("announcements-new-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("announcements-new-127", "\n  ")}
        <div
          className={ui.className("announcements-new-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="announcements-new-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("announcements-new-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="announcements-new-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="announcements-new-131">
            <div
              className={ui.className("announcements-new-132", "ws-name")}
              data-native-key="announcements-new-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("announcements-new-134", "ws-meta")}
              data-native-key="announcements-new-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("announcements-new-136", "\n")}
      </aside>
      {ui.text("announcements-new-137", "\n")}
      <div className={ui.className("announcements-new-138", "main")} data-native-key="announcements-new-138">
        {ui.text("announcements-new-139", "\n  ")}
        <header
          className={ui.className("announcements-new-140", "top")}
          data-native-key="announcements-new-140"
        >
          {ui.text("announcements-new-141", "\n    ")}
          <div
            className={ui.className("announcements-new-142", "crumb")}
            id={"crumb"}
            data-native-key="announcements-new-142"
          >
            {ui.text("announcements-new-143", "Workspace › ")}
            <a
              href={"#"}
              data-lv={"0"}
              data-native-key="announcements-new-144"
              onClick={(event) => ui.activate("announcements-new-144", event)}
            >
              {ui.text("announcements-new-145", "Announcements")}
            </a>
            {ui.text("announcements-new-146", " › ")}
            <b data-native-key="announcements-new-147">
              {ui.text("announcements-new-148", "New announcement")}
            </b>
          </div>
          {ui.text("announcements-new-149", "\n    ")}
          <div
            className={ui.className("announcements-new-150", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="announcements-new-150"
            onClick={(event) => ui.activate("announcements-new-150", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="announcements-new-151"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="announcements-new-152"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="announcements-new-153"></path>
            </svg>
            {ui.text("announcements-new-154", "Search tasks, leads, people…")}
          </div>
          {ui.text("announcements-new-155", "\n    ")}
          {ui.text("announcements-new-156", "\n    ")}
          <div
            className={ui.className("announcements-new-157", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="announcements-new-157"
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
              data-native-key="announcements-new-158"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="announcements-new-159"
              ></path>
            </svg>
            <span
              className={ui.className("announcements-new-160", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="announcements-new-160"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="announcements-new-162">
              <b data-native-key="announcements-new-163">{ui.identity("name")}</b>
              <small data-native-key="announcements-new-165">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("announcements-new-167", "\n  ")}
        </header>
        {ui.text("announcements-new-168", "\n  ")}
        <div
          className={ui.className("announcements-new-169", "wrap")}
          id={"view"}
          data-native-key="announcements-new-169"
        >
          <button
            className={ui.className("announcements-new-170", "back")}
            data-back={"1"}
            type={"button"}
            data-native-key="announcements-new-170"
            onClick={(event) => ui.activate("announcements-new-170", event)}
          >
            {ui.text("announcements-new-171", "← Back to Announcements")}
          </button>
          <div
            className={ui.className("announcements-new-172", "hd")}
            data-native-key="announcements-new-172"
          >
            <div data-native-key="announcements-new-173">
              <h1 data-native-key="announcements-new-174">
                {ui.heading("announcements-new-175", "New ")}
                <em data-native-key="announcements-new-176">
                  {ui.text("announcements-new-177", "announcement.")}
                </em>
              </h1>
              <div
                className={ui.className("announcements-new-178", "sub")}
                data-native-key="announcements-new-178"
              >
                {ui.text(
                  "announcements-new-179",
                  "Write once, choose who gets it and on which channels. The previews update as you type.",
                )}
              </div>
            </div>
          </div>
          <div
            className={ui.className("announcements-new-180", "cols2")}
            style={{ gridTemplateColumns: "minmax(0,1fr) 340px" }}
            data-native-key="announcements-new-180"
          >
            <div
              className={ui.className("announcements-new-181", "panel aform")}
              style={{ padding: "18px 20px" }}
              data-native-key="announcements-new-181"
            >
              <div
                className={ui.className("announcements-new-182", "fr")}
                data-native-key="announcements-new-182"
              >
                <label data-native-key="announcements-new-183">
                  {ui.text("announcements-new-184", "Title")}
                </label>
                <input
                  className={ui.className("announcements-new-185", "inp")}
                  id={"adt"}
                  maxLength={"80"}
                  placeholder={"e.g. Office closed on 25 Dec"}
                  data-native-key="announcements-new-185"
                  value={ui.value("announcements-new-185", "")}
                  onChange={(event) => ui.change("announcements-new-185", event.target.value, event)}
                />
              </div>
              <div
                className={ui.className("announcements-new-186", "fr")}
                data-native-key="announcements-new-186"
              >
                <label data-native-key="announcements-new-187">
                  {ui.text("announcements-new-188", "Message")}
                </label>
                <div
                  className={ui.className("announcements-new-189", "rtb")}
                  data-native-key="announcements-new-189"
                >
                  <button
                    data-fmt={"b"}
                    title={"Bold"}
                    type={"button"}
                    data-native-key="announcements-new-190"
                    onClick={(event) => ui.activate("announcements-new-190", event)}
                  >
                    {ui.text("announcements-new-191", "B")}
                  </button>
                  <button
                    data-fmt={"i"}
                    title={"Italic"}
                    style={{ fontStyle: "italic", fontFamily: "Georgia,serif" }}
                    type={"button"}
                    data-native-key="announcements-new-192"
                    onClick={(event) => ui.activate("announcements-new-192", event)}
                  >
                    {ui.text("announcements-new-193", "I")}
                  </button>
                  <button
                    data-fmt={"l"}
                    title={"List"}
                    type={"button"}
                    data-native-key="announcements-new-194"
                    onClick={(event) => ui.activate("announcements-new-194", event)}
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
                      data-native-key="announcements-new-195"
                    >
                      <path
                        d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
                        data-native-key="announcements-new-196"
                      ></path>
                    </svg>
                  </button>
                </div>
                <textarea
                  className={ui.className("announcements-new-197", "inp")}
                  id={"adb"}
                  rows={"6"}
                  placeholder={"Write the announcement…"}
                  data-native-key="announcements-new-197"
                  value={ui.value("announcements-new-197", "")}
                  onChange={(event) => ui.change("announcements-new-197", event.target.value, event)}
                ></textarea>
                <div
                  style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "8px" }}
                  data-native-key="announcements-new-198"
                >
                  <button
                    className={ui.className("announcements-new-199", "btn sm")}
                    id={"adatt"}
                    type={"button"}
                    data-native-key="announcements-new-199"
                    onClick={(event) => ui.activate("announcements-new-199", event)}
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
                      data-native-key="announcements-new-200"
                    >
                      <path
                        d={"m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"}
                        data-native-key="announcements-new-201"
                      ></path>
                    </svg>
                    {ui.text("announcements-new-202", "Attach image or PDF")}
                  </button>
                  <span id={"adfile"} data-native-key="announcements-new-203"></span>
                  <input
                    type={"file"}
                    id={"adf"}
                    hidden={true}
                    data-native-key="announcements-new-204"
                    onChange={(event) => ui.file("announcements-new-204", event.target.files)}
                  />
                </div>
              </div>
              <div
                className={ui.className("announcements-new-205", "fr")}
                data-native-key="announcements-new-205"
              >
                <label data-native-key="announcements-new-206">
                  {ui.text("announcements-new-207", "Who gets it")}
                </label>
                <div
                  style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}
                  data-native-key="announcements-new-208"
                >
                  <button
                    className={ui.className("announcements-new-209", "tgl on")}
                    data-mode={"all"}
                    type={"button"}
                    data-native-key="announcements-new-209"
                    onClick={(event) => ui.activate("announcements-new-209", event)}
                  >
                    {ui.text("announcements-new-210", "Everyone")}
                  </button>
                  <button
                    className={ui.className("announcements-new-211", "tgl")}
                    data-mode={"roles"}
                    type={"button"}
                    data-native-key="announcements-new-211"
                    onClick={(event) => ui.activate("announcements-new-211", event)}
                  >
                    {ui.text("announcements-new-212", "By role")}
                  </button>
                  <button
                    className={ui.className("announcements-new-213", "tgl")}
                    data-mode={"offices"}
                    type={"button"}
                    data-native-key="announcements-new-213"
                    onClick={(event) => ui.activate("announcements-new-213", event)}
                  >
                    {ui.text("announcements-new-214", "By office")}
                  </button>
                  <button
                    className={ui.className("announcements-new-215", "tgl")}
                    data-mode={"people"}
                    type={"button"}
                    data-native-key="announcements-new-215"
                    onClick={(event) => ui.activate("announcements-new-215", event)}
                  >
                    {ui.text("announcements-new-216", "Specific people")}
                  </button>
                </div>
                <div
                  className={ui.className("announcements-new-217", "note")}
                  style={{ marginTop: "8px" }}
                  id={"adcount"}
                  data-native-key="announcements-new-217"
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
                    data-native-key="announcements-new-218"
                  >
                    <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="announcements-new-219"></circle>
                    <path
                      d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                      data-native-key="announcements-new-220"
                    ></path>
                  </svg>
                  {ui.text("announcements-new-221", " ")}
                  <b style={{ color: "var(--ink)" }} data-native-key="announcements-new-222">
                    {ui.text("announcements-new-223", "12")}
                  </b>
                  {ui.text("announcements-new-224", " people will receive this")}
                </div>
              </div>
              <div
                className={ui.className("announcements-new-225", "fr")}
                data-native-key="announcements-new-225"
              >
                <label data-native-key="announcements-new-226">
                  {ui.text("announcements-new-227", "Send on")}
                </label>
                <div
                  className={ui.className("announcements-new-228", "chcard")}
                  data-native-key="announcements-new-228"
                >
                  <div
                    className={ui.className("announcements-new-229", "chc on")}
                    data-ch={"App"}
                    data-native-key="announcements-new-229"
                    onClick={(event) => ui.activate("announcements-new-229", event)}
                  >
                    <span
                      className={ui.className("announcements-new-230", "ck")}
                      data-native-key="announcements-new-230"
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
                        data-native-key="announcements-new-231"
                      >
                        <path d={"m5 13 4 4L19 7"} data-native-key="announcements-new-232"></path>
                      </svg>
                    </span>
                    <b data-native-key="announcements-new-233">
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="announcements-new-234"
                      >
                        <rect
                          x={"7"}
                          y={"2"}
                          width={"10"}
                          height={"20"}
                          rx={"2"}
                          data-native-key="announcements-new-235"
                        ></rect>
                        <path d={"M11 18h2"} data-native-key="announcements-new-236"></path>
                      </svg>
                      {ui.text("announcements-new-237", "App notification")}
                    </b>
                    <small data-native-key="announcements-new-238">
                      {ui.text("announcements-new-239", "Push notification and a card in Announcements")}
                    </small>
                  </div>
                  <div
                    className={ui.className("announcements-new-240", "chc on")}
                    data-ch={"Email"}
                    data-native-key="announcements-new-240"
                    onClick={(event) => ui.activate("announcements-new-240", event)}
                  >
                    <span
                      className={ui.className("announcements-new-241", "ck")}
                      data-native-key="announcements-new-241"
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
                        data-native-key="announcements-new-242"
                      >
                        <path d={"m5 13 4 4L19 7"} data-native-key="announcements-new-243"></path>
                      </svg>
                    </span>
                    <b data-native-key="announcements-new-244">
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="announcements-new-245"
                      >
                        <rect
                          x={"3"}
                          y={"5"}
                          width={"18"}
                          height={"14"}
                          rx={"2"}
                          data-native-key="announcements-new-246"
                        ></rect>
                        <path d={"m3 7 9 6 9-6"} data-native-key="announcements-new-247"></path>
                      </svg>
                      {ui.text("announcements-new-248", "Email")}
                    </b>
                    <small data-native-key="announcements-new-249">
                      {ui.text("announcements-new-250", "To each person’s work email")}
                    </small>
                  </div>
                  <div
                    className={ui.className("announcements-new-251", "chc on")}
                    data-ch={"WhatsApp"}
                    data-native-key="announcements-new-251"
                    onClick={(event) => ui.activate("announcements-new-251", event)}
                  >
                    <span
                      className={ui.className("announcements-new-252", "ck")}
                      data-native-key="announcements-new-252"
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
                        data-native-key="announcements-new-253"
                      >
                        <path d={"m5 13 4 4L19 7"} data-native-key="announcements-new-254"></path>
                      </svg>
                    </span>
                    <b data-native-key="announcements-new-255">
                      <svg
                        width={"15"}
                        height={"15"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="announcements-new-256"
                      >
                        <path
                          d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                          data-native-key="announcements-new-257"
                        ></path>
                        <path
                          d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                          data-native-key="announcements-new-258"
                        ></path>
                      </svg>
                      {ui.text("announcements-new-259", "WhatsApp")}
                    </b>
                    <small data-native-key="announcements-new-260">
                      {ui.text("announcements-new-261", "From the Clear Energy WhatsApp Business number")}
                    </small>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("announcements-new-262", "fr")}
                data-native-key="announcements-new-262"
              >
                <label data-native-key="announcements-new-263">
                  {ui.text("announcements-new-264", "Options")}
                </label>
                <div
                  style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}
                  data-native-key="announcements-new-265"
                >
                  <button
                    className={ui.className("announcements-new-266", "tgl")}
                    id={"adpin"}
                    type={"button"}
                    data-native-key="announcements-new-266"
                    onClick={(event) => ui.activate("announcements-new-266", event)}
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
                      data-native-key="announcements-new-267"
                    >
                      <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="announcements-new-268"></path>
                    </svg>
                    {ui.text("announcements-new-269", "Pin at the top of the app for 7 days")}
                  </button>
                  <button
                    className={ui.className("announcements-new-270", "tgl")}
                    id={"adack"}
                    type={"button"}
                    data-native-key="announcements-new-270"
                    onClick={(event) => ui.activate("announcements-new-270", event)}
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
                      data-native-key="announcements-new-271"
                    >
                      <path d={"m5 13 4 4L19 7"} data-native-key="announcements-new-272"></path>
                    </svg>
                    {ui.text("announcements-new-273", "Ask people to acknowledge")}
                  </button>
                </div>
              </div>
              <div
                className={ui.className("announcements-new-274", "fr")}
                data-native-key="announcements-new-274"
              >
                <label data-native-key="announcements-new-275">
                  {ui.text("announcements-new-276", "When")}
                </label>
                <div
                  style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}
                  data-native-key="announcements-new-277"
                >
                  <button
                    className={ui.className("announcements-new-278", "tgl on")}
                    data-when={"now"}
                    type={"button"}
                    data-native-key="announcements-new-278"
                    onClick={(event) => ui.activate("announcements-new-278", event)}
                  >
                    {ui.text("announcements-new-279", "Send now")}
                  </button>
                  <button
                    className={ui.className("announcements-new-280", "tgl")}
                    data-when={"later"}
                    type={"button"}
                    data-native-key="announcements-new-280"
                    onClick={(event) => ui.activate("announcements-new-280", event)}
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
                      data-native-key="announcements-new-281"
                    >
                      <rect
                        x={"4"}
                        y={"5"}
                        width={"16"}
                        height={"16"}
                        rx={"2"}
                        data-native-key="announcements-new-282"
                      ></rect>
                      <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="announcements-new-283"></path>
                    </svg>
                    {ui.text("announcements-new-284", "Schedule")}
                  </button>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "14px",
                }}
                data-native-key="announcements-new-285"
              >
                <button
                  className={ui.className("announcements-new-286", "btn pri")}
                  id={"adsend"}
                  type={"button"}
                  data-native-key="announcements-new-286"
                  onClick={(event) => ui.activate("announcements-new-286", event)}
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
                    data-native-key="announcements-new-287"
                  >
                    <path
                      d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                      data-native-key="announcements-new-288"
                    ></path>
                  </svg>
                  {ui.text("announcements-new-289", "Send now")}
                </button>
                <button
                  className={ui.className("announcements-new-290", "btn")}
                  id={"addraft"}
                  type={"button"}
                  data-native-key="announcements-new-290"
                  onClick={(event) => ui.activate("announcements-new-290", event)}
                >
                  {ui.text("announcements-new-291", "Save draft")}
                </button>
                <button
                  className={ui.className("announcements-new-292", "btn ghost")}
                  data-back={"1"}
                  type={"button"}
                  data-native-key="announcements-new-292"
                  onClick={(event) => ui.activate("announcements-new-292", event)}
                >
                  {ui.text("announcements-new-293", "Cancel")}
                </button>
              </div>
            </div>
            <aside
              className={ui.className("announcements-new-294", "prevs")}
              id={"adprev"}
              data-native-key="announcements-new-294"
            >
              <div
                className={ui.className("announcements-new-295", "pv")}
                data-native-key="announcements-new-295"
              >
                <h5 data-native-key="announcements-new-296">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="announcements-new-297"
                  >
                    <rect
                      x={"7"}
                      y={"2"}
                      width={"10"}
                      height={"20"}
                      rx={"2"}
                      data-native-key="announcements-new-298"
                    ></rect>
                    <path d={"M11 18h2"} data-native-key="announcements-new-299"></path>
                  </svg>
                  {ui.text("announcements-new-300", "App notification")}
                </h5>
                <div
                  className={ui.className("announcements-new-301", "phone")}
                  data-native-key="announcements-new-301"
                >
                  <div
                    className={ui.className("announcements-new-302", "tm")}
                    data-native-key="announcements-new-302"
                  >
                    {ui.text("announcements-new-303", "9:41")}
                  </div>
                  <div
                    className={ui.className("announcements-new-304", "notif")}
                    data-native-key="announcements-new-304"
                  >
                    <div
                      className={ui.className("announcements-new-305", "nh")}
                      data-native-key="announcements-new-305"
                    >
                      <img
                        src={"/assets/89cf749235ef1a9bbc.png"}
                        alt={""}
                        data-native-key="announcements-new-306"
                      />
                      {ui.text("announcements-new-307", "GRID · now")}
                    </div>
                    <b data-native-key="announcements-new-308">
                      {ui.text("announcements-new-309", "Your announcement title")}
                    </b>
                    {ui.text("announcements-new-310", "Your message will appear here.")}
                  </div>
                </div>
              </div>
              <div
                className={ui.className("announcements-new-311", "pv")}
                data-native-key="announcements-new-311"
              >
                <h5 data-native-key="announcements-new-312">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="announcements-new-313"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"14"}
                      rx={"2"}
                      data-native-key="announcements-new-314"
                    ></rect>
                    <path d={"m3 7 9 6 9-6"} data-native-key="announcements-new-315"></path>
                  </svg>
                  {ui.text("announcements-new-316", "Email")}
                </h5>
                <div
                  className={ui.className("announcements-new-317", "mail")}
                  data-native-key="announcements-new-317"
                >
                  <div
                    className={ui.className("announcements-new-318", "mh2")}
                    data-native-key="announcements-new-318"
                  >
                    <b data-native-key="announcements-new-319">{ui.text("announcements-new-320", "From:")}</b>
                    {ui.text("announcements-new-321", " Grid · Clear Energy <grid@clearenergy.ai>")}
                    <br data-native-key="announcements-new-322" />
                    <b data-native-key="announcements-new-323">
                      {ui.text("announcements-new-324", "Subject:")}
                    </b>
                    {ui.text("announcements-new-325", " Your announcement title")}
                  </div>
                  <div
                    className={ui.className("announcements-new-326", "mb")}
                    data-native-key="announcements-new-326"
                  >
                    <div
                      className={ui.className("announcements-new-327", "lg")}
                      data-native-key="announcements-new-327"
                    >
                      <img
                        src={"/assets/89cf749235ef1a9bbc.png"}
                        alt={""}
                        data-native-key="announcements-new-328"
                      />
                    </div>
                    {ui.text("announcements-new-329", "Your message will appear here.")}
                  </div>
                </div>
              </div>
              <div
                className={ui.className("announcements-new-330", "pv")}
                data-native-key="announcements-new-330"
              >
                <h5 data-native-key="announcements-new-331">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="announcements-new-332"
                  >
                    <path
                      d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                      data-native-key="announcements-new-333"
                    ></path>
                    <path
                      d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                      data-native-key="announcements-new-334"
                    ></path>
                  </svg>
                  {ui.text("announcements-new-335", "WhatsApp")}
                </h5>
                <div
                  className={ui.className("announcements-new-336", "wa")}
                  data-native-key="announcements-new-336"
                >
                  <div
                    className={ui.className("announcements-new-337", "wh")}
                    data-native-key="announcements-new-337"
                  >
                    <svg
                      width={"14"}
                      height={"14"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#fff"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="announcements-new-338"
                    >
                      <path
                        d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                        data-native-key="announcements-new-339"
                      ></path>
                      <path
                        d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                        data-native-key="announcements-new-340"
                      ></path>
                    </svg>
                    {ui.text("announcements-new-341", "Clear Energy · Business account")}
                  </div>
                  <div
                    className={ui.className("announcements-new-342", "wab")}
                    data-native-key="announcements-new-342"
                  >
                    <b data-native-key="announcements-new-343">
                      {ui.text("announcements-new-344", "Your announcement title")}
                    </b>
                    <br data-native-key="announcements-new-345" />
                    {ui.text("announcements-new-346", "Your message will appear here.")}
                    <div
                      className={ui.className("announcements-new-347", "wt")}
                      data-native-key="announcements-new-347"
                    >
                      {ui.text("announcements-new-348", "9:41 am")}
                    </div>
                  </div>
                  <div
                    className={ui.className("announcements-new-349", "tpl")}
                    data-native-key="announcements-new-349"
                  >
                    {ui.text(
                      "announcements-new-350",
                      "Sent with the approved “announcement” template · 1 person not opted in will get app + email only",
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
        {ui.text("announcements-new-351", "\n")}
      </div>
      {ui.text("announcements-new-352", "\n")}
      <div
        className={ui.className("announcements-new-353", "toast")}
        id={"toast"}
        data-native-key="announcements-new-353"
      ></div>
      {ui.text("announcements-new-354", "\n\n\n\n")}
    </div>
  );
}

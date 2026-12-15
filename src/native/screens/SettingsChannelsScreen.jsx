// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SettingsChannelsScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("settings-channels-166", "wrap")}
          id={"view"}
          data-native-key="settings-channels-166"
        >
          <div
            className={ui.className("settings-channels-167", "hd")}
            data-native-key="settings-channels-167"
          >
            <div data-native-key="settings-channels-168">
              <h1 data-native-key="settings-channels-169">
                {ui.heading("settings-channels-170", "Set")}
                <em data-native-key="settings-channels-171">{ui.text("settings-channels-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("settings-channels-173", "sub")}
                data-native-key="settings-channels-173"
              >
                {ui.text(
                  "settings-channels-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav
            className={ui.className("settings-channels-175", "snav")}
            data-native-key="settings-channels-175"
          >
            <a
              data-st={"general"}
              data-native-key="settings-channels-176"
              onClick={(event) => ui.activate("settings-channels-176", event)}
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
                data-native-key="settings-channels-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-channels-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-channels-179"
                ></path>
              </svg>
              {ui.text("settings-channels-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="settings-channels-181"
              onClick={(event) => ui.activate("settings-channels-181", event)}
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
                data-native-key="settings-channels-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-channels-183"
                ></path>
              </svg>
              {ui.text("settings-channels-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              data-native-key="settings-channels-185"
              onClick={(event) => ui.activate("settings-channels-185", event)}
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
                data-native-key="settings-channels-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-channels-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-channels-188"></path>
              </svg>
              {ui.text("settings-channels-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-channels-190"
              onClick={(event) => ui.activate("settings-channels-190", event)}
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
                data-native-key="settings-channels-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-channels-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-channels-193"></path>
              </svg>
              {ui.text("settings-channels-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-channels-195"
              onClick={(event) => ui.activate("settings-channels-195", event)}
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
                data-native-key="settings-channels-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-channels-197"
                ></path>
              </svg>
              {ui.text("settings-channels-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              className={ui.className("settings-channels-199", "on")}
              data-native-key="settings-channels-199"
              onClick={(event) => ui.activate("settings-channels-199", event)}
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
                data-native-key="settings-channels-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-channels-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-channels-202"
                ></path>
              </svg>
              {ui.text("settings-channels-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              data-native-key="settings-channels-204"
              onClick={(event) => ui.activate("settings-channels-204", event)}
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
                data-native-key="settings-channels-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-channels-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-channels-207"
                ></path>
              </svg>
              {ui.text("settings-channels-208", "Offices")}
            </a>
          </nav>
          <div
            data-v4set={"channels"}
            data-native-key="settings-channels-209"
            onClick={(event) => ui.activate("settings-channels-209", event)}
          >
            <div
              className={ui.className("settings-channels-210", "v4cols")}
              data-native-key="settings-channels-210"
            >
              <div
                className={ui.className("settings-channels-211", "panel v4p")}
                data-native-key="settings-channels-211"
              >
                <h3
                  data-native-key="settings-channels-212"
                  onClick={(event) => ui.fold("settings-channels-212", event)}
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
                    data-native-key="settings-channels-213"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"14"}
                      rx={"2"}
                      data-native-key="settings-channels-214"
                    ></rect>
                    <path d={"m3 7 9 6 9-6"} data-native-key="settings-channels-215"></path>
                  </svg>
                  {ui.text("settings-channels-216", " Email")}
                </h3>
                <div
                  className={ui.className("settings-channels-217", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-channels-217"
                >
                  {ui.text(
                    "settings-channels-218",
                    "Grid’s emails — reminders, leave decisions, announcements and the digest.",
                  )}
                </div>
                <div
                  className={ui.className("settings-channels-219", "v4chips")}
                  data-native-key="settings-channels-219"
                >
                  <span
                    className={ui.className("settings-channels-220", "v4st ok")}
                    data-native-key="settings-channels-220"
                  >
                    {ui.text("settings-channels-221", "Connected")}
                  </span>
                  <span
                    className={ui.className("settings-channels-222", "v4st ok")}
                    data-native-key="settings-channels-222"
                  >
                    {ui.text("settings-channels-223", "SPF verified")}
                  </span>
                  <span
                    className={ui.className("settings-channels-224", "v4st ok")}
                    data-native-key="settings-channels-224"
                  >
                    {ui.text("settings-channels-225", "DKIM verified")}
                  </span>
                </div>
                <div
                  className={ui.className("settings-channels-226", "v4grid")}
                  data-native-key="settings-channels-226"
                >
                  <div
                    className={ui.className("settings-channels-227", "fl")}
                    data-native-key="settings-channels-227"
                  >
                    <label data-native-key="settings-channels-228">
                      {ui.text("settings-channels-229", "Sender name")}
                    </label>
                    <input
                      className={ui.className("settings-channels-230", "inp")}
                      data-k={"channels.from"}
                      data-native-key="settings-channels-230"
                      value={ui.value("settings-channels-230", "Clear Energy Grid")}
                      onChange={(event) => ui.change("settings-channels-230", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-channels-231", "fl")}
                    data-native-key="settings-channels-231"
                  >
                    <label data-native-key="settings-channels-232">
                      {ui.text("settings-channels-233", "Send from")}
                    </label>
                    <input
                      className={ui.className("settings-channels-234", "inp")}
                      data-k={"channels.addr"}
                      data-native-key="settings-channels-234"
                      value={ui.value("settings-channels-234", "grid@clearenergy.ai")}
                      onChange={(event) => ui.change("settings-channels-234", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-channels-235", "fl")}
                    data-native-key="settings-channels-235"
                  >
                    <label data-native-key="settings-channels-236">
                      {ui.text("settings-channels-237", "Replies go to")}
                    </label>
                    <input
                      className={ui.className("settings-channels-238", "inp")}
                      data-k={"channels.reply"}
                      data-native-key="settings-channels-238"
                      value={ui.value("settings-channels-238", "support@clearenergy.ai")}
                      onChange={(event) => ui.change("settings-channels-238", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-channels-239", "fl")}
                    data-native-key="settings-channels-239"
                  >
                    <label data-native-key="settings-channels-240">
                      {ui.text("settings-channels-241", "Footer line")}
                    </label>
                    <input
                      className={ui.className("settings-channels-242", "inp")}
                      data-k={"channels.foot"}
                      data-native-key="settings-channels-242"
                      value={ui.value("settings-channels-242", "Clear Energy · LB Nagar, Hyderabad")}
                      onChange={(event) => ui.change("settings-channels-242", event.target.value, event)}
                    />
                  </div>
                </div>
                <button
                  className={ui.className("settings-channels-243", "btn sm")}
                  data-v4test={"email"}
                  style={{ marginTop: "10px" }}
                  type={"button"}
                  data-native-key="settings-channels-243"
                  onClick={(event) => ui.activate("settings-channels-243", event)}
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
                    data-native-key="settings-channels-244"
                  >
                    <path
                      d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                      data-native-key="settings-channels-245"
                    ></path>
                  </svg>
                  {ui.text("settings-channels-246", "Send a test email to me")}
                </button>
              </div>
              <div
                className={ui.className("settings-channels-247", "panel v4p")}
                data-native-key="settings-channels-247"
              >
                <h3
                  data-native-key="settings-channels-248"
                  onClick={(event) => ui.fold("settings-channels-248", event)}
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
                    data-native-key="settings-channels-249"
                  >
                    <path
                      d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                      data-native-key="settings-channels-250"
                    ></path>
                    <path
                      d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                      data-native-key="settings-channels-251"
                    ></path>
                  </svg>
                  {ui.text("settings-channels-252", " WhatsApp Business")}
                </h3>
                <div
                  className={ui.className("settings-channels-253", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-channels-253"
                >
                  {ui.text(
                    "settings-channels-254",
                    "The business number people see when Grid messages them.",
                  )}
                </div>
                <div
                  className={ui.className("settings-channels-255", "v4chips")}
                  data-native-key="settings-channels-255"
                >
                  <span
                    className={ui.className("settings-channels-256", "v4st ok")}
                    data-native-key="settings-channels-256"
                  >
                    {ui.text("settings-channels-257", "Connected")}
                  </span>
                  <span
                    className={ui.className("settings-channels-258", "v4st ok")}
                    data-native-key="settings-channels-258"
                  >
                    {ui.text("settings-channels-259", "Quality: High")}
                  </span>
                  <span
                    className={ui.className("settings-channels-260", "v4st")}
                    data-native-key="settings-channels-260"
                  >
                    {ui.text("settings-channels-261", "1,000 conversations / day")}
                  </span>
                </div>
                <dl
                  className={ui.className("settings-channels-262", "kv")}
                  style={{ margin: "4px 0 8px" }}
                  data-native-key="settings-channels-262"
                >
                  <dt data-native-key="settings-channels-263">
                    {ui.text("settings-channels-264", "Number")}
                  </dt>
                  <dd data-native-key="settings-channels-265">
                    {ui.text("settings-channels-266", "+91 ••••• •4321 · sample")}
                  </dd>
                  <dt data-native-key="settings-channels-267">
                    {ui.text("settings-channels-268", "Display name")}
                  </dt>
                  <dd data-native-key="settings-channels-269">
                    {ui.text("settings-channels-270", "Clear Energy")}
                  </dd>
                  <dt data-native-key="settings-channels-271">
                    {ui.text("settings-channels-272", "Opted out")}
                  </dt>
                  <dd data-native-key="settings-channels-273">
                    {ui.text("settings-channels-274", "1 person · Ravi Kumar — still gets the app and email")}
                  </dd>
                </dl>
                <div
                  className={ui.className("settings-channels-275", "v4tg")}
                  data-native-key="settings-channels-275"
                >
                  <div data-native-key="settings-channels-276">
                    <b data-native-key="settings-channels-277">
                      {ui.text("settings-channels-278", "Send WhatsApp messages")}
                    </b>
                    <small data-native-key="settings-channels-279">
                      {ui.text("settings-channels-280", "Off pauses every WhatsApp message from Grid")}
                    </small>
                  </div>
                  <button
                    type={"button"}
                    className={ui.className("settings-channels-281", "v4sw on")}
                    data-k={"channels.wa"}
                    data-sw={"1"}
                    role={"switch"}
                    aria-checked={"true"}
                    aria-label={"Send WhatsApp messages"}
                    data-native-key="settings-channels-281"
                    onClick={(event) => ui.activate("settings-channels-281", event)}
                  ></button>
                </div>
                <div
                  className={ui.className("settings-channels-282", "fl")}
                  data-native-key="settings-channels-282"
                >
                  <label data-native-key="settings-channels-283">
                    {ui.text("settings-channels-284", "Send WhatsApp between")}
                  </label>
                  <select
                    className={ui.className("settings-channels-285", "sel")}
                    data-k={"channels.wahrs"}
                    data-native-key="settings-channels-285"
                    value={ui.value("settings-channels-285", "08:00 am – 09:00 pm")}
                    onChange={(event) => ui.change("settings-channels-285", event.target.value, event)}
                  >
                    <option data-native-key="settings-channels-286">
                      {ui.text("settings-channels-287", "08:00 am – 09:00 pm")}
                    </option>
                    <option data-native-key="settings-channels-288">
                      {ui.text("settings-channels-289", "09:00 am – 07:00 pm")}
                    </option>
                    <option data-native-key="settings-channels-290">
                      {ui.text("settings-channels-291", "Any time")}
                    </option>
                  </select>
                </div>
                <button
                  className={ui.className("settings-channels-292", "btn sm")}
                  data-v4test={"wa"}
                  style={{ marginTop: "10px" }}
                  type={"button"}
                  data-native-key="settings-channels-292"
                  onClick={(event) => ui.activate("settings-channels-292", event)}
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
                    data-native-key="settings-channels-293"
                  >
                    <path
                      d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                      data-native-key="settings-channels-294"
                    ></path>
                  </svg>
                  {ui.text("settings-channels-295", "Send a test WhatsApp to me")}
                </button>
              </div>
            </div>
            <div
              className={ui.className("settings-channels-296", "panel v4p")}
              data-native-key="settings-channels-296"
            >
              <h3
                data-native-key="settings-channels-297"
                onClick={(event) => ui.fold("settings-channels-297", event)}
              >
                {ui.text("settings-channels-298", "WhatsApp templates")}
              </h3>
              <div
                className={ui.className("settings-channels-299", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-channels-299"
              >
                {ui.text(
                  "settings-channels-300",
                  "WhatsApp only allows pre-approved messages for business-started chats. New templates take up to a day to be reviewed.",
                )}
              </div>
              <div
                className={ui.className("settings-channels-301", "tw")}
                data-native-key="settings-channels-301"
              >
                <table
                  className={ui.className("settings-channels-302", "at")}
                  data-native-key="settings-channels-302"
                >
                  <tbody data-native-key="settings-channels-303">
                    {ui.rows(
                      "settings-channels-303",
                      <>
                        <tr
                          data-native-key="settings-channels-304"
                          onClick={(event) => ui.activate("settings-channels-304", event)}
                        >
                          <th
                            data-native-key="settings-channels-305"
                            onClick={(event) => ui.activate("settings-channels-305", event)}
                          >
                            {ui.text("settings-channels-306", "Template")}
                          </th>
                          <th
                            data-native-key="settings-channels-307"
                            onClick={(event) => ui.activate("settings-channels-307", event)}
                          >
                            {ui.text("settings-channels-308", "Category")}
                          </th>
                          <th
                            data-native-key="settings-channels-309"
                            onClick={(event) => ui.activate("settings-channels-309", event)}
                          >
                            {ui.text("settings-channels-310", "Languages")}
                          </th>
                          <th
                            data-native-key="settings-channels-311"
                            onClick={(event) => ui.activate("settings-channels-311", event)}
                          >
                            {ui.text("settings-channels-312", "Used for")}
                          </th>
                          <th
                            data-native-key="settings-channels-313"
                            onClick={(event) => ui.activate("settings-channels-313", event)}
                          >
                            {ui.text("settings-channels-314", "Status")}
                          </th>
                        </tr>
                        {ui.visible("settings-channels-315") && (
                          <tr
                            data-native-key="settings-channels-315"
                            onClick={(event) => ui.activate("settings-channels-315", event)}
                          >
                            <td data-native-key="settings-channels-316">
                              <b
                                className={ui.className("settings-channels-317", "mono")}
                                data-native-key="settings-channels-317"
                              >
                                {ui.text("settings-channels-318", "task_reminder")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-319">
                              {ui.text("settings-channels-320", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-321">
                              {ui.text("settings-channels-322", "English")}
                            </td>
                            <td data-native-key="settings-channels-323">
                              {ui.text("settings-channels-324", "Task reminders")}
                            </td>
                            <td data-native-key="settings-channels-325">
                              <span
                                className={ui.className("settings-channels-326", "v4st ok")}
                                data-native-key="settings-channels-326"
                              >
                                {ui.text("settings-channels-327", "Approved")}
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("settings-channels-328") && (
                          <tr
                            data-native-key="settings-channels-328"
                            onClick={(event) => ui.activate("settings-channels-328", event)}
                          >
                            <td data-native-key="settings-channels-329">
                              <b
                                className={ui.className("settings-channels-330", "mono")}
                                data-native-key="settings-channels-330"
                              >
                                {ui.text("settings-channels-331", "lead_followup")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-332">
                              {ui.text("settings-channels-333", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-334">
                              {ui.text("settings-channels-335", "English")}
                            </td>
                            <td data-native-key="settings-channels-336">
                              {ui.text("settings-channels-337", "Lead follow-ups")}
                            </td>
                            <td data-native-key="settings-channels-338">
                              <span
                                className={ui.className("settings-channels-339", "v4st ok")}
                                data-native-key="settings-channels-339"
                              >
                                {ui.text("settings-channels-340", "Approved")}
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("settings-channels-341") && (
                          <tr
                            data-native-key="settings-channels-341"
                            onClick={(event) => ui.activate("settings-channels-341", event)}
                          >
                            <td data-native-key="settings-channels-342">
                              <b
                                className={ui.className("settings-channels-343", "mono")}
                                data-native-key="settings-channels-343"
                              >
                                {ui.text("settings-channels-344", "leave_decision")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-345">
                              {ui.text("settings-channels-346", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-347">
                              {ui.text("settings-channels-348", "English")}
                            </td>
                            <td data-native-key="settings-channels-349">
                              {ui.text("settings-channels-350", "Leave decisions")}
                            </td>
                            <td data-native-key="settings-channels-351">
                              <span
                                className={ui.className("settings-channels-352", "v4st ok")}
                                data-native-key="settings-channels-352"
                              >
                                {ui.text("settings-channels-353", "Approved")}
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("settings-channels-354") && (
                          <tr
                            data-native-key="settings-channels-354"
                            onClick={(event) => ui.activate("settings-channels-354", event)}
                          >
                            <td data-native-key="settings-channels-355">
                              <b
                                className={ui.className("settings-channels-356", "mono")}
                                data-native-key="settings-channels-356"
                              >
                                {ui.text("settings-channels-357", "announcement")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-358">
                              {ui.text("settings-channels-359", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-360">
                              {ui.text("settings-channels-361", "English, Telugu")}
                            </td>
                            <td data-native-key="settings-channels-362">
                              {ui.text("settings-channels-363", "Announcements")}
                            </td>
                            <td data-native-key="settings-channels-364">
                              <span
                                className={ui.className("settings-channels-365", "v4st ok")}
                                data-native-key="settings-channels-365"
                              >
                                {ui.text("settings-channels-366", "Approved")}
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("settings-channels-367") && (
                          <tr
                            data-native-key="settings-channels-367"
                            onClick={(event) => ui.activate("settings-channels-367", event)}
                          >
                            <td data-native-key="settings-channels-368">
                              <b
                                className={ui.className("settings-channels-369", "mono")}
                                data-native-key="settings-channels-369"
                              >
                                {ui.text("settings-channels-370", "late_checkin")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-371">
                              {ui.text("settings-channels-372", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-373">
                              {ui.text("settings-channels-374", "English")}
                            </td>
                            <td data-native-key="settings-channels-375">
                              {ui.text("settings-channels-376", "Late check-in alerts")}
                            </td>
                            <td data-native-key="settings-channels-377">
                              <span
                                className={ui.className("settings-channels-378", "v4st pend")}
                                data-native-key="settings-channels-378"
                              >
                                {ui.text("settings-channels-379", "Pending review")}
                              </span>
                            </td>
                          </tr>
                        )}
                      </>,
                    )}
                  </tbody>
                </table>
              </div>
              <button
                className={ui.className("settings-channels-380", "btn sm")}
                id={"v4tnew"}
                style={{ marginTop: "10px" }}
                type={"button"}
                data-native-key="settings-channels-380"
                onClick={(event) => ui.activate("settings-channels-380", event)}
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
                  data-native-key="settings-channels-381"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="settings-channels-382"></path>
                </svg>
                {ui.text("settings-channels-383", "New template")}
              </button>
            </div>
            <div
              className={ui.className("settings-channels-384", "panel v4p")}
              data-native-key="settings-channels-384"
            >
              <h3
                data-native-key="settings-channels-385"
                onClick={(event) => ui.fold("settings-channels-385", event)}
              >
                {ui.text("settings-channels-386", "Change history")}
              </h3>
              <div
                className={ui.className("settings-channels-387", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-channels-387"
              >
                {ui.text("settings-channels-388", "Every change here is also written to System Activity.")}
              </div>
              <div
                className={ui.className("settings-channels-389", "hist")}
                data-native-key="settings-channels-389"
              >
                <div
                  className={ui.className("settings-channels-390", "hi")}
                  data-native-key="settings-channels-390"
                >
                  <span
                    className={ui.className("settings-channels-391", "bi")}
                    style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                    data-native-key="settings-channels-391"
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
                      data-native-key="settings-channels-392"
                    >
                      <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-channels-393"></path>
                    </svg>
                  </span>
                  <div data-native-key="settings-channels-394">
                    <b data-native-key="settings-channels-395">
                      {ui.text("settings-channels-396", "Naveen Kumar S")}
                    </b>
                    {ui.text(
                      "settings-channels-397",
                      " · WhatsApp template announcement: approved (English, Telugu)",
                    )}
                    <small data-native-key="settings-channels-398">
                      {ui.text("settings-channels-399", "02 Nov 2026, 04:22 pm")}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-channels-400", "v4bar")}
            id={"v4bar"}
            data-native-key="settings-channels-400"
          >
            <span data-native-key="settings-channels-401">
              {ui.text("settings-channels-402", "All changes saved")}
            </span>
            <span
              className={ui.className("settings-channels-403", "err")}
              id={"v4err"}
              data-native-key="settings-channels-403"
            ></span>
            <span style={{ flex: "1" }} data-native-key="settings-channels-404"></span>
            <button
              className={ui.className("settings-channels-405", "btn sm")}
              id={"v4disc"}
              disabled={ui.disabled("settings-channels-405", true)}
              type={"button"}
              data-native-key="settings-channels-405"
              onClick={(event) => ui.activate("settings-channels-405", event)}
            >
              {ui.text("settings-channels-406", "Discard")}
            </button>
            <button
              className={ui.className("settings-channels-407", "btn pri sm")}
              id={"v4save"}
              disabled={ui.disabled("settings-channels-407", true)}
              type={"button"}
              data-native-key="settings-channels-407"
              onClick={(event) => ui.activate("settings-channels-407", event)}
            >
              {ui.text("settings-channels-408", "Save changes")}
            </button>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="settings-channels">
      <aside className={ui.className("settings-channels-1", "side")} data-native-key="settings-channels-1">
        {ui.text("settings-channels-2", "\n  ")}
        <div className={ui.className("settings-channels-3", "brand")} data-native-key="settings-channels-3">
          <img
            className={ui.className("settings-channels-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="settings-channels-4"
          />
        </div>
        {ui.text("settings-channels-5", "\n  ")}
        <nav
          className={ui.className("settings-channels-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="settings-channels-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="settings-channels-7"
            onClick={(event) => ui.activate("settings-channels-7", event)}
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
              data-native-key="settings-channels-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="settings-channels-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="settings-channels-10"></path>
            </svg>
            {ui.text("settings-channels-11", "Today")}
            <span
              className={ui.className("settings-channels-12", "nw")}
              data-native-key="settings-channels-12"
            >
              {ui.text("settings-channels-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="settings-channels-14"
            onClick={(event) => ui.activate("settings-channels-14", event)}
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
              data-native-key="settings-channels-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="settings-channels-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="settings-channels-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="settings-channels-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="settings-channels-19"></rect>
            </svg>
            {ui.text("settings-channels-20", "Dashboard")}
            <span
              className={ui.className("settings-channels-21", "nw")}
              data-native-key="settings-channels-21"
            >
              {ui.text("settings-channels-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="settings-channels-23"
            onClick={(event) => ui.activate("settings-channels-23", event)}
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
              data-native-key="settings-channels-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="settings-channels-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="settings-channels-26"></path>
            </svg>
            {ui.text("settings-channels-27", "Tasks")}
            <span
              className={ui.className("settings-channels-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="settings-channels-28"
              onClick={(event) => ui.activate("settings-channels-28", event)}
            >
              {ui.text("settings-channels-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="settings-channels-30"
            onClick={(event) => ui.activate("settings-channels-30", event)}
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
              data-native-key="settings-channels-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="settings-channels-32"></path>
            </svg>
            {ui.text("settings-channels-33", "Leads")}
            <span
              className={ui.className("settings-channels-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="settings-channels-34"
              onClick={(event) => ui.activate("settings-channels-34", event)}
            >
              {ui.text("settings-channels-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="settings-channels-36"
            onClick={(event) => ui.activate("settings-channels-36", event)}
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
              data-native-key="settings-channels-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="settings-channels-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="settings-channels-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="settings-channels-40"></circle>
            </svg>
            {ui.text("settings-channels-41", "Vendors")}
            <span
              className={ui.className("settings-channels-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="settings-channels-42"
              onClick={(event) => ui.activate("settings-channels-42", event)}
            >
              {ui.text("settings-channels-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="settings-channels-44"
            onClick={(event) => ui.activate("settings-channels-44", event)}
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
              data-native-key="settings-channels-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="settings-channels-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="settings-channels-47"></path>
            </svg>
            {ui.text("settings-channels-48", "Inventory")}
            <span
              className={ui.className("settings-channels-49", "nw")}
              data-native-key="settings-channels-49"
            >
              {ui.text("settings-channels-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="settings-channels-51"
            onClick={(event) => ui.activate("settings-channels-51", event)}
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
              data-native-key="settings-channels-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="settings-channels-53"></circle>
              <path
                d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                data-native-key="settings-channels-54"
              ></path>
            </svg>
            {ui.text("settings-channels-55", "People")}
            <span
              className={ui.className("settings-channels-56", "nw")}
              data-native-key="settings-channels-56"
            >
              {ui.text("settings-channels-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="settings-channels-58"
            onClick={(event) => ui.activate("settings-channels-58", event)}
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
              data-native-key="settings-channels-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="settings-channels-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="settings-channels-61"></path>
            </svg>
            {ui.text("settings-channels-62", "Leave")}
            <span
              className={ui.className("settings-channels-63", "nw")}
              data-native-key="settings-channels-63"
            >
              {ui.text("settings-channels-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="settings-channels-65"
            onClick={(event) => ui.activate("settings-channels-65", event)}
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
              data-native-key="settings-channels-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="settings-channels-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="settings-channels-68"
              ></path>
            </svg>
            {ui.text("settings-channels-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="settings-channels-70"
            onClick={(event) => ui.activate("settings-channels-70", event)}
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
              data-native-key="settings-channels-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="settings-channels-72"
              ></path>
            </svg>
            {ui.text("settings-channels-73", "Announcements")}
            <span
              className={ui.className("settings-channels-74", "nw")}
              data-native-key="settings-channels-74"
            >
              {ui.text("settings-channels-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="settings-channels-76"
            onClick={(event) => ui.activate("settings-channels-76", event)}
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
              data-native-key="settings-channels-77"
            >
              <path d={"M3 3v18h18"} data-native-key="settings-channels-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="settings-channels-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="settings-channels-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="settings-channels-81"></rect>
            </svg>
            {ui.text("settings-channels-82", "Reports")}
          </a>
          <h6 data-native-key="settings-channels-83">{ui.text("settings-channels-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="settings-channels-85"
            onClick={(event) => ui.activate("settings-channels-85", event)}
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
              data-native-key="settings-channels-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="settings-channels-87"
              ></path>
            </svg>
            {ui.text("settings-channels-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="settings-channels-89"
            onClick={(event) => ui.activate("settings-channels-89", event)}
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
              data-native-key="settings-channels-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="settings-channels-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="settings-channels-92"
              ></path>
            </svg>
            {ui.text("settings-channels-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="settings-channels-94"
            onClick={(event) => ui.activate("settings-channels-94", event)}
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
              data-native-key="settings-channels-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="settings-channels-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="settings-channels-97"></path>
            </svg>
            {ui.text("settings-channels-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="settings-channels-99"
            onClick={(event) => ui.activate("settings-channels-99", event)}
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
              data-native-key="settings-channels-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="settings-channels-101"
              ></path>
            </svg>
            {ui.text("settings-channels-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="settings-channels-103"
            onClick={(event) => ui.activate("settings-channels-103", event)}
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
              data-native-key="settings-channels-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="settings-channels-105"></path>
            </svg>
            {ui.text("settings-channels-106", "System activity")}
            <span
              className={ui.className("settings-channels-107", "nw")}
              data-native-key="settings-channels-107"
            >
              {ui.text("settings-channels-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="settings-channels-109"
            onClick={(event) => ui.activate("settings-channels-109", event)}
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
              data-native-key="settings-channels-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="settings-channels-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="settings-channels-112"></path>
            </svg>
            {ui.text("settings-channels-113", "Reporting timings")}
            <span
              className={ui.className("settings-channels-114", "nw")}
              data-native-key="settings-channels-114"
            >
              {ui.text("settings-channels-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            className={ui.className("settings-channels-116", "on")}
            aria-current={"page"}
            title={"Opens the Settings tab"}
            data-native-key="settings-channels-116"
            onClick={(event) => ui.activate("settings-channels-116", event)}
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
              data-native-key="settings-channels-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-channels-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="settings-channels-119"
              ></path>
            </svg>
            {ui.text("settings-channels-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="settings-channels-121"
            onClick={(event) => ui.activate("settings-channels-121", event)}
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
              data-native-key="settings-channels-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="settings-channels-123"
              ></path>
            </svg>
            {ui.text("settings-channels-124", "Trash")}
            <span
              className={ui.className("settings-channels-125", "nw")}
              data-native-key="settings-channels-125"
            >
              {ui.text("settings-channels-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("settings-channels-127", "\n  ")}
        <div
          className={ui.className("settings-channels-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="settings-channels-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("settings-channels-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="settings-channels-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="settings-channels-131">
            <div
              className={ui.className("settings-channels-132", "ws-name")}
              data-native-key="settings-channels-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("settings-channels-134", "ws-meta")}
              data-native-key="settings-channels-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("settings-channels-136", "\n")}
      </aside>
      {ui.text("settings-channels-137", "\n")}
      <div className={ui.className("settings-channels-138", "main")} data-native-key="settings-channels-138">
        {ui.text("settings-channels-139", "\n  ")}
        <header
          className={ui.className("settings-channels-140", "top")}
          data-native-key="settings-channels-140"
        >
          {ui.text("settings-channels-141", "\n    ")}
          <div
            className={ui.className("settings-channels-142", "crumb")}
            id={"crumb"}
            data-native-key="settings-channels-142"
          >
            {ui.text("settings-channels-143", "Workspace › ")}
            <b data-native-key="settings-channels-144">{ui.text("settings-channels-145", "Settings")}</b>
          </div>
          {ui.text("settings-channels-146", "\n    ")}
          <div
            className={ui.className("settings-channels-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="settings-channels-147"
            onClick={(event) => ui.activate("settings-channels-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="settings-channels-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="settings-channels-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="settings-channels-150"></path>
            </svg>
            {ui.text("settings-channels-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("settings-channels-152", "\n    ")}
          {ui.text("settings-channels-153", "\n    ")}
          <div
            className={ui.className("settings-channels-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="settings-channels-154"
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
              data-native-key="settings-channels-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="settings-channels-156"
              ></path>
            </svg>
            <span
              className={ui.className("settings-channels-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="settings-channels-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="settings-channels-159">
              <b data-native-key="settings-channels-160">{ui.identity("name")}</b>
              <small data-native-key="settings-channels-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("settings-channels-164", "\n  ")}
        </header>
        {ui.text("settings-channels-165", "\n  ")}
        <div
          className={ui.className("settings-channels-166", "wrap")}
          id={"view"}
          data-native-key="settings-channels-166"
        >
          <div
            className={ui.className("settings-channels-167", "hd")}
            data-native-key="settings-channels-167"
          >
            <div data-native-key="settings-channels-168">
              <h1 data-native-key="settings-channels-169">
                {ui.heading("settings-channels-170", "Set")}
                <em data-native-key="settings-channels-171">{ui.text("settings-channels-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("settings-channels-173", "sub")}
                data-native-key="settings-channels-173"
              >
                {ui.text(
                  "settings-channels-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav
            className={ui.className("settings-channels-175", "snav")}
            data-native-key="settings-channels-175"
          >
            <a
              data-st={"general"}
              data-native-key="settings-channels-176"
              onClick={(event) => ui.activate("settings-channels-176", event)}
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
                data-native-key="settings-channels-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-channels-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-channels-179"
                ></path>
              </svg>
              {ui.text("settings-channels-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="settings-channels-181"
              onClick={(event) => ui.activate("settings-channels-181", event)}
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
                data-native-key="settings-channels-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-channels-183"
                ></path>
              </svg>
              {ui.text("settings-channels-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              data-native-key="settings-channels-185"
              onClick={(event) => ui.activate("settings-channels-185", event)}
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
                data-native-key="settings-channels-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-channels-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-channels-188"></path>
              </svg>
              {ui.text("settings-channels-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-channels-190"
              onClick={(event) => ui.activate("settings-channels-190", event)}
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
                data-native-key="settings-channels-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-channels-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-channels-193"></path>
              </svg>
              {ui.text("settings-channels-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-channels-195"
              onClick={(event) => ui.activate("settings-channels-195", event)}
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
                data-native-key="settings-channels-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-channels-197"
                ></path>
              </svg>
              {ui.text("settings-channels-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              className={ui.className("settings-channels-199", "on")}
              data-native-key="settings-channels-199"
              onClick={(event) => ui.activate("settings-channels-199", event)}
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
                data-native-key="settings-channels-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-channels-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-channels-202"
                ></path>
              </svg>
              {ui.text("settings-channels-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              data-native-key="settings-channels-204"
              onClick={(event) => ui.activate("settings-channels-204", event)}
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
                data-native-key="settings-channels-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-channels-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-channels-207"
                ></path>
              </svg>
              {ui.text("settings-channels-208", "Offices")}
            </a>
          </nav>
          <div
            data-v4set={"channels"}
            data-native-key="settings-channels-209"
            onClick={(event) => ui.activate("settings-channels-209", event)}
          >
            <div
              className={ui.className("settings-channels-210", "v4cols")}
              data-native-key="settings-channels-210"
            >
              <div
                className={ui.className("settings-channels-211", "panel v4p")}
                data-native-key="settings-channels-211"
              >
                <h3
                  data-native-key="settings-channels-212"
                  onClick={(event) => ui.fold("settings-channels-212", event)}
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
                    data-native-key="settings-channels-213"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"14"}
                      rx={"2"}
                      data-native-key="settings-channels-214"
                    ></rect>
                    <path d={"m3 7 9 6 9-6"} data-native-key="settings-channels-215"></path>
                  </svg>
                  {ui.text("settings-channels-216", " Email")}
                </h3>
                <div
                  className={ui.className("settings-channels-217", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-channels-217"
                >
                  {ui.text(
                    "settings-channels-218",
                    "Grid’s emails — reminders, leave decisions, announcements and the digest.",
                  )}
                </div>
                <div
                  className={ui.className("settings-channels-219", "v4chips")}
                  data-native-key="settings-channels-219"
                >
                  <span
                    className={ui.className("settings-channels-220", "v4st ok")}
                    data-native-key="settings-channels-220"
                  >
                    {ui.text("settings-channels-221", "Connected")}
                  </span>
                  <span
                    className={ui.className("settings-channels-222", "v4st ok")}
                    data-native-key="settings-channels-222"
                  >
                    {ui.text("settings-channels-223", "SPF verified")}
                  </span>
                  <span
                    className={ui.className("settings-channels-224", "v4st ok")}
                    data-native-key="settings-channels-224"
                  >
                    {ui.text("settings-channels-225", "DKIM verified")}
                  </span>
                </div>
                <div
                  className={ui.className("settings-channels-226", "v4grid")}
                  data-native-key="settings-channels-226"
                >
                  <div
                    className={ui.className("settings-channels-227", "fl")}
                    data-native-key="settings-channels-227"
                  >
                    <label data-native-key="settings-channels-228">
                      {ui.text("settings-channels-229", "Sender name")}
                    </label>
                    <input
                      className={ui.className("settings-channels-230", "inp")}
                      data-k={"channels.from"}
                      data-native-key="settings-channels-230"
                      value={ui.value("settings-channels-230", "Clear Energy Grid")}
                      onChange={(event) => ui.change("settings-channels-230", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-channels-231", "fl")}
                    data-native-key="settings-channels-231"
                  >
                    <label data-native-key="settings-channels-232">
                      {ui.text("settings-channels-233", "Send from")}
                    </label>
                    <input
                      className={ui.className("settings-channels-234", "inp")}
                      data-k={"channels.addr"}
                      data-native-key="settings-channels-234"
                      value={ui.value("settings-channels-234", "grid@clearenergy.ai")}
                      onChange={(event) => ui.change("settings-channels-234", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-channels-235", "fl")}
                    data-native-key="settings-channels-235"
                  >
                    <label data-native-key="settings-channels-236">
                      {ui.text("settings-channels-237", "Replies go to")}
                    </label>
                    <input
                      className={ui.className("settings-channels-238", "inp")}
                      data-k={"channels.reply"}
                      data-native-key="settings-channels-238"
                      value={ui.value("settings-channels-238", "support@clearenergy.ai")}
                      onChange={(event) => ui.change("settings-channels-238", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-channels-239", "fl")}
                    data-native-key="settings-channels-239"
                  >
                    <label data-native-key="settings-channels-240">
                      {ui.text("settings-channels-241", "Footer line")}
                    </label>
                    <input
                      className={ui.className("settings-channels-242", "inp")}
                      data-k={"channels.foot"}
                      data-native-key="settings-channels-242"
                      value={ui.value("settings-channels-242", "Clear Energy · LB Nagar, Hyderabad")}
                      onChange={(event) => ui.change("settings-channels-242", event.target.value, event)}
                    />
                  </div>
                </div>
                <button
                  className={ui.className("settings-channels-243", "btn sm")}
                  data-v4test={"email"}
                  style={{ marginTop: "10px" }}
                  type={"button"}
                  data-native-key="settings-channels-243"
                  onClick={(event) => ui.activate("settings-channels-243", event)}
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
                    data-native-key="settings-channels-244"
                  >
                    <path
                      d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                      data-native-key="settings-channels-245"
                    ></path>
                  </svg>
                  {ui.text("settings-channels-246", "Send a test email to me")}
                </button>
              </div>
              <div
                className={ui.className("settings-channels-247", "panel v4p")}
                data-native-key="settings-channels-247"
              >
                <h3
                  data-native-key="settings-channels-248"
                  onClick={(event) => ui.fold("settings-channels-248", event)}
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
                    data-native-key="settings-channels-249"
                  >
                    <path
                      d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"}
                      data-native-key="settings-channels-250"
                    ></path>
                    <path
                      d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                      data-native-key="settings-channels-251"
                    ></path>
                  </svg>
                  {ui.text("settings-channels-252", " WhatsApp Business")}
                </h3>
                <div
                  className={ui.className("settings-channels-253", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-channels-253"
                >
                  {ui.text(
                    "settings-channels-254",
                    "The business number people see when Grid messages them.",
                  )}
                </div>
                <div
                  className={ui.className("settings-channels-255", "v4chips")}
                  data-native-key="settings-channels-255"
                >
                  <span
                    className={ui.className("settings-channels-256", "v4st ok")}
                    data-native-key="settings-channels-256"
                  >
                    {ui.text("settings-channels-257", "Connected")}
                  </span>
                  <span
                    className={ui.className("settings-channels-258", "v4st ok")}
                    data-native-key="settings-channels-258"
                  >
                    {ui.text("settings-channels-259", "Quality: High")}
                  </span>
                  <span
                    className={ui.className("settings-channels-260", "v4st")}
                    data-native-key="settings-channels-260"
                  >
                    {ui.text("settings-channels-261", "1,000 conversations / day")}
                  </span>
                </div>
                <dl
                  className={ui.className("settings-channels-262", "kv")}
                  style={{ margin: "4px 0 8px" }}
                  data-native-key="settings-channels-262"
                >
                  <dt data-native-key="settings-channels-263">
                    {ui.text("settings-channels-264", "Number")}
                  </dt>
                  <dd data-native-key="settings-channels-265">
                    {ui.text("settings-channels-266", "+91 ••••• •4321 · sample")}
                  </dd>
                  <dt data-native-key="settings-channels-267">
                    {ui.text("settings-channels-268", "Display name")}
                  </dt>
                  <dd data-native-key="settings-channels-269">
                    {ui.text("settings-channels-270", "Clear Energy")}
                  </dd>
                  <dt data-native-key="settings-channels-271">
                    {ui.text("settings-channels-272", "Opted out")}
                  </dt>
                  <dd data-native-key="settings-channels-273">
                    {ui.text("settings-channels-274", "1 person · Ravi Kumar — still gets the app and email")}
                  </dd>
                </dl>
                <div
                  className={ui.className("settings-channels-275", "v4tg")}
                  data-native-key="settings-channels-275"
                >
                  <div data-native-key="settings-channels-276">
                    <b data-native-key="settings-channels-277">
                      {ui.text("settings-channels-278", "Send WhatsApp messages")}
                    </b>
                    <small data-native-key="settings-channels-279">
                      {ui.text("settings-channels-280", "Off pauses every WhatsApp message from Grid")}
                    </small>
                  </div>
                  <button
                    type={"button"}
                    className={ui.className("settings-channels-281", "v4sw on")}
                    data-k={"channels.wa"}
                    data-sw={"1"}
                    role={"switch"}
                    aria-checked={"true"}
                    aria-label={"Send WhatsApp messages"}
                    data-native-key="settings-channels-281"
                    onClick={(event) => ui.activate("settings-channels-281", event)}
                  ></button>
                </div>
                <div
                  className={ui.className("settings-channels-282", "fl")}
                  data-native-key="settings-channels-282"
                >
                  <label data-native-key="settings-channels-283">
                    {ui.text("settings-channels-284", "Send WhatsApp between")}
                  </label>
                  <select
                    className={ui.className("settings-channels-285", "sel")}
                    data-k={"channels.wahrs"}
                    data-native-key="settings-channels-285"
                    value={ui.value("settings-channels-285", "08:00 am – 09:00 pm")}
                    onChange={(event) => ui.change("settings-channels-285", event.target.value, event)}
                  >
                    <option data-native-key="settings-channels-286">
                      {ui.text("settings-channels-287", "08:00 am – 09:00 pm")}
                    </option>
                    <option data-native-key="settings-channels-288">
                      {ui.text("settings-channels-289", "09:00 am – 07:00 pm")}
                    </option>
                    <option data-native-key="settings-channels-290">
                      {ui.text("settings-channels-291", "Any time")}
                    </option>
                  </select>
                </div>
                <button
                  className={ui.className("settings-channels-292", "btn sm")}
                  data-v4test={"wa"}
                  style={{ marginTop: "10px" }}
                  type={"button"}
                  data-native-key="settings-channels-292"
                  onClick={(event) => ui.activate("settings-channels-292", event)}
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
                    data-native-key="settings-channels-293"
                  >
                    <path
                      d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"}
                      data-native-key="settings-channels-294"
                    ></path>
                  </svg>
                  {ui.text("settings-channels-295", "Send a test WhatsApp to me")}
                </button>
              </div>
            </div>
            <div
              className={ui.className("settings-channels-296", "panel v4p")}
              data-native-key="settings-channels-296"
            >
              <h3
                data-native-key="settings-channels-297"
                onClick={(event) => ui.fold("settings-channels-297", event)}
              >
                {ui.text("settings-channels-298", "WhatsApp templates")}
              </h3>
              <div
                className={ui.className("settings-channels-299", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-channels-299"
              >
                {ui.text(
                  "settings-channels-300",
                  "WhatsApp only allows pre-approved messages for business-started chats. New templates take up to a day to be reviewed.",
                )}
              </div>
              <div
                className={ui.className("settings-channels-301", "tw")}
                data-native-key="settings-channels-301"
              >
                <table
                  className={ui.className("settings-channels-302", "at")}
                  data-native-key="settings-channels-302"
                >
                  <tbody data-native-key="settings-channels-303">
                    {ui.rows(
                      "settings-channels-303",
                      <>
                        <tr
                          data-native-key="settings-channels-304"
                          onClick={(event) => ui.activate("settings-channels-304", event)}
                        >
                          <th
                            data-native-key="settings-channels-305"
                            onClick={(event) => ui.activate("settings-channels-305", event)}
                          >
                            {ui.text("settings-channels-306", "Template")}
                          </th>
                          <th
                            data-native-key="settings-channels-307"
                            onClick={(event) => ui.activate("settings-channels-307", event)}
                          >
                            {ui.text("settings-channels-308", "Category")}
                          </th>
                          <th
                            data-native-key="settings-channels-309"
                            onClick={(event) => ui.activate("settings-channels-309", event)}
                          >
                            {ui.text("settings-channels-310", "Languages")}
                          </th>
                          <th
                            data-native-key="settings-channels-311"
                            onClick={(event) => ui.activate("settings-channels-311", event)}
                          >
                            {ui.text("settings-channels-312", "Used for")}
                          </th>
                          <th
                            data-native-key="settings-channels-313"
                            onClick={(event) => ui.activate("settings-channels-313", event)}
                          >
                            {ui.text("settings-channels-314", "Status")}
                          </th>
                        </tr>
                        {ui.visible("settings-channels-315") && (
                          <tr
                            data-native-key="settings-channels-315"
                            onClick={(event) => ui.activate("settings-channels-315", event)}
                          >
                            <td data-native-key="settings-channels-316">
                              <b
                                className={ui.className("settings-channels-317", "mono")}
                                data-native-key="settings-channels-317"
                              >
                                {ui.text("settings-channels-318", "task_reminder")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-319">
                              {ui.text("settings-channels-320", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-321">
                              {ui.text("settings-channels-322", "English")}
                            </td>
                            <td data-native-key="settings-channels-323">
                              {ui.text("settings-channels-324", "Task reminders")}
                            </td>
                            <td data-native-key="settings-channels-325">
                              <span
                                className={ui.className("settings-channels-326", "v4st ok")}
                                data-native-key="settings-channels-326"
                              >
                                {ui.text("settings-channels-327", "Approved")}
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("settings-channels-328") && (
                          <tr
                            data-native-key="settings-channels-328"
                            onClick={(event) => ui.activate("settings-channels-328", event)}
                          >
                            <td data-native-key="settings-channels-329">
                              <b
                                className={ui.className("settings-channels-330", "mono")}
                                data-native-key="settings-channels-330"
                              >
                                {ui.text("settings-channels-331", "lead_followup")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-332">
                              {ui.text("settings-channels-333", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-334">
                              {ui.text("settings-channels-335", "English")}
                            </td>
                            <td data-native-key="settings-channels-336">
                              {ui.text("settings-channels-337", "Lead follow-ups")}
                            </td>
                            <td data-native-key="settings-channels-338">
                              <span
                                className={ui.className("settings-channels-339", "v4st ok")}
                                data-native-key="settings-channels-339"
                              >
                                {ui.text("settings-channels-340", "Approved")}
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("settings-channels-341") && (
                          <tr
                            data-native-key="settings-channels-341"
                            onClick={(event) => ui.activate("settings-channels-341", event)}
                          >
                            <td data-native-key="settings-channels-342">
                              <b
                                className={ui.className("settings-channels-343", "mono")}
                                data-native-key="settings-channels-343"
                              >
                                {ui.text("settings-channels-344", "leave_decision")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-345">
                              {ui.text("settings-channels-346", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-347">
                              {ui.text("settings-channels-348", "English")}
                            </td>
                            <td data-native-key="settings-channels-349">
                              {ui.text("settings-channels-350", "Leave decisions")}
                            </td>
                            <td data-native-key="settings-channels-351">
                              <span
                                className={ui.className("settings-channels-352", "v4st ok")}
                                data-native-key="settings-channels-352"
                              >
                                {ui.text("settings-channels-353", "Approved")}
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("settings-channels-354") && (
                          <tr
                            data-native-key="settings-channels-354"
                            onClick={(event) => ui.activate("settings-channels-354", event)}
                          >
                            <td data-native-key="settings-channels-355">
                              <b
                                className={ui.className("settings-channels-356", "mono")}
                                data-native-key="settings-channels-356"
                              >
                                {ui.text("settings-channels-357", "announcement")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-358">
                              {ui.text("settings-channels-359", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-360">
                              {ui.text("settings-channels-361", "English, Telugu")}
                            </td>
                            <td data-native-key="settings-channels-362">
                              {ui.text("settings-channels-363", "Announcements")}
                            </td>
                            <td data-native-key="settings-channels-364">
                              <span
                                className={ui.className("settings-channels-365", "v4st ok")}
                                data-native-key="settings-channels-365"
                              >
                                {ui.text("settings-channels-366", "Approved")}
                              </span>
                            </td>
                          </tr>
                        )}
                        {ui.visible("settings-channels-367") && (
                          <tr
                            data-native-key="settings-channels-367"
                            onClick={(event) => ui.activate("settings-channels-367", event)}
                          >
                            <td data-native-key="settings-channels-368">
                              <b
                                className={ui.className("settings-channels-369", "mono")}
                                data-native-key="settings-channels-369"
                              >
                                {ui.text("settings-channels-370", "late_checkin")}
                              </b>
                            </td>
                            <td data-native-key="settings-channels-371">
                              {ui.text("settings-channels-372", "Utility")}
                            </td>
                            <td data-native-key="settings-channels-373">
                              {ui.text("settings-channels-374", "English")}
                            </td>
                            <td data-native-key="settings-channels-375">
                              {ui.text("settings-channels-376", "Late check-in alerts")}
                            </td>
                            <td data-native-key="settings-channels-377">
                              <span
                                className={ui.className("settings-channels-378", "v4st pend")}
                                data-native-key="settings-channels-378"
                              >
                                {ui.text("settings-channels-379", "Pending review")}
                              </span>
                            </td>
                          </tr>
                        )}
                      </>,
                    )}
                  </tbody>
                </table>
              </div>
              <button
                className={ui.className("settings-channels-380", "btn sm")}
                id={"v4tnew"}
                style={{ marginTop: "10px" }}
                type={"button"}
                data-native-key="settings-channels-380"
                onClick={(event) => ui.activate("settings-channels-380", event)}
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
                  data-native-key="settings-channels-381"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="settings-channels-382"></path>
                </svg>
                {ui.text("settings-channels-383", "New template")}
              </button>
            </div>
            <div
              className={ui.className("settings-channels-384", "panel v4p")}
              data-native-key="settings-channels-384"
            >
              <h3
                data-native-key="settings-channels-385"
                onClick={(event) => ui.fold("settings-channels-385", event)}
              >
                {ui.text("settings-channels-386", "Change history")}
              </h3>
              <div
                className={ui.className("settings-channels-387", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-channels-387"
              >
                {ui.text("settings-channels-388", "Every change here is also written to System Activity.")}
              </div>
              <div
                className={ui.className("settings-channels-389", "hist")}
                data-native-key="settings-channels-389"
              >
                <div
                  className={ui.className("settings-channels-390", "hi")}
                  data-native-key="settings-channels-390"
                >
                  <span
                    className={ui.className("settings-channels-391", "bi")}
                    style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                    data-native-key="settings-channels-391"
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
                      data-native-key="settings-channels-392"
                    >
                      <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-channels-393"></path>
                    </svg>
                  </span>
                  <div data-native-key="settings-channels-394">
                    <b data-native-key="settings-channels-395">
                      {ui.text("settings-channels-396", "Naveen Kumar S")}
                    </b>
                    {ui.text(
                      "settings-channels-397",
                      " · WhatsApp template announcement: approved (English, Telugu)",
                    )}
                    <small data-native-key="settings-channels-398">
                      {ui.text("settings-channels-399", "02 Nov 2026, 04:22 pm")}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-channels-400", "v4bar")}
            id={"v4bar"}
            data-native-key="settings-channels-400"
          >
            <span data-native-key="settings-channels-401">
              {ui.text("settings-channels-402", "All changes saved")}
            </span>
            <span
              className={ui.className("settings-channels-403", "err")}
              id={"v4err"}
              data-native-key="settings-channels-403"
            ></span>
            <span style={{ flex: "1" }} data-native-key="settings-channels-404"></span>
            <button
              className={ui.className("settings-channels-405", "btn sm")}
              id={"v4disc"}
              disabled={ui.disabled("settings-channels-405", true)}
              type={"button"}
              data-native-key="settings-channels-405"
              onClick={(event) => ui.activate("settings-channels-405", event)}
            >
              {ui.text("settings-channels-406", "Discard")}
            </button>
            <button
              className={ui.className("settings-channels-407", "btn pri sm")}
              id={"v4save"}
              disabled={ui.disabled("settings-channels-407", true)}
              type={"button"}
              data-native-key="settings-channels-407"
              onClick={(event) => ui.activate("settings-channels-407", event)}
            >
              {ui.text("settings-channels-408", "Save changes")}
            </button>
          </div>
        </div>
        {ui.text("settings-channels-409", "\n")}
      </div>
      {ui.text("settings-channels-410", "\n")}
      <div
        className={ui.className("settings-channels-411", "toast")}
        id={"toast"}
        data-native-key="settings-channels-411"
      ></div>
      {ui.text("settings-channels-412", "\n\n\n\n")}
    </div>
  );
}

// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
import SignInSettingsPanel from '../SignInSettingsPanel'
import ZohoBooksSyncPanel from '../ZohoBooksSyncPanel'
import DatabaseBackupPanel from '../DatabaseBackupPanel'
import WhatsappSidebarTogglePanel from '../WhatsappSidebarTogglePanel'
export default function SettingsGeneralScreen({ ui, shell = false , contentOnly = false }) {
  if (shell) return (
<div
          className={ui.className("settings-general-166", "wrap")}
          id={"view"}
          data-native-key="settings-general-166"
        >
          {!contentOnly && (<div className={ui.className("settings-general-167", "hd")} data-native-key="settings-general-167">
            <div data-native-key="settings-general-168">
              <h1 data-native-key="settings-general-169">
                {ui.heading("settings-general-170", "Set")}
                <em data-native-key="settings-general-171">{ui.text("settings-general-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("settings-general-173", "sub")}
                data-native-key="settings-general-173"
              >
                {ui.text(
                  "settings-general-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>)}
          {!contentOnly && (<nav
            className={ui.className("settings-general-175", "snav")}
            data-native-key="settings-general-175"
          >
            <a
              data-st={"general"}
              className={ui.className("settings-general-176", "on")}
              data-native-key="settings-general-176"
              onClick={(event) => ui.activate("settings-general-176", event)}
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
                data-native-key="settings-general-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-general-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-general-179"
                ></path>
              </svg>
              {ui.text("settings-general-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="settings-general-181"
              onClick={(event) => ui.activate("settings-general-181", event)}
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
                data-native-key="settings-general-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-general-183"
                ></path>
              </svg>
              {ui.text("settings-general-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              data-native-key="settings-general-185"
              onClick={(event) => ui.activate("settings-general-185", event)}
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
                data-native-key="settings-general-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-general-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-general-188"></path>
              </svg>
              {ui.text("settings-general-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-general-190"
              onClick={(event) => ui.activate("settings-general-190", event)}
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
                data-native-key="settings-general-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-general-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-general-193"></path>
              </svg>
              {ui.text("settings-general-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-general-195"
              onClick={(event) => ui.activate("settings-general-195", event)}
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
                data-native-key="settings-general-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-general-197"
                ></path>
              </svg>
              {ui.text("settings-general-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="settings-general-199"
              onClick={(event) => ui.activate("settings-general-199", event)}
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
                data-native-key="settings-general-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-general-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-general-202"
                ></path>
              </svg>
              {ui.text("settings-general-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              data-native-key="settings-general-204"
              onClick={(event) => ui.activate("settings-general-204", event)}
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
                data-native-key="settings-general-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-general-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-general-207"
                ></path>
              </svg>
              {ui.text("settings-general-208", "Offices")}
            </a>
          </nav>)}
          <div
            data-v4set={"general"}
            data-native-key="settings-general-209"
            onClick={(event) => ui.activate("settings-general-209", event)}
          >
            <div
              className={ui.className("settings-general-210", "v4cols")}
              data-native-key="settings-general-210"
            >
              <div
                className={ui.className("settings-general-211", "panel v4p")}
                data-native-key="settings-general-211"
              >
                <h3
                  data-native-key="settings-general-212"
                  onClick={(event) => ui.fold("settings-general-212", event)}
                >
                  {ui.text("settings-general-213", "Company")}
                </h3>
                <div
                  className={ui.className("settings-general-214", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-general-214"
                >
                  {ui.text("settings-general-215", "Shown on reports, exports and emails.")}
                </div>
                <div
                  className={ui.className("settings-general-216", "v4grid")}
                  data-native-key="settings-general-216"
                >
                  <div
                    className={ui.className("settings-general-217", "fl")}
                    data-native-key="settings-general-217"
                  >
                    <label data-native-key="settings-general-218">
                      {ui.text("settings-general-219", "Company name")}
                    </label>
                    <input
                      className={ui.className("settings-general-220", "inp")}
                      data-k={"general.name"}
                      data-native-key="settings-general-220"
                      value={ui.value("settings-general-220", "Clear Energy")}
                      onChange={(event) => ui.change("settings-general-220", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-221", "fl")}
                    data-native-key="settings-general-221"
                  >
                    <label data-native-key="settings-general-222">
                      {ui.text("settings-general-223", "Legal name")}
                    </label>
                    <input
                      className={ui.className("settings-general-224", "inp")}
                      data-k={"general.legal"}
                      data-native-key="settings-general-224"
                      value={ui.value("settings-general-224", "Clear Thermal Energy (OPC) Pvt Ltd")}
                      onChange={(event) => ui.change("settings-general-224", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-225", "fl")}
                    data-native-key="settings-general-225"
                  >
                    <label data-native-key="settings-general-226">
                      {ui.text("settings-general-227", "Website")}
                    </label>
                    <input
                      className={ui.className("settings-general-228", "inp")}
                      data-k={"general.web"}
                      data-native-key="settings-general-228"
                      value={ui.value("settings-general-228", "www.clearenergy.ai")}
                      onChange={(event) => ui.change("settings-general-228", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-229", "fl")}
                    data-native-key="settings-general-229"
                  >
                    <label data-native-key="settings-general-230">
                      {ui.text("settings-general-231", "Head office")}
                    </label>
                    <select
                      className={ui.className("settings-general-232", "sel")}
                      data-k={"general.hq"}
                      data-native-key="settings-general-232"
                      value={ui.value("settings-general-232", "Head office · LB Nagar")}
                      onChange={(event) => ui.change("settings-general-232", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-233">
                        {ui.text("settings-general-234", "Head office · LB Nagar")}
                      </option>
                      <option data-native-key="settings-general-235">
                        {ui.text("settings-general-236", "Jeedimetla branch")}
                      </option>
                      <option data-native-key="settings-general-237">
                        {ui.text("settings-general-238", "Pashamylaram Site Office")}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("settings-general-239", "panel v4p")}
                data-native-key="settings-general-239"
              >
                <h3
                  data-native-key="settings-general-240"
                  onClick={(event) => ui.fold("settings-general-240", event)}
                >
                  {ui.text("settings-general-241", "Region & formats")}
                </h3>
                <div
                  className={ui.className("settings-general-242", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-general-242"
                >
                  {ui.text("settings-general-243", "Applies to every user, every screen and every export.")}
                </div>
                <div
                  className={ui.className("settings-general-244", "v4grid")}
                  data-native-key="settings-general-244"
                >
                  <div
                    className={ui.className("settings-general-245", "fl")}
                    data-native-key="settings-general-245"
                  >
                    <label data-native-key="settings-general-246">
                      {ui.text("settings-general-247", "Time zone")}
                    </label>
                    <select
                      className={ui.className("settings-general-248", "sel")}
                      data-k={"general.tz"}
                      data-native-key="settings-general-248"
                      value={ui.value("settings-general-248", "Asia/Kolkata · IST (UTC+05:30)")}
                      onChange={(event) => ui.change("settings-general-248", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-249">
                        {ui.text("settings-general-250", "Asia/Kolkata · IST (UTC+05:30)")}
                      </option>
                      <option data-native-key="settings-general-251">
                        {ui.text("settings-general-252", "Asia/Dubai · GST (UTC+04:00)")}
                      </option>
                      <option data-native-key="settings-general-253">
                        {ui.text("settings-general-254", "Europe/Berlin · CET (UTC+01:00)")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-255", "fl")}
                    data-native-key="settings-general-255"
                  >
                    <label data-native-key="settings-general-256">
                      {ui.text("settings-general-257", "Date format")}
                    </label>
                    <select
                      className={ui.className("settings-general-258", "sel")}
                      data-k={"general.df"}
                      data-native-key="settings-general-258"
                      value={ui.value("settings-general-258", "03 Dec 2026")}
                      onChange={(event) => ui.change("settings-general-258", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-259">
                        {ui.text("settings-general-260", "03 Dec 2026")}
                      </option>
                      <option data-native-key="settings-general-261">
                        {ui.text("settings-general-262", "03-12-2026")}
                      </option>
                      <option data-native-key="settings-general-263">
                        {ui.text("settings-general-264", "03/12/2026")}
                      </option>
                      <option data-native-key="settings-general-265">
                        {ui.text("settings-general-266", "2026-12-03")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-267", "fl")}
                    data-native-key="settings-general-267"
                  >
                    <label data-native-key="settings-general-268">
                      {ui.text("settings-general-269", "Time format")}
                    </label>
                    <select
                      className={ui.className("settings-general-270", "sel")}
                      data-k={"general.tf"}
                      data-native-key="settings-general-270"
                      value={ui.value("settings-general-270", "12-hour · 09:30 am")}
                      onChange={(event) => ui.change("settings-general-270", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-271">
                        {ui.text("settings-general-272", "12-hour · 09:30 am")}
                      </option>
                      <option data-native-key="settings-general-273">
                        {ui.text("settings-general-274", "24-hour · 09:30")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-275", "fl")}
                    data-native-key="settings-general-275"
                  >
                    <label data-native-key="settings-general-276">
                      {ui.text("settings-general-277", "Currency & numbers")}
                    </label>
                    <select
                      className={ui.className("settings-general-278", "sel")}
                      data-k={"general.cur"}
                      data-native-key="settings-general-278"
                      value={ui.value("settings-general-278", "₹ · Indian grouping (1,00,000)")}
                      onChange={(event) => ui.change("settings-general-278", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-279">
                        {ui.text("settings-general-280", "₹ · Indian grouping (1,00,000)")}
                      </option>
                      <option data-native-key="settings-general-281">
                        {ui.text("settings-general-282", "₹ · International grouping (100,000)")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-283", "fl")}
                    data-native-key="settings-general-283"
                  >
                    <label data-native-key="settings-general-284">
                      {ui.text("settings-general-285", "LPG quantities in")}
                    </label>
                    <select
                      className={ui.className("settings-general-286", "sel")}
                      data-k={"general.unit"}
                      data-native-key="settings-general-286"
                      value={ui.value("settings-general-286", "kg and tonnes")}
                      onChange={(event) => ui.change("settings-general-286", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-287">
                        {ui.text("settings-general-288", "kg and tonnes")}
                      </option>
                      <option data-native-key="settings-general-289">
                        {ui.text("settings-general-290", "kg only")}
                      </option>
                      <option data-native-key="settings-general-291">
                        {ui.text("settings-general-292", "Cylinders (19 kg) and tonnes")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-293", "fl")}
                    data-native-key="settings-general-293"
                  >
                    <label data-native-key="settings-general-294">
                      {ui.text("settings-general-295", "Week starts on")}
                    </label>
                    <select
                      className={ui.className("settings-general-296", "sel")}
                      data-k={"general.wk"}
                      data-native-key="settings-general-296"
                      value={ui.value("settings-general-296", "Monday")}
                      onChange={(event) => ui.change("settings-general-296", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-297">
                        {ui.text("settings-general-298", "Monday")}
                      </option>
                      <option data-native-key="settings-general-299">
                        {ui.text("settings-general-300", "Sunday")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-301", "fl")}
                    data-native-key="settings-general-301"
                  >
                    <label data-native-key="settings-general-302">
                      {ui.text("settings-general-303", "Financial year")}
                    </label>
                    <select
                      className={ui.className("settings-general-304", "sel")}
                      data-k={"general.fy"}
                      data-native-key="settings-general-304"
                      value={ui.value("settings-general-304", "April – March")}
                      onChange={(event) => ui.change("settings-general-304", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-305">
                        {ui.text("settings-general-306", "April – March")}
                      </option>
                      <option data-native-key="settings-general-307">
                        {ui.text("settings-general-308", "January – December")}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={ui.className("settings-general-309", "v4cols")}
              data-native-key="settings-general-309"
            >
              <div
                className={ui.className("settings-general-310", "panel v4p")}
                data-native-key="settings-general-310"
              >
                <h3
                  data-native-key="settings-general-311"
                  onClick={(event) => ui.fold("settings-general-311", event)}
                >
                  {ui.text("settings-general-312", "Record IDs")}
                </h3>
                <div
                  className={ui.className("settings-general-313", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-general-313"
                >
                  {ui.text(
                    "settings-general-314",
                    "Prefixes for new records. Existing records keep their IDs.",
                  )}
                </div>
                <div
                  className={ui.className("settings-general-315", "v4grid")}
                  data-native-key="settings-general-315"
                >
                  <div
                    className={ui.className("settings-general-316", "fl")}
                    data-native-key="settings-general-316"
                  >
                    <label data-native-key="settings-general-317">
                      {ui.text("settings-general-318", "Lead ID prefix")}
                    </label>
                    <input
                      className={ui.className("settings-general-319", "inp")}
                      data-k={"general.lp"}
                      placeholder={"L-"}
                      data-native-key="settings-general-319"
                      value={ui.value("settings-general-319", "LEAD-")}
                      onChange={(event) => ui.change("settings-general-319", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-320", "fl")}
                    data-native-key="settings-general-320"
                  >
                    <label data-native-key="settings-general-321">
                      {ui.text("settings-general-322", "Task ID prefix")}
                    </label>
                    <input
                      className={ui.className("settings-general-323", "inp")}
                      data-k={"general.tp"}
                      placeholder={"TSK-"}
                      data-native-key="settings-general-323"
                      value={ui.value("settings-general-323", "TSK-")}
                      onChange={(event) => ui.change("settings-general-323", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-324", "fl")}
                    data-native-key="settings-general-324"
                  >
                    <label data-native-key="settings-general-325">
                      {ui.text("settings-general-326", "Vendor ID prefix")}
                    </label>
                    <input
                      className={ui.className("settings-general-327", "inp")}
                      data-k={"general.vp"}
                      placeholder={"VEN-"}
                      data-native-key="settings-general-327"
                      value={ui.value("settings-general-327", "VEN-")}
                      onChange={(event) => ui.change("settings-general-327", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-328", "fl")}
                    data-native-key="settings-general-328"
                  >
                    <label data-native-key="settings-general-329">
                      {ui.text("settings-general-330", "Next lead ID")}
                    </label>
                    <b style={{ padding: "8px 0" }} id={"v4nl"} data-native-key="settings-general-331">
                      {ui.text("settings-general-332", "LEAD-0461")}
                    </b>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("settings-general-333", "panel v4p")}
                data-native-key="settings-general-333"
              >
                <h3
                  data-native-key="settings-general-334"
                  onClick={(event) => ui.fold("settings-general-334", event)}
                >
                  {ui.text("settings-general-335", "Data & security")}
                </h3>
                <div
                  className={ui.className("settings-general-336", "fl")}
                  data-native-key="settings-general-336"
                >
                  <label data-native-key="settings-general-337">
                    {ui.text("settings-general-338", "Keep System Activity for")}
                  </label>
                  <select
                    className={ui.className("settings-general-339", "sel")}
                    data-k={"general.ret"}
                    data-native-key="settings-general-339"
                    value={ui.value("settings-general-339", "24 months")}
                    onChange={(event) => ui.change("settings-general-339", event.target.value, event)}
                  >
                    <option data-native-key="settings-general-340">
                      {ui.text("settings-general-341", "12 months")}
                    </option>
                    <option data-native-key="settings-general-342">
                      {ui.text("settings-general-343", "24 months")}
                    </option>
                    <option data-native-key="settings-general-344">
                      {ui.text("settings-general-345", "36 months")}
                    </option>
                    <option data-native-key="settings-general-346">
                      {ui.text("settings-general-347", "Forever")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("settings-general-348", "fl")}
                  data-native-key="settings-general-348"
                >
                  <label data-native-key="settings-general-349">
                    {ui.text("settings-general-350", "Sign out after inactivity")}
                  </label>
                  <select
                    className={ui.className("settings-general-351", "sel")}
                    data-k={"general.sess"}
                    data-native-key="settings-general-351"
                    value={ui.value("settings-general-351", "8 hours")}
                    onChange={(event) => ui.change("settings-general-351", event.target.value, event)}
                  >
                    <option data-native-key="settings-general-352">
                      {ui.text("settings-general-353", "30 minutes")}
                    </option>
                    <option data-native-key="settings-general-354">
                      {ui.text("settings-general-355", "2 hours")}
                    </option>
                    <option data-native-key="settings-general-356">
                      {ui.text("settings-general-357", "8 hours")}
                    </option>
                    <option data-native-key="settings-general-358">
                      {ui.text("settings-general-359", "7 days")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("settings-general-360", "fl")}
                  data-native-key="settings-general-360"
                >
                  <label data-native-key="settings-general-361">
                    {ui.text("settings-general-362", "Who can download data")}
                  </label>
                  <select
                    className={ui.className("settings-general-363", "sel")}
                    data-k={"general.exp"}
                    data-native-key="settings-general-363"
                    value={ui.value("settings-general-363", "Admins and managers")}
                    onChange={(event) => ui.change("settings-general-363", event.target.value, event)}
                  >
                    <option data-native-key="settings-general-364">
                      {ui.text("settings-general-365", "Admins only")}
                    </option>
                    <option data-native-key="settings-general-366">
                      {ui.text("settings-general-367", "Admins and managers")}
                    </option>
                    <option data-native-key="settings-general-368">
                      {ui.text("settings-general-369", "Everyone")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("settings-general-370", "v4tg")}
                  data-native-key="settings-general-370"
                >
                  <div data-native-key="settings-general-371">
                    <b data-native-key="settings-general-372">
                      {ui.text("settings-general-373", "Two-step sign-in for admins")}
                    </b>
                    <small data-native-key="settings-general-374">
                      {ui.text("settings-general-375", "A one-time code on the phone at every new sign-in")}
                    </small>
                  </div>
                  <button
                    type={"button"}
                    className={ui.className("settings-general-376", "v4sw on")}
                    data-k={"general.twofa"}
                    data-sw={"1"}
                    role={"switch"}
                    aria-checked={"true"}
                    aria-label={"Two-step sign-in for admins"}
                    data-native-key="settings-general-376"
                    onClick={(event) => ui.activate("settings-general-376", event)}
                  ></button>
                </div>
                <div
                  className={ui.className("settings-general-377", "v4tg")}
                  data-native-key="settings-general-377"
                >
                  <div data-native-key="settings-general-378">
                    <b data-native-key="settings-general-379">
                      {ui.text("settings-general-380", "Field staff sign in on the phone app only")}
                    </b>
                    <small data-native-key="settings-general-381">
                      {ui.text("settings-general-382", "Field members can’t open Grid on a computer")}
                    </small>
                  </div>
                  <button
                    type={"button"}
                    className={ui.className("settings-general-383", "v4sw on")}
                    data-k={"general.mob"}
                    data-sw={"1"}
                    role={"switch"}
                    aria-checked={"true"}
                    aria-label={"Field staff sign in on the phone app only"}
                    data-native-key="settings-general-383"
                    onClick={(event) => ui.activate("settings-general-383", event)}
                  ></button>
                </div>
                <DatabaseBackupPanel />
              </div>
            </div>
            <div
              className={ui.className("settings-general-384", "panel v4p")}
              data-native-key="settings-general-384"
            >
              <h3
                data-native-key="settings-general-385"
                onClick={(event) => ui.fold("settings-general-385", event)}
              >
                {ui.text("settings-general-386", "Change history")}
              </h3>
              <div
                className={ui.className("settings-general-387", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-general-387"
              >
                {ui.text("settings-general-388", "Every change here is also written to System Activity.")}
              </div>
              <div
                className={ui.className("settings-general-389", "hist")}
                data-native-key="settings-general-389"
              >
                <div
                  className={ui.className("settings-general-390", "hi")}
                  data-native-key="settings-general-390"
                >
                  <span
                    className={ui.className("settings-general-391", "bi")}
                    style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                    data-native-key="settings-general-391"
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
                      data-native-key="settings-general-392"
                    >
                      <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-general-393"></path>
                    </svg>
                  </span>
                  <div data-native-key="settings-general-394">
                    <b data-native-key="settings-general-395">
                      {ui.text("settings-general-396", "Rajender Reddy")}
                    </b>
                    {ui.text("settings-general-397", " · Activity log kept for: 12 → 24 months")}
                    <small data-native-key="settings-general-398">
                      {ui.text("settings-general-399", "01 Oct 2026, 09:00 am")}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-general-400", "v4bar")}
            id={"v4bar"}
            data-native-key="settings-general-400"
          >
            <span data-native-key="settings-general-401">
              {ui.text("settings-general-402", "All changes saved")}
            </span>
            <span
              className={ui.className("settings-general-403", "err")}
              id={"v4err"}
              data-native-key="settings-general-403"
            ></span>
            <span style={{ flex: "1" }} data-native-key="settings-general-404"></span>
            <button
              className={ui.className("settings-general-405", "btn sm")}
              id={"v4disc"}
              disabled={ui.disabled("settings-general-405", true)}
              type={"button"}
              data-native-key="settings-general-405"
              onClick={(event) => ui.activate("settings-general-405", event)}
            >
              {ui.text("settings-general-406", "Discard")}
            </button>
            <button
              className={ui.className("settings-general-407", "btn pri sm")}
              id={"v4save"}
              disabled={false}
              type={"button"}
              data-native-key="settings-general-407"
              onClick={(event) => ui.activate("settings-general-407", event)}
            >
              {ui.text("settings-general-408", "Save changes")}
            </button>
          </div>
          <SignInSettingsPanel />
          <ZohoBooksSyncPanel />
          <WhatsappSidebarTogglePanel />
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="settings-general">
      <aside className={ui.className("settings-general-1", "side")} data-native-key="settings-general-1">
        {ui.text("settings-general-2", "\n  ")}
        <div className={ui.className("settings-general-3", "brand")} data-native-key="settings-general-3">
          <img
            className={ui.className("settings-general-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="settings-general-4"
          />
        </div>
        {ui.text("settings-general-5", "\n  ")}
        <nav
          className={ui.className("settings-general-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="settings-general-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="settings-general-7"
            onClick={(event) => ui.activate("settings-general-7", event)}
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
              data-native-key="settings-general-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="settings-general-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="settings-general-10"></path>
            </svg>
            {ui.text("settings-general-11", "Today")}
            <span className={ui.className("settings-general-12", "nw")} data-native-key="settings-general-12">
              {ui.text("settings-general-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="settings-general-14"
            onClick={(event) => ui.activate("settings-general-14", event)}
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
              data-native-key="settings-general-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="settings-general-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="settings-general-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="settings-general-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="settings-general-19"></rect>
            </svg>
            {ui.text("settings-general-20", "Dashboard")}
            <span className={ui.className("settings-general-21", "nw")} data-native-key="settings-general-21">
              {ui.text("settings-general-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="settings-general-23"
            onClick={(event) => ui.activate("settings-general-23", event)}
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
              data-native-key="settings-general-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="settings-general-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="settings-general-26"></path>
            </svg>
            {ui.text("settings-general-27", "Tasks")}
            <span
              className={ui.className("settings-general-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="settings-general-28"
              onClick={(event) => ui.activate("settings-general-28", event)}
            >
              {ui.text("settings-general-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="settings-general-30"
            onClick={(event) => ui.activate("settings-general-30", event)}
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
              data-native-key="settings-general-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="settings-general-32"></path>
            </svg>
            {ui.text("settings-general-33", "Leads")}
            <span
              className={ui.className("settings-general-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="settings-general-34"
              onClick={(event) => ui.activate("settings-general-34", event)}
            >
              {ui.text("settings-general-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="settings-general-36"
            onClick={(event) => ui.activate("settings-general-36", event)}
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
              data-native-key="settings-general-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="settings-general-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="settings-general-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="settings-general-40"></circle>
            </svg>
            {ui.text("settings-general-41", "Vendors")}
            <span
              className={ui.className("settings-general-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="settings-general-42"
              onClick={(event) => ui.activate("settings-general-42", event)}
            >
              {ui.text("settings-general-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="settings-general-44"
            onClick={(event) => ui.activate("settings-general-44", event)}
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
              data-native-key="settings-general-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="settings-general-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="settings-general-47"></path>
            </svg>
            {ui.text("settings-general-48", "Inventory")}
            <span className={ui.className("settings-general-49", "nw")} data-native-key="settings-general-49">
              {ui.text("settings-general-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="settings-general-51"
            onClick={(event) => ui.activate("settings-general-51", event)}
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
              data-native-key="settings-general-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="settings-general-53"></circle>
              <path
                d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                data-native-key="settings-general-54"
              ></path>
            </svg>
            {ui.text("settings-general-55", "People")}
            <span className={ui.className("settings-general-56", "nw")} data-native-key="settings-general-56">
              {ui.text("settings-general-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="settings-general-58"
            onClick={(event) => ui.activate("settings-general-58", event)}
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
              data-native-key="settings-general-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="settings-general-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="settings-general-61"></path>
            </svg>
            {ui.text("settings-general-62", "Leave")}
            <span className={ui.className("settings-general-63", "nw")} data-native-key="settings-general-63">
              {ui.text("settings-general-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="settings-general-65"
            onClick={(event) => ui.activate("settings-general-65", event)}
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
              data-native-key="settings-general-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="settings-general-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="settings-general-68"
              ></path>
            </svg>
            {ui.text("settings-general-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="settings-general-70"
            onClick={(event) => ui.activate("settings-general-70", event)}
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
              data-native-key="settings-general-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="settings-general-72"
              ></path>
            </svg>
            {ui.text("settings-general-73", "Announcements")}
            <span className={ui.className("settings-general-74", "nw")} data-native-key="settings-general-74">
              {ui.text("settings-general-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="settings-general-76"
            onClick={(event) => ui.activate("settings-general-76", event)}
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
              data-native-key="settings-general-77"
            >
              <path d={"M3 3v18h18"} data-native-key="settings-general-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="settings-general-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="settings-general-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="settings-general-81"></rect>
            </svg>
            {ui.text("settings-general-82", "Reports")}
          </a>
          <h6 data-native-key="settings-general-83">{ui.text("settings-general-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="settings-general-85"
            onClick={(event) => ui.activate("settings-general-85", event)}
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
              data-native-key="settings-general-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="settings-general-87"
              ></path>
            </svg>
            {ui.text("settings-general-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="settings-general-89"
            onClick={(event) => ui.activate("settings-general-89", event)}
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
              data-native-key="settings-general-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="settings-general-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="settings-general-92"
              ></path>
            </svg>
            {ui.text("settings-general-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="settings-general-94"
            onClick={(event) => ui.activate("settings-general-94", event)}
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
              data-native-key="settings-general-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="settings-general-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="settings-general-97"></path>
            </svg>
            {ui.text("settings-general-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="settings-general-99"
            onClick={(event) => ui.activate("settings-general-99", event)}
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
              data-native-key="settings-general-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="settings-general-101"
              ></path>
            </svg>
            {ui.text("settings-general-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="settings-general-103"
            onClick={(event) => ui.activate("settings-general-103", event)}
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
              data-native-key="settings-general-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="settings-general-105"></path>
            </svg>
            {ui.text("settings-general-106", "System activity")}
            <span
              className={ui.className("settings-general-107", "nw")}
              data-native-key="settings-general-107"
            >
              {ui.text("settings-general-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="settings-general-109"
            onClick={(event) => ui.activate("settings-general-109", event)}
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
              data-native-key="settings-general-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="settings-general-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="settings-general-112"></path>
            </svg>
            {ui.text("settings-general-113", "Reporting timings")}
            <span
              className={ui.className("settings-general-114", "nw")}
              data-native-key="settings-general-114"
            >
              {ui.text("settings-general-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            className={ui.className("settings-general-116", "on")}
            aria-current={"page"}
            title={"Opens the Settings tab"}
            data-native-key="settings-general-116"
            onClick={(event) => ui.activate("settings-general-116", event)}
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
              data-native-key="settings-general-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-general-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="settings-general-119"
              ></path>
            </svg>
            {ui.text("settings-general-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="settings-general-121"
            onClick={(event) => ui.activate("settings-general-121", event)}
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
              data-native-key="settings-general-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="settings-general-123"
              ></path>
            </svg>
            {ui.text("settings-general-124", "Trash")}
            <span
              className={ui.className("settings-general-125", "nw")}
              data-native-key="settings-general-125"
            >
              {ui.text("settings-general-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("settings-general-127", "\n  ")}
        <div
          className={ui.className("settings-general-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="settings-general-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("settings-general-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="settings-general-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="settings-general-131">
            <div
              className={ui.className("settings-general-132", "ws-name")}
              data-native-key="settings-general-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("settings-general-134", "ws-meta")}
              data-native-key="settings-general-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("settings-general-136", "\n")}
      </aside>
      {ui.text("settings-general-137", "\n")}
      <div className={ui.className("settings-general-138", "main")} data-native-key="settings-general-138">
        {ui.text("settings-general-139", "\n  ")}
        <header
          className={ui.className("settings-general-140", "top")}
          data-native-key="settings-general-140"
        >
          {ui.text("settings-general-141", "\n    ")}
          <div
            className={ui.className("settings-general-142", "crumb")}
            id={"crumb"}
            data-native-key="settings-general-142"
          >
            {ui.text("settings-general-143", "Workspace › ")}
            <b data-native-key="settings-general-144">{ui.text("settings-general-145", "Settings")}</b>
          </div>
          {ui.text("settings-general-146", "\n    ")}
          <div
            className={ui.className("settings-general-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="settings-general-147"
            onClick={(event) => ui.activate("settings-general-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="settings-general-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="settings-general-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="settings-general-150"></path>
            </svg>
            {ui.text("settings-general-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("settings-general-152", "\n    ")}
          {ui.text("settings-general-153", "\n    ")}
          <div
            className={ui.className("settings-general-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="settings-general-154"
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
              data-native-key="settings-general-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="settings-general-156"
              ></path>
            </svg>
            <span
              className={ui.className("settings-general-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="settings-general-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="settings-general-159">
              <b data-native-key="settings-general-160">{ui.identity("name")}</b>
              <small data-native-key="settings-general-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("settings-general-164", "\n  ")}
        </header>
        {ui.text("settings-general-165", "\n  ")}
        <div
          className={ui.className("settings-general-166", "wrap")}
          id={"view"}
          data-native-key="settings-general-166"
        >
          <div className={ui.className("settings-general-167", "hd")} data-native-key="settings-general-167">
            <div data-native-key="settings-general-168">
              <h1 data-native-key="settings-general-169">
                {ui.heading("settings-general-170", "Set")}
                <em data-native-key="settings-general-171">{ui.text("settings-general-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("settings-general-173", "sub")}
                data-native-key="settings-general-173"
              >
                {ui.text(
                  "settings-general-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav
            className={ui.className("settings-general-175", "snav")}
            data-native-key="settings-general-175"
          >
            <a
              data-st={"general"}
              className={ui.className("settings-general-176", "on")}
              data-native-key="settings-general-176"
              onClick={(event) => ui.activate("settings-general-176", event)}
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
                data-native-key="settings-general-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-general-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-general-179"
                ></path>
              </svg>
              {ui.text("settings-general-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="settings-general-181"
              onClick={(event) => ui.activate("settings-general-181", event)}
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
                data-native-key="settings-general-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-general-183"
                ></path>
              </svg>
              {ui.text("settings-general-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              data-native-key="settings-general-185"
              onClick={(event) => ui.activate("settings-general-185", event)}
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
                data-native-key="settings-general-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-general-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-general-188"></path>
              </svg>
              {ui.text("settings-general-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-general-190"
              onClick={(event) => ui.activate("settings-general-190", event)}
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
                data-native-key="settings-general-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-general-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-general-193"></path>
              </svg>
              {ui.text("settings-general-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-general-195"
              onClick={(event) => ui.activate("settings-general-195", event)}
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
                data-native-key="settings-general-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-general-197"
                ></path>
              </svg>
              {ui.text("settings-general-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="settings-general-199"
              onClick={(event) => ui.activate("settings-general-199", event)}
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
                data-native-key="settings-general-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-general-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-general-202"
                ></path>
              </svg>
              {ui.text("settings-general-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              data-native-key="settings-general-204"
              onClick={(event) => ui.activate("settings-general-204", event)}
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
                data-native-key="settings-general-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-general-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-general-207"
                ></path>
              </svg>
              {ui.text("settings-general-208", "Offices")}
            </a>
          </nav>
          <div
            data-v4set={"general"}
            data-native-key="settings-general-209"
            onClick={(event) => ui.activate("settings-general-209", event)}
          >
            <div
              className={ui.className("settings-general-210", "v4cols")}
              data-native-key="settings-general-210"
            >
              <div
                className={ui.className("settings-general-211", "panel v4p")}
                data-native-key="settings-general-211"
              >
                <h3
                  data-native-key="settings-general-212"
                  onClick={(event) => ui.fold("settings-general-212", event)}
                >
                  {ui.text("settings-general-213", "Company")}
                </h3>
                <div
                  className={ui.className("settings-general-214", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-general-214"
                >
                  {ui.text("settings-general-215", "Shown on reports, exports and emails.")}
                </div>
                <div
                  className={ui.className("settings-general-216", "v4grid")}
                  data-native-key="settings-general-216"
                >
                  <div
                    className={ui.className("settings-general-217", "fl")}
                    data-native-key="settings-general-217"
                  >
                    <label data-native-key="settings-general-218">
                      {ui.text("settings-general-219", "Company name")}
                    </label>
                    <input
                      className={ui.className("settings-general-220", "inp")}
                      data-k={"general.name"}
                      data-native-key="settings-general-220"
                      value={ui.value("settings-general-220", "Clear Energy")}
                      onChange={(event) => ui.change("settings-general-220", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-221", "fl")}
                    data-native-key="settings-general-221"
                  >
                    <label data-native-key="settings-general-222">
                      {ui.text("settings-general-223", "Legal name")}
                    </label>
                    <input
                      className={ui.className("settings-general-224", "inp")}
                      data-k={"general.legal"}
                      data-native-key="settings-general-224"
                      value={ui.value("settings-general-224", "Clear Thermal Energy (OPC) Pvt Ltd")}
                      onChange={(event) => ui.change("settings-general-224", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-225", "fl")}
                    data-native-key="settings-general-225"
                  >
                    <label data-native-key="settings-general-226">
                      {ui.text("settings-general-227", "Website")}
                    </label>
                    <input
                      className={ui.className("settings-general-228", "inp")}
                      data-k={"general.web"}
                      data-native-key="settings-general-228"
                      value={ui.value("settings-general-228", "www.clearenergy.ai")}
                      onChange={(event) => ui.change("settings-general-228", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-229", "fl")}
                    data-native-key="settings-general-229"
                  >
                    <label data-native-key="settings-general-230">
                      {ui.text("settings-general-231", "Head office")}
                    </label>
                    <select
                      className={ui.className("settings-general-232", "sel")}
                      data-k={"general.hq"}
                      data-native-key="settings-general-232"
                      value={ui.value("settings-general-232", "Head office · LB Nagar")}
                      onChange={(event) => ui.change("settings-general-232", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-233">
                        {ui.text("settings-general-234", "Head office · LB Nagar")}
                      </option>
                      <option data-native-key="settings-general-235">
                        {ui.text("settings-general-236", "Jeedimetla branch")}
                      </option>
                      <option data-native-key="settings-general-237">
                        {ui.text("settings-general-238", "Pashamylaram Site Office")}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("settings-general-239", "panel v4p")}
                data-native-key="settings-general-239"
              >
                <h3
                  data-native-key="settings-general-240"
                  onClick={(event) => ui.fold("settings-general-240", event)}
                >
                  {ui.text("settings-general-241", "Region & formats")}
                </h3>
                <div
                  className={ui.className("settings-general-242", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-general-242"
                >
                  {ui.text("settings-general-243", "Applies to every user, every screen and every export.")}
                </div>
                <div
                  className={ui.className("settings-general-244", "v4grid")}
                  data-native-key="settings-general-244"
                >
                  <div
                    className={ui.className("settings-general-245", "fl")}
                    data-native-key="settings-general-245"
                  >
                    <label data-native-key="settings-general-246">
                      {ui.text("settings-general-247", "Time zone")}
                    </label>
                    <select
                      className={ui.className("settings-general-248", "sel")}
                      data-k={"general.tz"}
                      data-native-key="settings-general-248"
                      value={ui.value("settings-general-248", "Asia/Kolkata · IST (UTC+05:30)")}
                      onChange={(event) => ui.change("settings-general-248", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-249">
                        {ui.text("settings-general-250", "Asia/Kolkata · IST (UTC+05:30)")}
                      </option>
                      <option data-native-key="settings-general-251">
                        {ui.text("settings-general-252", "Asia/Dubai · GST (UTC+04:00)")}
                      </option>
                      <option data-native-key="settings-general-253">
                        {ui.text("settings-general-254", "Europe/Berlin · CET (UTC+01:00)")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-255", "fl")}
                    data-native-key="settings-general-255"
                  >
                    <label data-native-key="settings-general-256">
                      {ui.text("settings-general-257", "Date format")}
                    </label>
                    <select
                      className={ui.className("settings-general-258", "sel")}
                      data-k={"general.df"}
                      data-native-key="settings-general-258"
                      value={ui.value("settings-general-258", "03 Dec 2026")}
                      onChange={(event) => ui.change("settings-general-258", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-259">
                        {ui.text("settings-general-260", "03 Dec 2026")}
                      </option>
                      <option data-native-key="settings-general-261">
                        {ui.text("settings-general-262", "03-12-2026")}
                      </option>
                      <option data-native-key="settings-general-263">
                        {ui.text("settings-general-264", "03/12/2026")}
                      </option>
                      <option data-native-key="settings-general-265">
                        {ui.text("settings-general-266", "2026-12-03")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-267", "fl")}
                    data-native-key="settings-general-267"
                  >
                    <label data-native-key="settings-general-268">
                      {ui.text("settings-general-269", "Time format")}
                    </label>
                    <select
                      className={ui.className("settings-general-270", "sel")}
                      data-k={"general.tf"}
                      data-native-key="settings-general-270"
                      value={ui.value("settings-general-270", "12-hour · 09:30 am")}
                      onChange={(event) => ui.change("settings-general-270", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-271">
                        {ui.text("settings-general-272", "12-hour · 09:30 am")}
                      </option>
                      <option data-native-key="settings-general-273">
                        {ui.text("settings-general-274", "24-hour · 09:30")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-275", "fl")}
                    data-native-key="settings-general-275"
                  >
                    <label data-native-key="settings-general-276">
                      {ui.text("settings-general-277", "Currency & numbers")}
                    </label>
                    <select
                      className={ui.className("settings-general-278", "sel")}
                      data-k={"general.cur"}
                      data-native-key="settings-general-278"
                      value={ui.value("settings-general-278", "₹ · Indian grouping (1,00,000)")}
                      onChange={(event) => ui.change("settings-general-278", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-279">
                        {ui.text("settings-general-280", "₹ · Indian grouping (1,00,000)")}
                      </option>
                      <option data-native-key="settings-general-281">
                        {ui.text("settings-general-282", "₹ · International grouping (100,000)")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-283", "fl")}
                    data-native-key="settings-general-283"
                  >
                    <label data-native-key="settings-general-284">
                      {ui.text("settings-general-285", "LPG quantities in")}
                    </label>
                    <select
                      className={ui.className("settings-general-286", "sel")}
                      data-k={"general.unit"}
                      data-native-key="settings-general-286"
                      value={ui.value("settings-general-286", "kg and tonnes")}
                      onChange={(event) => ui.change("settings-general-286", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-287">
                        {ui.text("settings-general-288", "kg and tonnes")}
                      </option>
                      <option data-native-key="settings-general-289">
                        {ui.text("settings-general-290", "kg only")}
                      </option>
                      <option data-native-key="settings-general-291">
                        {ui.text("settings-general-292", "Cylinders (19 kg) and tonnes")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-293", "fl")}
                    data-native-key="settings-general-293"
                  >
                    <label data-native-key="settings-general-294">
                      {ui.text("settings-general-295", "Week starts on")}
                    </label>
                    <select
                      className={ui.className("settings-general-296", "sel")}
                      data-k={"general.wk"}
                      data-native-key="settings-general-296"
                      value={ui.value("settings-general-296", "Monday")}
                      onChange={(event) => ui.change("settings-general-296", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-297">
                        {ui.text("settings-general-298", "Monday")}
                      </option>
                      <option data-native-key="settings-general-299">
                        {ui.text("settings-general-300", "Sunday")}
                      </option>
                    </select>
                  </div>
                  <div
                    className={ui.className("settings-general-301", "fl")}
                    data-native-key="settings-general-301"
                  >
                    <label data-native-key="settings-general-302">
                      {ui.text("settings-general-303", "Financial year")}
                    </label>
                    <select
                      className={ui.className("settings-general-304", "sel")}
                      data-k={"general.fy"}
                      data-native-key="settings-general-304"
                      value={ui.value("settings-general-304", "April – March")}
                      onChange={(event) => ui.change("settings-general-304", event.target.value, event)}
                    >
                      <option data-native-key="settings-general-305">
                        {ui.text("settings-general-306", "April – March")}
                      </option>
                      <option data-native-key="settings-general-307">
                        {ui.text("settings-general-308", "January – December")}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={ui.className("settings-general-309", "v4cols")}
              data-native-key="settings-general-309"
            >
              <div
                className={ui.className("settings-general-310", "panel v4p")}
                data-native-key="settings-general-310"
              >
                <h3
                  data-native-key="settings-general-311"
                  onClick={(event) => ui.fold("settings-general-311", event)}
                >
                  {ui.text("settings-general-312", "Record IDs")}
                </h3>
                <div
                  className={ui.className("settings-general-313", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-general-313"
                >
                  {ui.text(
                    "settings-general-314",
                    "Prefixes for new records. Existing records keep their IDs.",
                  )}
                </div>
                <div
                  className={ui.className("settings-general-315", "v4grid")}
                  data-native-key="settings-general-315"
                >
                  <div
                    className={ui.className("settings-general-316", "fl")}
                    data-native-key="settings-general-316"
                  >
                    <label data-native-key="settings-general-317">
                      {ui.text("settings-general-318", "Lead ID prefix")}
                    </label>
                    <input
                      className={ui.className("settings-general-319", "inp")}
                      data-k={"general.lp"}
                      placeholder={"L-"}
                      data-native-key="settings-general-319"
                      value={ui.value("settings-general-319", "LEAD-")}
                      onChange={(event) => ui.change("settings-general-319", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-320", "fl")}
                    data-native-key="settings-general-320"
                  >
                    <label data-native-key="settings-general-321">
                      {ui.text("settings-general-322", "Task ID prefix")}
                    </label>
                    <input
                      className={ui.className("settings-general-323", "inp")}
                      data-k={"general.tp"}
                      placeholder={"TSK-"}
                      data-native-key="settings-general-323"
                      value={ui.value("settings-general-323", "TSK-")}
                      onChange={(event) => ui.change("settings-general-323", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-324", "fl")}
                    data-native-key="settings-general-324"
                  >
                    <label data-native-key="settings-general-325">
                      {ui.text("settings-general-326", "Vendor ID prefix")}
                    </label>
                    <input
                      className={ui.className("settings-general-327", "inp")}
                      data-k={"general.vp"}
                      placeholder={"VEN-"}
                      data-native-key="settings-general-327"
                      value={ui.value("settings-general-327", "VEN-")}
                      onChange={(event) => ui.change("settings-general-327", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-general-328", "fl")}
                    data-native-key="settings-general-328"
                  >
                    <label data-native-key="settings-general-329">
                      {ui.text("settings-general-330", "Next lead ID")}
                    </label>
                    <b style={{ padding: "8px 0" }} id={"v4nl"} data-native-key="settings-general-331">
                      {ui.text("settings-general-332", "LEAD-0461")}
                    </b>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("settings-general-333", "panel v4p")}
                data-native-key="settings-general-333"
              >
                <h3
                  data-native-key="settings-general-334"
                  onClick={(event) => ui.fold("settings-general-334", event)}
                >
                  {ui.text("settings-general-335", "Data & security")}
                </h3>
                <div
                  className={ui.className("settings-general-336", "fl")}
                  data-native-key="settings-general-336"
                >
                  <label data-native-key="settings-general-337">
                    {ui.text("settings-general-338", "Keep System Activity for")}
                  </label>
                  <select
                    className={ui.className("settings-general-339", "sel")}
                    data-k={"general.ret"}
                    data-native-key="settings-general-339"
                    value={ui.value("settings-general-339", "24 months")}
                    onChange={(event) => ui.change("settings-general-339", event.target.value, event)}
                  >
                    <option data-native-key="settings-general-340">
                      {ui.text("settings-general-341", "12 months")}
                    </option>
                    <option data-native-key="settings-general-342">
                      {ui.text("settings-general-343", "24 months")}
                    </option>
                    <option data-native-key="settings-general-344">
                      {ui.text("settings-general-345", "36 months")}
                    </option>
                    <option data-native-key="settings-general-346">
                      {ui.text("settings-general-347", "Forever")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("settings-general-348", "fl")}
                  data-native-key="settings-general-348"
                >
                  <label data-native-key="settings-general-349">
                    {ui.text("settings-general-350", "Sign out after inactivity")}
                  </label>
                  <select
                    className={ui.className("settings-general-351", "sel")}
                    data-k={"general.sess"}
                    data-native-key="settings-general-351"
                    value={ui.value("settings-general-351", "8 hours")}
                    onChange={(event) => ui.change("settings-general-351", event.target.value, event)}
                  >
                    <option data-native-key="settings-general-352">
                      {ui.text("settings-general-353", "30 minutes")}
                    </option>
                    <option data-native-key="settings-general-354">
                      {ui.text("settings-general-355", "2 hours")}
                    </option>
                    <option data-native-key="settings-general-356">
                      {ui.text("settings-general-357", "8 hours")}
                    </option>
                    <option data-native-key="settings-general-358">
                      {ui.text("settings-general-359", "7 days")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("settings-general-360", "fl")}
                  data-native-key="settings-general-360"
                >
                  <label data-native-key="settings-general-361">
                    {ui.text("settings-general-362", "Who can download data")}
                  </label>
                  <select
                    className={ui.className("settings-general-363", "sel")}
                    data-k={"general.exp"}
                    data-native-key="settings-general-363"
                    value={ui.value("settings-general-363", "Admins and managers")}
                    onChange={(event) => ui.change("settings-general-363", event.target.value, event)}
                  >
                    <option data-native-key="settings-general-364">
                      {ui.text("settings-general-365", "Admins only")}
                    </option>
                    <option data-native-key="settings-general-366">
                      {ui.text("settings-general-367", "Admins and managers")}
                    </option>
                    <option data-native-key="settings-general-368">
                      {ui.text("settings-general-369", "Everyone")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("settings-general-370", "v4tg")}
                  data-native-key="settings-general-370"
                >
                  <div data-native-key="settings-general-371">
                    <b data-native-key="settings-general-372">
                      {ui.text("settings-general-373", "Two-step sign-in for admins")}
                    </b>
                    <small data-native-key="settings-general-374">
                      {ui.text("settings-general-375", "A one-time code on the phone at every new sign-in")}
                    </small>
                  </div>
                  <button
                    type={"button"}
                    className={ui.className("settings-general-376", "v4sw on")}
                    data-k={"general.twofa"}
                    data-sw={"1"}
                    role={"switch"}
                    aria-checked={"true"}
                    aria-label={"Two-step sign-in for admins"}
                    data-native-key="settings-general-376"
                    onClick={(event) => ui.activate("settings-general-376", event)}
                  ></button>
                </div>
                <div
                  className={ui.className("settings-general-377", "v4tg")}
                  data-native-key="settings-general-377"
                >
                  <div data-native-key="settings-general-378">
                    <b data-native-key="settings-general-379">
                      {ui.text("settings-general-380", "Field staff sign in on the phone app only")}
                    </b>
                    <small data-native-key="settings-general-381">
                      {ui.text("settings-general-382", "Field members can’t open Grid on a computer")}
                    </small>
                  </div>
                  <button
                    type={"button"}
                    className={ui.className("settings-general-383", "v4sw on")}
                    data-k={"general.mob"}
                    data-sw={"1"}
                    role={"switch"}
                    aria-checked={"true"}
                    aria-label={"Field staff sign in on the phone app only"}
                    data-native-key="settings-general-383"
                    onClick={(event) => ui.activate("settings-general-383", event)}
                  ></button>
                </div>
                <DatabaseBackupPanel />
              </div>
            </div>
            <div
              className={ui.className("settings-general-384", "panel v4p")}
              data-native-key="settings-general-384"
            >
              <h3
                data-native-key="settings-general-385"
                onClick={(event) => ui.fold("settings-general-385", event)}
              >
                {ui.text("settings-general-386", "Change history")}
              </h3>
              <div
                className={ui.className("settings-general-387", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-general-387"
              >
                {ui.text("settings-general-388", "Every change here is also written to System Activity.")}
              </div>
              <div
                className={ui.className("settings-general-389", "hist")}
                data-native-key="settings-general-389"
              >
                <div
                  className={ui.className("settings-general-390", "hi")}
                  data-native-key="settings-general-390"
                >
                  <span
                    className={ui.className("settings-general-391", "bi")}
                    style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                    data-native-key="settings-general-391"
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
                      data-native-key="settings-general-392"
                    >
                      <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-general-393"></path>
                    </svg>
                  </span>
                  <div data-native-key="settings-general-394">
                    <b data-native-key="settings-general-395">
                      {ui.text("settings-general-396", "Rajender Reddy")}
                    </b>
                    {ui.text("settings-general-397", " · Activity log kept for: 12 → 24 months")}
                    <small data-native-key="settings-general-398">
                      {ui.text("settings-general-399", "01 Oct 2026, 09:00 am")}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-general-400", "v4bar")}
            id={"v4bar"}
            data-native-key="settings-general-400"
          >
            <span data-native-key="settings-general-401">
              {ui.text("settings-general-402", "All changes saved")}
            </span>
            <span
              className={ui.className("settings-general-403", "err")}
              id={"v4err"}
              data-native-key="settings-general-403"
            ></span>
            <span style={{ flex: "1" }} data-native-key="settings-general-404"></span>
            <button
              className={ui.className("settings-general-405", "btn sm")}
              id={"v4disc"}
              disabled={ui.disabled("settings-general-405", true)}
              type={"button"}
              data-native-key="settings-general-405"
              onClick={(event) => ui.activate("settings-general-405", event)}
            >
              {ui.text("settings-general-406", "Discard")}
            </button>
            <button
              className={ui.className("settings-general-407", "btn pri sm")}
              id={"v4save"}
              disabled={false}
              type={"button"}
              data-native-key="settings-general-407"
              onClick={(event) => ui.activate("settings-general-407", event)}
            >
              {ui.text("settings-general-408", "Save changes")}
            </button>
          </div>
          <SignInSettingsPanel />
          <ZohoBooksSyncPanel />
          <WhatsappSidebarTogglePanel />
        </div>
        {ui.text("settings-general-409", "\n")}
      </div>
      {ui.text("settings-general-410", "\n")}
      <div
        className={ui.className("settings-general-411", "toast")}
        id={"toast"}
        data-native-key="settings-general-411"
      ></div>
      {ui.text("settings-general-412", "\n\n\n\n")}
    </div>
  );
}

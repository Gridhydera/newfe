// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SettingsRolesScreen({ ui, shell = false }) {
  if (shell) return (
<div
          className={ui.className("settings-roles-166", "wrap")}
          id={"view"}
          data-native-key="settings-roles-166"
        >
          <div className={ui.className("settings-roles-167", "hd")} data-native-key="settings-roles-167">
            <div data-native-key="settings-roles-168">
              <h1 data-native-key="settings-roles-169">
                {ui.heading("settings-roles-170", "Set")}
                <em data-native-key="settings-roles-171">{ui.text("settings-roles-172", "tings.")}</em>
              </h1>
              <div className={ui.className("settings-roles-173", "sub")} data-native-key="settings-roles-173">
                {ui.text(
                  "settings-roles-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav className={ui.className("settings-roles-175", "snav")} data-native-key="settings-roles-175">
            <a
              data-st={"general"}
              data-native-key="settings-roles-176"
              onClick={(event) => ui.activate("settings-roles-176", event)}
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
                data-native-key="settings-roles-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-roles-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-roles-179"
                ></path>
              </svg>
              {ui.text("settings-roles-180", "General")}
            </a>
            <a
              data-st={"roles"}
              className={ui.className("settings-roles-181", "on")}
              data-native-key="settings-roles-181"
              onClick={(event) => ui.activate("settings-roles-181", event)}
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
                data-native-key="settings-roles-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-roles-183"
                ></path>
              </svg>
              {ui.text("settings-roles-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              data-native-key="settings-roles-185"
              onClick={(event) => ui.activate("settings-roles-185", event)}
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
                data-native-key="settings-roles-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-roles-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-roles-188"></path>
              </svg>
              {ui.text("settings-roles-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-roles-190"
              onClick={(event) => ui.activate("settings-roles-190", event)}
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
                data-native-key="settings-roles-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-roles-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-roles-193"></path>
              </svg>
              {ui.text("settings-roles-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-roles-195"
              onClick={(event) => ui.activate("settings-roles-195", event)}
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
                data-native-key="settings-roles-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-roles-197"
                ></path>
              </svg>
              {ui.text("settings-roles-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="settings-roles-199"
              onClick={(event) => ui.activate("settings-roles-199", event)}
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
                data-native-key="settings-roles-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-roles-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-roles-202"
                ></path>
              </svg>
              {ui.text("settings-roles-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              data-native-key="settings-roles-204"
              onClick={(event) => ui.activate("settings-roles-204", event)}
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
                data-native-key="settings-roles-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-roles-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-roles-207"
                ></path>
              </svg>
              {ui.text("settings-roles-208", "Offices")}
            </a>
          </nav>
          <div
            data-v4set={"roles"}
            data-native-key="settings-roles-209"
          >
            <div
              className={ui.className("settings-roles-210", "panel v4p")}
              data-native-key="settings-roles-210"
            >
              <h3
                data-native-key="settings-roles-211"
                onClick={(event) => ui.fold("settings-roles-211", event)}
              >
                {ui.text("settings-roles-212", "What each role can do")}
              </h3>
              <div
                className={ui.className("settings-roles-213", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-roles-213"
              >
                <b data-native-key="settings-roles-214">{ui.text("settings-roles-215", "Own")}</b>
                {ui.text("settings-roles-216", " = records they own · ")}
                <b data-native-key="settings-roles-217">{ui.text("settings-roles-218", "Team")}</b>
                {ui.text("settings-roles-219", " = records of people who report to them · ")}
                <b data-native-key="settings-roles-220">{ui.text("settings-roles-221", "Full access")}</b>
                {ui.text("settings-roles-222", " = everything. ")}
                <b data-native-key="settings-roles-223">{ui.text("settings-roles-224", "No access")}</b>
                {ui.text(
                  "settings-roles-225",
                  " hides the page from that role’s menu. Admins always keep full access to Settings and System activity.",
                )}
              </div>
              {ui.newRolePanel()}
              <div className={ui.className("settings-roles-233", "tw")} data-native-key="settings-roles-233">
                {ui.permissionsMatrix()}
              </div>
            </div>
            <div
              className={ui.className("settings-roles-1057", "panel v4p")}
              data-native-key="settings-roles-1057"
            >
              <h3
                data-native-key="settings-roles-1058"
                onClick={(event) => ui.fold("settings-roles-1058", event)}
              >
                {ui.text("settings-roles-1059", "People and roles")}
              </h3>
              <div
                className={ui.className("settings-roles-1060", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-roles-1060"
              >
                {ui.text(
                  "settings-roles-1061",
                  "Changing a role takes effect at the person’s next sign-in. Grid always keeps at least one admin.",
                )}
              </div>
              <div
                className={ui.className("settings-roles-1062", "tw")}
                data-native-key="settings-roles-1062"
              >
                {ui.usersTable()}
              </div>
            </div>
            <div
              className={ui.className("settings-roles-1476", "panel v4p")}
              data-native-key="settings-roles-1476"
            >
              <h3
                data-native-key="settings-roles-1477"
                onClick={(event) => ui.fold("settings-roles-1477", event)}
              >
                {ui.text("settings-roles-1478", "Change history")}
              </h3>
              <div
                className={ui.className("settings-roles-1479", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-roles-1479"
              >
                {ui.text("settings-roles-1480", "Every change here is also written to System Activity.")}
              </div>
              <div
                className={ui.className("settings-roles-1481", "hist")}
                data-native-key="settings-roles-1481"
              >
                {ui.permissionHistory()}
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-roles-1492", "v4bar")}
            id={"v4bar"}
            data-native-key="settings-roles-1492"
          >
            <span data-native-key="settings-roles-1493">
              {ui.text("settings-roles-1494", "All changes saved")}
            </span>
            <span
              className={ui.className("settings-roles-1495", "err")}
              id={"v4err"}
              data-native-key="settings-roles-1495"
            ></span>
            <span style={{ flex: "1" }} data-native-key="settings-roles-1496"></span>
            <button
              className={ui.className("settings-roles-1497", "btn sm")}
              id={"v4disc"}
              disabled={ui.disabled("settings-roles-1497", true)}
              type={"button"}
              data-native-key="settings-roles-1497"
              onClick={(event) => ui.activate("settings-roles-1497", event)}
            >
              {ui.text("settings-roles-1498", "Discard")}
            </button>
            <button
              className={ui.className("settings-roles-1499", "btn pri sm")}
              id={"v4save"}
              disabled={ui.disabled("settings-roles-1499", true)}
              type={"button"}
              data-native-key="settings-roles-1499"
              onClick={(event) => ui.activate("settings-roles-1499", event)}
            >
              {ui.text("settings-roles-1500", "Save changes")}
            </button>
          </div>
        </div>
  );
  return (
    <div className="native-document native-shared" data-native-screen="settings-roles">
      <aside className={ui.className("settings-roles-1", "side")} data-native-key="settings-roles-1">
        {ui.text("settings-roles-2", "\n  ")}
        <div className={ui.className("settings-roles-3", "brand")} data-native-key="settings-roles-3">
          <img
            className={ui.className("settings-roles-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="settings-roles-4"
          />
        </div>
        {ui.text("settings-roles-5", "\n  ")}
        <nav
          className={ui.className("settings-roles-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="settings-roles-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="settings-roles-7"
            onClick={(event) => ui.activate("settings-roles-7", event)}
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
              data-native-key="settings-roles-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="settings-roles-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="settings-roles-10"></path>
            </svg>
            {ui.text("settings-roles-11", "Today")}
            <span className={ui.className("settings-roles-12", "nw")} data-native-key="settings-roles-12">
              {ui.text("settings-roles-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="settings-roles-14"
            onClick={(event) => ui.activate("settings-roles-14", event)}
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
              data-native-key="settings-roles-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="settings-roles-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="settings-roles-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="settings-roles-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="settings-roles-19"></rect>
            </svg>
            {ui.text("settings-roles-20", "Dashboard")}
            <span className={ui.className("settings-roles-21", "nw")} data-native-key="settings-roles-21">
              {ui.text("settings-roles-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="settings-roles-23"
            onClick={(event) => ui.activate("settings-roles-23", event)}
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
              data-native-key="settings-roles-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="settings-roles-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="settings-roles-26"></path>
            </svg>
            {ui.text("settings-roles-27", "Tasks")}
            <span
              className={ui.className("settings-roles-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="settings-roles-28"
              onClick={(event) => ui.activate("settings-roles-28", event)}
            >
              {ui.text("settings-roles-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="settings-roles-30"
            onClick={(event) => ui.activate("settings-roles-30", event)}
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
              data-native-key="settings-roles-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="settings-roles-32"></path>
            </svg>
            {ui.text("settings-roles-33", "Leads")}
            <span
              className={ui.className("settings-roles-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="settings-roles-34"
              onClick={(event) => ui.activate("settings-roles-34", event)}
            >
              {ui.text("settings-roles-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="settings-roles-36"
            onClick={(event) => ui.activate("settings-roles-36", event)}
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
              data-native-key="settings-roles-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="settings-roles-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="settings-roles-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="settings-roles-40"></circle>
            </svg>
            {ui.text("settings-roles-41", "Vendors")}
            <span
              className={ui.className("settings-roles-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="settings-roles-42"
              onClick={(event) => ui.activate("settings-roles-42", event)}
            >
              {ui.text("settings-roles-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="settings-roles-44"
            onClick={(event) => ui.activate("settings-roles-44", event)}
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
              data-native-key="settings-roles-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="settings-roles-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="settings-roles-47"></path>
            </svg>
            {ui.text("settings-roles-48", "Inventory")}
            <span className={ui.className("settings-roles-49", "nw")} data-native-key="settings-roles-49">
              {ui.text("settings-roles-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="settings-roles-51"
            onClick={(event) => ui.activate("settings-roles-51", event)}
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
              data-native-key="settings-roles-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="settings-roles-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="settings-roles-54"></path>
            </svg>
            {ui.text("settings-roles-55", "People")}
            <span className={ui.className("settings-roles-56", "nw")} data-native-key="settings-roles-56">
              {ui.text("settings-roles-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="settings-roles-58"
            onClick={(event) => ui.activate("settings-roles-58", event)}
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
              data-native-key="settings-roles-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="settings-roles-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="settings-roles-61"></path>
            </svg>
            {ui.text("settings-roles-62", "Leave")}
            <span className={ui.className("settings-roles-63", "nw")} data-native-key="settings-roles-63">
              {ui.text("settings-roles-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="settings-roles-65"
            onClick={(event) => ui.activate("settings-roles-65", event)}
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
              data-native-key="settings-roles-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="settings-roles-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="settings-roles-68"
              ></path>
            </svg>
            {ui.text("settings-roles-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="settings-roles-70"
            onClick={(event) => ui.activate("settings-roles-70", event)}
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
              data-native-key="settings-roles-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="settings-roles-72"
              ></path>
            </svg>
            {ui.text("settings-roles-73", "Announcements")}
            <span className={ui.className("settings-roles-74", "nw")} data-native-key="settings-roles-74">
              {ui.text("settings-roles-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="settings-roles-76"
            onClick={(event) => ui.activate("settings-roles-76", event)}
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
              data-native-key="settings-roles-77"
            >
              <path d={"M3 3v18h18"} data-native-key="settings-roles-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="settings-roles-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="settings-roles-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="settings-roles-81"></rect>
            </svg>
            {ui.text("settings-roles-82", "Reports")}
          </a>
          <h6 data-native-key="settings-roles-83">{ui.text("settings-roles-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="settings-roles-85"
            onClick={(event) => ui.activate("settings-roles-85", event)}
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
              data-native-key="settings-roles-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="settings-roles-87"
              ></path>
            </svg>
            {ui.text("settings-roles-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="settings-roles-89"
            onClick={(event) => ui.activate("settings-roles-89", event)}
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
              data-native-key="settings-roles-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="settings-roles-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="settings-roles-92"
              ></path>
            </svg>
            {ui.text("settings-roles-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            className={ui.className("settings-roles-94", "on")}
            aria-current={"page"}
            title={"Opens the Users & permissions tab"}
            data-native-key="settings-roles-94"
            onClick={(event) => ui.activate("settings-roles-94", event)}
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
              data-native-key="settings-roles-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="settings-roles-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="settings-roles-97"></path>
            </svg>
            {ui.text("settings-roles-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="settings-roles-99"
            onClick={(event) => ui.activate("settings-roles-99", event)}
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
              data-native-key="settings-roles-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="settings-roles-101"
              ></path>
            </svg>
            {ui.text("settings-roles-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="settings-roles-103"
            onClick={(event) => ui.activate("settings-roles-103", event)}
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
              data-native-key="settings-roles-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="settings-roles-105"></path>
            </svg>
            {ui.text("settings-roles-106", "System activity")}
            <span className={ui.className("settings-roles-107", "nw")} data-native-key="settings-roles-107">
              {ui.text("settings-roles-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="settings-roles-109"
            onClick={(event) => ui.activate("settings-roles-109", event)}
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
              data-native-key="settings-roles-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="settings-roles-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="settings-roles-112"></path>
            </svg>
            {ui.text("settings-roles-113", "Reporting timings")}
            <span className={ui.className("settings-roles-114", "nw")} data-native-key="settings-roles-114">
              {ui.text("settings-roles-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="settings-roles-116"
            onClick={(event) => ui.activate("settings-roles-116", event)}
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
              data-native-key="settings-roles-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-roles-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="settings-roles-119"
              ></path>
            </svg>
            {ui.text("settings-roles-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="settings-roles-121"
            onClick={(event) => ui.activate("settings-roles-121", event)}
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
              data-native-key="settings-roles-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="settings-roles-123"
              ></path>
            </svg>
            {ui.text("settings-roles-124", "Trash")}
            <span className={ui.className("settings-roles-125", "nw")} data-native-key="settings-roles-125">
              {ui.text("settings-roles-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("settings-roles-127", "\n  ")}
        <div
          className={ui.className("settings-roles-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="settings-roles-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("settings-roles-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="settings-roles-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="settings-roles-131">
            <div
              className={ui.className("settings-roles-132", "ws-name")}
              data-native-key="settings-roles-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("settings-roles-134", "ws-meta")}
              data-native-key="settings-roles-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("settings-roles-136", "\n")}
      </aside>
      {ui.text("settings-roles-137", "\n")}
      <div className={ui.className("settings-roles-138", "main")} data-native-key="settings-roles-138">
        {ui.text("settings-roles-139", "\n  ")}
        <header className={ui.className("settings-roles-140", "top")} data-native-key="settings-roles-140">
          {ui.text("settings-roles-141", "\n    ")}
          <div
            className={ui.className("settings-roles-142", "crumb")}
            id={"crumb"}
            data-native-key="settings-roles-142"
          >
            {ui.text("settings-roles-143", "Workspace › ")}
            <b data-native-key="settings-roles-144">{ui.text("settings-roles-145", "Settings")}</b>
          </div>
          {ui.text("settings-roles-146", "\n    ")}
          <div
            className={ui.className("settings-roles-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="settings-roles-147"
            onClick={(event) => ui.activate("settings-roles-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="settings-roles-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="settings-roles-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="settings-roles-150"></path>
            </svg>
            {ui.text("settings-roles-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("settings-roles-152", "\n    ")}
          {ui.text("settings-roles-153", "\n    ")}
          <div
            className={ui.className("settings-roles-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="settings-roles-154"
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
              data-native-key="settings-roles-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="settings-roles-156"
              ></path>
            </svg>
            <span
              className={ui.className("settings-roles-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="settings-roles-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="settings-roles-159">
              <b data-native-key="settings-roles-160">{ui.identity("name")}</b>
              <small data-native-key="settings-roles-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("settings-roles-164", "\n  ")}
        </header>
        {ui.text("settings-roles-165", "\n  ")}
        <div
          className={ui.className("settings-roles-166", "wrap")}
          id={"view"}
          data-native-key="settings-roles-166"
        >
          <div className={ui.className("settings-roles-167", "hd")} data-native-key="settings-roles-167">
            <div data-native-key="settings-roles-168">
              <h1 data-native-key="settings-roles-169">
                {ui.heading("settings-roles-170", "Set")}
                <em data-native-key="settings-roles-171">{ui.text("settings-roles-172", "tings.")}</em>
              </h1>
              <div className={ui.className("settings-roles-173", "sub")} data-native-key="settings-roles-173">
                {ui.text(
                  "settings-roles-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav className={ui.className("settings-roles-175", "snav")} data-native-key="settings-roles-175">
            <a
              data-st={"general"}
              data-native-key="settings-roles-176"
              onClick={(event) => ui.activate("settings-roles-176", event)}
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
                data-native-key="settings-roles-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-roles-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-roles-179"
                ></path>
              </svg>
              {ui.text("settings-roles-180", "General")}
            </a>
            <a
              data-st={"roles"}
              className={ui.className("settings-roles-181", "on")}
              data-native-key="settings-roles-181"
              onClick={(event) => ui.activate("settings-roles-181", event)}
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
                data-native-key="settings-roles-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-roles-183"
                ></path>
              </svg>
              {ui.text("settings-roles-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              data-native-key="settings-roles-185"
              onClick={(event) => ui.activate("settings-roles-185", event)}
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
                data-native-key="settings-roles-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-roles-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-roles-188"></path>
              </svg>
              {ui.text("settings-roles-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-roles-190"
              onClick={(event) => ui.activate("settings-roles-190", event)}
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
                data-native-key="settings-roles-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-roles-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-roles-193"></path>
              </svg>
              {ui.text("settings-roles-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-roles-195"
              onClick={(event) => ui.activate("settings-roles-195", event)}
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
                data-native-key="settings-roles-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-roles-197"
                ></path>
              </svg>
              {ui.text("settings-roles-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="settings-roles-199"
              onClick={(event) => ui.activate("settings-roles-199", event)}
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
                data-native-key="settings-roles-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-roles-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-roles-202"
                ></path>
              </svg>
              {ui.text("settings-roles-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              data-native-key="settings-roles-204"
              onClick={(event) => ui.activate("settings-roles-204", event)}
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
                data-native-key="settings-roles-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-roles-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-roles-207"
                ></path>
              </svg>
              {ui.text("settings-roles-208", "Offices")}
            </a>
          </nav>
          <div
            data-v4set={"roles"}
            data-native-key="settings-roles-209"
          >
            <div
              className={ui.className("settings-roles-210", "panel v4p")}
              data-native-key="settings-roles-210"
            >
              <h3
                data-native-key="settings-roles-211"
                onClick={(event) => ui.fold("settings-roles-211", event)}
              >
                {ui.text("settings-roles-212", "What each role can do")}
              </h3>
              <div
                className={ui.className("settings-roles-213", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-roles-213"
              >
                <b data-native-key="settings-roles-214">{ui.text("settings-roles-215", "Own")}</b>
                {ui.text("settings-roles-216", " = records they own · ")}
                <b data-native-key="settings-roles-217">{ui.text("settings-roles-218", "Team")}</b>
                {ui.text("settings-roles-219", " = records of people who report to them · ")}
                <b data-native-key="settings-roles-220">{ui.text("settings-roles-221", "Full access")}</b>
                {ui.text("settings-roles-222", " = everything. ")}
                <b data-native-key="settings-roles-223">{ui.text("settings-roles-224", "No access")}</b>
                {ui.text(
                  "settings-roles-225",
                  " hides the page from that role’s menu. Admins always keep full access to Settings and System activity.",
                )}
              </div>
              {ui.newRolePanel()}
              <div className={ui.className("settings-roles-233", "tw")} data-native-key="settings-roles-233">
                {ui.permissionsMatrix()}
              </div>
            </div>
            <div
              className={ui.className("settings-roles-1057", "panel v4p")}
              data-native-key="settings-roles-1057"
            >
              <h3
                data-native-key="settings-roles-1058"
                onClick={(event) => ui.fold("settings-roles-1058", event)}
              >
                {ui.text("settings-roles-1059", "People and roles")}
              </h3>
              <div
                className={ui.className("settings-roles-1060", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-roles-1060"
              >
                {ui.text(
                  "settings-roles-1061",
                  "Changing a role takes effect at the person’s next sign-in. Grid always keeps at least one admin.",
                )}
              </div>
              <div
                className={ui.className("settings-roles-1062", "tw")}
                data-native-key="settings-roles-1062"
              >
                {ui.usersTable()}
              </div>
            </div>
            <div
              className={ui.className("settings-roles-1476", "panel v4p")}
              data-native-key="settings-roles-1476"
            >
              <h3
                data-native-key="settings-roles-1477"
                onClick={(event) => ui.fold("settings-roles-1477", event)}
              >
                {ui.text("settings-roles-1478", "Change history")}
              </h3>
              <div
                className={ui.className("settings-roles-1479", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-roles-1479"
              >
                {ui.text("settings-roles-1480", "Every change here is also written to System Activity.")}
              </div>
              <div
                className={ui.className("settings-roles-1481", "hist")}
                data-native-key="settings-roles-1481"
              >
                {ui.permissionHistory()}
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-roles-1492", "v4bar")}
            id={"v4bar"}
            data-native-key="settings-roles-1492"
          >
            <span data-native-key="settings-roles-1493">
              {ui.text("settings-roles-1494", "All changes saved")}
            </span>
            <span
              className={ui.className("settings-roles-1495", "err")}
              id={"v4err"}
              data-native-key="settings-roles-1495"
            ></span>
            <span style={{ flex: "1" }} data-native-key="settings-roles-1496"></span>
            <button
              className={ui.className("settings-roles-1497", "btn sm")}
              id={"v4disc"}
              disabled={ui.disabled("settings-roles-1497", true)}
              type={"button"}
              data-native-key="settings-roles-1497"
              onClick={(event) => ui.activate("settings-roles-1497", event)}
            >
              {ui.text("settings-roles-1498", "Discard")}
            </button>
            <button
              className={ui.className("settings-roles-1499", "btn pri sm")}
              id={"v4save"}
              disabled={ui.disabled("settings-roles-1499", true)}
              type={"button"}
              data-native-key="settings-roles-1499"
              onClick={(event) => ui.activate("settings-roles-1499", event)}
            >
              {ui.text("settings-roles-1500", "Save changes")}
            </button>
          </div>
        </div>
        {ui.text("settings-roles-1501", "\n")}
      </div>
      {ui.text("settings-roles-1502", "\n")}
      <div
        className={ui.className("settings-roles-1503", "toast")}
        id={"toast"}
        data-native-key="settings-roles-1503"
      ></div>
      {ui.text("settings-roles-1504", "\n\n\n\n")}
    </div>
  );
}

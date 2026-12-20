import Snav from "./settings-roles/Snav"
import Side from "./settings-roles/Side"
import Main from "./settings-roles/Main"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SettingsRolesScreen({ ui, shell = false , contentOnly = false }) {
  if (shell)
    return (
      <div className={ui.className("settings-roles-166", "wrap")} id={"view"} data-native-key="settings-roles-166">
        {!contentOnly && (<div className={ui.className("settings-roles-167", "hd")} data-native-key="settings-roles-167">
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
        </div>)}
        {!contentOnly && (<Snav ui={ui} />)}
        <div data-v4set={"roles"} data-native-key="settings-roles-209">
          <div className={ui.className("settings-roles-210", "panel v4p")} data-native-key="settings-roles-210">
            <h3 data-native-key="settings-roles-211" onClick={(event) => ui.fold("settings-roles-211", event)}>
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
          <div className={ui.className("settings-roles-1057", "panel v4p")} data-native-key="settings-roles-1057">
            <h3 data-native-key="settings-roles-1058" onClick={(event) => ui.fold("settings-roles-1058", event)}>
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
            <div className={ui.className("settings-roles-1062", "tw")} data-native-key="settings-roles-1062">
              {ui.usersTable()}
            </div>
          </div>
          <div className={ui.className("settings-roles-1476", "panel v4p")} data-native-key="settings-roles-1476">
            <h3 data-native-key="settings-roles-1477" onClick={(event) => ui.fold("settings-roles-1477", event)}>
              {ui.text("settings-roles-1478", "Change history")}
            </h3>
            <div
              className={ui.className("settings-roles-1479", "note")}
              style={{ margin: "-4px 0 12px" }}
              data-native-key="settings-roles-1479"
            >
              {ui.text("settings-roles-1480", "Every change here is also written to System Activity.")}
            </div>
            <div className={ui.className("settings-roles-1481", "hist")} data-native-key="settings-roles-1481">
              {ui.permissionHistory()}
            </div>
          </div>
        </div>
        <div
          className={ui.className("settings-roles-1492", "v4bar")}
          id={"v4bar"}
          data-native-key="settings-roles-1492"
        >
          <span data-native-key="settings-roles-1493">{ui.text("settings-roles-1494", "All changes saved")}</span>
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
    )
  return (
    <div className="native-document native-shared" data-native-screen="settings-roles">
      <Side ui={ui} />
      {ui.text("settings-roles-137", "\n")}
      <Main ui={ui} />
      {ui.text("settings-roles-1502", "\n")}
      <div
        className={ui.className("settings-roles-1503", "toast")}
        id={"toast"}
        data-native-key="settings-roles-1503"
      ></div>
      {ui.text("settings-roles-1504", "\n\n\n\n")}
    </div>
  )
}

import V4org from "./V4org"

export default function Ppbody({ ui }) {
  return (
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
      <V4org ui={ui} />
    </div>
  )
}

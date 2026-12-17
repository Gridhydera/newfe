import VmGrid from "./VmGrid"
import DivBlock2 from "./DivBlock2"

export default function V11box({ ui }) {
  return (
    <div className={ui.className("lead-detail-375", "card v11box")} id={"visitCard"} data-native-key="lead-detail-375">
      <h3
        className={ui.className("lead-detail-376", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="lead-detail-376"
        onClick={(event) => ui.fold("lead-detail-376", event)}
      >
        {ui.text("lead-detail-377", "Site visit — check-in / check-out ")}
        <small data-native-key="lead-detail-378">{ui.text("lead-detail-379", "Google Maps location · Nalgonda")}</small>
        <span
          className={ui.className("lead-detail-380", "mk")}
          hidden={ui.hasLiveLead}
          data-native-key="lead-detail-380"
        >
          {ui.text("lead-detail-381", "7")}
        </span>
        <span className={ui.className("lead-detail-382", "v7vc")} data-native-key="lead-detail-382">
          {ui.text("lead-detail-383", "0 check-ins on this lead")}
        </span>
        <button
          type={"button"}
          className={ui.className("lead-detail-384", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="lead-detail-384"
          onClick={(event) => ui.activate("lead-detail-384", event)}
        ></button>
      </h3>
      {ui.text("lead-detail-385", "\n  ")}
      <div className={ui.className("lead-detail-386", "vm-rules")} data-native-key="lead-detail-386">
        <div data-native-key="lead-detail-387">
          <span className={ui.className("lead-detail-388", "n")} data-native-key="lead-detail-388">
            {ui.text("lead-detail-389", "1")}
          </span>
          <div data-native-key="lead-detail-390">
            <b data-native-key="lead-detail-391">{ui.text("lead-detail-392", "Check in — at the site.")}</b>
            {ui.text(
              "lead-detail-393",
              " The app checks the workspace site radius; give a reason if you are outside it.",
            )}
          </div>
        </div>
        <div data-native-key="lead-detail-394">
          <span className={ui.className("lead-detail-395", "n")} data-native-key="lead-detail-395">
            {ui.text("lead-detail-396", "2")}
          </span>
          <div data-native-key="lead-detail-397">
            <b data-native-key="lead-detail-398">{ui.text("lead-detail-399", "Check out — from anywhere.")}</b>
            {ui.text(
              "lead-detail-400",
              " The visit records your check-out location. If location is unavailable, provide a reason.",
            )}
          </div>
        </div>
      </div>
      {ui.text("lead-detail-401", "\n  ")}
      <VmGrid ui={ui} />
      {ui.text("lead-detail-649", "\n  ")}
      <DivBlock2 ui={ui} />
      {ui.text("lead-detail-692", "\n")}
    </div>
  )
}

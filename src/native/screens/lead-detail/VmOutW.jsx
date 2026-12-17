import VfSteps from "./VfSteps"

export default function VmOutW({ ui }) {
  return (
    <div id={"vmOutW"} hidden={true} data-native-key="lead-detail-530">
      {ui.text("lead-detail-531", "\n        ")}
      <div className={ui.className("lead-detail-532", "vf-head")} data-native-key="lead-detail-532">
        <b data-native-key="lead-detail-533">{ui.text("lead-detail-534", "Log the visit while you are on it")}</b>
        <span data-native-key="lead-detail-535">
          {ui.text(
            "lead-detail-536",
            "Fill these in after check-in — then check out. Outcome and next step are required.",
          )}
        </span>
      </div>
      {ui.text("lead-detail-537", "\n        ")}
      <VfSteps ui={ui} />
      {ui.text("lead-detail-646", "\n      ")}
    </div>
  )
}

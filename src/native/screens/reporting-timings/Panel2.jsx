import Hist from "./Hist"

export default function Panel2({ ui }) {
  return (
    <div
      className={ui.className("reporting-timings-983", "panel")}
      style={{ padding: "16px 18px" }}
      data-native-key="reporting-timings-983"
    >
      <h3 data-native-key="reporting-timings-984" onClick={(event) => ui.fold("reporting-timings-984", event)}>
        {ui.text("reporting-timings-985", "Change history")}
      </h3>
      <Hist ui={ui} />
    </div>
  )
}

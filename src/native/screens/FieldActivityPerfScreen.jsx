import App from "./field-activity-perf/App"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function FieldActivityPerfScreen({ ui }) {
  return (
    <div className="native-document native-field" data-native-screen="field-activity-perf">
      <App ui={ui} />
      {ui.text("field-activity-perf-2329", "\n\n")}
      <div
        className={ui.className("field-activity-perf-2330", "toast")}
        id={"toast"}
        role={"status"}
        aria-live={"polite"}
        data-native-key="field-activity-perf-2330"
        onClick={(event) => ui.activate("field-activity-perf-2330", event)}
      ></div>
      {ui.text("field-activity-perf-2331", "\n\n\n\n\n\n")}
    </div>
  )
}

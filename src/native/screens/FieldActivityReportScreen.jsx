import App from "./field-activity-report/App"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function FieldActivityReportScreen({ ui }) {
  return (
    <div className="native-document native-field" data-native-screen="field-activity-report">
      <App ui={ui} />
      {ui.text("field-activity-report-2329", "\n\n")}
      <div
        className={ui.className("field-activity-report-2330", "toast")}
        id={"toast"}
        role={"status"}
        aria-live={"polite"}
        data-native-key="field-activity-report-2330"
        onClick={(event) => ui.activate("field-activity-report-2330", event)}
      ></div>
      {ui.text("field-activity-report-2331", "\n\n\n\n\n\n")}
    </div>
  )
}

import App from "./field-activity-checkins/App"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function FieldActivityCheckinsScreen({ ui }) {
  return (
    <div className="native-document native-field" data-native-screen="field-activity-checkins">
      <App ui={ui} />
      {ui.text("field-activity-checkins-2329", "\n\n")}
      <div
        className={ui.className("field-activity-checkins-2330", "toast")}
        id={"toast"}
        role={"status"}
        aria-live={"polite"}
        data-native-key="field-activity-checkins-2330"
        onClick={(event) => ui.activate("field-activity-checkins-2330", event)}
      ></div>
      {ui.text("field-activity-checkins-2331", "\n\n\n\n\n\n")}
    </div>
  )
}

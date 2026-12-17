import Leads from "./leads-retail/Leads"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadsRetailScreen({ ui, shell = false }) {
  return (
    <div
      className={`native-document native-outer${shell ? " native-lead-segment-shell" : ""}`}
      data-native-screen="leads-retail"
    >
      <Leads ui={ui} />
    </div>
  )
}

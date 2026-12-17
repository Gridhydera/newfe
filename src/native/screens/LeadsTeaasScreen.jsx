import Leads from "./leads-teaas/Leads"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function LeadsTeaasScreen({ ui, shell = false }) {
  return (
    <div
      className={`native-document native-outer${shell ? " native-lead-segment-shell" : ""}`}
      data-native-screen="leads-teaas"
    >
      <Leads ui={ui} />
    </div>
  )
}

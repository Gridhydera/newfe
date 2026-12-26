import SettingsTimingsScreen from "./SettingsTimingsScreen"

export default function ReportingTimingsScreen({ shell = false, contentOnly = false }) {
  if (shell) return <SettingsTimingsScreen shell={true} contentOnly={contentOnly} />
  return <SettingsTimingsScreen shell={false} contentOnly={contentOnly} />
}

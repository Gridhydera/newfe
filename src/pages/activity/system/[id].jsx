import { useRouter } from "next/router"
import AuthGate from "../../../components/AuthGate"
import SharedShell from "../../../native/SharedShell"
import ActivityEntryDetailPage from "../../../native/screens/system-activity/ActivityEntryDetailPage"

export default function SystemActivityEntryRoute() {
  const router = useRouter()
  const entryId = typeof router.query.id === "string" ? router.query.id : ""
  return (
    <AuthGate>
      <SharedShell name="system-activity">
        <ActivityEntryDetailPage entryId={entryId} />
      </SharedShell>
    </AuthGate>
  )
}

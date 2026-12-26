import { useRouter } from "next/router"
import AuthGate from "../../../../components/AuthGate"
import SharedShell from "../../../../native/SharedShell"
import PersonDayActivityPage from "../../../../native/screens/system-activity/PersonDayActivityPage"

export default function SystemActivityPersonDayRoute() {
  const router = useRouter()
  const personId = typeof router.query.personId === "string" ? router.query.personId : ""
  return (
    <AuthGate>
      <SharedShell name="system-activity">
        <PersonDayActivityPage personId={personId} />
      </SharedShell>
    </AuthGate>
  )
}

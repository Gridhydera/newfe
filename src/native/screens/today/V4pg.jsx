import V4hero from "./V4hero"
import V4grid2 from "./V4grid2"
import TodayAttendanceCard from "./TodayAttendanceCard"

export default function V4pg({ ui }) {
  return (
    <div className={ui.className("today-167", "v4pg")} data-native-key="today-167">
      <V4hero ui={ui} />
      <TodayAttendanceCard ui={ui} />
      <V4grid2 ui={ui} />
    </div>
  )
}

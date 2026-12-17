import QcardL1 from "./QcardL1"
import Qcard from "./Qcard"
import Qcard2 from "./Qcard2"

export default function Qgrid({ ui }) {
  return (
    <div className={ui.className("compare-197", "qgrid")} data-native-key="compare-197">
      <QcardL1 ui={ui} />
      <Qcard ui={ui} />
      <Qcard2 ui={ui} />
    </div>
  )
}

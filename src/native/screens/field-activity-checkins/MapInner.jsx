import MapSvg from "./MapSvg"
import { renderDivItem7 } from "./rows"
import data from "./data.json"

export default function MapInner({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-483", "map-inner")}
      id={"mapInner"}
      data-native-key="field-activity-checkins-483"
    >
      <MapSvg ui={ui} />
      <div
        className={ui.className("field-activity-checkins-577", "ov")}
        id={"overlays"}
        data-native-key="field-activity-checkins-577"
      >
        {data.divItem7.map((row) => renderDivItem7[row[0]](ui, row))}
      </div>
    </div>
  )
}

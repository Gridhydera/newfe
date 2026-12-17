import MapSvg from "./MapSvg"
import { renderDivItem8 } from "./rows"
import data from "./data.json"

export default function MapInner({ ui }) {
  return (
    <div
      className={ui.className("field-activity-perf-483", "map-inner")}
      id={"mapInner"}
      data-native-key="field-activity-perf-483"
    >
      <MapSvg ui={ui} />
      <div
        className={ui.className("field-activity-perf-577", "ov")}
        id={"overlays"}
        data-native-key="field-activity-perf-577"
      >
        {data.divItem8.map((row) => renderDivItem8[row[0]](ui, row))}
      </div>
    </div>
  )
}

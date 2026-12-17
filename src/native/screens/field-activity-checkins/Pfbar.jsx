import { renderButtonItem20 } from "./rows"
import data from "./data.json"

export default function Pfbar({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-1714", "pfbar")}
      data-native-key="field-activity-checkins-1714"
    >
      {ui.text("field-activity-checkins-1715", "\n        ")}
      <div
        className={ui.className("field-activity-checkins-1716", "pfpre")}
        id={"pfPre"}
        role={"group"}
        aria-label={"Dates"}
        data-native-key="field-activity-checkins-1716"
        onClick={(event) => ui.activate("field-activity-checkins-1716", event)}
      >
        {data.buttonItem20.map((row) => renderButtonItem20[row[0]](ui, row))}
      </div>
      {ui.text("field-activity-checkins-1729", "\n        ")}
      <label
        className={ui.className("field-activity-checkins-1730", "pff")}
        id={"pfDay"}
        data-native-key="field-activity-checkins-1730"
      >
        {ui.text("field-activity-checkins-1731", "Date ")}
        <input
          type={"date"}
          id={"pfDate"}
          min={ui.fieldActivityDateLimits().min}
          max={ui.fieldActivityDateLimits().max}
          data-native-key="field-activity-checkins-1732"
          value={ui.value("field-activity-checkins-1732", "")}
          onChange={(event) => ui.change("field-activity-checkins-1732", event.target.value, event)}
        />
      </label>
      {ui.text("field-activity-checkins-1733", "\n        ")}
      <span
        className={ui.className("field-activity-checkins-1734", "pff")}
        id={"pfRange"}
        hidden={true}
        data-native-key="field-activity-checkins-1734"
      >
        <label data-native-key="field-activity-checkins-1735">
          {ui.text("field-activity-checkins-1736", "From ")}
          <input
            type={"date"}
            id={"pfFrom"}
            min={ui.fieldActivityDateLimits().min}
            max={ui.fieldActivityDateLimits().max}
            data-native-key="field-activity-checkins-1737"
            value={ui.value("field-activity-checkins-1737", "")}
            onChange={(event) => ui.change("field-activity-checkins-1737", event.target.value, event)}
          />
        </label>
        <label data-native-key="field-activity-checkins-1738">
          {ui.text("field-activity-checkins-1739", "To ")}
          <input
            type={"date"}
            id={"pfTo"}
            min={ui.fieldActivityDateLimits().min}
            max={ui.fieldActivityDateLimits().max}
            data-native-key="field-activity-checkins-1740"
            value={ui.value("field-activity-checkins-1740", "")}
            onChange={(event) => ui.change("field-activity-checkins-1740", event.target.value, event)}
          />
        </label>
      </span>
      {ui.text("field-activity-checkins-1741", "\n        ")}
      <span
        className={ui.className("field-activity-checkins-1742", "pfgrow")}
        data-native-key="field-activity-checkins-1742"
      ></span>
      {ui.text("field-activity-checkins-1743", "\n        ")}
      <label
        className={ui.className("field-activity-checkins-1744", "pff")}
        data-native-key="field-activity-checkins-1744"
      >
        {ui.text("field-activity-checkins-1745", "Viewing as ")}
        <select
          id={"pfAs"}
          data-native-key="field-activity-checkins-1746"
          value={ui.value("field-activity-checkins-1746", "admin")}
          onChange={(event) => ui.change("field-activity-checkins-1746", event.target.value, event)}
        >
          <option data-native-key="field-activity-checkins-1747">
            {ui.text("field-activity-checkins-1748", "Admin · Rajender Reddy")}
          </option>
          <option data-native-key="field-activity-checkins-1749">
            {ui.text("field-activity-checkins-1750", "Manager · Dhiraj")}
          </option>
          <option data-native-key="field-activity-checkins-1751">
            {ui.text("field-activity-checkins-1752", "Member · Sneha Verma")}
          </option>
        </select>
      </label>
      {ui.text("field-activity-checkins-1753", "\n      ")}
    </div>
  )
}

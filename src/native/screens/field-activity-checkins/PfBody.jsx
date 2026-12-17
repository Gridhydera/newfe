import { renderPfr, renderPfr2, renderPfr3, renderPfr4, renderPfr5 } from "./blocks"

export default function PfBody({ ui }) {
  return (
    <tbody id={"pfBody"} data-native-key="field-activity-checkins-1887">
      {ui.rows(
        "field-activity-checkins-1887",
        <>
          {ui.visible("field-activity-checkins-1888") && renderPfr(ui)}
          {ui.visible("field-activity-checkins-1974") && renderPfr2(ui)}
          {ui.visible("field-activity-checkins-2053") && renderPfr3(ui)}
          {ui.visible("field-activity-checkins-2139") && renderPfr4(ui)}
          {ui.visible("field-activity-checkins-2211") && renderPfr5(ui)}
          {ui.visible("field-activity-checkins-2281") && (
            <tr
              className={ui.className("field-activity-checkins-2281", "pfr dim")}
              data-pid={"naresh"}
              data-native-key="field-activity-checkins-2281"
              onClick={(event) => ui.activate("field-activity-checkins-2281", event)}
            >
              <th
                scope={"row"}
                data-native-key="field-activity-checkins-2282"
                onClick={(event) => ui.activate("field-activity-checkins-2282", event)}
              >
                <div
                  className={ui.className("field-activity-checkins-2283", "pfp")}
                  data-native-key="field-activity-checkins-2283"
                >
                  <span
                    className={ui.className("field-activity-checkins-2284", "pfav")}
                    style={{ background: "#3D7A6B" }}
                    data-native-key="field-activity-checkins-2284"
                  >
                    {ui.text("field-activity-checkins-2285", "AP")}
                  </span>
                  <div data-native-key="field-activity-checkins-2286">
                    <b data-native-key="field-activity-checkins-2287">
                      {ui.text("field-activity-checkins-2288", "Amit Patil")}
                    </b>
                    <small data-native-key="field-activity-checkins-2289">
                      {ui.text("field-activity-checkins-2290", "Field Sales Engineer · Maharashtra")}
                    </small>
                  </div>
                </div>
              </th>
              <td
                colSpan={"7"}
                className={ui.className("field-activity-checkins-2291", "pfmut")}
                data-native-key="field-activity-checkins-2291"
              >
                {ui.text("field-activity-checkins-2292", "Not checked in · was due by 09:30 · reporting time 09:00")}
              </td>
              <td data-native-key="field-activity-checkins-2293">
                <span
                  className={ui.className("field-activity-checkins-2294", "pill st-miss")}
                  data-native-key="field-activity-checkins-2294"
                >
                  {ui.text("field-activity-checkins-2295", "Not checked in")}
                </span>
              </td>
            </tr>
          )}
        </>,
      )}
    </tbody>
  )
}

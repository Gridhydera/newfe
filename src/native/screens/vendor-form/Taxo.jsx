import {
  renderListItem11,
  renderListItem12,
  renderListItem13,
  renderListItem14,
  renderListItem15,
  renderListItem16,
  renderListItem17,
  renderListItem18,
  renderListItem19,
  renderListItem20,
  renderListItem21,
  renderListItem22,
  renderListItem23,
  renderListItem24,
  renderListItem25,
} from "./rows"
import data from "./data.json"

export default function Taxo({ ui }) {
  return (
    <div className={ui.className("vendor-form-802", "taxo")} data-native-key="vendor-form-802">
      {ui.visible("vendor-form-803") && (
        <div className={ui.className("vendor-form-803", "tc")} data-native-key="vendor-form-803">
          <h5 data-native-key="vendor-form-804">
            {ui.text("vendor-form-805", "Cylinders & LPG")}
            <span data-native-key="vendor-form-806">{ui.text("vendor-form-807", "58")}</span>
          </h5>
          <ul data-native-key="vendor-form-808">{data.listItem11.map((row) => renderListItem11[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-845") && (
        <div className={ui.className("vendor-form-845", "tc")} data-native-key="vendor-form-845">
          <h5 data-native-key="vendor-form-846">
            {ui.text("vendor-form-847", "Vaporisers")}
            <span data-native-key="vendor-form-848">{ui.text("vendor-form-849", "34")}</span>
          </h5>
          <ul data-native-key="vendor-form-850">{data.listItem12.map((row) => renderListItem12[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-879") && (
        <div className={ui.className("vendor-form-879", "tc")} data-native-key="vendor-form-879">
          <h5 data-native-key="vendor-form-880">
            {ui.text("vendor-form-881", "Burners")}
            <span data-native-key="vendor-form-882">{ui.text("vendor-form-883", "57")}</span>
          </h5>
          <ul data-native-key="vendor-form-884">{data.listItem13.map((row) => renderListItem13[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-929") && (
        <div className={ui.className("vendor-form-929", "tc")} data-native-key="vendor-form-929">
          <h5 data-native-key="vendor-form-930">
            {ui.text("vendor-form-931", "Gas trains & controls")}
            <span data-native-key="vendor-form-932">{ui.text("vendor-form-933", "39")}</span>
          </h5>
          <ul data-native-key="vendor-form-934">{data.listItem14.map((row) => renderListItem14[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-959") && (
        <div className={ui.className("vendor-form-959", "tc")} data-native-key="vendor-form-959">
          <h5 data-native-key="vendor-form-960">
            {ui.text("vendor-form-961", "Manifolds & LOT")}
            <span data-native-key="vendor-form-962">{ui.text("vendor-form-963", "36")}</span>
          </h5>
          <ul data-native-key="vendor-form-964">{data.listItem15.map((row) => renderListItem15[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-989") && (
        <div className={ui.className("vendor-form-989", "tc")} data-native-key="vendor-form-989">
          <h5 data-native-key="vendor-form-990">
            {ui.text("vendor-form-991", "Filters & strainers")}
            <span data-native-key="vendor-form-992">{ui.text("vendor-form-993", "28")}</span>
          </h5>
          <ul data-native-key="vendor-form-994">{data.listItem16.map((row) => renderListItem16[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-1011") && (
        <div className={ui.className("vendor-form-1011", "tc")} data-native-key="vendor-form-1011">
          <h5 data-native-key="vendor-form-1012">
            {ui.text("vendor-form-1013", "Regulators")}
            <span data-native-key="vendor-form-1014">{ui.text("vendor-form-1015", "25")}</span>
          </h5>
          <ul data-native-key="vendor-form-1016">{data.listItem17.map((row) => renderListItem17[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-1037") && (
        <div className={ui.className("vendor-form-1037", "tc")} data-native-key="vendor-form-1037">
          <h5 data-native-key="vendor-form-1038">
            {ui.text("vendor-form-1039", "Valves")}
            <span data-native-key="vendor-form-1040">{ui.text("vendor-form-1041", "71")}</span>
          </h5>
          <ul data-native-key="vendor-form-1042">{data.listItem18.map((row) => renderListItem18[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-1071") && (
        <div className={ui.className("vendor-form-1071", "tc")} data-native-key="vendor-form-1071">
          <h5 data-native-key="vendor-form-1072">
            {ui.text("vendor-form-1073", "Pipes & fittings")}
            <span data-native-key="vendor-form-1074">{ui.text("vendor-form-1075", "198")}</span>
          </h5>
          <ul data-native-key="vendor-form-1076">{data.listItem19.map((row) => renderListItem19[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-1137") && (
        <div className={ui.className("vendor-form-1137", "tc")} data-native-key="vendor-form-1137">
          <h5 data-native-key="vendor-form-1138">
            {ui.text("vendor-form-1139", "Gauges & instruments")}
            <span data-native-key="vendor-form-1140">{ui.text("vendor-form-1141", "35")}</span>
          </h5>
          <ul data-native-key="vendor-form-1142">{data.listItem20.map((row) => renderListItem20[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-1167") && (
        <div className={ui.className("vendor-form-1167", "tc")} data-native-key="vendor-form-1167">
          <h5 data-native-key="vendor-form-1168">
            {ui.text("vendor-form-1169", "Detection & safety")}
            <span data-native-key="vendor-form-1170">{ui.text("vendor-form-1171", "37")}</span>
          </h5>
          <ul data-native-key="vendor-form-1172">{data.listItem21.map((row) => renderListItem21[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-1201") && (
        <div className={ui.className("vendor-form-1201", "tc")} data-native-key="vendor-form-1201">
          <h5 data-native-key="vendor-form-1202">
            {ui.text("vendor-form-1203", "Electrical & cables")}
            <span data-native-key="vendor-form-1204">{ui.text("vendor-form-1205", "39")}</span>
          </h5>
          <ul data-native-key="vendor-form-1206">{data.listItem22.map((row) => renderListItem22[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-1235") && (
        <div className={ui.className("vendor-form-1235", "tc")} data-native-key="vendor-form-1235">
          <h5 data-native-key="vendor-form-1236">
            {ui.text("vendor-form-1237", "Boilers & heaters")}
            <span data-native-key="vendor-form-1238">{ui.text("vendor-form-1239", "6")}</span>
          </h5>
          <ul data-native-key="vendor-form-1240">
            <li data-native-key="vendor-form-1241">
              {ui.text("vendor-form-1242", "Packaged boilers")}
              <span data-native-key="vendor-form-1243">{ui.text("vendor-form-1244", "2")}</span>
            </li>
            <li data-native-key="vendor-form-1245">
              {ui.text("vendor-form-1246", "Hot-water generators & heaters")}
              <span data-native-key="vendor-form-1247">{ui.text("vendor-form-1248", "2")}</span>
            </li>
            <li data-native-key="vendor-form-1249">
              {ui.text("vendor-form-1250", "Boiler tests & mounted instruments")}
              <span data-native-key="vendor-form-1251">{ui.text("vendor-form-1252", "2")}</span>
            </li>
          </ul>
        </div>
      )}
      {ui.visible("vendor-form-1253") && (
        <div className={ui.className("vendor-form-1253", "tc")} data-native-key="vendor-form-1253">
          <h5 data-native-key="vendor-form-1254">
            {ui.text("vendor-form-1255", "Civil & fabrication")}
            <span data-native-key="vendor-form-1256">{ui.text("vendor-form-1257", "74")}</span>
          </h5>
          <ul data-native-key="vendor-form-1258">{data.listItem23.map((row) => renderListItem23[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-1295") && (
        <div className={ui.className("vendor-form-1295", "tc")} data-native-key="vendor-form-1295">
          <h5 data-native-key="vendor-form-1296">
            {ui.text("vendor-form-1297", "Services & labour")}
            <span data-native-key="vendor-form-1298">{ui.text("vendor-form-1299", "51")}</span>
          </h5>
          <ul data-native-key="vendor-form-1300">{data.listItem24.map((row) => renderListItem24[row[0]](ui, row))}</ul>
        </div>
      )}
      {ui.visible("vendor-form-1325") && (
        <div className={ui.className("vendor-form-1325", "tc")} data-native-key="vendor-form-1325">
          <h5 data-native-key="vendor-form-1326">
            {ui.text("vendor-form-1327", "Adjustments")}
            <span data-native-key="vendor-form-1328">{ui.text("vendor-form-1329", "5")}</span>
          </h5>
          <ul data-native-key="vendor-form-1330">
            <li data-native-key="vendor-form-1331">
              {ui.text("vendor-form-1332", "Energy-saving & recovery equipment")}
              <span data-native-key="vendor-form-1333">{ui.text("vendor-form-1334", "2")}</span>
            </li>
            <li data-native-key="vendor-form-1335">
              {ui.text("vendor-form-1336", "Charges & adjustments")}
              <span data-native-key="vendor-form-1337">{ui.text("vendor-form-1338", "3")}</span>
            </li>
          </ul>
        </div>
      )}
      {ui.visible("vendor-form-1339") && (
        <div className={ui.className("vendor-form-1339", "tc")} data-native-key="vendor-form-1339">
          <h5 data-native-key="vendor-form-1340">
            {ui.text("vendor-form-1341", "Other")}
            <span data-native-key="vendor-form-1342">{ui.text("vendor-form-1343", "134")}</span>
          </h5>
          <ul data-native-key="vendor-form-1344">{data.listItem25.map((row) => renderListItem25[row[0]](ui, row))}</ul>
        </div>
      )}
    </div>
  )
}

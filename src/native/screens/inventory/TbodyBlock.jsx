import {
  renderCell9,
  renderCell10,
  renderCell11,
  renderCell12,
  renderCell13,
  renderCell14,
  renderCell15,
  renderCell16,
  renderCell17,
  renderCell18,
  renderCell19,
  renderCell20,
  renderCell21,
  renderCell22,
  renderCell23,
} from "./rows"
import data from "./data.json"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="inventory-304">
      {ui.rows(
        "inventory-304",
        <>
          {ui.visible("inventory-305") && (
            <tr
              className={ui.className("inventory-305", "v101row")}
              data-v101item={'1/2" Omega M x F T Handle Ball valve'}
              data-native-key="inventory-305"
              onClick={(event) => ui.activate("inventory-305", event)}
            >
              <td data-native-key="inventory-306">
                <b className={ui.className("inventory-307", "co")} data-native-key="inventory-307">
                  {ui.text("inventory-308", '1/2" Omega M x F T Handle Ball valve')}
                </b>
                <span className={ui.className("inventory-309", "sub mono")} data-native-key="inventory-309">
                  {ui.text("inventory-310", "no SKU · HSN 8481 · No.")}
                </span>
              </td>
              <td data-native-key="inventory-311">
                {ui.text("inventory-312", "Valves")}
                <span className={ui.className("inventory-313", "sub")} data-native-key="inventory-313">
                  {ui.text("inventory-314", "Ball valves – stainless & brass (Omega, threaded)")}
                </span>
              </td>
              <td className={ui.className("inventory-315", "r mono")} data-native-key="inventory-315">
                {ui.text("inventory-316", "30")}
                <span className={ui.className("inventory-317", "sub")} data-native-key="inventory-317">
                  {ui.text("inventory-318", "4 reserved")}
                </span>
              </td>
              {data.cell9.map((row) => renderCell9[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-334") && (
            <tr
              className={ui.className("inventory-334", "v101row")}
              data-v101item={"10 Point VOT Manifold"}
              data-native-key="inventory-334"
              onClick={(event) => ui.activate("inventory-334", event)}
            >
              <td data-native-key="inventory-335">
                <b className={ui.className("inventory-336", "co")} data-native-key="inventory-336">
                  {ui.text("inventory-337", "10 Point VOT Manifold")}
                </b>
                <span className={ui.className("inventory-338", "sub mono")} data-native-key="inventory-338">
                  {ui.text("inventory-339", "no SKU · HSN 73041190 · No.")}
                </span>
              </td>
              {data.cell10.map((row) => renderCell10[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-361") && (
            <tr
              className={ui.className("inventory-361", "v101row")}
              data-v101item={"2+2 Cyl Manifold with Ambient Air Vaporizer 15Kg/hr with Stand by regulation"}
              data-native-key="inventory-361"
              onClick={(event) => ui.activate("inventory-361", event)}
            >
              <td data-native-key="inventory-362">
                <b className={ui.className("inventory-363", "co")} data-native-key="inventory-363">
                  {ui.text(
                    "inventory-364",
                    "2+2 Cyl Manifold with Ambient Air Vaporizer 15Kg/hr with Stand by regulation",
                  )}
                </b>
                <span className={ui.className("inventory-365", "sub mono")} data-native-key="inventory-365">
                  {ui.text("inventory-366", "no SKU · HSN 841950 · No. · ")}
                  <span className={ui.className("inventory-367", "v101sn")} data-native-key="inventory-367">
                    {ui.text("inventory-368", "serial nos.")}
                  </span>
                </span>
              </td>
              {data.cell11.map((row) => renderCell11[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-390") && (
            <tr
              className={ui.className("inventory-390", "v101row")}
              data-v101item={'3/8" Omega Enolgas ball valve M x F'}
              data-native-key="inventory-390"
              onClick={(event) => ui.activate("inventory-390", event)}
            >
              <td data-native-key="inventory-391">
                <b className={ui.className("inventory-392", "co")} data-native-key="inventory-392">
                  {ui.text("inventory-393", '3/8" Omega Enolgas ball valve M x F')}
                </b>
                <span className={ui.className("inventory-394", "sub mono")} data-native-key="inventory-394">
                  {ui.text("inventory-395", "no SKU · HSN 8481 · No.")}
                </span>
              </td>
              {data.cell12.map((row) => renderCell12[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-417") && (
            <tr
              className={ui.className("inventory-417", "v101row")}
              data-v101item={
                "Class 300 Fire Safe ball Valve,Y Strainer, Sight Glass Indicator for LPG Liquid Line 25MM"
              }
              data-native-key="inventory-417"
              onClick={(event) => ui.activate("inventory-417", event)}
            >
              <td data-native-key="inventory-418">
                <b className={ui.className("inventory-419", "co")} data-native-key="inventory-419">
                  {ui.text(
                    "inventory-420",
                    "Class 300 Fire Safe ball Valve,Y Strainer, Sight Glass Indicator for LPG Liquid Line 25MM",
                  )}
                </b>
                <span className={ui.className("inventory-421", "sub mono")} data-native-key="inventory-421">
                  {ui.text("inventory-422", "AVIN-0005 · HSN 848100 · No.")}
                </span>
              </td>
              {data.cell13.map((row) => renderCell13[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-444") && (
            <tr
              className={ui.className("inventory-444", "v101row")}
              data-v101item={"FM060000-D20 Madas Make, Gas Filter"}
              data-native-key="inventory-444"
              onClick={(event) => ui.activate("inventory-444", event)}
            >
              <td data-native-key="inventory-445">
                <b className={ui.className("inventory-446", "co")} data-native-key="inventory-446">
                  {ui.text("inventory-447", "FM060000-D20 Madas Make, Gas Filter")}
                </b>
                <span className={ui.className("inventory-448", "sub mono")} data-native-key="inventory-448">
                  {ui.text("inventory-449", "no SKU · HSN 84169000 · No.")}
                </span>
              </td>
              {data.cell14.map((row) => renderCell14[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-470") && (
            <tr
              className={ui.className("inventory-470", "v101row")}
              data-v101item={"GAS MULTI BLOCK"}
              data-native-key="inventory-470"
              onClick={(event) => ui.activate("inventory-470", event)}
            >
              <td data-native-key="inventory-471">
                <b className={ui.className("inventory-472", "co")} data-native-key="inventory-472">
                  {ui.text("inventory-473", "GAS MULTI BLOCK")}
                </b>
                <span className={ui.className("inventory-474", "sub mono")} data-native-key="inventory-474">
                  {ui.text("inventory-475", "no SKU · HSN 996812 · No.")}
                </span>
              </td>
              {data.cell15.map((row) => renderCell15[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-497") && (
            <tr
              className={ui.className("inventory-497", "v101row")}
              data-v101item={"Glycerin Filled Bourdon Tube Pressure Gauge 0 to 21 Kg/cm2"}
              data-native-key="inventory-497"
              onClick={(event) => ui.activate("inventory-497", event)}
            >
              <td data-native-key="inventory-498">
                <b className={ui.className("inventory-499", "co")} data-native-key="inventory-499">
                  {ui.text("inventory-500", "Glycerin Filled Bourdon Tube Pressure Gauge 0 to 21 Kg/cm2")}
                </b>
                <span className={ui.className("inventory-501", "sub mono")} data-native-key="inventory-501">
                  {ui.text("inventory-502", "LOTMF-PG21IPN40-2210 · HSN 90262000 · No.")}
                </span>
              </td>
              {data.cell16.map((row) => renderCell16[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-523") && (
            <tr
              className={ui.className("inventory-523", "v101row")}
              data-v101item={"Pop Action Type Safety Relief Valve 16 Bar with Isolation Valve"}
              data-native-key="inventory-523"
              onClick={(event) => ui.activate("inventory-523", event)}
            >
              {data.cell17.map((row) => renderCell17[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-548") && (
            <tr
              className={ui.className("inventory-548", "v101row")}
              data-v101item={"Pressure Gauge 0 - 400 m Bar"}
              data-native-key="inventory-548"
              onClick={(event) => ui.activate("inventory-548", event)}
            >
              <td data-native-key="inventory-549">
                <b className={ui.className("inventory-550", "co")} data-native-key="inventory-550">
                  {ui.text("inventory-551", "Pressure Gauge 0 - 400 m Bar")}
                </b>
                <span className={ui.className("inventory-552", "sub mono")} data-native-key="inventory-552">
                  {ui.text("inventory-553", "VSSPG-400LP · HSN 90262000 · No.")}
                </span>
              </td>
              {data.cell18.map((row) => renderCell18[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-574") && (
            <tr
              className={ui.className("inventory-574", "v101row")}
              data-v101item={"Pressure Reducing Station from 6 Bar to 30 mBar for flow up to 60 kg/hr"}
              data-native-key="inventory-574"
              onClick={(event) => ui.activate("inventory-574", event)}
            >
              <td data-native-key="inventory-575">
                <b className={ui.className("inventory-576", "co")} data-native-key="inventory-576">
                  {ui.text("inventory-577", "Pressure Reducing Station from 6 Bar to 30 mBar for flow up to 60 kg/hr")}
                </b>
                <span className={ui.className("inventory-578", "sub mono")} data-native-key="inventory-578">
                  {ui.text("inventory-579", "no SKU · HSN 90321090 · No. · ")}
                  <span className={ui.className("inventory-580", "v101sn")} data-native-key="inventory-580">
                    {ui.text("inventory-581", "serial nos.")}
                  </span>
                </span>
              </td>
              <td data-native-key="inventory-582">
                {ui.text("inventory-583", "Regulators")}
                <span className={ui.className("inventory-584", "sub")} data-native-key="inventory-584">
                  {ui.text("inventory-585", "Pressure reducing stations (Regu Right)")}
                </span>
              </td>
              <td className={ui.className("inventory-586", "r mono")} data-native-key="inventory-586">
                {ui.text("inventory-587", "2")}
                <span className={ui.className("inventory-588", "sub")} data-native-key="inventory-588">
                  {ui.text("inventory-589", "1 reserved")}
                </span>
              </td>
              {data.cell19.map((row) => renderCell19[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-604") && (
            <tr
              className={ui.className("inventory-604", "v101row")}
              data-v101item={"Regu Right Pressure Reducing Station - 16ERG1EGF15025"}
              data-native-key="inventory-604"
              onClick={(event) => ui.activate("inventory-604", event)}
            >
              <td data-native-key="inventory-605">
                <b className={ui.className("inventory-606", "co")} data-native-key="inventory-606">
                  {ui.text("inventory-607", "Regu Right Pressure Reducing Station - 16ERG1EGF15025")}
                </b>
                <span className={ui.className("inventory-608", "sub mono")} data-native-key="inventory-608">
                  {ui.text("inventory-609", "APR2-16ERG1EGF15025 · HSN 903210 · No. · ")}
                  <span className={ui.className("inventory-610", "v101sn")} data-native-key="inventory-610">
                    {ui.text("inventory-611", "serial nos.")}
                  </span>
                </span>
              </td>
              {data.cell20.map((row) => renderCell20[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-633") && (
            <tr
              className={ui.className("inventory-633", "v101row")}
              data-v101item={"Riello Gas Burner FS20"}
              data-native-key="inventory-633"
              onClick={(event) => ui.activate("inventory-633", event)}
            >
              <td data-native-key="inventory-634">
                <b className={ui.className("inventory-635", "co")} data-native-key="inventory-635">
                  {ui.text("inventory-636", "Riello Gas Burner FS20")}
                </b>
                <span className={ui.className("inventory-637", "sub mono")} data-native-key="inventory-637">
                  {ui.text("inventory-638", "no SKU · HSN 84162000 · No. · ")}
                  <span className={ui.className("inventory-639", "v101sn")} data-native-key="inventory-639">
                    {ui.text("inventory-640", "serial nos.")}
                  </span>
                </span>
              </td>
              <td data-native-key="inventory-641">
                {ui.text("inventory-642", "Burners")}
                <span className={ui.className("inventory-643", "sub")} data-native-key="inventory-643">
                  {ui.text("inventory-644", "Riello burners")}
                </span>
              </td>
              <td className={ui.className("inventory-645", "r mono")} data-native-key="inventory-645">
                {ui.text("inventory-646", "2")}
                <span className={ui.className("inventory-647", "sub")} data-native-key="inventory-647">
                  {ui.text("inventory-648", "1 reserved")}
                </span>
              </td>
              {data.cell21.map((row) => renderCell21[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-663") && (
            <tr
              className={ui.className("inventory-663", "v101row")}
              data-v101item={"Tecflame burner 439Kw"}
              data-native-key="inventory-663"
              onClick={(event) => ui.activate("inventory-663", event)}
            >
              <td data-native-key="inventory-664">
                <b className={ui.className("inventory-665", "co")} data-native-key="inventory-665">
                  {ui.text("inventory-666", "Tecflame burner 439Kw")}
                </b>
                <span className={ui.className("inventory-667", "sub mono")} data-native-key="inventory-667">
                  {ui.text("inventory-668", "DYDT-TF040HBS · HSN 84162000 · No. · ")}
                  <span className={ui.className("inventory-669", "v101sn")} data-native-key="inventory-669">
                    {ui.text("inventory-670", "serial nos.")}
                  </span>
                </span>
              </td>
              {data.cell22.map((row) => renderCell22[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("inventory-692") && (
            <tr
              className={ui.className("inventory-692", "v101row")}
              data-v101item={"Vapo Right Heaterless Type LPG Vaporiser 150 Kg/hr"}
              data-native-key="inventory-692"
              onClick={(event) => ui.activate("inventory-692", event)}
            >
              <td data-native-key="inventory-693">
                <b className={ui.className("inventory-694", "co")} data-native-key="inventory-694">
                  {ui.text("inventory-695", "Vapo Right Heaterless Type LPG Vaporiser 150 Kg/hr")}
                </b>
                <span className={ui.className("inventory-696", "sub mono")} data-native-key="inventory-696">
                  {ui.text("inventory-697", "VRCLHL-150-2211 · HSN 841950 · No. · ")}
                  <span className={ui.className("inventory-698", "v101sn")} data-native-key="inventory-698">
                    {ui.text("inventory-699", "serial nos.")}
                  </span>
                </span>
              </td>
              {data.cell23.map((row) => renderCell23[row[0]](ui, row))}
            </tr>
          )}
        </>,
      )}
    </tbody>
  )
}

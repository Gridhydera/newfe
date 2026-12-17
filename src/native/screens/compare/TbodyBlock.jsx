import { renderCell9 } from "./rows"
import data from "./data.json"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="compare-538">
      {ui.rows(
        "compare-538",
        <>
          {ui.visible("compare-539") && (
            <tr data-native-key="compare-539" onClick={(event) => ui.activate("compare-539", event)}>
              <td data-native-key="compare-540">
                <b data-native-key="compare-541">
                  {ui.text("compare-542", "LOT Cylinder Manifold for 2 Nos of 425/450 Kg Cylinders with 25MM outlet")}
                </b>
                <span className={ui.className("compare-543", "sub")} data-native-key="compare-543">
                  {ui.text("compare-544", "Zoho rate ₹28,746.00 · 9 No.")}
                </span>
              </td>
              <td className={ui.className("compare-545", "r mono")} data-native-key="compare-545">
                {ui.text("compare-546", "9")}
              </td>
              <td className={ui.className("compare-547", "r mono l1cell")} data-native-key="compare-547">
                {ui.text("compare-548", "₹27,900.00 ")}
                <span
                  className={ui.className("compare-549", "pill active")}
                  style={{ fontSize: "9px" }}
                  data-native-key="compare-549"
                >
                  {ui.text("compare-550", "L1")}
                </span>
              </td>
              <td className={ui.className("compare-551", "r mono ")} data-native-key="compare-551">
                {ui.text("compare-552", "₹28,746.00")}
                <span className={ui.className("compare-553", "sub")} data-native-key="compare-553">
                  {ui.text("compare-554", "+3.0 %")}
                </span>
              </td>
              <td className={ui.className("compare-555", "r mono ")} data-native-key="compare-555">
                {ui.text("compare-556", "₹29,500.00")}
                <span className={ui.className("compare-557", "sub")} data-native-key="compare-557">
                  {ui.text("compare-558", "+5.7 %")}
                </span>
              </td>
            </tr>
          )}
          {ui.visible("compare-559") && (
            <tr data-native-key="compare-559" onClick={(event) => ui.activate("compare-559", event)}>
              <td data-native-key="compare-560">
                <b data-native-key="compare-561">{ui.text("compare-562", "Gas filter Madas FM060000-D20 (DN20)")}</b>
                <span className={ui.className("compare-563", "sub")} data-native-key="compare-563">
                  {ui.text("compare-564", "Zoho rate ₹3,400.00 · 2 No.")}
                </span>
              </td>
              <td className={ui.className("compare-565", "r mono")} data-native-key="compare-565">
                {ui.text("compare-566", "2")}
              </td>
              <td className={ui.className("compare-567", "r mono l1cell")} data-native-key="compare-567">
                {ui.text("compare-568", "₹3,049.65 ")}
                <span
                  className={ui.className("compare-569", "pill active")}
                  style={{ fontSize: "9px" }}
                  data-native-key="compare-569"
                >
                  {ui.text("compare-570", "L1")}
                </span>
              </td>
              <td className={ui.className("compare-571", "r mono ")} data-native-key="compare-571">
                {ui.text("compare-572", "₹3,400.00")}
                <span className={ui.className("compare-573", "sub")} data-native-key="compare-573">
                  {ui.text("compare-574", "+11.5 %")}
                </span>
              </td>
              <td className={ui.className("compare-575", "r mono ")} data-native-key="compare-575">
                {ui.text("compare-576", "₹3,180.00")}
                <span className={ui.className("compare-577", "sub")} data-native-key="compare-577">
                  {ui.text("compare-578", "+4.3 %")}
                </span>
              </td>
            </tr>
          )}
          {ui.visible("compare-579") && (
            <tr data-native-key="compare-579" onClick={(event) => ui.activate("compare-579", event)}>
              <td data-native-key="compare-580">
                <b data-native-key="compare-581">
                  {ui.text("compare-582", "Filter Right Contaminant Separator (up to 400 Kg/hr)")}
                </b>
                <span className={ui.className("compare-583", "sub")} data-native-key="compare-583">
                  {ui.text("compare-584", "Zoho rate ₹35,443.00 · 1 No.")}
                </span>
              </td>
              <td className={ui.className("compare-585", "r mono")} data-native-key="compare-585">
                {ui.text("compare-586", "1")}
              </td>
              <td className={ui.className("compare-587", "r mono ")} data-native-key="compare-587">
                {ui.text("compare-588", "₹35,443.00")}
                <span className={ui.className("compare-589", "sub")} data-native-key="compare-589">
                  {ui.text("compare-590", "+3.6 %")}
                </span>
              </td>
              <td className={ui.className("compare-591", "r mono l1cell")} data-native-key="compare-591">
                {ui.text("compare-592", "₹34,200.00 ")}
                <span
                  className={ui.className("compare-593", "pill active")}
                  style={{ fontSize: "9px" }}
                  data-native-key="compare-593"
                >
                  {ui.text("compare-594", "L1")}
                </span>
              </td>
              <td className={ui.className("compare-595", "r mono ")} data-native-key="compare-595">
                <span className={ui.className("compare-596", "muted")} data-native-key="compare-596">
                  {ui.text("compare-597", "not quoted")}
                </span>
              </td>
            </tr>
          )}
          {ui.visible("compare-598") && (
            <tr data-native-key="compare-598" onClick={(event) => ui.activate("compare-598", event)}>
              <td data-native-key="compare-599">
                <b data-native-key="compare-600">{ui.text("compare-601", '1" ASA300 Fire Safe Ball Valve')}</b>
                <span className={ui.className("compare-602", "sub")} data-native-key="compare-602">
                  {ui.text("compare-603", "Zoho rate ₹5,200.00 · 18 No.")}
                </span>
              </td>
              <td className={ui.className("compare-604", "r mono")} data-native-key="compare-604">
                {ui.text("compare-605", "18")}
              </td>
              <td className={ui.className("compare-606", "r mono l1cell")} data-native-key="compare-606">
                {ui.text("compare-607", "₹4,950.00 ")}
                <span
                  className={ui.className("compare-608", "pill active")}
                  style={{ fontSize: "9px" }}
                  data-native-key="compare-608"
                >
                  {ui.text("compare-609", "L1")}
                </span>
              </td>
              <td className={ui.className("compare-610", "r mono ")} data-native-key="compare-610">
                {ui.text("compare-611", "₹5,200.00")}
                <span className={ui.className("compare-612", "sub")} data-native-key="compare-612">
                  {ui.text("compare-613", "+5.1 %")}
                </span>
              </td>
              <td className={ui.className("compare-614", "r mono ")} data-native-key="compare-614">
                {ui.text("compare-615", "₹5,100.00")}
                <span className={ui.className("compare-616", "sub")} data-native-key="compare-616">
                  {ui.text("compare-617", "+3.0 %")}
                </span>
              </td>
            </tr>
          )}
          {ui.visible("compare-618") && (
            <tr data-native-key="compare-618" onClick={(event) => ui.activate("compare-618", event)}>
              <td data-native-key="compare-619">
                <b data-native-key="compare-620">
                  {ui.text("compare-621", "Glycerin Filled Bourdon Tube Pressure Gauge 0 to 21 Kg/cm2")}
                </b>
                <span className={ui.className("compare-622", "sub")} data-native-key="compare-622">
                  {ui.text("compare-623", "Zoho rate ₹1,620.00 · 6 No.")}
                </span>
              </td>
              <td className={ui.className("compare-624", "r mono")} data-native-key="compare-624">
                {ui.text("compare-625", "6")}
              </td>
              <td className={ui.className("compare-626", "r mono ")} data-native-key="compare-626">
                {ui.text("compare-627", "₹1,580.00")}
                <span className={ui.className("compare-628", "sub")} data-native-key="compare-628">
                  {ui.text("compare-629", "+6.0 %")}
                </span>
              </td>
              <td className={ui.className("compare-630", "r mono ")} data-native-key="compare-630">
                {ui.text("compare-631", "₹1,620.00")}
                <span className={ui.className("compare-632", "sub")} data-native-key="compare-632">
                  {ui.text("compare-633", "+8.7 %")}
                </span>
              </td>
              <td className={ui.className("compare-634", "r mono l1cell")} data-native-key="compare-634">
                {ui.text("compare-635", "₹1,490.00 ")}
                <span
                  className={ui.className("compare-636", "pill active")}
                  style={{ fontSize: "9px" }}
                  data-native-key="compare-636"
                >
                  {ui.text("compare-637", "L1")}
                </span>
              </td>
            </tr>
          )}
          {ui.visible("compare-638") && (
            <tr data-native-key="compare-638" onClick={(event) => ui.activate("compare-638", event)}>
              <td data-native-key="compare-639">
                <b data-native-key="compare-640">
                  {ui.text("compare-641", "Detect Right Fixed Type Gas Detector for LPG /NG (Catalytic sensing)")}
                </b>
                <span className={ui.className("compare-642", "sub")} data-native-key="compare-642">
                  {ui.text("compare-643", "Zoho rate ₹16,675.00 · 6 No.")}
                </span>
              </td>
              <td className={ui.className("compare-644", "r mono")} data-native-key="compare-644">
                {ui.text("compare-645", "6")}
              </td>
              <td className={ui.className("compare-646", "r mono ")} data-native-key="compare-646">
                <span className={ui.className("compare-647", "muted")} data-native-key="compare-647">
                  {ui.text("compare-648", "not quoted")}
                </span>
              </td>
              <td className={ui.className("compare-649", "r mono ")} data-native-key="compare-649">
                {ui.text("compare-650", "₹16,675.00")}
                <span className={ui.className("compare-651", "sub")} data-native-key="compare-651">
                  {ui.text("compare-652", "+3.6 %")}
                </span>
              </td>
              <td className={ui.className("compare-653", "r mono l1cell")} data-native-key="compare-653">
                {ui.text("compare-654", "₹16,100.00 ")}
                <span
                  className={ui.className("compare-655", "pill active")}
                  style={{ fontSize: "9px" }}
                  data-native-key="compare-655"
                >
                  {ui.text("compare-656", "L1")}
                </span>
              </td>
            </tr>
          )}
          {ui.visible("compare-657") && (
            <tr data-native-key="compare-657" onClick={(event) => ui.activate("compare-657", event)}>
              <td data-native-key="compare-658">
                <b data-native-key="compare-659">{ui.text("compare-660", "65 mm MS 'C' class ERW pipe, IS 1239")}</b>
                <span className={ui.className("compare-661", "sub")} data-native-key="compare-661">
                  {ui.text("compare-662", "Zoho rate ₹1,450.00 · 140 m")}
                </span>
              </td>
              <td className={ui.className("compare-663", "r mono")} data-native-key="compare-663">
                {ui.text("compare-664", "140")}
              </td>
              <td className={ui.className("compare-665", "r mono l1cell")} data-native-key="compare-665">
                {ui.text("compare-666", "₹1,390.00 ")}
                <span
                  className={ui.className("compare-667", "pill active")}
                  style={{ fontSize: "9px" }}
                  data-native-key="compare-667"
                >
                  {ui.text("compare-668", "L1")}
                </span>
              </td>
              <td className={ui.className("compare-669", "r mono ")} data-native-key="compare-669">
                {ui.text("compare-670", "₹1,450.00")}
                <span className={ui.className("compare-671", "sub")} data-native-key="compare-671">
                  {ui.text("compare-672", "+4.3 %")}
                </span>
              </td>
              <td className={ui.className("compare-673", "r mono ")} data-native-key="compare-673">
                {ui.text("compare-674", "₹1,420.00")}
                <span className={ui.className("compare-675", "sub")} data-native-key="compare-675">
                  {ui.text("compare-676", "+2.2 %")}
                </span>
              </td>
            </tr>
          )}
          {ui.text("compare-677", "\n      ")}
          {ui.visible("compare-678") && (
            <tr
              style={{ background: "var(--cream)" }}
              data-native-key="compare-678"
              onClick={(event) => ui.activate("compare-678", event)}
            >
              <td data-native-key="compare-679">
                <b data-native-key="compare-680">{ui.text("compare-681", "Total for lines quoted")}</b>
              </td>
              {data.cell9.map((row) => renderCell9[row[0]](ui, row))}
            </tr>
          )}
          {ui.text("compare-698", "\n    ")}
        </>,
      )}
    </tbody>
  )
}

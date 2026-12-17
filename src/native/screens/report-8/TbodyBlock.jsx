import {
  renderCell52,
  renderCell53,
  renderCell54,
  renderCell55,
  renderCell56,
  renderCell57,
  renderCell58,
} from "./rows"
import data from "./data.json"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="report-8-4133">
      {ui.rows(
        "report-8-4133",
        <>
          {ui.visible("report-8-4134") && (
            <tr data-native-key="report-8-4134" onClick={(event) => ui.activate("report-8-4134", event)}>
              {data.cell52.map((row) => renderCell52[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("report-8-4153") && (
            <tr data-native-key="report-8-4153" onClick={(event) => ui.activate("report-8-4153", event)}>
              {data.cell53.map((row) => renderCell53[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("report-8-4172") && (
            <tr data-native-key="report-8-4172" onClick={(event) => ui.activate("report-8-4172", event)}>
              {data.cell54.map((row) => renderCell54[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("report-8-4191") && (
            <tr data-native-key="report-8-4191" onClick={(event) => ui.activate("report-8-4191", event)}>
              {data.cell55.map((row) => renderCell55[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("report-8-4210") && (
            <tr data-native-key="report-8-4210" onClick={(event) => ui.activate("report-8-4210", event)}>
              <td className={ui.className("report-8-4211", "stk")} data-native-key="report-8-4211">
                {ui.text("report-8-4212", "CO-032")}
              </td>
              <td
                className={ui.className("report-8-4213", "stk stk2")}
                style={{ left: "0px" }}
                data-native-key="report-8-4213"
              >
                {ui.text("report-8-4214", "Anil")}
              </td>
              <td data-native-key="report-8-4215">{ui.text("report-8-4216", "08-Nov-2026")}</td>
              <td data-native-key="report-8-4217">{ui.text("report-8-4218", "Diwali")}</td>
              <td className={ui.className("report-8-4219", "r num")} data-native-key="report-8-4219">
                {ui.text("report-8-4220", "5.5")}
              </td>
              <td className={ui.className("report-8-4221", "r num")} data-native-key="report-8-4221">
                {ui.text("report-8-4222", "1.0")}
              </td>
              <td data-native-key="report-8-4223">{ui.text("report-8-4224", "Approved")}</td>
              <td data-native-key="report-8-4225">{ui.text("report-8-4226", "Dhiraj")}</td>
              <td data-native-key="report-8-4227">
                {ui.text("report-8-4228", "Emergency burner fix at Annapurna Rice Mills on Diwali")}
              </td>
            </tr>
          )}
          {ui.visible("report-8-4229") && (
            <tr data-native-key="report-8-4229" onClick={(event) => ui.activate("report-8-4229", event)}>
              {data.cell56.map((row) => renderCell56[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("report-8-4248") && (
            <tr data-native-key="report-8-4248" onClick={(event) => ui.activate("report-8-4248", event)}>
              {data.cell57.map((row) => renderCell57[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("report-8-4267") && (
            <tr data-native-key="report-8-4267" onClick={(event) => ui.activate("report-8-4267", event)}>
              <td className={ui.className("report-8-4268", "stk")} data-native-key="report-8-4268">
                {ui.text("report-8-4269", "CO-034")}
              </td>
              <td
                className={ui.className("report-8-4270", "stk stk2")}
                style={{ left: "0px" }}
                data-native-key="report-8-4270"
              >
                {ui.text("report-8-4271", "Sneha Verma")}
              </td>
              <td data-native-key="report-8-4272">{ui.text("report-8-4273", "22-Nov-2026")}</td>
              <td data-native-key="report-8-4274">{ui.text("report-8-4275", "Week-off (Sunday)")}</td>
              <td className={ui.className("report-8-4276", "r num")} data-native-key="report-8-4276">
                {ui.text("report-8-4277", "3.0")}
              </td>
              <td className={ui.className("report-8-4278", "r num")} data-native-key="report-8-4278">
                {ui.text("report-8-4279", "0.5")}
              </td>
              <td data-native-key="report-8-4280">{ui.text("report-8-4281", "Pending")}</td>
              <td data-native-key="report-8-4282">{ui.text("report-8-4283", "Priya")}</td>
              <td data-native-key="report-8-4284">
                {ui.text("report-8-4285", "Plant visit at Deccan Alloys — only day the plant head was free")}
              </td>
            </tr>
          )}
          {ui.visible("report-8-4286") && (
            <tr data-native-key="report-8-4286" onClick={(event) => ui.activate("report-8-4286", event)}>
              {data.cell58.map((row) => renderCell58[row[0]](ui, row))}
            </tr>
          )}
          {ui.visible("report-8-4305") && (
            <tr data-native-key="report-8-4305" onClick={(event) => ui.activate("report-8-4305", event)}>
              <td className={ui.className("report-8-4306", "stk")} data-native-key="report-8-4306">
                {ui.text("report-8-4307", "CO-031")}
              </td>
              <td
                className={ui.className("report-8-4308", "stk stk2")}
                style={{ left: "0px" }}
                data-native-key="report-8-4308"
              >
                {ui.text("report-8-4309", "Ravi Kumar")}
              </td>
              <td data-native-key="report-8-4310">{ui.text("report-8-4311", "29-Nov-2026")}</td>
              <td data-native-key="report-8-4312">{ui.text("report-8-4313", "Week-off (Sunday)")}</td>
              <td className={ui.className("report-8-4314", "r num")} data-native-key="report-8-4314">
                {ui.text("report-8-4315", "8.0")}
              </td>
              <td className={ui.className("report-8-4316", "r num")} data-native-key="report-8-4316">
                {ui.text("report-8-4317", "1.0")}
              </td>
              <td data-native-key="report-8-4318">{ui.text("report-8-4319", "Approved")}</td>
              <td data-native-key="report-8-4320">{ui.text("report-8-4321", "Priya")}</td>
              <td data-native-key="report-8-4322">
                {ui.text("report-8-4323", "Cylinder bank hook-up at Krupa Tiffin Centre before their Monday opening")}
              </td>
            </tr>
          )}
        </>,
      )}
    </tbody>
  )
}

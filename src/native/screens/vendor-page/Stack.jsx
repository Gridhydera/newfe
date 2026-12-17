import V11box from "./V11box"
import V11box2 from "./V11box2"
import { renderDtItem3, renderDtItem4, renderDtItem7, renderDtItem8 } from "./rows"
import data from "./data.json"

export default function Stack({ ui }) {
  return (
    <div className={ui.className("vendor-page-270", "stack")} data-native-key="vendor-page-270">
      {ui.text("vendor-page-271", "\n      ")}
      <div className={ui.className("vendor-page-272", "card v11box")} data-native-key="vendor-page-272">
        <h3
          className={ui.className("vendor-page-273", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="vendor-page-273"
          onClick={(event) => ui.fold("vendor-page-273", event)}
        >
          {ui.text("vendor-page-274", "Identity & registration")}
          <span className={ui.className("vendor-page-275", "mk")} data-native-key="vendor-page-275">
            {ui.text("vendor-page-276", "1")}
          </span>
          <button
            type={"button"}
            className={ui.className("vendor-page-277", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="vendor-page-277"
            onClick={(event) => ui.activate("vendor-page-277", event)}
          ></button>
        </h3>
        <div className={ui.className("vendor-page-278", "grid2")} data-native-key="vendor-page-278">
          {ui.text("vendor-page-279", "\n        ")}
          <dl
            className={ui.className("vendor-page-280", "kv")}
            style={{ marginTop: "0" }}
            data-native-key="vendor-page-280"
          >
            {data.dtItem3.map((row) => renderDtItem3[row[0]](ui, row))}
          </dl>
          {ui.text("vendor-page-320", "\n        ")}
          <dl
            className={ui.className("vendor-page-321", "kv")}
            style={{ marginTop: "0" }}
            data-native-key="vendor-page-321"
          >
            {data.dtItem4.map((row) => renderDtItem4[row[0]](ui, row))}
          </dl>
          {ui.text("vendor-page-354", "\n      ")}
        </div>
      </div>
      {ui.text("vendor-page-355", "\n      ")}
      <V11box ui={ui} />
      {ui.text("vendor-page-436", "\n      ")}
      <div className={ui.className("vendor-page-437", "card v11box")} data-native-key="vendor-page-437">
        <h3
          className={ui.className("vendor-page-438", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="vendor-page-438"
          onClick={(event) => ui.fold("vendor-page-438", event)}
        >
          {ui.text("vendor-page-439", "Commercial terms")}
          <span className={ui.className("vendor-page-440", "mk")} data-native-key="vendor-page-440">
            {ui.text("vendor-page-441", "3")}
          </span>
          <button
            type={"button"}
            className={ui.className("vendor-page-442", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="vendor-page-442"
            onClick={(event) => ui.activate("vendor-page-442", event)}
          ></button>
        </h3>
        <div className={ui.className("vendor-page-443", "grid2")} data-native-key="vendor-page-443">
          {ui.text("vendor-page-444", "\n        ")}
          <dl
            className={ui.className("vendor-page-445", "kv")}
            style={{ marginTop: "0" }}
            data-native-key="vendor-page-445"
          >
            {data.dtItem7.map((row) => renderDtItem7[row[0]](ui, row))}
          </dl>
          {ui.text("vendor-page-470", "\n        ")}
          <dl
            className={ui.className("vendor-page-471", "kv")}
            style={{ marginTop: "0" }}
            data-native-key="vendor-page-471"
          >
            {data.dtItem8.map((row) => renderDtItem8[row[0]](ui, row))}
          </dl>
          {ui.text("vendor-page-496", "\n      ")}
        </div>
      </div>
      {ui.text("vendor-page-497", "\n      ")}
      <V11box2 ui={ui} />
      {ui.text("vendor-page-587", "\n    ")}
    </div>
  )
}

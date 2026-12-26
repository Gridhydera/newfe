import V11box3 from "./V11box3"
import { renderDivItem10, renderDtItem11, renderDtItem12 } from "./rows"
import data from "./data.json"

export default function Stack2({ ui }) {
  return (
    <div className={ui.className("vendor-page-589", "stack")} data-native-key="vendor-page-589">
      {ui.text("vendor-page-590", "\n      ")}
      <div className={ui.className("vendor-page-591", "card v11box")} data-native-key="vendor-page-591">
        <h3
          className={ui.className("vendor-page-592", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="vendor-page-592"
          onClick={(event) => ui.fold("vendor-page-592", event)}
        >
          {ui.text("vendor-page-593", "Approvals & certifications")}
          <span className={ui.className("vendor-page-594", "mk")} data-native-key="vendor-page-594">
            {ui.text("vendor-page-595", "4")}
          </span>
          <button
            type={"button"}
            className={ui.className("vendor-page-596", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="vendor-page-596"
            onClick={(event) => ui.activate("vendor-page-596", event)}
          ></button>
        </h3>
        {ui.text("vendor-page-597", "\n        ")}
        <div
          className={ui.className("vendor-page-598", "checks")}
          style={{ gridTemplateColumns: "1fr" }}
          data-native-key="vendor-page-598"
        >
          {ui.rows("vendor-page-598", <>{data.divItem10.map((row) => renderDivItem10[row[0]](ui, row))}</>)}
        </div>
        {ui.text("vendor-page-649", "\n        ")}
        <div
          className={ui.className("vendor-page-650", "note")}
          style={{ marginTop: "8px" }}
          data-native-key="vendor-page-650"
        >
          {ui.text(
            "vendor-page-651",
            "Expiry dates create a Task 30 days before; a vendor with an expired mandatory document cannot be picked for a PO until renewed.",
          )}
        </div>
        {ui.text("vendor-page-652", "\n      ")}
      </div>
      {ui.text("vendor-page-653", "\n      ")}
      <div className={ui.className("vendor-page-654", "card v11box")} data-native-key="vendor-page-654">
        <h3
          className={ui.className("vendor-page-655", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="vendor-page-655"
          onClick={(event) => ui.fold("vendor-page-655", event)}
        >
          {ui.text("vendor-page-656", "Performance")}
          <span className={ui.className("vendor-page-657", "mk")} data-native-key="vendor-page-657">
            {ui.text("vendor-page-658", "6")}
          </span>
          <button
            type={"button"}
            className={ui.className("vendor-page-659", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="vendor-page-659"
            onClick={(event) => ui.activate("vendor-page-659", event)}
          ></button>
        </h3>
        {ui.text("vendor-page-660", "\n        ")}
        <dl
          className={ui.className("vendor-page-661", "kv")}
          style={{ marginTop: "0" }}
          data-native-key="vendor-page-661"
        >
          {data.dtItem11.map((row) => renderDtItem11[row[0]](ui, row))}
        </dl>
        {ui.text("vendor-page-688", "\n      ")}
      </div>
      {ui.text("vendor-page-689", "\n      ")}
      <div className={ui.className("vendor-page-690", "card v11box")} data-native-key="vendor-page-690">
        <h3
          className={ui.className("vendor-page-691", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="vendor-page-691"
          onClick={(event) => ui.fold("vendor-page-691", event)}
        >
          {ui.text("vendor-page-692", "Bank details ")}
          <small data-native-key="vendor-page-693">{ui.text("vendor-page-694", "Admin only")}</small>
          <span className={ui.className("vendor-page-695", "mk")} data-native-key="vendor-page-695">
            {ui.text("vendor-page-696", "5")}
          </span>
          <button
            type={"button"}
            className={ui.className("vendor-page-697", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="vendor-page-697"
            onClick={(event) => ui.activate("vendor-page-697", event)}
          ></button>
        </h3>
        <dl
          className={ui.className("vendor-page-698", "kv")}
          style={{ marginTop: "0" }}
          data-native-key="vendor-page-698"
        >
          {data.dtItem12.map((row) => renderDtItem12[row[0]](ui, row))}
        </dl>
      </div>
      {ui.text("vendor-page-717", "\n      ")}
      <V11box3 ui={ui} />
      {ui.text("vendor-page-760", "\n      ")}
      <div className={ui.className("vendor-page-761", "card notes v11box")} data-native-key="vendor-page-761">
        <h3
          className={ui.className("vendor-page-762", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="vendor-page-762"
          onClick={(event) => ui.fold("vendor-page-762", event)}
        >
          {ui.text("vendor-page-763", "Notes & risk")}
          <span className={ui.className("vendor-page-764", "mk")} data-native-key="vendor-page-764">
            {ui.text("vendor-page-765", "7")}
          </span>
          <button
            type={"button"}
            className={ui.className("vendor-page-766", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="vendor-page-766"
            onClick={(event) => ui.activate("vendor-page-766", event)}
          ></button>
        </h3>
        <div className={ui.className("vendor-page-767", "v4notes")} data-native-key="vendor-page-767"></div>
        <textarea
          placeholder={"Write a note for the team…"}
          data-native-key="vendor-page-768"
          value={ui.value(
            "vendor-page-768",
            "Reliable for Madas / Dungs items; keep as primary for gas-train spares. Ask for renewed OEM authorisation before Dec. Do not use for site work.",
          )}
          onChange={(event) => ui.change("vendor-page-768", event.target.value, event)}
        ></textarea>
        <div
          className={ui.className("vendor-page-769", "mrow")}
          style={{ marginTop: "8px" }}
          data-native-key="vendor-page-769"
        >
          <span
            className={ui.className("vendor-page-770", "muted")}
            style={{ fontSize: "11px" }}
            data-native-key="vendor-page-770"
          >
            {ui.text("vendor-page-771", "Status changes: Active since Mar-2024 · no holds")}
          </span>
          <button
            className={ui.className("vendor-page-772", "btn sm")}
            type={"button"}
            data-native-key="vendor-page-772"
            onClick={(event) => ui.activate("vendor-page-772", event)}
          >
            {ui.text("vendor-page-773", "Add note")}
          </button>
        </div>
      </div>
      {ui.text("vendor-page-774", "\n    ")}
    </div>
  )
}

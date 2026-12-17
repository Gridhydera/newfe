import { renderHeaderCell7, renderTableRow8 } from "./rows"
import data from "./data.json"

export default function V11box2({ ui }) {
  return (
    <div className={ui.className("priority-853", "card v11box")} data-native-key="priority-853">
      <h3
        className={ui.className("priority-854", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="priority-854"
        onClick={(event) => ui.fold("priority-854", event)}
      >
        {ui.text("priority-855", "Retail Business — price list & margin ")}
        <small data-native-key="priority-856">
          {ui.text("priority-857", "₹ per cylinder · Admin updates monthly")}
        </small>
        <button
          type={"button"}
          className={ui.className("priority-858", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="priority-858"
          onClick={(event) => ui.activate("priority-858", event)}
        ></button>
      </h3>
      <div
        className={ui.className("priority-859", "field")}
        style={{ maxWidth: "220px" }}
        data-native-key="priority-859"
      >
        <label data-native-key="priority-860">{ui.text("priority-861", "Prices as of")}</label>
        <input
          className={ui.className("priority-862", "input mono")}
          id={"v12rpm"}
          data-native-key="priority-862"
          value={ui.value("priority-862", "Dec-2026")}
          onChange={(event) => ui.change("priority-862", event.target.value, event)}
        />
      </div>
      <div
        className={ui.className("priority-863", "tablewrap")}
        style={{ border: "0", marginTop: "8px" }}
        data-native-key="priority-863"
      >
        <table className={ui.className("priority-864", "v12rp")} data-native-key="priority-864">
          <thead data-native-key="priority-865">
            <tr data-native-key="priority-866" onClick={(event) => ui.activate("priority-866", event)}>
              {data.headerCell7.map((row) => renderHeaderCell7[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody data-native-key="priority-875">
            {ui.rows("priority-875", <>{data.tableRow8.map((row) => renderTableRow8[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
      <div
        className={ui.className("priority-936", "grid2")}
        style={{ marginTop: "12px" }}
        data-native-key="priority-936"
      >
        <div className={ui.className("priority-937", "field")} data-native-key="priority-937">
          <label data-native-key="priority-938">{ui.text("priority-939", "Score 0 at margin / month (₹)")}</label>
          <input
            className={ui.className("priority-940", "input mono")}
            id={"v12lo"}
            data-native-key="priority-940"
            value={ui.value("priority-940", "10000")}
            onChange={(event) => ui.change("priority-940", event.target.value, event)}
          />
        </div>
        <div className={ui.className("priority-941", "field")} data-native-key="priority-941">
          <label data-native-key="priority-942">{ui.text("priority-943", "Score 100 at margin / month (₹)")}</label>
          <input
            className={ui.className("priority-944", "input mono")}
            id={"v12hi"}
            data-native-key="priority-944"
            value={ui.value("priority-944", "500000")}
            onChange={(event) => ui.change("priority-944", event.target.value, event)}
          />
        </div>
      </div>
      <div className={ui.className("priority-945", "note")} style={{ marginTop: "8px" }} data-native-key="priority-945">
        {ui.text(
          "priority-946",
          "Margin = cylinders/month × (our margin − discount we offer). Score is a straight line between the two values above; High ≥ 70 · Medium 45–69 · Low < 45. Our price fills each new cylinder line; the engineer can change it on the lead. Deal value = cylinders/month × our price × 12. ",
        )}
        <span id={"v12rps"} data-native-key="priority-947"></span>
      </div>
    </div>
  )
}

import {
  renderOption3,
  renderDivItem4,
  renderButtonItem5,
  renderButtonItem6,
  renderHeaderCell7,
  renderTableRow8,
} from "./rows"
import data from "./data.json"

export default function AppMain({ ui }) {
  return (
    <main className={ui.className("inventory-sn-147", "app-main")} data-native-key="inventory-sn-147">
      <div className={ui.className("inventory-sn-148", "topbar")} data-native-key="inventory-sn-148">
        <div data-native-key="inventory-sn-149">
          <div className={ui.className("inventory-sn-150", "crumb")} data-native-key="inventory-sn-150">
            <a
              href={"#today"}
              className={ui.className("inventory-sn-151", "v7cl")}
              data-native-key="inventory-sn-151"
              onClick={(event) => ui.activate("inventory-sn-151", event)}
            >
              {ui.text("inventory-sn-152", "Workspace")}
            </a>
            {ui.text("inventory-sn-153", " ")}
            <i className={ui.className("inventory-sn-154", "v7cs")} data-native-key="inventory-sn-154">
              {ui.text("inventory-sn-155", "›")}
            </i>
            {ui.text("inventory-sn-156", " ")}
            <b data-native-key="inventory-sn-157">{ui.text("inventory-sn-158", "Inventory")}</b>
          </div>
          <h1 data-native-key="inventory-sn-159">{ui.heading("inventory-sn-160", "Inventory")}</h1>
        </div>
        <div
          className={ui.className("inventory-sn-161", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="inventory-sn-161"
          onClick={(event) => ui.activate("inventory-sn-161", event)}
        >
          <svg
            width={"16"}
            height={"16"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="inventory-sn-162"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="inventory-sn-163"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="inventory-sn-164"></path>
          </svg>
          {ui.text("inventory-sn-165", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="inventory-sn-166">{ui.text("inventory-sn-167", "⌘K")}</kbd>
        </div>
      </div>
      <div className={ui.className("inventory-sn-168", "content")} id={"invRoot"} data-native-key="inventory-sn-168">
        <div className={ui.className("inventory-sn-169", "v101who")} data-native-key="inventory-sn-169">
          <span data-native-key="inventory-sn-170">{ui.text("inventory-sn-171", "Viewing as")}</span>
          <select
            className={ui.className("inventory-sn-172", "select v101me")}
            data-native-key="inventory-sn-172"
            value={ui.value("inventory-sn-172", "Dhiraj")}
            onChange={(event) => ui.change("inventory-sn-172", event.target.value, event)}
          >
            {data.option3.map((row) => renderOption3[row[0]](ui, row))}
          </select>
          <span className={ui.className("inventory-sn-181", "muted")} data-native-key="inventory-sn-181">
            {ui.text("inventory-sn-182", "Can approve, receive, transfer, adjust and dispatch · sees stock value")}
          </span>
        </div>
        <div className={ui.className("inventory-sn-183", "kpis v101kpis")} data-native-key="inventory-sn-183">
          {data.divItem4.map((row) => renderDivItem4[row[0]](ui, row))}
        </div>
        <div className={ui.className("inventory-sn-224", "v101bar")} data-native-key="inventory-sn-224">
          <div
            className={ui.className("inventory-sn-225", "v101tabs")}
            role={"tablist"}
            data-native-key="inventory-sn-225"
            onClick={(event) => ui.activate("inventory-sn-225", event)}
          >
            {data.buttonItem5.map((row) => renderButtonItem5[row[0]](ui, row))}
          </div>
          <div className={ui.className("inventory-sn-234", "v101acts")} data-native-key="inventory-sn-234">
            {data.buttonItem6.map((row) => renderButtonItem6[row[0]](ui, row))}
          </div>
        </div>
        <div className={ui.className("inventory-sn-243", "v101body")} data-native-key="inventory-sn-243">
          <div className={ui.className("inventory-sn-244", "v101f")} data-native-key="inventory-sn-244">
            <input
              className={ui.className("inventory-sn-245", "input v101sq")}
              placeholder={"Search a serial number or item…"}
              data-native-key="inventory-sn-245"
              value={ui.value("inventory-sn-245", "")}
              onChange={(event) => ui.change("inventory-sn-245", event.target.value, event)}
            />
            <span className={ui.className("inventory-sn-246", "muted v101cnt")} data-native-key="inventory-sn-246">
              {ui.text(
                "inventory-sn-247",
                "20 units · burners, vaporisers and regulators carry serial numbers, so you always know which unit went to which customer",
              )}
            </span>
          </div>
          <div className={ui.className("inventory-sn-248", "tablewrap")} data-native-key="inventory-sn-248">
            <table className={ui.className("inventory-sn-249", "v101tbl")} data-native-key="inventory-sn-249">
              <thead data-native-key="inventory-sn-250">
                <tr data-native-key="inventory-sn-251" onClick={(event) => ui.activate("inventory-sn-251", event)}>
                  {data.headerCell7.map((row) => renderHeaderCell7[row[0]](ui, row))}
                </tr>
              </thead>
              <tbody data-native-key="inventory-sn-264">
                {ui.rows("inventory-sn-264", <>{data.tableRow8.map((row) => renderTableRow8[row[0]](ui, row))}</>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  )
}

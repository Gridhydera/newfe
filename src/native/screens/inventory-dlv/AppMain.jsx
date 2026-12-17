import { renderOption2, renderDivItem3, renderButtonItem4, renderButtonItem5, renderDivItem6 } from "./rows"
import data from "./data.json"

export default function AppMain({ ui }) {
  return (
    <main className={ui.className("inventory-dlv-147", "app-main")} data-native-key="inventory-dlv-147">
      <div className={ui.className("inventory-dlv-148", "topbar")} data-native-key="inventory-dlv-148">
        <div data-native-key="inventory-dlv-149">
          <div className={ui.className("inventory-dlv-150", "crumb")} data-native-key="inventory-dlv-150">
            <a
              href={"#today"}
              className={ui.className("inventory-dlv-151", "v7cl")}
              data-native-key="inventory-dlv-151"
              onClick={(event) => ui.activate("inventory-dlv-151", event)}
            >
              {ui.text("inventory-dlv-152", "Workspace")}
            </a>
            {ui.text("inventory-dlv-153", " ")}
            <i className={ui.className("inventory-dlv-154", "v7cs")} data-native-key="inventory-dlv-154">
              {ui.text("inventory-dlv-155", "›")}
            </i>
            {ui.text("inventory-dlv-156", " ")}
            <b data-native-key="inventory-dlv-157">{ui.text("inventory-dlv-158", "Inventory")}</b>
          </div>
          <h1 data-native-key="inventory-dlv-159">{ui.heading("inventory-dlv-160", "Inventory")}</h1>
        </div>
        <div
          className={ui.className("inventory-dlv-161", "cmdk")}
          role={"button"}
          tabIndex={"0"}
          title={"Search · ⌘K"}
          data-native-key="inventory-dlv-161"
          onClick={(event) => ui.activate("inventory-dlv-161", event)}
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
            data-native-key="inventory-dlv-162"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="inventory-dlv-163"></circle>
            <path d={"M20 20l-3.5-3.5"} data-native-key="inventory-dlv-164"></path>
          </svg>
          {ui.text("inventory-dlv-165", " Search leads, tasks, vendors… ")}
          <kbd data-native-key="inventory-dlv-166">{ui.text("inventory-dlv-167", "⌘K")}</kbd>
        </div>
      </div>
      <div className={ui.className("inventory-dlv-168", "content")} id={"invRoot"} data-native-key="inventory-dlv-168">
        <div className={ui.className("inventory-dlv-169", "v101who")} data-native-key="inventory-dlv-169">
          <span data-native-key="inventory-dlv-170">{ui.text("inventory-dlv-171", "Viewing as")}</span>
          <select
            className={ui.className("inventory-dlv-172", "select v101me")}
            data-native-key="inventory-dlv-172"
            value={ui.value("inventory-dlv-172", "Dhiraj")}
            onChange={(event) => ui.change("inventory-dlv-172", event.target.value, event)}
          >
            {data.option2.map((row) => renderOption2[row[0]](ui, row))}
          </select>
          <span className={ui.className("inventory-dlv-181", "muted")} data-native-key="inventory-dlv-181">
            {ui.text("inventory-dlv-182", "Can approve, receive, transfer, adjust and dispatch · sees stock value")}
          </span>
        </div>
        <div className={ui.className("inventory-dlv-183", "kpis v101kpis")} data-native-key="inventory-dlv-183">
          {data.divItem3.map((row) => renderDivItem3[row[0]](ui, row))}
        </div>
        <div className={ui.className("inventory-dlv-224", "v101bar")} data-native-key="inventory-dlv-224">
          <div
            className={ui.className("inventory-dlv-225", "v101tabs")}
            role={"tablist"}
            data-native-key="inventory-dlv-225"
            onClick={(event) => ui.activate("inventory-dlv-225", event)}
          >
            {data.buttonItem4.map((row) => renderButtonItem4[row[0]](ui, row))}
          </div>
          <div className={ui.className("inventory-dlv-234", "v101acts")} data-native-key="inventory-dlv-234">
            {data.buttonItem5.map((row) => renderButtonItem5[row[0]](ui, row))}
          </div>
        </div>
        <div className={ui.className("inventory-dlv-243", "v101body")} data-native-key="inventory-dlv-243">
          <div className={ui.className("inventory-dlv-244", "v101cols")} data-native-key="inventory-dlv-244">
            {data.divItem6.map((row) => renderDivItem6[row[0]](ui, row))}
          </div>
        </div>
      </div>
    </main>
  )
}

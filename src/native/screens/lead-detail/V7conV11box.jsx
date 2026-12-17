import V7clog from "./V7clog"
import V7cform from "./V7cform"
import { renderButtonItem12 } from "./rows"
import data from "./data.json"

export default function V7conV11box({ ui }) {
  return (
    <div className={ui.className("lead-detail-890", "card v7con v11box")} data-native-key="lead-detail-890">
      <h3
        className={ui.className("lead-detail-891", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="lead-detail-891"
        onClick={(event) => ui.fold("lead-detail-891", event)}
      >
        {ui.text("lead-detail-892", "Contact history ")}
        <small data-native-key="lead-detail-893">
          {ui.text("lead-detail-894", "calls · WhatsApp · email · meetings")}
        </small>
        <button
          type={"button"}
          className={ui.className("lead-detail-895", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="lead-detail-895"
          onClick={(event) => ui.activate("lead-detail-895", event)}
        ></button>
      </h3>
      {ui.hasLiveLead ? (
        ui.contactHistory()
      ) : (
        <>
          <div className={ui.className("lead-detail-896", "v7chips")} data-native-key="lead-detail-896">
            {data.buttonItem12.map((row) => renderButtonItem12[row[0]](ui, row))}
          </div>
          <V7clog ui={ui} />
        </>
      )}
      <V7cform ui={ui} />
    </div>
  )
}

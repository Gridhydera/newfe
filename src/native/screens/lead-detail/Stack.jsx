import V7conV11box from "./V7conV11box"

export default function Stack({ ui }) {
  return (
    <div className={ui.className("lead-detail-815", "stack")} data-native-key="lead-detail-815">
      {ui.text("lead-detail-816", "\n      ")}
      <div className={ui.className("lead-detail-817", "card v11box")} data-native-key="lead-detail-817">
        <h3
          className={ui.className("lead-detail-818", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="lead-detail-818"
          onClick={(event) => ui.fold("lead-detail-818", event)}
        >
          {ui.text("lead-detail-819", "Score & priority")}
          <button
            type={"button"}
            className={ui.className("lead-detail-820", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="lead-detail-820"
            onClick={(event) => ui.activate("lead-detail-820", event)}
          ></button>
        </h3>
        {ui.text("lead-detail-821", "\n        ")}
        <div className={ui.className("lead-detail-822", "big-score")} data-native-key="lead-detail-822">
          <span className={ui.className("lead-detail-823", "n")} data-native-key="lead-detail-823">
            {ui.text("lead-detail-824", "85")}
          </span>
          <span
            className={ui.className("lead-detail-825", ui.hasLiveLead ? ui.priorityPillClass() : "pill hot")}
            data-native-key="lead-detail-825"
          >
            {ui.text("lead-detail-826", "High")}
          </span>
        </div>
        {ui.text("lead-detail-827", "\n        ")}
        <div className={ui.className("lead-detail-828", "breakdown")} data-native-key="lead-detail-828">
          {ui.scoreBreakdownRows().flatMap((row) => [
            <span key={`${row.key}-label`}>{row.label}</span>,
            <span className="bar" key={`${row.key}-bar`}>
              <i style={{ width: row.width }} />
            </span>,
            <span key={`${row.key}-value`}>
              {row.value == null ? "—" : row.value} / {row.maximum}
            </span>,
          ])}
        </div>
        {ui.text("lead-detail-859", "\n        ")}
        <div
          className={ui.className("lead-detail-860", "callout")}
          style={{ marginTop: "10px" }}
          data-native-key="lead-detail-860"
        >
          {ui.text("lead-detail-861", "+3 points if an email is added · +3 when stage moves to Negotiation")}
        </div>
        {ui.text("lead-detail-862", "\n      ")}
      </div>
      {ui.text("lead-detail-863", "\n      ")}
      <div className={ui.className("lead-detail-864", "card notes v11box")} data-native-key="lead-detail-864">
        <h3
          className={ui.className("lead-detail-865", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="lead-detail-865"
          onClick={(event) => ui.fold("lead-detail-865", event)}
        >
          {ui.text("lead-detail-866", "Notes ")}
          <small data-native-key="lead-detail-867">{ui.text("lead-detail-868", "private to team")}</small>
          <span className={ui.className("lead-detail-869", "mk")} data-native-key="lead-detail-869">
            {ui.text("lead-detail-870", "6")}
          </span>
          <button
            type={"button"}
            className={ui.className("lead-detail-871", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="lead-detail-871"
            onClick={(event) => ui.activate("lead-detail-871", event)}
          ></button>
        </h3>
        <div className={ui.className("lead-detail-872", "v4notes")} data-native-key="lead-detail-872">
          {ui.leadNotes()}
        </div>
        <textarea
          placeholder={"Write a note for the team… (shows on the lead page and in the follow-up thread)"}
          data-native-key="lead-detail-879"
          value={ui.value("lead-detail-879", "")}
          onChange={(event) => ui.change("lead-detail-879", event.target.value, event)}
        ></textarea>
        <div className={ui.className("lead-detail-880", "v7files v7nf")} data-native-key="lead-detail-880"></div>
        <div
          className={ui.className("lead-detail-881", "toolbar")}
          style={{ marginTop: "8px" }}
          data-native-key="lead-detail-881"
        >
          <span className={ui.className("lead-detail-882", "count")} data-native-key="lead-detail-882">
            {ui.text("lead-detail-883", "Last note 02-Dec-2026 18:20 · Sneha")}
          </span>
          <span style={{ flex: "1" }} data-native-key="lead-detail-884"></span>
          <button
            className={ui.className("lead-detail-885", "btn sm v7natt")}
            type={"button"}
            data-native-key="lead-detail-885"
            onClick={(event) => ui.activate("lead-detail-885", event)}
          >
            {ui.text("lead-detail-886", "📎 Attach")}
          </button>
          <input
            type={"file"}
            multiple={true}
            hidden={true}
            data-native-key="lead-detail-887"
            onChange={(event) => ui.file("lead-detail-887", event.target.files)}
          />
          <button
            className={ui.className("lead-detail-888", "btn sm")}
            type={"button"}
            data-native-key="lead-detail-888"
            onClick={(event) => ui.activate("lead-detail-888", event)}
          >
            {ui.text("lead-detail-889", "Add note")}
          </button>
        </div>
      </div>
      <V7conV11box ui={ui} />
      {ui.text("lead-detail-1009", "\n    ")}
    </div>
  )
}

import { renderOption13, renderOption14 } from "./rows"
import data from "./data.json"

export default function V7cform({ ui }) {
  return (
    <div className={ui.className("lead-detail-957", "v7cform")} data-native-key="lead-detail-957">
      <div className={ui.className("lead-detail-958", "grid2")} data-native-key="lead-detail-958">
        <div className={ui.className("lead-detail-959", "field")} data-native-key="lead-detail-959">
          <label data-native-key="lead-detail-960">{ui.text("lead-detail-961", "Channel")}</label>
          <select
            className={ui.className("lead-detail-962", "select v7ch")}
            data-native-key="lead-detail-962"
            value={ui.value("lead-detail-962", "Call")}
            onChange={(event) => ui.change("lead-detail-962", event.target.value, event)}
          >
            {data.option13.map((row) => renderOption13[row[0]](ui, row))}
          </select>
        </div>
        <div className="field" data-native-key="lead-detail-dir-wrap">
          <label>Direction</label>
          <select
            className="select v7dir"
            aria-label="Direction"
            data-native-key="lead-detail-direction"
            value={ui.value("lead-detail-direction", "Outgoing")}
            onChange={(event) => ui.change("lead-detail-direction", event.target.value, event)}
          >
            <option value="Outgoing">Outgoing</option>
            <option value="Incoming">Incoming</option>
          </select>
        </div>
        <div className={ui.className("lead-detail-979", "field")} data-native-key="lead-detail-979">
          <label data-native-key="lead-detail-980">{ui.text("lead-detail-981", "When")}</label>
          <input
            type={"datetime-local"}
            className={ui.className("lead-detail-982", "input v7when")}
            data-native-key="lead-detail-982"
            value={ui.value("lead-detail-982", "")}
            onChange={(event) => ui.change("lead-detail-982", event.target.value, event)}
          />
        </div>
        <div className={ui.className("lead-detail-983", "field")} data-native-key="lead-detail-983">
          <label data-native-key="lead-detail-984">{ui.text("lead-detail-985", "Outcome")}</label>
          <select
            className={ui.className("lead-detail-986", "select v7oc")}
            data-native-key="lead-detail-986"
            value={ui.value("lead-detail-986", "Spoke / replied")}
            onChange={(event) => ui.change("lead-detail-986", event.target.value, event)}
          >
            {data.option14.map((row) => renderOption14[row[0]](ui, row))}
          </select>
        </div>
      </div>
      <div className={ui.className("lead-detail-995", "field")} data-native-key="lead-detail-995">
        <label data-native-key="lead-detail-996">{ui.text("lead-detail-997", "What was said")}</label>
        <textarea
          className={ui.className("lead-detail-998", "input v7sum")}
          rows={"2"}
          placeholder={"e.g. Shared the revised quote on WhatsApp; Mahesh will confirm with accounts by Friday"}
          data-native-key="lead-detail-998"
          value={ui.value("lead-detail-998", "")}
          onChange={(event) => ui.change("lead-detail-998", event.target.value, event)}
        ></textarea>
      </div>
      <div className={ui.className("lead-detail-999", "v7files v7cfl")} data-native-key="lead-detail-999">
        {ui.contactFiles.map((file, index) => (
          <span className="v7f" key={`${file.name}-${index}`}>
            {file.name}
            <button
              type="button"
              aria-label={`Remove ${file.name}`}
              disabled={ui.contactSaving || ui.contactUploading}
              onClick={() => ui.removeContactFile(`${file.name}-${index}`)}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <div className={ui.className("lead-detail-1000", "toolbar")} data-native-key="lead-detail-1000">
        <button
          type={"button"}
          className={ui.className("lead-detail-1001", "btn sm v7catt")}
          data-native-key="lead-detail-1001"
          disabled={!ui.leadWriteAllowed || ui.contactUploading || ui.contactSaving}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            event.currentTarget.parentElement?.querySelector('input[type="file"]')?.click()
          }}
        >
          {ui.contactUploading ? "Uploading…" : ui.text("lead-detail-1002", "📎 Attach")}
        </button>
        <input
          type={"file"}
          multiple={true}
          hidden={true}
          className={ui.className("lead-detail-1003", "v7cfi")}
          data-native-key="lead-detail-1003"
          onChange={(event) => {
            ui.selectContactFiles(event.target.files)
            event.target.value = ""
          }}
        />
        <span className={ui.className("lead-detail-1004", "v7perm muted")} data-native-key="lead-detail-1004">
          {ui.contactOwnerStatus()}
        </span>
        <span style={{ flex: "1" }} data-native-key="lead-detail-1006"></span>
        <button
          type={"button"}
          className={ui.className("lead-detail-1007", "btn primary sm v7log")}
          data-native-key="lead-detail-1007"
          disabled={!ui.leadWriteAllowed || ui.contactSaving || ui.contactUploading}
          onClick={(event) => ui.activate("lead-detail-1007", event)}
        >
          {ui.contactSaving ? "Saving…" : ui.text("lead-detail-1008", "Log contact")}
        </button>
      </div>
    </div>
  )
}

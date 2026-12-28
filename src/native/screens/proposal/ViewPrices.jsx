import { renderHeaderCell11, renderTableRow12, renderLabelItem13 } from "./rows"
import data from "./data.json"

export default function ViewPrices({ ui }) {
  return (
    <section
      id={"view-prices"}
      role={"tabpanel"}
      hidden={ui.proposalActions?.activeTab !== "prices"}
      data-native-key="proposal-1113"
    >
      {ui.text("proposal-1114", "\n        ")}
      <div
        className={ui.className("proposal-1115", "section-head")}
        style={{ marginBottom: "12px" }}
        data-native-key="proposal-1115"
      >
        {ui.text("proposal-1116", "\n          ")}
        <div data-native-key="proposal-1117">
          <h2 data-native-key="proposal-1118" onClick={(event) => ui.fold("proposal-1118", event)}>
            {ui.text("proposal-1119", "Monthly prices")}
          </h2>
          <p data-native-key="proposal-1120">
            {ui.text(
              "proposal-1121",
              "HPCL prices before GST, with the date each price took effect. Every proposal uses the latest months here, so add the new month when HPCL notifies it.",
            )}
          </p>
        </div>
        {ui.text("proposal-1122", "\n          ")}
        <div className={ui.className("proposal-1123", "actions")} data-native-key="proposal-1123">
          <button
            className={ui.className("proposal-1124", "btn")}
            type={"button"}
            id={"addMonth"}
            data-native-key="proposal-1124"
            onClick={(event) => ui.activate("proposal-1124", event)}
          >
            {ui.text("proposal-1125", "Add next month")}
          </button>
          <button
            className={ui.className("proposal-1126", "btn primary")}
            type={"button"}
            id={"savePrices"}
            data-native-key="proposal-1126"
            onClick={(event) => ui.activate("proposal-1126", event)}
          >
            {ui.text("proposal-1127", "Save prices")}
          </button>
        </div>
        {ui.text("proposal-1128", "\n        ")}
      </div>
      {ui.text("proposal-1129", "\n        ")}
      <div className={ui.className("proposal-1130", "tablewrap")} data-native-key="proposal-1130">
        {ui.text("proposal-1131", "\n          ")}
        <table className={ui.className("proposal-1132", "grid-t")} id={"priceTable"} data-native-key="proposal-1132">
          {ui.text("proposal-1133", "\n            ")}
          <thead data-native-key="proposal-1134">
            <tr data-native-key="proposal-1135" onClick={(event) => ui.activate("proposal-1135", event)}>
              {data.headerCell11.map((row) => renderHeaderCell11[row[0]](ui, row))}
            </tr>
          </thead>
          {ui.text("proposal-1149", "\n            ")}
          <tbody data-native-key="proposal-1150">
            {Array.isArray(ui.proposalActions?.priceBases) && ui.proposalActions.priceBases.length > 0
              ? ui.proposalActions.priceBases.map((pb) => {
                  const fuels = ui.proposalActions?.lookups?.fuels || []
                  const priceFor = (code) => {
                    const hit = (pb.fuelPrices || []).find((fp) => {
                      const f = fuels.find((x) => String(x.id) === String(fp.fuelId))
                      const s = `${f?.code || ''} ${f?.name || ''}`.toUpperCase()
                      if (code === 'LDO') return /\bLDO\b|LIGHT.?DIESEL/.test(s)
                      if (code === 'HSD') return /\bHSD\b|HIGH.?SPEED.?DIESEL/.test(s)
                      if (code === 'FO') return /\bFO\b|FURNACE/.test(s)
                      return false
                    })
                    return hit?.benchmarkPrice != null ? Number(hit.benchmarkPrice).toFixed(2) : '—'
                  }
                  return (
                    <tr key={pb.id}>
                      <td>{String(pb.effectiveFrom || '').slice(0, 7)}</td>
                      <td>{pb.effectiveFrom || '—'}</td>
                      <td>{priceFor('FO')}</td>
                      <td>{priceFor('LDO')}</td>
                      <td>{priceFor('HSD')}</td>
                      <td>{pb.lpgPricePerKg != null ? Number(pb.lpgPricePerKg).toFixed(2) : '—'}</td>
                      <td>
                        <button
                          type="button"
                          className={`btn small ${ui.proposalActions.selectedPriceBasisId === pb.id ? 'primary' : 'ghost'}`}
                          onClick={() => {
                            ui.proposalActions.setSelectedPriceBasisId(pb.id)
                            ui.proposalActions.setActiveTab('new')
                          }}
                        >
                          {ui.proposalActions.selectedPriceBasisId === pb.id ? 'Selected' : 'Use basis'}
                        </button>
                      </td>
                    </tr>
                  )
                })
              : ui.rows("proposal-1150", <>{data.tableRow12.map((row) => renderTableRow12[row[0]](ui, row))}</>)}
          </tbody>
          {ui.text("proposal-1455", "\n          ")}
        </table>
        {ui.text("proposal-1456", "\n        ")}
      </div>
      {ui.text("proposal-1457", "\n        ")}
      <p
        className={ui.className("proposal-1458", "hint")}
        id={"priceNote"}
        style={{ margin: "8px 2px 0" }}
        data-native-key="proposal-1458"
      >
        {ui.text(
          "proposal-1459",
          Array.isArray(ui.proposalActions?.priceBases) && ui.proposalActions.priceBases.length > 0
            ? `Showing ${ui.proposalActions.priceBases.length} saved price basis record${ui.proposalActions.priceBases.length === 1 ? '' : 's'} from Admin › Priority parameters. Confirm current effective prices before relying on an estimate.`
            : "No price basis records loaded yet. Configure effective monthly prices under Admin › Priority parameters.",
        )}
      </p>
      {ui.text("proposal-1460", "\n        ")}
      <div
        className={ui.className("proposal-1461", "section-head")}
        style={{ margin: "26px 0 12px" }}
        data-native-key="proposal-1461"
      >
        {ui.text("proposal-1462", "\n          ")}
        <div data-native-key="proposal-1463">
          <h2 data-native-key="proposal-1464" onClick={(event) => ui.fold("proposal-1464", event)}>
            {ui.text("proposal-1465", "Calculation settings")}
          </h2>
          <p data-native-key="proposal-1466">
            {ui.text(
              "proposal-1467",
              "Used by every proposal. Conversion factor = kg of LPG that replaces one litre of the fuel.",
            )}
          </p>
        </div>
        {ui.text("proposal-1468", "\n          ")}
        <div className={ui.className("proposal-1469", "actions")} data-native-key="proposal-1469">
          <button
            className={ui.className("proposal-1470", "btn")}
            type={"button"}
            id={"resetSettings"}
            data-native-key="proposal-1470"
            onClick={(event) => ui.activate("proposal-1470", event)}
          >
            {ui.text("proposal-1471", "Reset to defaults")}
          </button>
          <button
            className={ui.className("proposal-1472", "btn primary")}
            type={"button"}
            id={"saveSettings"}
            data-native-key="proposal-1472"
            onClick={(event) => ui.activate("proposal-1472", event)}
          >
            {ui.text("proposal-1473", "Save settings")}
          </button>
        </div>
        {ui.text("proposal-1474", "\n        ")}
      </div>
      {ui.text("proposal-1475", "\n        ")}
      <div
        className={ui.className("proposal-1476", "card")}
        style={{ padding: "16px 18px" }}
        data-native-key="proposal-1476"
      >
        <div className={ui.className("proposal-1477", "settings")} id={"settingsGrid"} data-native-key="proposal-1477">
          {data.labelItem13.map((row) => {
            const keyPath = String(row[3] || '')
            const eff = ui.proposalActions?.effectiveSettings || {}
            const parts = keyPath.split('.')
            const effVal = parts.length === 2 ? eff?.[parts[0]]?.[parts[1]] : eff?.[keyPath]
            const draftVal = ui.proposalActions?.settingsDraft?.[keyPath]
            const displayVal = draftVal !== undefined ? draftVal : (effVal !== undefined && effVal !== null && effVal !== '' ? String(effVal) : '')
            return (
              <label key={row[1]} className={ui.className("proposal-" + row[1], "f")} data-native-key={"proposal-" + row[1]}>
                <span data-native-key={"proposal-" + (row[1] + 1)}>{ui.text("proposal-" + (row[1] + 2), row[2])}</span>
                <input
                  type="number"
                  step="any"
                  data-key={row[3]}
                  id={row[4]}
                  placeholder="—"
                  readOnly={ui.identity?.('role') !== 'Admin'}
                  data-native-key={"proposal-" + (row[1] + 3)}
                  value={displayVal}
                  onChange={(event) => {
                    ui.change("proposal-" + (row[1] + 3), event.target.value, event)
                    ui.proposalActions?.setSettingsDraft?.((prev) => ({ ...(prev || {}), [keyPath]: event.target.value }))
                  }}
                />
              </label>
            )
          })}
        </div>
      </div>
      {ui.text("proposal-1534", "\n      ")}
    </section>
  )
}

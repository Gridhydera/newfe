import { renderTrBlock } from "./blocks"

const STANDARD_EQUIPMENT = [
  "Hot mix asphalt drum",
  "Steam boiler (fire-tube)",
  "Parboiling boiler",
  "Steam boiler",
  "Thermic fluid heater",
  "Melting furnace",
  "Reheating furnace",
  "Hot water generator",
  "Hot-air generator",
  "Rotary kiln / dryer",
  "Other equipment (type it)",
]

export default function TbodyBlock({ ui }) {
  const pa = ui.proposalActions
  const rows = pa?.equipmentRows
  if (!Array.isArray(rows) || rows.length === 0) {
    return (
      <tbody data-native-key="proposal-297">
        {ui.rows("proposal-297", <>{ui.visible("proposal-298") && renderTrBlock(ui)}</>)}
      </tbody>
    )
  }
  return (
    <tbody data-native-key="proposal-297">
      {rows.map((row, idx) => {
        const isOther = row.eq === "Other equipment (type it)"
        const masterNames = (pa?.lookups?.equipmentTypes || []).map((e) => e?.name).filter(Boolean)
        const baseOptions = [...new Set([...STANDARD_EQUIPMENT.slice(0, -1), ...masterNames, "Other equipment (type it)"])]
        const options = row.eq && !baseOptions.includes(row.eq)
          ? [row.eq, ...baseOptions]
          : baseOptions
        return (
          <tr key={row.id || idx} data-native-key={`proposal-eq-row-${idx}`}>
            <td>
              <select
                value={row.eq || ""}
                aria-label={`Equipment ${idx + 1}`}
                onChange={(e) => pa.updateEquipmentRow(idx, "eq", e.target.value)}
              >
                <option value="">Select equipment…</option>
                {options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {isOther ? (
                <input
                  type="text"
                  placeholder="Type equipment name"
                  value={row.other || ""}
                  style={{ marginTop: "4px" }}
                  onChange={(e) => pa.updateEquipmentRow(idx, "other", e.target.value)}
                />
              ) : null}
            </td>
            <td>
              <input
                type="number"
                min="1"
                step="1"
                value={row.qty ?? "1"}
                aria-label="Quantity"
                onChange={(e) => pa.updateEquipmentRow(idx, "qty", e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                placeholder="e.g. 160"
                value={row.capacity || ""}
                aria-label="Capacity"
                onChange={(e) => pa.updateEquipmentRow(idx, "capacity", e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                placeholder="TPH / kg/hr"
                value={row.unit || ""}
                aria-label="Unit"
                onChange={(e) => pa.updateEquipmentRow(idx, "unit", e.target.value)}
              />
            </td>
            <td>
              <input
                type="text"
                placeholder="Make / model"
                value={row.make || ""}
                aria-label="Make"
                onChange={(e) => pa.updateEquipmentRow(idx, "make", e.target.value)}
              />
            </td>
            <td>
              <input
                type="number"
                min="0"
                step="any"
                placeholder="L/day"
                value={row.fuelPerDay || ""}
                aria-label="Fuel per day"
                onChange={(e) => pa.updateEquipmentRow(idx, "fuelPerDay", e.target.value)}
              />
            </td>
            <td>
              <button
                type="button"
                className="btn small ghost"
                title="Remove equipment"
                aria-label={`Remove equipment ${idx + 1}`}
                onClick={() => pa.removeEquipmentRow(idx)}
              >
                ×
              </button>
            </td>
          </tr>
        )
      })}
    </tbody>
  )
}

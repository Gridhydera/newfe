import Pick from "./Pick"

export default function FieldWide({ ui }) {
  return (
    <div
      className={ui.className("vendor-form-347", "field wide")}
      style={{ gridColumn: "1/-1" }}
      data-native-key="vendor-form-347"
    >
      <label data-native-key="vendor-form-348">
        {ui.text("vendor-form-349", "Items / services supplied ")}
        <span className={ui.className("vendor-form-350", "muted")} data-native-key="vendor-form-350">
          {ui.text("vendor-form-351", "— pick a Category, then a Sub-category, then tick the items")}
        </span>
        <span className={ui.className("vendor-form-352", "mk")} data-native-key="vendor-form-352">
          {ui.text("vendor-form-353", "14")}
        </span>
      </label>
      {ui.text("vendor-form-354", "\n        ")}
      <Pick ui={ui} />
      {ui.text("vendor-form-520", "\n        ")}
      <div
        className={ui.className("vendor-form-521", "mchips")}
        id={"pkChips"}
        style={{ marginTop: "8px" }}
        data-native-key="vendor-form-521"
      >
        {ui.rows(
          "vendor-form-521",
          <>
            <span
              className={ui.className("vendor-form-522", "chip on")}
              data-k={"Cylinders & LPG|LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)|19Kg LPG"}
              data-native-key="vendor-form-522"
              onClick={(event) => ui.activate("vendor-form-522", event)}
            >
              {ui.text("vendor-form-523", "✓ 19Kg LPG ")}
              <small data-native-key="vendor-form-524">
                {ui.text("vendor-form-525", "Cylinders & LPG › LPG cylinders (filled & empty, 2–47.5 kg, 425 kg)")}
              </small>
              {ui.text("vendor-form-526", " ")}
              <span className={ui.className("vendor-form-527", "x")} title={"Remove"} data-native-key="vendor-form-527">
                {ui.text("vendor-form-528", "✕")}
              </span>
            </span>
          </>,
        )}
      </div>
      <span className={ui.className("vendor-form-543", "hint")} data-native-key="vendor-form-543">
        {ui.text(
          "vendor-form-544",
          "Every pick becomes a chip with its category and sub-category. A vendor picked for an item also appears in that item's price comparison.",
        )}
      </span>
    </div>
  )
}

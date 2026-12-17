import Taxo from "./Taxo"

export default function Card({ ui }) {
  return (
    <div
      className={ui.className("vendor-form-795", "card")}
      style={{ marginTop: "14px" }}
      data-native-key="vendor-form-795"
    >
      <h3 data-native-key="vendor-form-796" onClick={(event) => ui.fold("vendor-form-796", event)}>
        {ui.text("vendor-form-797", "Item classification — all 927 items ")}
        <small data-native-key="vendor-form-798">
          {ui.text("vendor-form-799", "17 categories · 121 sub-categories")}
        </small>
        <span className={ui.className("vendor-form-800", "mk")} data-native-key="vendor-form-800">
          {ui.text("vendor-form-801", "15")}
        </span>
      </h3>
      <Taxo ui={ui} />
    </div>
  )
}

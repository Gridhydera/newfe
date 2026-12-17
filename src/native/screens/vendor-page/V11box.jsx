import Tablewrap from "./Tablewrap"

export default function V11box({ ui }) {
  return (
    <div className={ui.className("vendor-page-356", "card v11box")} data-native-key="vendor-page-356">
      <h3
        className={ui.className("vendor-page-357", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="vendor-page-357"
        onClick={(event) => ui.fold("vendor-page-357", event)}
      >
        {ui.text("vendor-page-358", "Contacts")}
        <span className={ui.className("vendor-page-359", "mk")} data-native-key="vendor-page-359">
          {ui.text("vendor-page-360", "2")}
        </span>
        <button
          type={"button"}
          className={ui.className("vendor-page-361", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="vendor-page-361"
          onClick={(event) => ui.activate("vendor-page-361", event)}
        ></button>
      </h3>
      {ui.text("vendor-page-362", "\n        ")}
      <Tablewrap ui={ui} />
      {ui.text("vendor-page-435", "\n      ")}
    </div>
  )
}

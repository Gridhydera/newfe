import Tablewrap2 from "./Tablewrap2"

export default function V11box2({ ui }) {
  return (
    <div className={ui.className("vendor-page-498", "card v11box")} data-native-key="vendor-page-498">
      <h3
        className={ui.className("vendor-page-499", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="vendor-page-499"
        onClick={(event) => ui.fold("vendor-page-499", event)}
      >
        {ui.text("vendor-page-500", "Items & current quotes ")}
        <small data-native-key="vendor-page-501">{ui.text("vendor-page-502", "7 items")}</small>
        <button
          type={"button"}
          className={ui.className("vendor-page-503", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="vendor-page-503"
          onClick={(event) => ui.activate("vendor-page-503", event)}
        ></button>
      </h3>
      {ui.text("vendor-page-504", "\n        ")}
      <Tablewrap2 ui={ui} />
      {ui.text("vendor-page-586", "\n      ")}
    </div>
  )
}

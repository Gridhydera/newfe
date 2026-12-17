import Tablewrap from "./Tablewrap"

export default function V11box3({ ui }) {
  return (
    <div className={ui.className("compare-515", "card v11box")} data-native-key="compare-515">
      <h3
        className={ui.className("compare-516", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="compare-516"
        onClick={(event) => ui.fold("compare-516", event)}
      >
        {ui.text("compare-517", "Comparative statement — K2 Infragen gas bank BOQ ")}
        <small data-native-key="compare-518">{ui.text("compare-519", "7 lines · 3 vendors · sample quotes")}</small>
        <span className={ui.className("compare-520", "mk")} data-native-key="compare-520">
          {ui.text("compare-521", "4")}
        </span>
        <button
          type={"button"}
          className={ui.className("compare-522", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="compare-522"
          onClick={(event) => ui.activate("compare-522", event)}
        ></button>
      </h3>
      {ui.text("compare-523", "\n    ")}
      <Tablewrap ui={ui} />
      {ui.text("compare-699", "\n    ")}
      <div
        className={ui.className("compare-700", "toolbar")}
        style={{ marginTop: "8px" }}
        data-native-key="compare-700"
      >
        <span className={ui.className("compare-701", "count")} data-native-key="compare-701">
          {ui.text(
            "compare-702",
            "L1 per line highlighted · items not quoted stay blank · totals compare only what each vendor quoted",
          )}
        </span>
        <span style={{ flex: "1" }} data-native-key="compare-703"></span>
        <button
          className={ui.className("compare-704", "btn")}
          type={"button"}
          data-native-key="compare-704"
          onClick={(event) => ui.activate("compare-704", event)}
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
            data-native-key="compare-705"
          >
            <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="compare-706"></path>
          </svg>
          {ui.text("compare-707", " Download comparative statement")}
        </button>
        <button
          className={ui.className("compare-708", "btn primary")}
          type={"button"}
          data-native-key="compare-708"
          onClick={(event) => ui.activate("compare-708", event)}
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
            data-native-key="compare-709"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="compare-710"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="compare-711"></path>
          </svg>
          {ui.text("compare-712", " Raise POs to L1 per line")}
        </button>
      </div>
      {ui.text("compare-713", "\n  ")}
    </div>
  )
}

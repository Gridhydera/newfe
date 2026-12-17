import Tablewrap from "./Tablewrap"

export default function F2({ ui }) {
  return (
    <div
      className={ui.className("proposal-prices-271", "f")}
      style={{ marginTop: "14px" }}
      data-native-key="proposal-prices-271"
    >
      <span data-native-key="proposal-prices-272">
        {ui.text("proposal-prices-273", "Equipment being converted ")}
        <i data-native-key="proposal-prices-274">
          {ui.text("proposal-prices-275", "(none listed → the proposal says “process heating equipment”)")}
        </i>
      </span>
      {ui.text("proposal-prices-276", "\n                ")}
      <Tablewrap ui={ui} />
      {ui.text("proposal-prices-399", "\n                ")}
      <div
        className={ui.className("proposal-prices-400", "actions")}
        style={{ marginTop: "8px" }}
        data-native-key="proposal-prices-400"
      >
        <button
          className={ui.className("proposal-prices-401", "btn small")}
          type={"button"}
          id={"eqAdd"}
          data-native-key="proposal-prices-401"
          onClick={(event) => ui.activate("proposal-prices-401", event)}
        >
          {ui.text("proposal-prices-402", "Add equipment")}
        </button>
        <span
          className={ui.className("proposal-prices-403", "hint")}
          id={"eqHint"}
          data-native-key="proposal-prices-403"
        ></span>
      </div>
      {ui.text("proposal-prices-404", "\n              ")}
    </div>
  )
}

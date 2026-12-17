import Tablewrap from "./Tablewrap"

export default function F({ ui }) {
  return (
    <div className={ui.className("proposal-271", "f")} style={{ marginTop: "14px" }} data-native-key="proposal-271">
      <span data-native-key="proposal-272">
        {ui.text("proposal-273", "Equipment being converted ")}
        <i data-native-key="proposal-274">
          {ui.text("proposal-275", "(none listed → the proposal says “process heating equipment”)")}
        </i>
      </span>
      {ui.text("proposal-276", "\n                ")}
      <Tablewrap ui={ui} />
      {ui.text("proposal-399", "\n                ")}
      <div
        className={ui.className("proposal-400", "actions")}
        style={{ marginTop: "8px" }}
        data-native-key="proposal-400"
      >
        <button
          className={ui.className("proposal-401", "btn small")}
          type={"button"}
          id={"eqAdd"}
          data-native-key="proposal-401"
          onClick={(event) => ui.activate("proposal-401", event)}
        >
          {ui.text("proposal-402", "Add equipment")}
        </button>
        <span className={ui.className("proposal-403", "hint")} id={"eqHint"} data-native-key="proposal-403"></span>
      </div>
      {ui.text("proposal-404", "\n              ")}
    </div>
  )
}

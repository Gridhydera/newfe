import Tablewrap from "./Tablewrap"

export default function F({ ui }) {
  return (
    <div
      className={ui.className("proposal-saved-271", "f")}
      style={{ marginTop: "14px" }}
      data-native-key="proposal-saved-271"
    >
      <span data-native-key="proposal-saved-272">
        {ui.text("proposal-saved-273", "Equipment being converted ")}
        <i data-native-key="proposal-saved-274">
          {ui.text("proposal-saved-275", "(none listed → the proposal says “process heating equipment”)")}
        </i>
      </span>
      {ui.text("proposal-saved-276", "\n                ")}
      <Tablewrap ui={ui} />
      {ui.text("proposal-saved-399", "\n                ")}
      <div
        className={ui.className("proposal-saved-400", "actions")}
        style={{ marginTop: "8px" }}
        data-native-key="proposal-saved-400"
      >
        <button
          className={ui.className("proposal-saved-401", "btn small")}
          type={"button"}
          id={"eqAdd"}
          data-native-key="proposal-saved-401"
          onClick={(event) => ui.activate("proposal-saved-401", event)}
        >
          {ui.text("proposal-saved-402", "Add equipment")}
        </button>
        <span
          className={ui.className("proposal-saved-403", "hint")}
          id={"eqHint"}
          data-native-key="proposal-saved-403"
        ></span>
      </div>
      {ui.text("proposal-saved-404", "\n              ")}
    </div>
  )
}

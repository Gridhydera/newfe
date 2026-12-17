import Grid2 from "./Grid2"

export default function V11box2({ ui }) {
  return (
    <div className={ui.className("lead-form-226", "card v11box")} data-native-key="lead-form-226">
      <h3
        className={ui.className("lead-form-227", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="lead-form-227"
        onClick={(event) => ui.fold("lead-form-227", event)}
      >
        {ui.text("lead-form-228", "Company & contact")}
        <button
          type={"button"}
          className={ui.className("lead-form-229", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="lead-form-229"
          onClick={(event) => ui.activate("lead-form-229", event)}
        ></button>
      </h3>
      <Grid2 ui={ui} />
    </div>
  )
}

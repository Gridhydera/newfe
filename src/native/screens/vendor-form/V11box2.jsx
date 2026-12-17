export default function V11box2({ ui }) {
  return (
    <div className={ui.className("vendor-form-308", "card v11box")} data-native-key="vendor-form-308">
      <h3
        className={ui.className("vendor-form-309", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="vendor-form-309"
        onClick={(event) => ui.fold("vendor-form-309", event)}
      >
        {ui.text("vendor-form-310", "Contact")}
        <button
          type={"button"}
          className={ui.className("vendor-form-311", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="vendor-form-311"
          onClick={(event) => ui.activate("vendor-form-311", event)}
        ></button>
      </h3>
      <div className={ui.className("vendor-form-312", "grid3")} data-native-key="vendor-form-312">
        {ui.text("vendor-form-313", "\n      ")}
        <div className={ui.className("vendor-form-314", "field")} data-native-key="vendor-form-314">
          <label data-native-key="vendor-form-315">{ui.text("vendor-form-316", "Contact person")}</label>
          <input
            className={ui.className("vendor-form-317", "input")}
            data-native-key="vendor-form-317"
            value={ui.value("vendor-form-317", "")}
            onChange={(event) => ui.change("vendor-form-317", event.target.value, event)}
          />
        </div>
        <div className={ui.className("vendor-form-318", "field")} data-native-key="vendor-form-318">
          <label data-native-key="vendor-form-319">{ui.text("vendor-form-320", "Designation")}</label>
          <input
            className={ui.className("vendor-form-321", "input")}
            data-native-key="vendor-form-321"
            value={ui.value("vendor-form-321", "")}
            onChange={(event) => ui.change("vendor-form-321", event.target.value, event)}
          />
        </div>
        <div className={ui.className("vendor-form-322", "field")} data-native-key="vendor-form-322">
          <label data-native-key="vendor-form-323">{ui.text("vendor-form-324", "Phone / Mobile")}</label>
          <input
            className={ui.className("vendor-form-325", "input mono")}
            placeholder={"+91"}
            data-native-key="vendor-form-325"
            value={ui.value("vendor-form-325", "")}
            onChange={(event) => ui.change("vendor-form-325", event.target.value, event)}
          />
        </div>
        {ui.text("vendor-form-326", "\n      ")}
        <div className={ui.className("vendor-form-327", "field")} data-native-key="vendor-form-327">
          <label data-native-key="vendor-form-328">{ui.text("vendor-form-329", "Email")}</label>
          <input
            className={ui.className("vendor-form-330", "input")}
            data-native-key="vendor-form-330"
            value={ui.value("vendor-form-330", "")}
            onChange={(event) => ui.change("vendor-form-330", event.target.value, event)}
          />
        </div>
        <div className={ui.className("vendor-form-331", "field")} data-native-key="vendor-form-331">
          <label data-native-key="vendor-form-332">{ui.text("vendor-form-333", "Alternate contact")}</label>
          <input
            className={ui.className("vendor-form-334", "input")}
            data-native-key="vendor-form-334"
            value={ui.value("vendor-form-334", "")}
            onChange={(event) => ui.change("vendor-form-334", event.target.value, event)}
          />
        </div>
        <div className={ui.className("vendor-form-335", "field")} data-native-key="vendor-form-335">
          <label data-native-key="vendor-form-336">{ui.text("vendor-form-337", "Website")}</label>
          <input
            className={ui.className("vendor-form-338", "input")}
            data-native-key="vendor-form-338"
            value={ui.value("vendor-form-338", "")}
            onChange={(event) => ui.change("vendor-form-338", event.target.value, event)}
          />
        </div>
        {ui.text("vendor-form-339", "\n    ")}
      </div>
    </div>
  )
}

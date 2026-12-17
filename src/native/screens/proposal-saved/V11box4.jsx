export default function V11box4({ ui }) {
  return (
    <fieldset className={ui.className("proposal-saved-465", "card v11box")} data-native-key="proposal-saved-465">
      {ui.text("proposal-saved-466", "\n              ")}
      <legend
        className={ui.className("proposal-saved-467", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-saved-467"
      >
        <b data-native-key="proposal-saved-468">{ui.text("proposal-saved-469", "Commercial")}</b>
        <button
          type={"button"}
          className={ui.className("proposal-saved-470", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-saved-470"
          onClick={(event) => ui.activate("proposal-saved-470", event)}
        ></button>
      </legend>
      {ui.text("proposal-saved-471", "\n              ")}
      <div className={ui.className("proposal-saved-472", "f")} data-native-key="proposal-saved-472">
        <span data-native-key="proposal-saved-473">{ui.text("proposal-saved-474", "Commercial model")}</span>
        {ui.text("proposal-saved-475", "\n                ")}
        <div
          className={ui.className("proposal-saved-476", "segs")}
          id={"modelSegs"}
          data-native-key="proposal-saved-476"
        >
          {ui.text("proposal-saved-477", "\n                  ")}
          <label className={ui.className("proposal-saved-478", "seg")} data-native-key="proposal-saved-478">
            <input
              type={"radio"}
              name={"model"}
              data-native-key="proposal-saved-479"
              checked={ui.checked("proposal-saved-479", true)}
              onChange={(event) => ui.change("proposal-saved-479", event.target.checked, event)}
            />
            {ui.text("proposal-saved-480", "Zero capex ")}
            <small data-native-key="proposal-saved-481">
              {ui.text("proposal-saved-482", "Clear Energy funds, 7-year LPG offtake")}
            </small>
          </label>
          {ui.text("proposal-saved-483", "\n                  ")}
          <label className={ui.className("proposal-saved-484", "seg")} data-native-key="proposal-saved-484">
            <input
              type={"radio"}
              name={"model"}
              data-native-key="proposal-saved-485"
              checked={ui.checked("proposal-saved-485", false)}
              onChange={(event) => ui.change("proposal-saved-485", event.target.checked, event)}
            />
            {ui.text("proposal-saved-486", "Customer pays ")}
            <small data-native-key="proposal-saved-487">{ui.text("proposal-saved-488", "EPC project price")}</small>
          </label>
          {ui.text("proposal-saved-489", "\n                ")}
        </div>
        {ui.text("proposal-saved-490", "\n              ")}
      </div>
      {ui.text("proposal-saved-491", "\n              ")}
      <div
        className={ui.className("proposal-saved-492", "row three")}
        style={{ marginTop: "12px" }}
        data-native-key="proposal-saved-492"
      >
        {ui.text("proposal-saved-493", "\n                ")}
        <label className={ui.className("proposal-saved-494", "f")} data-native-key="proposal-saved-494">
          <span data-native-key="proposal-saved-495">
            {ui.text("proposal-saved-496", "Customer’s fuel price, ₹/L ")}
            <i data-native-key="proposal-saved-497">{ui.text("proposal-saved-498", "(optional)")}</i>
          </span>
          <input
            type={"number"}
            id={"customerPrice"}
            min={"0"}
            step={"0.01"}
            inputMode={"decimal"}
            placeholder={"e.g. 58"}
            data-native-key="proposal-saved-499"
            value={ui.value("proposal-saved-499", "")}
            onChange={(event) => ui.change("proposal-saved-499", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-500", "\n                ")}
        <label className={ui.className("proposal-saved-501", "f")} data-native-key="proposal-saved-501">
          <span data-native-key="proposal-saved-502">
            {ui.text("proposal-saved-503", "LPG discount, ₹/kg ")}
            <i data-native-key="proposal-saved-504">{ui.text("proposal-saved-505", "(calculation only)")}</i>
          </span>
          <input
            type={"number"}
            id={"discount"}
            min={"0"}
            step={"0.01"}
            inputMode={"decimal"}
            data-native-key="proposal-saved-506"
            value={ui.value("proposal-saved-506", "")}
            onChange={(event) => ui.change("proposal-saved-506", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-507", "\n                ")}
        <label className={ui.className("proposal-saved-508", "f")} data-native-key="proposal-saved-508">
          <span data-native-key="proposal-saved-509">
            {ui.text("proposal-saved-510", "Installation, working days")}
          </span>
          <input
            type={"number"}
            id={"installDays"}
            min={"1"}
            step={"1"}
            inputMode={"numeric"}
            data-native-key="proposal-saved-511"
            value={ui.value("proposal-saved-511", "")}
            onChange={(event) => ui.change("proposal-saved-511", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-512", "\n              ")}
      </div>
      {ui.text("proposal-saved-513", "\n              ")}
      <div
        className={ui.className("proposal-saved-514", "row")}
        id={"epcWrap"}
        hidden={true}
        data-native-key="proposal-saved-514"
      >
        {ui.text("proposal-saved-515", "\n                ")}
        <label className={ui.className("proposal-saved-516", "f span2")} data-native-key="proposal-saved-516">
          <span data-native-key="proposal-saved-517">
            {ui.text("proposal-saved-518", "Payment terms ")}
            <i data-native-key="proposal-saved-519">
              {ui.text("proposal-saved-520", "(blank = “to be agreed with the purchase order”)")}
            </i>
          </span>
          <input
            type={"text"}
            id={"payTerms"}
            placeholder={"e.g. 40% advance with PO, 50% on delivery, 10% on commissioning"}
            data-native-key="proposal-saved-521"
            value={ui.value("proposal-saved-521", "")}
            onChange={(event) => ui.change("proposal-saved-521", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-522", "\n                ")}
        <label className={ui.className("proposal-saved-523", "f")} data-native-key="proposal-saved-523">
          <span data-native-key="proposal-saved-524">
            {ui.text("proposal-saved-525", "Warranty ")}
            <i data-native-key="proposal-saved-526">{ui.text("proposal-saved-527", "(optional)")}</i>
          </span>
          <input
            type={"text"}
            id={"warranty"}
            placeholder={"e.g. 12 months from commissioning"}
            data-native-key="proposal-saved-528"
            value={ui.value("proposal-saved-528", "")}
            onChange={(event) => ui.change("proposal-saved-528", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-529", "\n                ")}
        <label className={ui.className("proposal-saved-530", "f")} data-native-key="proposal-saved-530">
          <span data-native-key="proposal-saved-531">
            {ui.text("proposal-saved-532", "Validity of offer ")}
            <i data-native-key="proposal-saved-533">{ui.text("proposal-saved-534", "(optional)")}</i>
          </span>
          <input
            type={"text"}
            id={"validity"}
            placeholder={"e.g. 30 days"}
            data-native-key="proposal-saved-535"
            value={ui.value("proposal-saved-535", "")}
            onChange={(event) => ui.change("proposal-saved-535", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-536", "\n              ")}
      </div>
      {ui.text("proposal-saved-537", "\n              ")}
      <p
        className={ui.className("proposal-saved-538", "hint")}
        style={{ margin: "8px 0 0" }}
        data-native-key="proposal-saved-538"
      >
        {ui.text(
          "proposal-saved-539",
          "The discount lowers the LPG price used in every saving. The files show only the resulting LPG price: no discount column, no “less ₹12”, no HPCL figure beside it.",
        )}
      </p>
      {ui.text("proposal-saved-540", "\n            ")}
    </fieldset>
  )
}

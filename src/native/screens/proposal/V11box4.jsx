export default function V11box4({ ui }) {
  return (
    <fieldset className={ui.className("proposal-465", "card v11box")} data-native-key="proposal-465">
      {ui.text("proposal-466", "\n              ")}
      <legend
        className={ui.className("proposal-467", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-467"
      >
        <b data-native-key="proposal-468">{ui.text("proposal-469", "Commercial")}</b>
        <button
          type={"button"}
          className={ui.className("proposal-470", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-470"
          onClick={(event) => ui.activate("proposal-470", event)}
        ></button>
      </legend>
      {ui.text("proposal-471", "\n              ")}
      <div className={ui.className("proposal-472", "f")} data-native-key="proposal-472">
        <span data-native-key="proposal-473">{ui.text("proposal-474", "Commercial model")}</span>
        {ui.text("proposal-475", "\n                ")}
        <div className={ui.className("proposal-476", "segs")} id={"modelSegs"} data-native-key="proposal-476">
          {ui.text("proposal-477", "\n                  ")}
          <label className={ui.className("proposal-478", "seg")} data-native-key="proposal-478">
            <input
              type={"radio"}
              name={"model"}
              data-native-key="proposal-479"
              checked={ui.checked("proposal-479", true)}
              onChange={(event) => {
                ui.change("proposal-479", true, event)
                ui.change("proposal-485", false, event)
              }}
            />
            {ui.text("proposal-480", "Zero capex ")}
            <small data-native-key="proposal-481">
              {ui.text("proposal-482", "Clear Energy funds, 7-year LPG offtake")}
            </small>
          </label>
          {ui.text("proposal-483", "\n                  ")}
          <label className={ui.className("proposal-484", "seg")} data-native-key="proposal-484">
            <input
              type={"radio"}
              name={"model"}
              data-native-key="proposal-485"
              checked={ui.checked("proposal-485", false)}
              onChange={(event) => {
                ui.change("proposal-485", true, event)
                ui.change("proposal-479", false, event)
              }}
            />
            {ui.text("proposal-486", "Customer pays ")}
            <small data-native-key="proposal-487">{ui.text("proposal-488", "EPC project price")}</small>
          </label>
          {ui.text("proposal-489", "\n                ")}
        </div>
        {ui.text("proposal-490", "\n              ")}
      </div>
      {ui.text("proposal-491", "\n              ")}
      <div
        className={ui.className("proposal-492", "row three")}
        style={{ marginTop: "12px" }}
        data-native-key="proposal-492"
      >
        {ui.text("proposal-493", "\n                ")}
        <label className={ui.className("proposal-494", "f")} data-native-key="proposal-494">
          <span data-native-key="proposal-495">
            {ui.text("proposal-496", "Customer’s fuel price, ₹/L ")}
            <i data-native-key="proposal-497">{ui.text("proposal-498", "(optional)")}</i>
          </span>
          <input
            type={"number"}
            id={"customerPrice"}
            min={"0"}
            step={"0.01"}
            inputMode={"decimal"}
            placeholder={"e.g. 58"}
            data-native-key="proposal-499"
            value={ui.value("proposal-499", "")}
            onChange={(event) => ui.change("proposal-499", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-500", "\n                ")}
        <label className={ui.className("proposal-501", "f")} data-native-key="proposal-501">
          <span data-native-key="proposal-502">
            {ui.text("proposal-503", "LPG discount, ₹/kg ")}
            <i data-native-key="proposal-504">{ui.text("proposal-505", "(calculation only)")}</i>
          </span>
          <input
            type={"number"}
            id={"discount"}
            min={"0"}
            step={"0.01"}
            inputMode={"decimal"}
            data-native-key="proposal-506"
            value={ui.value("proposal-506", "")}
            onChange={(event) => ui.change("proposal-506", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-507", "\n                ")}
        <label className={ui.className("proposal-508", "f")} data-native-key="proposal-508">
          <span data-native-key="proposal-509">{ui.text("proposal-510", "Installation, working days")}</span>
          <input
            type={"number"}
            id={"installDays"}
            min={"1"}
            step={"1"}
            inputMode={"numeric"}
            data-native-key="proposal-511"
            value={ui.value("proposal-511", "")}
            onChange={(event) => ui.change("proposal-511", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-512", "\n              ")}
      </div>
      {ui.text("proposal-513", "\n              ")}
      <div className={ui.className("proposal-514", "row")} id={"epcWrap"} hidden={!ui.checked("proposal-485", false)} data-native-key="proposal-514">
        {ui.text("proposal-515", "\n                ")}
        <label className={ui.className("proposal-516", "f span2")} data-native-key="proposal-516">
          <span data-native-key="proposal-517">
            {ui.text("proposal-518", "Payment terms ")}
            <i data-native-key="proposal-519">
              {ui.text("proposal-520", "(blank = “to be agreed with the purchase order”)")}
            </i>
          </span>
          <input
            type={"text"}
            id={"payTerms"}
            placeholder={"e.g. 40% advance with PO, 50% on delivery, 10% on commissioning"}
            data-native-key="proposal-521"
            value={ui.value("proposal-521", "")}
            onChange={(event) => ui.change("proposal-521", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-522", "\n                ")}
        <label className={ui.className("proposal-523", "f")} data-native-key="proposal-523">
          <span data-native-key="proposal-524">
            {ui.text("proposal-525", "Warranty ")}
            <i data-native-key="proposal-526">{ui.text("proposal-527", "(optional)")}</i>
          </span>
          <input
            type={"text"}
            id={"warranty"}
            placeholder={"e.g. 12 months from commissioning"}
            data-native-key="proposal-528"
            value={ui.value("proposal-528", "")}
            onChange={(event) => ui.change("proposal-528", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-529", "\n                ")}
        <label className={ui.className("proposal-530", "f")} data-native-key="proposal-530">
          <span data-native-key="proposal-531">
            {ui.text("proposal-532", "Validity of offer ")}
            <i data-native-key="proposal-533">{ui.text("proposal-534", "(optional)")}</i>
          </span>
          <input
            type={"text"}
            id={"validity"}
            placeholder={"e.g. 30 days"}
            data-native-key="proposal-535"
            value={ui.value("proposal-535", "")}
            onChange={(event) => ui.change("proposal-535", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-536", "\n              ")}
      </div>
      {ui.text("proposal-537", "\n              ")}
      <p className={ui.className("proposal-538", "hint")} style={{ margin: "8px 0 0" }} data-native-key="proposal-538">
        {ui.text(
          "proposal-539",
          "The discount lowers the LPG price used in every saving. The files show only the resulting LPG price: no discount column, no “less ₹12”, no HPCL figure beside it.",
        )}
      </p>
      {ui.text("proposal-540", "\n            ")}
    </fieldset>
  )
}

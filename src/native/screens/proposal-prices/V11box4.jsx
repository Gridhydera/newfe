export default function V11box4({ ui }) {
  return (
    <fieldset className={ui.className("proposal-prices-465", "card v11box")} data-native-key="proposal-prices-465">
      {ui.text("proposal-prices-466", "\n              ")}
      <legend
        className={ui.className("proposal-prices-467", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-prices-467"
      >
        <b data-native-key="proposal-prices-468">{ui.text("proposal-prices-469", "Commercial")}</b>
        <button
          type={"button"}
          className={ui.className("proposal-prices-470", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-prices-470"
          onClick={(event) => ui.activate("proposal-prices-470", event)}
        ></button>
      </legend>
      {ui.text("proposal-prices-471", "\n              ")}
      <div className={ui.className("proposal-prices-472", "f")} data-native-key="proposal-prices-472">
        <span data-native-key="proposal-prices-473">{ui.text("proposal-prices-474", "Commercial model")}</span>
        {ui.text("proposal-prices-475", "\n                ")}
        <div
          className={ui.className("proposal-prices-476", "segs")}
          id={"modelSegs"}
          data-native-key="proposal-prices-476"
        >
          {ui.text("proposal-prices-477", "\n                  ")}
          <label className={ui.className("proposal-prices-478", "seg")} data-native-key="proposal-prices-478">
            <input
              type={"radio"}
              name={"model"}
              data-native-key="proposal-prices-479"
              checked={ui.checked("proposal-prices-479", true)}
              onChange={(event) => ui.change("proposal-prices-479", event.target.checked, event)}
            />
            {ui.text("proposal-prices-480", "Zero capex ")}
            <small data-native-key="proposal-prices-481">
              {ui.text("proposal-prices-482", "Clear Energy funds, 7-year LPG offtake")}
            </small>
          </label>
          {ui.text("proposal-prices-483", "\n                  ")}
          <label className={ui.className("proposal-prices-484", "seg")} data-native-key="proposal-prices-484">
            <input
              type={"radio"}
              name={"model"}
              data-native-key="proposal-prices-485"
              checked={ui.checked("proposal-prices-485", false)}
              onChange={(event) => ui.change("proposal-prices-485", event.target.checked, event)}
            />
            {ui.text("proposal-prices-486", "Customer pays ")}
            <small data-native-key="proposal-prices-487">{ui.text("proposal-prices-488", "EPC project price")}</small>
          </label>
          {ui.text("proposal-prices-489", "\n                ")}
        </div>
        {ui.text("proposal-prices-490", "\n              ")}
      </div>
      {ui.text("proposal-prices-491", "\n              ")}
      <div
        className={ui.className("proposal-prices-492", "row three")}
        style={{ marginTop: "12px" }}
        data-native-key="proposal-prices-492"
      >
        {ui.text("proposal-prices-493", "\n                ")}
        <label className={ui.className("proposal-prices-494", "f")} data-native-key="proposal-prices-494">
          <span data-native-key="proposal-prices-495">
            {ui.text("proposal-prices-496", "Customer’s fuel price, ₹/L ")}
            <i data-native-key="proposal-prices-497">{ui.text("proposal-prices-498", "(optional)")}</i>
          </span>
          <input
            type={"number"}
            id={"customerPrice"}
            min={"0"}
            step={"0.01"}
            inputMode={"decimal"}
            placeholder={"e.g. 58"}
            data-native-key="proposal-prices-499"
            value={ui.value("proposal-prices-499", "")}
            onChange={(event) => ui.change("proposal-prices-499", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-500", "\n                ")}
        <label className={ui.className("proposal-prices-501", "f")} data-native-key="proposal-prices-501">
          <span data-native-key="proposal-prices-502">
            {ui.text("proposal-prices-503", "LPG discount, ₹/kg ")}
            <i data-native-key="proposal-prices-504">{ui.text("proposal-prices-505", "(calculation only)")}</i>
          </span>
          <input
            type={"number"}
            id={"discount"}
            min={"0"}
            step={"0.01"}
            inputMode={"decimal"}
            data-native-key="proposal-prices-506"
            value={ui.value("proposal-prices-506", "")}
            onChange={(event) => ui.change("proposal-prices-506", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-507", "\n                ")}
        <label className={ui.className("proposal-prices-508", "f")} data-native-key="proposal-prices-508">
          <span data-native-key="proposal-prices-509">
            {ui.text("proposal-prices-510", "Installation, working days")}
          </span>
          <input
            type={"number"}
            id={"installDays"}
            min={"1"}
            step={"1"}
            inputMode={"numeric"}
            data-native-key="proposal-prices-511"
            value={ui.value("proposal-prices-511", "")}
            onChange={(event) => ui.change("proposal-prices-511", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-512", "\n              ")}
      </div>
      {ui.text("proposal-prices-513", "\n              ")}
      <div
        className={ui.className("proposal-prices-514", "row")}
        id={"epcWrap"}
        hidden={true}
        data-native-key="proposal-prices-514"
      >
        {ui.text("proposal-prices-515", "\n                ")}
        <label className={ui.className("proposal-prices-516", "f span2")} data-native-key="proposal-prices-516">
          <span data-native-key="proposal-prices-517">
            {ui.text("proposal-prices-518", "Payment terms ")}
            <i data-native-key="proposal-prices-519">
              {ui.text("proposal-prices-520", "(blank = “to be agreed with the purchase order”)")}
            </i>
          </span>
          <input
            type={"text"}
            id={"payTerms"}
            placeholder={"e.g. 40% advance with PO, 50% on delivery, 10% on commissioning"}
            data-native-key="proposal-prices-521"
            value={ui.value("proposal-prices-521", "")}
            onChange={(event) => ui.change("proposal-prices-521", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-522", "\n                ")}
        <label className={ui.className("proposal-prices-523", "f")} data-native-key="proposal-prices-523">
          <span data-native-key="proposal-prices-524">
            {ui.text("proposal-prices-525", "Warranty ")}
            <i data-native-key="proposal-prices-526">{ui.text("proposal-prices-527", "(optional)")}</i>
          </span>
          <input
            type={"text"}
            id={"warranty"}
            placeholder={"e.g. 12 months from commissioning"}
            data-native-key="proposal-prices-528"
            value={ui.value("proposal-prices-528", "")}
            onChange={(event) => ui.change("proposal-prices-528", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-529", "\n                ")}
        <label className={ui.className("proposal-prices-530", "f")} data-native-key="proposal-prices-530">
          <span data-native-key="proposal-prices-531">
            {ui.text("proposal-prices-532", "Validity of offer ")}
            <i data-native-key="proposal-prices-533">{ui.text("proposal-prices-534", "(optional)")}</i>
          </span>
          <input
            type={"text"}
            id={"validity"}
            placeholder={"e.g. 30 days"}
            data-native-key="proposal-prices-535"
            value={ui.value("proposal-prices-535", "")}
            onChange={(event) => ui.change("proposal-prices-535", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-536", "\n              ")}
      </div>
      {ui.text("proposal-prices-537", "\n              ")}
      <p
        className={ui.className("proposal-prices-538", "hint")}
        style={{ margin: "8px 0 0" }}
        data-native-key="proposal-prices-538"
      >
        {ui.text(
          "proposal-prices-539",
          "The discount lowers the LPG price used in every saving. The files show only the resulting LPG price: no discount column, no “less ₹12”, no HPCL figure beside it.",
        )}
      </p>
      {ui.text("proposal-prices-540", "\n            ")}
    </fieldset>
  )
}

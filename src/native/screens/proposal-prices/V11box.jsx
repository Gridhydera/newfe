export default function V11box({ ui }) {
  return (
    <fieldset className={ui.className("proposal-prices-96", "card v11box")} data-native-key="proposal-prices-96">
      {ui.text("proposal-prices-97", "\n              ")}
      <legend
        className={ui.className("proposal-prices-98", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-prices-98"
      >
        <b data-native-key="proposal-prices-99">{ui.text("proposal-prices-100", "Customer")}</b>
        <small data-native-key="proposal-prices-101">
          {ui.text("proposal-prices-102", "shown on the cover and throughout")}
        </small>
        <button
          type={"button"}
          className={ui.className("proposal-prices-103", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-prices-103"
          onClick={(event) => ui.activate("proposal-prices-103", event)}
        ></button>
      </legend>
      {ui.text("proposal-prices-104", "\n              ")}
      <div className={ui.className("proposal-prices-105", "row")} data-native-key="proposal-prices-105">
        {ui.text("proposal-prices-106", "\n                ")}
        <label className={ui.className("proposal-prices-107", "f span2")} data-native-key="proposal-prices-107">
          <span data-native-key="proposal-prices-108">{ui.text("proposal-prices-109", "Company name")}</span>
          <input
            type={"text"}
            id={"company"}
            placeholder={"e.g. KNR Constructions Limited"}
            data-native-key="proposal-prices-110"
            value={ui.value("proposal-prices-110", "")}
            onChange={(event) => ui.change("proposal-prices-110", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-111", "\n                ")}
        <label className={ui.className("proposal-prices-112", "f")} data-native-key="proposal-prices-112">
          <span data-native-key="proposal-prices-113">
            {ui.text("proposal-prices-114", "Short name used in the text")}
          </span>
          <input
            type={"text"}
            id={"shortName"}
            placeholder={"e.g. KNR"}
            data-native-key="proposal-prices-115"
            value={ui.value("proposal-prices-115", "")}
            onChange={(event) => ui.change("proposal-prices-115", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-116", "\n                ")}
        <label className={ui.className("proposal-prices-117", "f")} data-native-key="proposal-prices-117">
          <span data-native-key="proposal-prices-118">
            {ui.text("proposal-prices-119", "Kind attention ")}
            <i data-native-key="proposal-prices-120">{ui.text("proposal-prices-121", "(name, designation)")}</i>
          </span>
          <input
            type={"text"}
            id={"attention"}
            placeholder={"Mr. A. Sridhar Reddy, DGM – Mechanical"}
            data-native-key="proposal-prices-122"
            value={ui.value("proposal-prices-122", "")}
            onChange={(event) => ui.change("proposal-prices-122", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-123", "\n                ")}
        <label className={ui.className("proposal-prices-124", "f span2")} data-native-key="proposal-prices-124">
          <span data-native-key="proposal-prices-125">{ui.text("proposal-prices-126", "Address")}</span>
          <input
            type={"text"}
            id={"address"}
            placeholder={"Plot No., area, city PIN, state"}
            data-native-key="proposal-prices-127"
            value={ui.value("proposal-prices-127", "")}
            onChange={(event) => ui.change("proposal-prices-127", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-prices-128", "\n              ")}
      </div>
      {ui.text("proposal-prices-129", "\n              ")}
      <div className={ui.className("proposal-prices-130", "row")} data-native-key="proposal-prices-130">
        {ui.text("proposal-prices-131", "\n                ")}
        <div className={ui.className("proposal-prices-132", "f span2")} data-native-key="proposal-prices-132">
          <span data-native-key="proposal-prices-133">
            {ui.text("proposal-prices-134", "Customer logo ")}
            <i data-native-key="proposal-prices-135">{ui.text("proposal-prices-136", "(PNG or JPG, optional)")}</i>
          </span>
          {ui.text("proposal-prices-137", "\n                  ")}
          <div className={ui.className("proposal-prices-138", "logo-drop")} data-native-key="proposal-prices-138">
            {ui.text("proposal-prices-139", "\n                    ")}
            <div
              className={ui.className("proposal-prices-140", "logo-box")}
              id={"logoBox"}
              data-native-key="proposal-prices-140"
            >
              <em data-native-key="proposal-prices-141">{ui.text("proposal-prices-142", "No logo")}</em>
            </div>
            {ui.text("proposal-prices-143", "\n                    ")}
            <label
              className={ui.className("proposal-prices-144", "btn small")}
              htmlFor={"logoFile"}
              data-native-key="proposal-prices-144"
            >
              {ui.text("proposal-prices-145", "Upload logo")}
            </label>
            {ui.text("proposal-prices-146", "\n                    ")}
            <input
              type={"file"}
              id={"logoFile"}
              accept={"image/png,image/jpeg,image/webp"}
              hidden={true}
              data-native-key="proposal-prices-147"
              onChange={(event) => ui.file("proposal-prices-147", event.target.files)}
            />
            {ui.text("proposal-prices-148", "\n                    ")}
            <button
              className={ui.className("proposal-prices-149", "btn small ghost")}
              type={"button"}
              id={"logoRemove"}
              hidden={true}
              data-native-key="proposal-prices-149"
              onClick={(event) => ui.activate("proposal-prices-149", event)}
            >
              {ui.text("proposal-prices-150", "Remove")}
            </button>
            {ui.text("proposal-prices-151", "\n                  ")}
          </div>
          {ui.text("proposal-prices-152", "\n                ")}
        </div>
        {ui.text("proposal-prices-153", "\n              ")}
      </div>
      {ui.text("proposal-prices-154", "\n            ")}
    </fieldset>
  )
}

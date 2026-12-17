export default function V11box({ ui }) {
  return (
    <fieldset className={ui.className("proposal-saved-96", "card v11box")} data-native-key="proposal-saved-96">
      {ui.text("proposal-saved-97", "\n              ")}
      <legend
        className={ui.className("proposal-saved-98", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-saved-98"
      >
        <b data-native-key="proposal-saved-99">{ui.text("proposal-saved-100", "Customer")}</b>
        <small data-native-key="proposal-saved-101">
          {ui.text("proposal-saved-102", "shown on the cover and throughout")}
        </small>
        <button
          type={"button"}
          className={ui.className("proposal-saved-103", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-saved-103"
          onClick={(event) => ui.activate("proposal-saved-103", event)}
        ></button>
      </legend>
      {ui.text("proposal-saved-104", "\n              ")}
      <div className={ui.className("proposal-saved-105", "row")} data-native-key="proposal-saved-105">
        {ui.text("proposal-saved-106", "\n                ")}
        <label className={ui.className("proposal-saved-107", "f span2")} data-native-key="proposal-saved-107">
          <span data-native-key="proposal-saved-108">{ui.text("proposal-saved-109", "Company name")}</span>
          <input
            type={"text"}
            id={"company"}
            placeholder={"e.g. KNR Constructions Limited"}
            data-native-key="proposal-saved-110"
            value={ui.value("proposal-saved-110", "")}
            onChange={(event) => ui.change("proposal-saved-110", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-111", "\n                ")}
        <label className={ui.className("proposal-saved-112", "f")} data-native-key="proposal-saved-112">
          <span data-native-key="proposal-saved-113">
            {ui.text("proposal-saved-114", "Short name used in the text")}
          </span>
          <input
            type={"text"}
            id={"shortName"}
            placeholder={"e.g. KNR"}
            data-native-key="proposal-saved-115"
            value={ui.value("proposal-saved-115", "")}
            onChange={(event) => ui.change("proposal-saved-115", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-116", "\n                ")}
        <label className={ui.className("proposal-saved-117", "f")} data-native-key="proposal-saved-117">
          <span data-native-key="proposal-saved-118">
            {ui.text("proposal-saved-119", "Kind attention ")}
            <i data-native-key="proposal-saved-120">{ui.text("proposal-saved-121", "(name, designation)")}</i>
          </span>
          <input
            type={"text"}
            id={"attention"}
            placeholder={"Mr. A. Sridhar Reddy, DGM – Mechanical"}
            data-native-key="proposal-saved-122"
            value={ui.value("proposal-saved-122", "")}
            onChange={(event) => ui.change("proposal-saved-122", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-123", "\n                ")}
        <label className={ui.className("proposal-saved-124", "f span2")} data-native-key="proposal-saved-124">
          <span data-native-key="proposal-saved-125">{ui.text("proposal-saved-126", "Address")}</span>
          <input
            type={"text"}
            id={"address"}
            placeholder={"Plot No., area, city PIN, state"}
            data-native-key="proposal-saved-127"
            value={ui.value("proposal-saved-127", "")}
            onChange={(event) => ui.change("proposal-saved-127", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-saved-128", "\n              ")}
      </div>
      {ui.text("proposal-saved-129", "\n              ")}
      <div className={ui.className("proposal-saved-130", "row")} data-native-key="proposal-saved-130">
        {ui.text("proposal-saved-131", "\n                ")}
        <div className={ui.className("proposal-saved-132", "f span2")} data-native-key="proposal-saved-132">
          <span data-native-key="proposal-saved-133">
            {ui.text("proposal-saved-134", "Customer logo ")}
            <i data-native-key="proposal-saved-135">{ui.text("proposal-saved-136", "(PNG or JPG, optional)")}</i>
          </span>
          {ui.text("proposal-saved-137", "\n                  ")}
          <div className={ui.className("proposal-saved-138", "logo-drop")} data-native-key="proposal-saved-138">
            {ui.text("proposal-saved-139", "\n                    ")}
            <div
              className={ui.className("proposal-saved-140", "logo-box")}
              id={"logoBox"}
              data-native-key="proposal-saved-140"
            >
              <em data-native-key="proposal-saved-141">{ui.text("proposal-saved-142", "No logo")}</em>
            </div>
            {ui.text("proposal-saved-143", "\n                    ")}
            <label
              className={ui.className("proposal-saved-144", "btn small")}
              htmlFor={"logoFile"}
              data-native-key="proposal-saved-144"
            >
              {ui.text("proposal-saved-145", "Upload logo")}
            </label>
            {ui.text("proposal-saved-146", "\n                    ")}
            <input
              type={"file"}
              id={"logoFile"}
              accept={"image/png,image/jpeg,image/webp"}
              hidden={true}
              data-native-key="proposal-saved-147"
              onChange={(event) => ui.file("proposal-saved-147", event.target.files)}
            />
            {ui.text("proposal-saved-148", "\n                    ")}
            <button
              className={ui.className("proposal-saved-149", "btn small ghost")}
              type={"button"}
              id={"logoRemove"}
              hidden={true}
              data-native-key="proposal-saved-149"
              onClick={(event) => ui.activate("proposal-saved-149", event)}
            >
              {ui.text("proposal-saved-150", "Remove")}
            </button>
            {ui.text("proposal-saved-151", "\n                  ")}
          </div>
          {ui.text("proposal-saved-152", "\n                ")}
        </div>
        {ui.text("proposal-saved-153", "\n              ")}
      </div>
      {ui.text("proposal-saved-154", "\n            ")}
    </fieldset>
  )
}

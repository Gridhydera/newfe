export default function V11box({ ui }) {
  return (
    <fieldset className={ui.className("proposal-96", "card v11box")} data-native-key="proposal-96">
      {ui.text("proposal-97", "\n              ")}
      <legend
        className={ui.className("proposal-98", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="proposal-98"
      >
        <b data-native-key="proposal-99">{ui.text("proposal-100", "Customer")}</b>
        <small data-native-key="proposal-101">{ui.text("proposal-102", "shown on the cover and throughout")}</small>
        <button
          type={"button"}
          className={ui.className("proposal-103", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="proposal-103"
          onClick={(event) => ui.activate("proposal-103", event)}
        ></button>
      </legend>
      {ui.text("proposal-104", "\n              ")}
      <div className={ui.className("proposal-105", "row")} data-native-key="proposal-105">
        {ui.text("proposal-106", "\n                ")}
        <label className={ui.className("proposal-107", "f span2")} data-native-key="proposal-107">
          <span data-native-key="proposal-108">{ui.text("proposal-109", "Company name")}</span>
          <input
            type={"text"}
            id={"company"}
            placeholder={"e.g. KNR Constructions Limited"}
            data-native-key="proposal-110"
            value={ui.value("proposal-110", "")}
            onChange={(event) => ui.change("proposal-110", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-111", "\n                ")}
        <label className={ui.className("proposal-112", "f")} data-native-key="proposal-112">
          <span data-native-key="proposal-113">{ui.text("proposal-114", "Short name used in the text")}</span>
          <input
            type={"text"}
            id={"shortName"}
            placeholder={"e.g. KNR"}
            data-native-key="proposal-115"
            value={ui.value("proposal-115", "")}
            onChange={(event) => ui.change("proposal-115", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-116", "\n                ")}
        <label className={ui.className("proposal-117", "f")} data-native-key="proposal-117">
          <span data-native-key="proposal-118">
            {ui.text("proposal-119", "Kind attention ")}
            <i data-native-key="proposal-120">{ui.text("proposal-121", "(name, designation)")}</i>
          </span>
          <input
            type={"text"}
            id={"attention"}
            placeholder={"Mr. A. Sridhar Reddy, DGM – Mechanical"}
            data-native-key="proposal-122"
            value={ui.value("proposal-122", "")}
            onChange={(event) => ui.change("proposal-122", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-123", "\n                ")}
        <label className={ui.className("proposal-124", "f span2")} data-native-key="proposal-124">
          <span data-native-key="proposal-125">{ui.text("proposal-126", "Address")}</span>
          <input
            type={"text"}
            id={"address"}
            placeholder={"Plot No., area, city PIN, state"}
            data-native-key="proposal-127"
            value={ui.value("proposal-127", "")}
            onChange={(event) => ui.change("proposal-127", event.target.value, event)}
          />
        </label>
        {ui.text("proposal-128", "\n              ")}
      </div>
      {ui.text("proposal-129", "\n              ")}
      <div className={ui.className("proposal-130", "row")} data-native-key="proposal-130">
        {ui.text("proposal-131", "\n                ")}
        <div className={ui.className("proposal-132", "f span2")} data-native-key="proposal-132">
          <span data-native-key="proposal-133">
            {ui.text("proposal-134", "Customer logo ")}
            <i data-native-key="proposal-135">{ui.text("proposal-136", "(PNG or JPG, optional)")}</i>
          </span>
          {ui.text("proposal-137", "\n                  ")}
          <div className={ui.className("proposal-138", "logo-drop")} data-native-key="proposal-138">
            {ui.text("proposal-139", "\n                    ")}
            <div className={ui.className("proposal-140", "logo-box")} id={"logoBox"} data-native-key="proposal-140">
              {ui.proposalLogo ? (
                <img src={ui.proposalLogo} alt="Customer logo" crossOrigin="use-credentials" style={{ maxHeight: "40px", maxWidth: "120px", objectFit: "contain" }} />
              ) : (
                <em data-native-key="proposal-141">{ui.text("proposal-142", "No logo")}</em>
              )}
            </div>
            {ui.text("proposal-143", "\n                    ")}
            <label
              className={ui.className("proposal-144", "btn small")}
              htmlFor={"logoFile"}
              data-native-key="proposal-144"
            >
              {ui.proposalLogo ? "Replace logo" : ui.text("proposal-145", "Upload logo")}
            </label>
            {ui.text("proposal-146", "\n                    ")}
            <input
              type={"file"}
              id={"logoFile"}
              accept={"image/png,image/jpeg,image/webp"}
              hidden={true}
              data-native-key="proposal-147"
              onChange={(event) => {
                ui.proposalActions?.uploadLogo?.(event.target.files?.[0] || null)
                event.target.value = ""
              }}
            />
            {ui.text("proposal-148", "\n                    ")}
            <button
              className={ui.className("proposal-149", "btn small ghost")}
              type={"button"}
              id={"logoRemove"}
              hidden={!ui.proposalLogo}
              data-native-key="proposal-149"
              onClick={(event) => ui.activate("proposal-149", event)}
            >
              {ui.text("proposal-150", "Remove")}
            </button>
            {ui.text("proposal-151", "\n                  ")}
          </div>
          {ui.text("proposal-152", "\n                ")}
        </div>
        {ui.text("proposal-153", "\n              ")}
      </div>
      {ui.text("proposal-154", "\n            ")}
    </fieldset>
  )
}

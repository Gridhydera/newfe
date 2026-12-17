// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"lead-detail-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"lead-detail-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"lead-detail-" + row[1]}
    ></rect>
  ),
]

export const renderDivItem3 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("lead-detail-" + row[1], row[2])}
      data-native-key={"lead-detail-" + row[1]}
    >
      <div className={ui.className("lead-detail-" + (row[1] + 1), "v")} data-native-key={"lead-detail-" + (row[1] + 1)}>
        {ui.text("lead-detail-" + (row[1] + 2), row[3])}
      </div>
      <div className={ui.className("lead-detail-" + (row[1] + 3), "l")} data-native-key={"lead-detail-" + (row[1] + 3)}>
        {ui.text("lead-detail-" + (row[1] + 4), row[4])}
      </div>
    </div>
  ),
]

export const renderDtItem4 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      <b data-native-key={"lead-detail-" + (row[1] + 1)}>
        {ui.text("lead-detail-" + (row[1] + 2), "Venu Komuravelli")}
      </b>
      {ui.text("lead-detail-" + (row[1] + 3), " · Project Coordinator")}
    </dd>
  ),
  (ui, row) => (
    <dd
      key={row[1]}
      className={ui.className("lead-detail-" + row[1], "mono")}
      data-native-key={"lead-detail-" + row[1]}
    >
      {ui.text("lead-detail-" + (row[1] + 1), "+91 90000 20421 ")}
      {ui.leadContactLink("tel") && (
        <a
          className={ui.className("lead-detail-" + (row[1] + 2), "ico")}
          href={ui.leadContactLink("tel")}
          title={`Call ${ui.text("lead-detail-" + (row[1] + 1), "—")}`}
          data-native-key={"lead-detail-" + (row[1] + 2)}
          onClick={(event) => ui.activate("lead-detail-" + (row[1] + 2), event)}
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key={"lead-detail-" + (row[1] + 3)}
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key={"lead-detail-" + (row[1] + 4)}
            ></path>
          </svg>
        </a>
      )}
      {ui.leadContactLink("whatsapp") && (
        <a
          className={ui.className("lead-detail-" + (row[1] + 5), "ico wa")}
          href={ui.leadContactLink("whatsapp")}
          title={`WhatsApp ${ui.text("lead-detail-" + (row[1] + 1), "—")}`}
          target={"_blank"}
          rel={"noopener"}
          data-native-key={"lead-detail-" + (row[1] + 5)}
          onClick={(event) => ui.activate("lead-detail-" + (row[1] + 5), event)}
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key={"lead-detail-" + (row[1] + 6)}
          >
            <path
              d={"M21 11.5a8.4 8.4 0 0 1-12.6 7.3L3 21l2.2-5.4A8.4 8.4 0 1 1 21 11.5z"}
              data-native-key={"lead-detail-" + (row[1] + 7)}
            ></path>
          </svg>
        </a>
      )}
    </dd>
  ),
  (ui, row) => (
    <dd
      key={row[1]}
      className={ui.className("lead-detail-" + row[1], "muted")}
      data-native-key={"lead-detail-" + row[1]}
    >
      {ui.text("lead-detail-" + (row[1] + 1), "— add")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), "Nalgonda, Telangana")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), "Sneha Verma")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} className={ui.className("lead-detail-" + row[1], "")} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), "Tender / award list")}
    </dd>
  ),
]

export const renderDtItem5 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), "8 hrs/day")}
    </dd>
  ),
]

export const renderPathItem6 = [
  (ui, row) => (
    <path key={row[1]} d={row[2]} stroke={"#fff"} strokeWidth={row[3]} data-native-key={"lead-detail-" + row[1]}></path>
  ),
]

export const renderDtItem7 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd
      key={row[1]}
      className={ui.className("lead-detail-" + row[1], "mono")}
      id={"vmLL"}
      data-native-key={"lead-detail-" + row[1]}
    >
      {ui.text("lead-detail-" + (row[1] + 1), "—")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} id={row[2]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), "—")}
    </dd>
  ),
  (ui, row) => (
    <dt key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), "Address")}
    </dt>
  ),
]

export const renderOption8 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption9 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderHeaderCell10 = [
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"lead-detail-" + row[1]}
      onClick={(event) => ui.activate("lead-detail-" + row[1], event)}
    >
      {ui.text("lead-detail-" + (row[1] + 1), row[2])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      style={{ minWidth: "170px" }}
      data-native-key={"lead-detail-" + row[1]}
      onClick={(event) => ui.activate("lead-detail-" + row[1], event)}
    >
      {ui.text("lead-detail-" + (row[1] + 1), "Outcome")}
    </th>
  ),
]

export const renderDivItem11 = [
  (ui, row) => (
    <div key={row[1]} className={ui.className("lead-detail-" + row[1], "tl")} data-native-key={"lead-detail-" + row[1]}>
      <div
        className={ui.className("lead-detail-" + (row[1] + 1), row[2])}
        data-native-key={"lead-detail-" + (row[1] + 1)}
      ></div>
      <div data-native-key={"lead-detail-" + (row[1] + 2)}>
        <div
          className={ui.className("lead-detail-" + (row[1] + 3), "t")}
          data-native-key={"lead-detail-" + (row[1] + 3)}
        >
          <b data-native-key={"lead-detail-" + (row[1] + 4)}>{ui.text("lead-detail-" + (row[1] + 5), row[3])}</b>
          {ui.text("lead-detail-" + (row[1] + 6), row[4])}
        </div>
        <div
          className={ui.className("lead-detail-" + (row[1] + 7), "m")}
          data-native-key={"lead-detail-" + (row[1] + 7)}
        >
          {ui.text("lead-detail-" + (row[1] + 8), row[5])}
        </div>
      </div>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("lead-detail-" + row[1], "tl")} data-native-key={"lead-detail-" + row[1]}>
      <div
        className={ui.className("lead-detail-" + (row[1] + 1), row[2])}
        data-native-key={"lead-detail-" + (row[1] + 1)}
      ></div>
      <div data-native-key={"lead-detail-" + (row[1] + 2)}>
        <div
          className={ui.className("lead-detail-" + (row[1] + 3), "t")}
          data-native-key={"lead-detail-" + (row[1] + 3)}
        >
          <b data-native-key={"lead-detail-" + (row[1] + 4)}>{ui.text("lead-detail-" + (row[1] + 5), row[3])}</b>
          {ui.text("lead-detail-" + (row[1] + 6), row[4])}
        </div>
        <div
          className={ui.className("lead-detail-" + (row[1] + 7), "m")}
          data-native-key={"lead-detail-" + (row[1] + 7)}
        >
          {ui.text("lead-detail-" + (row[1] + 8), row[5])}
        </div>
      </div>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} className={ui.className("lead-detail-" + row[1], "tl")} data-native-key={"lead-detail-" + row[1]}>
      <div
        className={ui.className("lead-detail-" + (row[1] + 1), "dot ")}
        data-native-key={"lead-detail-" + (row[1] + 1)}
      ></div>
      <div data-native-key={"lead-detail-" + (row[1] + 2)}>
        <div
          className={ui.className("lead-detail-" + (row[1] + 3), "t")}
          data-native-key={"lead-detail-" + (row[1] + 3)}
        >
          <b data-native-key={"lead-detail-" + (row[1] + 4)}>
            {ui.text("lead-detail-" + (row[1] + 5), "Lead created")}
          </b>
        </div>
        <div
          className={ui.className("lead-detail-" + (row[1] + 6), "m")}
          data-native-key={"lead-detail-" + (row[1] + 6)}
        >
          {ui.text("lead-detail-" + (row[1] + 7), "18-Aug-2026 10:00 · Sneha")}
        </div>
      </div>
    </div>
  ),
]

export const renderButtonItem12 = [
  (ui, row) => (
    <button
      key={row[1]}
      type={"button"}
      className={ui.className("lead-detail-" + row[1], row[2])}
      data-cf={row[3]}
      data-native-key={"lead-detail-" + row[1]}
      onClick={(event) => ui.activate("lead-detail-" + row[1], event)}
    >
      {ui.text("lead-detail-" + (row[1] + 1), row[4])}
      <span
        className={ui.className("lead-detail-" + (row[1] + 2), "cnt")}
        data-native-key={"lead-detail-" + (row[1] + 2)}
      >
        {ui.text("lead-detail-" + (row[1] + 3), row[5])}
      </span>
    </button>
  ),
]

export const renderOption13 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption14 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"lead-detail-" + row[1]}>
      {ui.text("lead-detail-" + (row[1] + 1), row[2])}
    </option>
  ),
]

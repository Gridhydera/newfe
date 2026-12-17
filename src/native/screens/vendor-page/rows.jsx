// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"vendor-page-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"vendor-page-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"vendor-page-" + row[1]}
    ></rect>
  ),
]

export const renderDtItem3 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      <b data-native-key={"vendor-page-" + (row[1] + 1)}>
        {ui.text("vendor-page-" + (row[1] + 2), "Gas-train dealer – Madas (Mumbai)")}
      </b>
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      <span
        className={ui.className("vendor-page-" + (row[1] + 1), "mono")}
        data-native-key={"vendor-page-" + (row[1] + 1)}
      >
        {ui.text("vendor-page-" + (row[1] + 2), row[2])}
      </span>
      {ui.text("vendor-page-" + (row[1] + 3), row[3])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      <span
        className={ui.className("vendor-page-" + (row[1] + 1), "mono")}
        data-native-key={"vendor-page-" + (row[1] + 1)}
      >
        {ui.text("vendor-page-" + (row[1] + 2), row[2])}
      </span>
    </dd>
  ),
]

export const renderDtItem4 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), "Website")}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), "NEFT / RTGS")}
    </dd>
  ),
]

export const renderHeaderCell5 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("vendor-page-" + row[1], "gs-h")}
      tabIndex={"0"}
      title={row[2]}
      aria-sort={"none"}
      data-native-key={"vendor-page-" + row[1]}
      onClick={(event) => ui.activate("vendor-page-" + row[1], event)}
    >
      {ui.text("vendor-page-" + (row[1] + 1), row[3])}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      data-native-key={"vendor-page-" + row[1]}
      onClick={(event) => ui.activate("vendor-page-" + row[1], event)}
    ></th>
  ),
]

export const renderCell6 = [
  (ui, row) => (
    <td key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </td>
  ),
  (ui, row) => (
    <td
      key={row[1]}
      className={ui.className("vendor-page-" + row[1], "mono")}
      data-native-key={"vendor-page-" + row[1]}
    >
      {ui.text("vendor-page-" + (row[1] + 1), "+91 98XXX XXXXX")}
    </td>
  ),
  (ui, row) => (
    <td key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      <a
        className={ui.className("vendor-page-" + (row[1] + 1), "ico")}
        href={"tel:+919000030131"}
        title={"Call +91 90000 30131"}
        data-native-key={"vendor-page-" + (row[1] + 1)}
        onClick={(event) => ui.activate("vendor-page-" + (row[1] + 1), event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key={"vendor-page-" + (row[1] + 2)}
        >
          <path
            d={
              "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
            }
            data-native-key={"vendor-page-" + (row[1] + 3)}
          ></path>
        </svg>
      </a>
      <a
        className={ui.className("vendor-page-" + (row[1] + 4), "ico wa")}
        href={"https://wa.me/919000030131"}
        title={"WhatsApp +91 90000 30131"}
        target={"_blank"}
        rel={"noopener"}
        data-native-key={"vendor-page-" + (row[1] + 4)}
        onClick={(event) => ui.activate("vendor-page-" + (row[1] + 4), event)}
      >
        <svg
          width={"13"}
          height={"13"}
          viewBox={"0 0 24 24"}
          fill={"currentColor"}
          data-native-key={"vendor-page-" + (row[1] + 5)}
        >
          <path
            d={
              "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
            }
            data-native-key={"vendor-page-" + (row[1] + 6)}
          ></path>
        </svg>
      </a>
    </td>
  ),
]

export const renderDtItem7 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), "₹2,00,000")}
    </dd>
  ),
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dt>
  ),
]

export const renderDtItem8 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dt>
  ),
]

export const renderHeaderCell9 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("vendor-page-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"vendor-page-" + row[1]}
      onClick={(event) => ui.activate("vendor-page-" + row[1], event)}
    >
      {ui.text("vendor-page-" + (row[1] + 1), row[4])}
    </th>
  ),
]

export const renderDivItem10 = [
  (ui, row) => (
    <div key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      <span
        className={ui.className("vendor-page-" + (row[1] + 1), row[2])}
        data-native-key={"vendor-page-" + (row[1] + 1)}
      >
        {ui.text("vendor-page-" + (row[1] + 2), row[3])}
      </span>
      {ui.text("vendor-page-" + (row[1] + 3), row[4])}
      <span
        className={ui.className("vendor-page-" + (row[1] + 4), "muted")}
        style={{ fontSize: "11px" }}
        data-native-key={"vendor-page-" + (row[1] + 4)}
      >
        {ui.text("vendor-page-" + (row[1] + 5), row[5])}
      </span>
    </div>
  ),
  (ui, row) => (
    <div key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      <span
        className={ui.className("vendor-page-" + (row[1] + 1), "cb on")}
        data-native-key={"vendor-page-" + (row[1] + 1)}
      >
        {ui.text("vendor-page-" + (row[1] + 2), "✓")}
      </span>
      {ui.text("vendor-page-" + (row[1] + 3), row[2])}
    </div>
  ),
]

export const renderDtItem11 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      <span
        className={ui.className("vendor-page-" + (row[1] + 1), "stars")}
        data-native-key={"vendor-page-" + (row[1] + 1)}
      >
        {ui.text("vendor-page-" + (row[1] + 2), "★★★★★")}
      </span>
      {ui.text("vendor-page-" + (row[1] + 3), " 4.8 / 5")}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dd>
  ),
]

export const renderDtItem12 = [
  (ui, row) => (
    <dt key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dt>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      {ui.text("vendor-page-" + (row[1] + 1), row[2])}
    </dd>
  ),
  (ui, row) => (
    <dd key={row[1]} data-native-key={"vendor-page-" + row[1]}>
      <span
        className={ui.className("vendor-page-" + (row[1] + 1), "mono")}
        data-native-key={"vendor-page-" + (row[1] + 1)}
      >
        {ui.text("vendor-page-" + (row[1] + 2), row[2])}
      </span>
    </dd>
  ),
]

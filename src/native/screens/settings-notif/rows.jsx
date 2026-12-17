// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderTableRow1 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"settings-notif-" + row[1]}
      onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
    >
      <th
        data-native-key={"settings-notif-" + (row[1] + 1)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 1), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 2), "Event")}
      </th>
      <th
        data-native-key={"settings-notif-" + (row[1] + 3)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 3), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 4), "Who gets it")}
      </th>
      <th
        style={{ textAlign: "center" }}
        data-native-key={"settings-notif-" + (row[1] + 5)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 5), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 6), "App")}
      </th>
      <th
        style={{ textAlign: "center" }}
        data-native-key={"settings-notif-" + (row[1] + 7)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 8), "Email")}
      </th>
      <th
        style={{ textAlign: "center" }}
        data-native-key={"settings-notif-" + (row[1] + 9)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 9), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 10), "WhatsApp")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("settings-notif-" + row[1], "v4gh")}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td colSpan={"5"} data-native-key={"settings-notif-" + (row[1] + 1)}>
          {ui.text("settings-notif-" + (row[1] + 2), row[2])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td data-native-key={"settings-notif-" + (row[1] + 1)}>
          <b data-native-key={"settings-notif-" + (row[1] + 2)}>{ui.text("settings-notif-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("settings-notif-" + (row[1] + 4), "note")}
          data-native-key={"settings-notif-" + (row[1] + 4)}
        >
          {ui.text("settings-notif-" + (row[1] + 5), row[3])}
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 6)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 7), "v4ck on")}
            data-k={row[4]}
            data-sw={"1"}
            aria-label={row[5]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 7)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 8)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 9)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 10)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 11), "v4ck on")}
            data-k={row[6]}
            data-sw={"1"}
            aria-label={row[7]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 11), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 12)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 13)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 14)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 15), "v4ck")}
            data-k={row[8]}
            data-sw={"1"}
            aria-label={row[9]}
            aria-pressed={"false"}
            data-native-key={"settings-notif-" + (row[1] + 15)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 15), event)}
          ></button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td data-native-key={"settings-notif-" + (row[1] + 1)}>
          <b data-native-key={"settings-notif-" + (row[1] + 2)}>{ui.text("settings-notif-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("settings-notif-" + (row[1] + 4), "note")}
          data-native-key={"settings-notif-" + (row[1] + 4)}
        >
          {ui.text("settings-notif-" + (row[1] + 5), row[3])}
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 6)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 7), "v4ck on")}
            data-k={row[4]}
            data-sw={"1"}
            aria-label={row[5]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 7)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 8)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 9)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 10)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 11), "v4ck")}
            data-k={row[6]}
            data-sw={"1"}
            aria-label={row[7]}
            aria-pressed={"false"}
            data-native-key={"settings-notif-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 11), event)}
          ></button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 12)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 13), "v4ck on")}
            data-k={row[8]}
            data-sw={"1"}
            aria-label={row[9]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 13)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 13), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 14)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 15)}></path>
            </svg>
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td data-native-key={"settings-notif-" + (row[1] + 1)}>
          <b data-native-key={"settings-notif-" + (row[1] + 2)}>{ui.text("settings-notif-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("settings-notif-" + (row[1] + 4), "note")}
          data-native-key={"settings-notif-" + (row[1] + 4)}
        >
          {ui.text("settings-notif-" + (row[1] + 5), row[3])}
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 6)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 7), "v4ck on")}
            data-k={row[4]}
            data-sw={"1"}
            aria-label={row[5]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 7)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 8)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 9)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 10)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 11), "v4ck")}
            data-k={row[6]}
            data-sw={"1"}
            aria-label={row[7]}
            aria-pressed={"false"}
            data-native-key={"settings-notif-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 11), event)}
          ></button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 12)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 13), "v4ck")}
            data-k={row[8]}
            data-sw={"1"}
            aria-label={row[9]}
            aria-pressed={"false"}
            data-native-key={"settings-notif-" + (row[1] + 13)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 13), event)}
          ></button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td data-native-key={"settings-notif-" + (row[1] + 1)}>
          <b data-native-key={"settings-notif-" + (row[1] + 2)}>{ui.text("settings-notif-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("settings-notif-" + (row[1] + 4), "note")}
          data-native-key={"settings-notif-" + (row[1] + 4)}
        >
          {ui.text("settings-notif-" + (row[1] + 5), row[3])}
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 6)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 7), "v4ck on")}
            data-k={row[4]}
            data-sw={"1"}
            aria-label={row[5]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 7)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 8)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 9)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 10)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 11), "v4ck on")}
            data-k={row[6]}
            data-sw={"1"}
            aria-label={row[7]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 11), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 12)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 13)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 14)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 15), "v4ck on")}
            data-k={row[8]}
            data-sw={"1"}
            aria-label={row[9]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 15)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 15), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 16)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 17)}></path>
            </svg>
          </button>
        </td>
      </tr>
    ),
]

export const renderRectItem2 = [
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"7"}
      height={"7"}
      data-native-key={"settings-notif-" + row[1]}
    ></rect>
  ),
]

export const renderPathItem3 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"settings-notif-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"settings-notif-" + row[1]}
    ></rect>
  ),
]

export const renderTableRow4 = [
  (ui, row) => (
    <tr
      key={row[1]}
      data-native-key={"settings-notif-" + row[1]}
      onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
    >
      <th
        data-native-key={"settings-notif-" + (row[1] + 1)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 1), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 2), "Event")}
      </th>
      <th
        data-native-key={"settings-notif-" + (row[1] + 3)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 3), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 4), "Who gets it")}
      </th>
      <th
        style={{ textAlign: "center" }}
        data-native-key={"settings-notif-" + (row[1] + 5)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 5), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 6), "App")}
      </th>
      <th
        style={{ textAlign: "center" }}
        data-native-key={"settings-notif-" + (row[1] + 7)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 8), "Email")}
      </th>
      <th
        style={{ textAlign: "center" }}
        data-native-key={"settings-notif-" + (row[1] + 9)}
        onClick={(event) => ui.activate("settings-notif-" + (row[1] + 9), event)}
      >
        {ui.text("settings-notif-" + (row[1] + 10), "WhatsApp")}
      </th>
    </tr>
  ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("settings-notif-" + row[1], "v4gh")}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td colSpan={"5"} data-native-key={"settings-notif-" + (row[1] + 1)}>
          {ui.text("settings-notif-" + (row[1] + 2), row[2])}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td data-native-key={"settings-notif-" + (row[1] + 1)}>
          <b data-native-key={"settings-notif-" + (row[1] + 2)}>{ui.text("settings-notif-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("settings-notif-" + (row[1] + 4), "note")}
          data-native-key={"settings-notif-" + (row[1] + 4)}
        >
          {ui.text("settings-notif-" + (row[1] + 5), row[3])}
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 6)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 7), "v4ck on")}
            data-k={row[4]}
            data-sw={"1"}
            aria-label={row[5]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 7)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 8)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 9)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 10)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 11), "v4ck on")}
            data-k={row[6]}
            data-sw={"1"}
            aria-label={row[7]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 11), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 12)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 13)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 14)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 15), "v4ck")}
            data-k={row[8]}
            data-sw={"1"}
            aria-label={row[9]}
            aria-pressed={"false"}
            data-native-key={"settings-notif-" + (row[1] + 15)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 15), event)}
          ></button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td data-native-key={"settings-notif-" + (row[1] + 1)}>
          <b data-native-key={"settings-notif-" + (row[1] + 2)}>{ui.text("settings-notif-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("settings-notif-" + (row[1] + 4), "note")}
          data-native-key={"settings-notif-" + (row[1] + 4)}
        >
          {ui.text("settings-notif-" + (row[1] + 5), row[3])}
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 6)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 7), "v4ck on")}
            data-k={row[4]}
            data-sw={"1"}
            aria-label={row[5]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 7)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 8)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 9)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 10)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 11), "v4ck")}
            data-k={row[6]}
            data-sw={"1"}
            aria-label={row[7]}
            aria-pressed={"false"}
            data-native-key={"settings-notif-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 11), event)}
          ></button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 12)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 13), "v4ck on")}
            data-k={row[8]}
            data-sw={"1"}
            aria-label={row[9]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 13)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 13), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 14)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 15)}></path>
            </svg>
          </button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td data-native-key={"settings-notif-" + (row[1] + 1)}>
          <b data-native-key={"settings-notif-" + (row[1] + 2)}>{ui.text("settings-notif-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("settings-notif-" + (row[1] + 4), "note")}
          data-native-key={"settings-notif-" + (row[1] + 4)}
        >
          {ui.text("settings-notif-" + (row[1] + 5), row[3])}
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 6)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 7), "v4ck on")}
            data-k={row[4]}
            data-sw={"1"}
            aria-label={row[5]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 7)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 8)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 9)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 10)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 11), "v4ck")}
            data-k={row[6]}
            data-sw={"1"}
            aria-label={row[7]}
            aria-pressed={"false"}
            data-native-key={"settings-notif-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 11), event)}
          ></button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 12)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 13), "v4ck")}
            data-k={row[8]}
            data-sw={"1"}
            aria-label={row[9]}
            aria-pressed={"false"}
            data-native-key={"settings-notif-" + (row[1] + 13)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 13), event)}
          ></button>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("settings-notif-" + row[1]) && (
      <tr
        key={row[1]}
        data-native-key={"settings-notif-" + row[1]}
        onClick={(event) => ui.activate("settings-notif-" + row[1], event)}
      >
        <td data-native-key={"settings-notif-" + (row[1] + 1)}>
          <b data-native-key={"settings-notif-" + (row[1] + 2)}>{ui.text("settings-notif-" + (row[1] + 3), row[2])}</b>
        </td>
        <td
          className={ui.className("settings-notif-" + (row[1] + 4), "note")}
          data-native-key={"settings-notif-" + (row[1] + 4)}
        >
          {ui.text("settings-notif-" + (row[1] + 5), row[3])}
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 6)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 7), "v4ck on")}
            data-k={row[4]}
            data-sw={"1"}
            aria-label={row[5]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 7)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 7), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 8)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 9)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 10)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 11), "v4ck on")}
            data-k={row[6]}
            data-sw={"1"}
            aria-label={row[7]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 11)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 11), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 12)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 13)}></path>
            </svg>
          </button>
        </td>
        <td style={{ textAlign: "center" }} data-native-key={"settings-notif-" + (row[1] + 14)}>
          <button
            type={"button"}
            className={ui.className("settings-notif-" + (row[1] + 15), "v4ck on")}
            data-k={row[8]}
            data-sw={"1"}
            aria-label={row[9]}
            aria-pressed={"true"}
            data-native-key={"settings-notif-" + (row[1] + 15)}
            onClick={(event) => ui.activate("settings-notif-" + (row[1] + 15), event)}
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key={"settings-notif-" + (row[1] + 16)}
            >
              <path d={"m5 13 4 4L19 7"} data-native-key={"settings-notif-" + (row[1] + 17)}></path>
            </svg>
          </button>
        </td>
      </tr>
    ),
]

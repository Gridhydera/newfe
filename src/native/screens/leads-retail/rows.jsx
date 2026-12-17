// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:
// `variant` picks the layout below, `keyBase` is the ui key of the row's first element and
// the remaining values fill the cells. Keys are kept identical to the original design.
// These are plain render functions (not components) on purpose: ui.rows() reads the rows' children.

export const renderRectItem1 = [
  (ui, row) => (
    <rect key={row[1]} x={row[2]} y={row[3]} width={"7"} height={"7"} data-native-key={"leads-retail-" + row[1]}></rect>
  ),
]

export const renderPathItem2 = [
  (ui, row) => <path key={row[1]} d={"M3 3v18h18"} data-native-key={"leads-retail-" + row[1]}></path>,
  (ui, row) => (
    <rect
      key={row[1]}
      x={row[2]}
      y={row[3]}
      width={"3"}
      height={row[4]}
      data-native-key={"leads-retail-" + row[1]}
    ></rect>
  ),
]

export const renderOption3 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), "All priorities")}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderHeaderCell4 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("leads-retail-" + row[1], "sno")}
      data-native-key={"leads-retail-" + row[1]}
      onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
    >
      {ui.text("leads-retail-" + (row[1] + 1), "S.No")}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("leads-retail-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={"none"}
      data-native-key={"leads-retail-" + row[1]}
      onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
    >
      {ui.text("leads-retail-" + (row[1] + 1), row[4])}
      <span
        className={ui.className("leads-retail-" + (row[1] + 2), "v12a")}
        aria-hidden={"true"}
        data-native-key={"leads-retail-" + (row[1] + 2)}
      >
        {ui.text("leads-retail-" + (row[1] + 3), "▾")}
      </span>
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("leads-retail-" + row[1], row[2])}
      tabIndex={"0"}
      title={row[3]}
      aria-sort={row[4]}
      data-native-key={"leads-retail-" + row[1]}
      onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
    >
      {ui.text("leads-retail-" + (row[1] + 1), row[5])}
      <span
        className={ui.className("leads-retail-" + (row[1] + 2), "v12a")}
        aria-hidden={"true"}
        data-native-key={"leads-retail-" + (row[1] + 2)}
      >
        {ui.text("leads-retail-" + (row[1] + 3), "▾")}
      </span>
      <span
        className={ui.className("leads-retail-" + (row[1] + 4), "mk")}
        data-native-key={"leads-retail-" + (row[1] + 4)}
      >
        {ui.text("leads-retail-" + (row[1] + 5), row[6])}
      </span>
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      aria-sort={"none"}
      data-native-key={"leads-retail-" + row[1]}
      onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
    ></th>
  ),
]

export const renderTableRow5 = [
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={"L-0412"}
        data-state={"Telangana"}
        data-owner={"Sneha Verma"}
        data-stage={"Negotiation"}
        data-fuel={"Light diesel oil (LDO)"}
        data-plant={"Asphalt / hot mix plants"}
        data-prio={"High"}
        data-open={"1"}
        data-due={"0"}
        data-over={"0"}
        data-today={"0"}
        data-kg={"183600"}
        data-sav={"8031204"}
        data-won={"0"}
        data-text={
          "k2 infragen ltd bhongir telangana d k raju 98xxx xxxxx site survey done; gas-bank layout confirmed; ldo-only burner to be replaced. 7-year tesa pending. l-0412 sneha verma asphalt / hot mix plants"
        }
        data-lead-id={"L-0412"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "K2 Infragen Ltd")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "Dryer drum burner · 160 TPH batch mix (Ammann) · ")}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), "L-0412")}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), "Bhongir")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>
          {ui.text("leads-retail-" + (row[1] + 14), "Asphalt / hot mix plants")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), "D K Raju")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), "Senior Vice President")}
          </span>
          <div style={{ marginTop: "4px" }} data-native-key={"leads-retail-" + (row[1] + 19)}>
            <a
              className={ui.className("leads-retail-" + (row[1] + 20), "ico")}
              href={"tel:+919000020412"}
              title={"Call +91 90000 20412"}
              data-native-key={"leads-retail-" + (row[1] + 20)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 20), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 21)}
              >
                <path
                  d={
                    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 22)}
                ></path>
              </svg>
            </a>
            <a
              className={ui.className("leads-retail-" + (row[1] + 23), "ico wa")}
              href={
                "https://wa.me/919000020412?text=Hello%20D%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20K2%20Infragen%20Ltd."
              }
              title={"WhatsApp +91 90000 20412"}
              target={"_blank"}
              rel={"noopener"}
              data-native-key={"leads-retail-" + (row[1] + 23)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 23), event)}
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                data-native-key={"leads-retail-" + (row[1] + 24)}
              >
                <path
                  d={
                    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 25)}
                ></path>
              </svg>
            </a>
            <span
              className={ui.className("leads-retail-" + (row[1] + 26), "mk")}
              data-native-key={"leads-retail-" + (row[1] + 26)}
            >
              {ui.text("leads-retail-" + (row[1] + 27), "7")}
            </span>
          </div>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          {ui.text("leads-retail-" + (row[1] + 29), "Light diesel oil (LDO)")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 30), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 30)}
        >
          {ui.text("leads-retail-" + (row[1] + 31), "2,70,000")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 32), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 32)}
          >
            {ui.text("leads-retail-" + (row[1] + 33), "900 L/hr")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          {ui.text("leads-retail-" + (row[1] + 35), "10")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 36), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 36)}
        >
          {ui.text("leads-retail-" + (row[1] + 37), "1,83,600")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 38), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 38)}
          >
            {ui.text("leads-retail-" + (row[1] + 39), "612 kg/hr")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 40), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 40)}
        >
          {ui.text("leads-retail-" + (row[1] + 41), "₹80,31,204")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 42), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 42)}
          >
            {ui.text("leads-retail-" + (row[1] + 43), "₹26,771/hr · 26.5%")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 44), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 44)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 45)}>{ui.text("leads-retail-" + (row[1] + 46), "95")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 47), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 47)}
          >
            <i style={{ width: "95%" }} data-native-key={"leads-retail-" + (row[1] + 48)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 49)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 50), "pill hot")}
            data-native-key={"leads-retail-" + (row[1] + 50)}
          >
            {ui.text("leads-retail-" + (row[1] + 51), "High")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 52), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 52)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 53), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 53)}
          >
            {ui.text("leads-retail-" + (row[1] + 54), "Negotiation")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 55), "nowrap ")}
          data-native-key={"leads-retail-" + (row[1] + 55)}
        >
          {ui.text("leads-retail-" + (row[1] + 56), "04-Dec-2026")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 57)}>
          {ui.text("leads-retail-" + (row[1] + 58), "Sneha Verma")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 59), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 59)}
          >
            {ui.text("leads-retail-" + (row[1] + 60), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 61)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 62), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 62)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 63), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 63)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 63), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 64)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 65)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 66)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 67)}
                ></circle>
              </svg>
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={"L-0398"}
        data-state={"Telangana"}
        data-owner={"Sneha Verma"}
        data-stage={"Proposal Sent"}
        data-fuel={"Light diesel oil (LDO)"}
        data-plant={"Asphalt / hot mix plants"}
        data-prio={"High"}
        data-open={"1"}
        data-due={"1"}
        data-over={"1"}
        data-today={"0"}
        data-kg={"142800"}
        data-sav={"6246492"}
        data-won={"0"}
        data-text={
          "knr constructions ltd hyderabad telangana a. sridhar reddy 98xxx xxxxx proposal ce/knr/lpg/2026-02 sent 22-nov. l-0398 sneha verma asphalt / hot mix plants"
        }
        data-lead-id={"L-0398"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "KNR Constructions Ltd")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "Dryer drum burner · 160 TPH batch mix (Ammann) · ")}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), "L-0398")}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), "Hyderabad")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>
          {ui.text("leads-retail-" + (row[1] + 14), "Asphalt / hot mix plants")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), "A. Sridhar Reddy")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), "DGM – Mechanical")}
          </span>
          <div style={{ marginTop: "4px" }} data-native-key={"leads-retail-" + (row[1] + 19)}>
            <a
              className={ui.className("leads-retail-" + (row[1] + 20), "ico")}
              href={"tel:+919000020398"}
              title={"Call +91 90000 20398"}
              data-native-key={"leads-retail-" + (row[1] + 20)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 20), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 21)}
              >
                <path
                  d={
                    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 22)}
                ></path>
              </svg>
            </a>
            <a
              className={ui.className("leads-retail-" + (row[1] + 23), "ico wa")}
              href={
                "https://wa.me/919000020398?text=Hello%20A.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20KNR%20Constructions%20Ltd."
              }
              title={"WhatsApp +91 90000 20398"}
              target={"_blank"}
              rel={"noopener"}
              data-native-key={"leads-retail-" + (row[1] + 23)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 23), event)}
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                data-native-key={"leads-retail-" + (row[1] + 24)}
              >
                <path
                  d={
                    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 25)}
                ></path>
              </svg>
            </a>
          </div>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          {ui.text("leads-retail-" + (row[1] + 27), "Light diesel oil (LDO)")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          {ui.text("leads-retail-" + (row[1] + 29), "2,10,000")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 30), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 30)}
          >
            {ui.text("leads-retail-" + (row[1] + 31), "700 L/hr")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 32), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 32)}
        >
          {ui.text("leads-retail-" + (row[1] + 33), "10")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          {ui.text("leads-retail-" + (row[1] + 35), "1,42,800")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 36), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 36)}
          >
            {ui.text("leads-retail-" + (row[1] + 37), "476 kg/hr")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 38), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 38)}
        >
          {ui.text("leads-retail-" + (row[1] + 39), "₹62,46,492")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 40), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 40)}
          >
            {ui.text("leads-retail-" + (row[1] + 41), "₹20,822/hr · 26.5%")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 42), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 42)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 43)}>{ui.text("leads-retail-" + (row[1] + 44), "86")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 45), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 45)}
          >
            <i style={{ width: "86%" }} data-native-key={"leads-retail-" + (row[1] + 46)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 47)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 48), "pill hot")}
            data-native-key={"leads-retail-" + (row[1] + 48)}
          >
            {ui.text("leads-retail-" + (row[1] + 49), "High")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 50), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 50)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 51), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 51)}
          >
            {ui.text("leads-retail-" + (row[1] + 52), "Proposal Sent")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 53), "nowrap due-over")}
          data-native-key={"leads-retail-" + (row[1] + 53)}
        >
          {ui.text("leads-retail-" + (row[1] + 54), "02-Dec-2026")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 55), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 55)}
          >
            {ui.text("leads-retail-" + (row[1] + 56), "overdue · task open")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 57)}>
          {ui.text("leads-retail-" + (row[1] + 58), "Sneha Verma")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 59), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 59)}
          >
            {ui.text("leads-retail-" + (row[1] + 60), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 61)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 62), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 62)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 63), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 63)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 63), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 64)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 65)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 66)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 67)}
                ></circle>
              </svg>
            </span>
            <div
              className={ui.className("leads-retail-" + (row[1] + 68), "dropdown")}
              hidden={true}
              data-native-key={"leads-retail-" + (row[1] + 68)}
            >
              <div data-native-key={"leads-retail-" + (row[1] + 69)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 70)}
                >
                  <path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key={"leads-retail-" + (row[1] + 71)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 72), " Edit lead")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 73)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 74)}
                >
                  <rect
                    x={"3"}
                    y={"3"}
                    width={"18"}
                    height={"18"}
                    rx={"2"}
                    data-native-key={"leads-retail-" + (row[1] + 75)}
                  ></rect>
                  <path d={"M9 11l2 2 4-4"} data-native-key={"leads-retail-" + (row[1] + 76)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 77), " Create follow-up task")}
              </div>
              <div
                className={ui.className("leads-retail-" + (row[1] + 78), "pb-gen")}
                data-native-key={"leads-retail-" + (row[1] + 78)}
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
                  data-native-key={"leads-retail-" + (row[1] + 79)}
                >
                  <path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-retail-" + (row[1] + 80)}></path>
                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key={"leads-retail-" + (row[1] + 81)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 82), " Generate proposal")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 83)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 84)}
                >
                  <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key={"leads-retail-" + (row[1] + 85)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 86), " Download estimate")}
              </div>
              <hr data-native-key={"leads-retail-" + (row[1] + 87)} />
              <div
                className={ui.className("leads-retail-" + (row[1] + 88), "danger")}
                data-native-key={"leads-retail-" + (row[1] + 88)}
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
                  data-native-key={"leads-retail-" + (row[1] + 89)}
                >
                  <path
                    d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                    data-native-key={"leads-retail-" + (row[1] + 90)}
                  ></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 91), " Move to trash")}
              </div>
            </div>
            <span
              className={ui.className("leads-retail-" + (row[1] + 92), "mk")}
              data-native-key={"leads-retail-" + (row[1] + 92)}
            >
              {ui.text("leads-retail-" + (row[1] + 93), "10")}
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={row[2]}
        data-state={row[3]}
        data-owner={row[4]}
        data-stage={row[5]}
        data-fuel={row[6]}
        data-plant={row[7]}
        data-prio={row[8]}
        data-open={"1"}
        data-due={"0"}
        data-over={"0"}
        data-today={"0"}
        data-kg={row[9]}
        data-sav={row[10]}
        data-won={"0"}
        data-text={row[11]}
        data-lead-id={row[12]}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), row[13])}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), row[14])}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), row[15])}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), row[16])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), row[17])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>{ui.text("leads-retail-" + (row[1] + 14), row[18])}</td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), row[19])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), row[20])}
          </span>
          <div style={{ marginTop: "4px" }} data-native-key={"leads-retail-" + (row[1] + 19)}>
            <a
              className={ui.className("leads-retail-" + (row[1] + 20), "ico")}
              href={row[21]}
              title={row[22]}
              data-native-key={"leads-retail-" + (row[1] + 20)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 20), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 21)}
              >
                <path
                  d={
                    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 22)}
                ></path>
              </svg>
            </a>
            <a
              className={ui.className("leads-retail-" + (row[1] + 23), "ico wa")}
              href={row[23]}
              title={row[24]}
              target={"_blank"}
              rel={"noopener"}
              data-native-key={"leads-retail-" + (row[1] + 23)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 23), event)}
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                data-native-key={"leads-retail-" + (row[1] + 24)}
              >
                <path
                  d={
                    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 25)}
                ></path>
              </svg>
            </a>
          </div>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          {ui.text("leads-retail-" + (row[1] + 27), row[25])}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          {ui.text("leads-retail-" + (row[1] + 29), row[26])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 30), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 30)}
          >
            {ui.text("leads-retail-" + (row[1] + 31), row[27])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 32), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 32)}
        >
          {ui.text("leads-retail-" + (row[1] + 33), row[28])}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          {ui.text("leads-retail-" + (row[1] + 35), row[29])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 36), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 36)}
          >
            {ui.text("leads-retail-" + (row[1] + 37), row[30])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 38), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 38)}
        >
          {ui.text("leads-retail-" + (row[1] + 39), row[31])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 40), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 40)}
          >
            {ui.text("leads-retail-" + (row[1] + 41), row[32])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 42), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 42)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 43)}>{ui.text("leads-retail-" + (row[1] + 44), row[33])}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 45), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 45)}
          >
            <i style={{ width: row[34] }} data-native-key={"leads-retail-" + (row[1] + 46)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 47)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 48), row[35])}
            data-native-key={"leads-retail-" + (row[1] + 48)}
          >
            {ui.text("leads-retail-" + (row[1] + 49), row[36])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 50), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 50)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 51), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 51)}
          >
            {ui.text("leads-retail-" + (row[1] + 52), row[37])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 53), "nowrap ")}
          data-native-key={"leads-retail-" + (row[1] + 53)}
        >
          {ui.text("leads-retail-" + (row[1] + 54), row[38])}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 55)}>
          {ui.text("leads-retail-" + (row[1] + 56), row[39])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 57), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 57)}
          >
            {ui.text("leads-retail-" + (row[1] + 58), row[40])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 59)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 60), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 60)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 61), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 61)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 61), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 62)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 63)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 64)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 65)}
                ></circle>
              </svg>
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={"L-0421"}
        data-state={"Telangana"}
        data-owner={"Sneha Verma"}
        data-stage={"Proposal Sent"}
        data-fuel={"Tyre pyrolysis oil (sold as LDO) ₹58/L own price"}
        data-plant={"Asphalt / hot mix plants"}
        data-prio={"High"}
        data-open={"1"}
        data-due={"1"}
        data-over={"0"}
        data-today={"1"}
        data-kg={"75000"}
        data-sav={"322290"}
        data-won={"0"}
        data-text={
          "slmi infra projects pvt ltd nalgonda telangana venu komuravelli 98xxx xxxxx proposal ce/slmi/lpg/2026-01 sent 28-nov; tyre oil at ₹58/l. l-0421 sneha verma asphalt / hot mix plants"
        }
        data-lead-id={"L-0421"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "SLMI Infra Projects Pvt Ltd")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "Dryer drum burner · 160 TPH batch mix · ")}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), "L-0421")}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), "Nalgonda")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>
          {ui.text("leads-retail-" + (row[1] + 14), "Asphalt / hot mix plants")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), "Venu Komuravelli")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), "Project Coordinator")}
          </span>
          <div style={{ marginTop: "4px" }} data-native-key={"leads-retail-" + (row[1] + 19)}>
            <a
              className={ui.className("leads-retail-" + (row[1] + 20), "ico")}
              href={"tel:+919000020421"}
              title={"Call +91 90000 20421"}
              data-native-key={"leads-retail-" + (row[1] + 20)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 20), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 21)}
              >
                <path
                  d={
                    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 22)}
                ></path>
              </svg>
            </a>
            <a
              className={ui.className("leads-retail-" + (row[1] + 23), "ico wa")}
              href={
                "https://wa.me/919000020421?text=Hello%20Venu%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20SLMI%20Infra%20Projects%20Pvt%20Ltd."
              }
              title={"WhatsApp +91 90000 20421"}
              target={"_blank"}
              rel={"noopener"}
              data-native-key={"leads-retail-" + (row[1] + 23)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 23), event)}
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                data-native-key={"leads-retail-" + (row[1] + 24)}
              >
                <path
                  d={
                    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 25)}
                ></path>
              </svg>
            </a>
          </div>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          {ui.text("leads-retail-" + (row[1] + 27), "Tyre pyrolysis oil (sold as LDO)")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 28), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 28)}
          >
            {ui.text("leads-retail-" + (row[1] + 29), "₹58/L own price")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 30), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 30)}
        >
          {ui.text("leads-retail-" + (row[1] + 31), "1,50,000")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 32), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 32)}
          >
            {ui.text("leads-retail-" + (row[1] + 33), "625 L/hr")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          {ui.text("leads-retail-" + (row[1] + 35), "8")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 36), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 36)}
        >
          {ui.text("leads-retail-" + (row[1] + 37), "75,000")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 38), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 38)}
          >
            {ui.text("leads-retail-" + (row[1] + 39), "313 kg/hr")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 40), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 40)}
        >
          {ui.text("leads-retail-" + (row[1] + 41), "₹3,22,290")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 42), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 42)}
          >
            {ui.text("leads-retail-" + (row[1] + 43), "₹1,343/hr · 3.4%")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 44), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 44)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 45)}>{ui.text("leads-retail-" + (row[1] + 46), "85")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 47), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 47)}
          >
            <i style={{ width: "85%" }} data-native-key={"leads-retail-" + (row[1] + 48)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 49)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 50), "pill hot")}
            data-native-key={"leads-retail-" + (row[1] + 50)}
          >
            {ui.text("leads-retail-" + (row[1] + 51), "High")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 52), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 52)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 53), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 53)}
          >
            {ui.text("leads-retail-" + (row[1] + 54), "Proposal Sent")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 55), "nowrap due-today")}
          data-native-key={"leads-retail-" + (row[1] + 55)}
        >
          {ui.text("leads-retail-" + (row[1] + 56), "03-Dec-2026")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 57), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 57)}
          >
            {ui.text("leads-retail-" + (row[1] + 58), "today")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 59)}>
          {ui.text("leads-retail-" + (row[1] + 60), "Sneha Verma")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 61), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 61)}
          >
            {ui.text("leads-retail-" + (row[1] + 62), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 63)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 64), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 64)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 65), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 65)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 65), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 66)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 67)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 68)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 69)}
                ></circle>
              </svg>
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={row[2]}
        data-state={"Odisha"}
        data-owner={"Bijay Nayak"}
        data-stage={row[3]}
        data-fuel={row[4]}
        data-plant={row[5]}
        data-prio={row[6]}
        data-open={"1"}
        data-due={"1"}
        data-over={row[7]}
        data-today={row[8]}
        data-kg={row[9]}
        data-sav={row[10]}
        data-won={"0"}
        data-text={row[11]}
        data-lead-id={row[12]}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), row[13])}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), row[14])}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), row[15])}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), row[16])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Odisha")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>{ui.text("leads-retail-" + (row[1] + 14), row[17])}</td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), row[18])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), row[19])}
          </span>
          <div style={{ marginTop: "4px" }} data-native-key={"leads-retail-" + (row[1] + 19)}>
            <a
              className={ui.className("leads-retail-" + (row[1] + 20), "ico")}
              href={row[20]}
              title={row[21]}
              data-native-key={"leads-retail-" + (row[1] + 20)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 20), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 21)}
              >
                <path
                  d={
                    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 22)}
                ></path>
              </svg>
            </a>
            <a
              className={ui.className("leads-retail-" + (row[1] + 23), "ico wa")}
              href={row[22]}
              title={row[23]}
              target={"_blank"}
              rel={"noopener"}
              data-native-key={"leads-retail-" + (row[1] + 23)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 23), event)}
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                data-native-key={"leads-retail-" + (row[1] + 24)}
              >
                <path
                  d={
                    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 25)}
                ></path>
              </svg>
            </a>
          </div>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          {ui.text("leads-retail-" + (row[1] + 27), row[24])}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          {ui.text("leads-retail-" + (row[1] + 29), row[25])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 30), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 30)}
          >
            {ui.text("leads-retail-" + (row[1] + 31), row[26])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 32), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 32)}
        >
          {ui.text("leads-retail-" + (row[1] + 33), row[27])}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          {ui.text("leads-retail-" + (row[1] + 35), row[28])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 36), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 36)}
          >
            {ui.text("leads-retail-" + (row[1] + 37), row[29])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 38), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 38)}
        >
          {ui.text("leads-retail-" + (row[1] + 39), row[30])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 40), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 40)}
          >
            {ui.text("leads-retail-" + (row[1] + 41), row[31])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 42), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 42)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 43)}>{ui.text("leads-retail-" + (row[1] + 44), row[32])}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 45), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 45)}
          >
            <i style={{ width: row[33] }} data-native-key={"leads-retail-" + (row[1] + 46)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 47)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 48), row[34])}
            data-native-key={"leads-retail-" + (row[1] + 48)}
          >
            {ui.text("leads-retail-" + (row[1] + 49), row[35])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 50), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 50)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 51), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 51)}
          >
            {ui.text("leads-retail-" + (row[1] + 52), row[36])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 53), row[37])}
          data-native-key={"leads-retail-" + (row[1] + 53)}
        >
          {ui.text("leads-retail-" + (row[1] + 54), row[38])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 55), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 55)}
          >
            {ui.text("leads-retail-" + (row[1] + 56), row[39])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 57)}>
          {ui.text("leads-retail-" + (row[1] + 58), "Bijay Nayak")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 59), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 59)}
          >
            {ui.text("leads-retail-" + (row[1] + 60), "Odisha")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 61)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 62), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 62)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 63), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 63)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 63), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 64)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 65)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 66)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 67)}
                ></circle>
              </svg>
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={row[2]}
        data-state={"Telangana"}
        data-owner={row[3]}
        data-stage={row[4]}
        data-fuel={row[5]}
        data-plant={row[6]}
        data-prio={row[7]}
        data-open={"1"}
        data-due={"0"}
        data-over={"0"}
        data-today={"0"}
        data-kg={row[8]}
        data-sav={row[9]}
        data-won={"0"}
        data-text={row[10]}
        data-lead-id={row[11]}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), row[12])}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), row[13])}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), row[14])}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), row[15])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>{ui.text("leads-retail-" + (row[1] + 14), row[16])}</td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), row[17])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), row[18])}
          </span>
          <div style={{ marginTop: "4px" }} data-native-key={"leads-retail-" + (row[1] + 19)}>
            <a
              className={ui.className("leads-retail-" + (row[1] + 20), "ico")}
              href={row[19]}
              title={row[20]}
              data-native-key={"leads-retail-" + (row[1] + 20)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 20), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 21)}
              >
                <path
                  d={
                    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 22)}
                ></path>
              </svg>
            </a>
            <a
              className={ui.className("leads-retail-" + (row[1] + 23), "ico wa")}
              href={row[21]}
              title={row[22]}
              target={"_blank"}
              rel={"noopener"}
              data-native-key={"leads-retail-" + (row[1] + 23)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 23), event)}
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                data-native-key={"leads-retail-" + (row[1] + 24)}
              >
                <path
                  d={
                    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 25)}
                ></path>
              </svg>
            </a>
          </div>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          {ui.text("leads-retail-" + (row[1] + 27), row[23])}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          {ui.text("leads-retail-" + (row[1] + 29), row[24])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 30), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 30)}
          >
            {ui.text("leads-retail-" + (row[1] + 31), row[25])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 32), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 32)}
        >
          {ui.text("leads-retail-" + (row[1] + 33), row[26])}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          {ui.text("leads-retail-" + (row[1] + 35), row[27])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 36), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 36)}
          >
            {ui.text("leads-retail-" + (row[1] + 37), row[28])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 38), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 38)}
        >
          {ui.text("leads-retail-" + (row[1] + 39), row[29])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 40), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 40)}
          >
            {ui.text("leads-retail-" + (row[1] + 41), row[30])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 42), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 42)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 43)}>{ui.text("leads-retail-" + (row[1] + 44), row[31])}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 45), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 45)}
          >
            <i style={{ width: row[32] }} data-native-key={"leads-retail-" + (row[1] + 46)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 47)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 48), row[33])}
            data-native-key={"leads-retail-" + (row[1] + 48)}
          >
            {ui.text("leads-retail-" + (row[1] + 49), row[34])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 50), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 50)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 51), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 51)}
          >
            {ui.text("leads-retail-" + (row[1] + 52), row[35])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 53), "nowrap ")}
          data-native-key={"leads-retail-" + (row[1] + 53)}
        >
          {ui.text("leads-retail-" + (row[1] + 54), row[36])}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 55)}>
          {ui.text("leads-retail-" + (row[1] + 56), row[37])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 57), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 57)}
          >
            {ui.text("leads-retail-" + (row[1] + 58), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 59)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 60), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 60)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 61), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 61)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 61), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 62)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 63)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 64)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 65)}
                ></circle>
              </svg>
            </span>
            <div
              className={ui.className("leads-retail-" + (row[1] + 66), "dropdown")}
              hidden={true}
              data-native-key={"leads-retail-" + (row[1] + 66)}
            >
              <div data-native-key={"leads-retail-" + (row[1] + 67)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 68)}
                >
                  <path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key={"leads-retail-" + (row[1] + 69)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 70), " Edit lead")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 71)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 72)}
                >
                  <rect
                    x={"3"}
                    y={"3"}
                    width={"18"}
                    height={"18"}
                    rx={"2"}
                    data-native-key={"leads-retail-" + (row[1] + 73)}
                  ></rect>
                  <path d={"M9 11l2 2 4-4"} data-native-key={"leads-retail-" + (row[1] + 74)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 75), " Create follow-up task")}
              </div>
              <div
                className={ui.className("leads-retail-" + (row[1] + 76), "pb-gen")}
                data-native-key={"leads-retail-" + (row[1] + 76)}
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
                  data-native-key={"leads-retail-" + (row[1] + 77)}
                >
                  <path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-retail-" + (row[1] + 78)}></path>
                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key={"leads-retail-" + (row[1] + 79)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 80), " Generate proposal")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 81)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 82)}
                >
                  <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key={"leads-retail-" + (row[1] + 83)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 84), " Download estimate")}
              </div>
              <hr data-native-key={"leads-retail-" + (row[1] + 85)} />
              <div
                className={ui.className("leads-retail-" + (row[1] + 86), "danger")}
                data-native-key={"leads-retail-" + (row[1] + 86)}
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
                  data-native-key={"leads-retail-" + (row[1] + 87)}
                >
                  <path
                    d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                    data-native-key={"leads-retail-" + (row[1] + 88)}
                  ></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 89), " Move to trash")}
              </div>
            </div>
            <span
              className={ui.className("leads-retail-" + (row[1] + 90), "mk")}
              data-native-key={"leads-retail-" + (row[1] + 90)}
            >
              {ui.text("leads-retail-" + (row[1] + 91), "10")}
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={row[2]}
        data-state={"Telangana"}
        data-owner={row[3]}
        data-stage={row[4]}
        data-fuel={row[5]}
        data-plant={row[6]}
        data-prio={row[7]}
        data-open={"1"}
        data-due={"1"}
        data-over={row[8]}
        data-today={row[9]}
        data-kg={row[10]}
        data-sav={row[11]}
        data-won={"0"}
        data-text={row[12]}
        data-lead-id={row[13]}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), row[14])}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), row[15])}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), row[16])}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), row[17])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>{ui.text("leads-retail-" + (row[1] + 14), row[18])}</td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), row[19])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), row[20])}
          </span>
          <div style={{ marginTop: "4px" }} data-native-key={"leads-retail-" + (row[1] + 19)}>
            <a
              className={ui.className("leads-retail-" + (row[1] + 20), "ico")}
              href={row[21]}
              title={row[22]}
              data-native-key={"leads-retail-" + (row[1] + 20)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 20), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 21)}
              >
                <path
                  d={
                    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 22)}
                ></path>
              </svg>
            </a>
            <a
              className={ui.className("leads-retail-" + (row[1] + 23), "ico wa")}
              href={row[23]}
              title={row[24]}
              target={"_blank"}
              rel={"noopener"}
              data-native-key={"leads-retail-" + (row[1] + 23)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 23), event)}
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                data-native-key={"leads-retail-" + (row[1] + 24)}
              >
                <path
                  d={
                    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 25)}
                ></path>
              </svg>
            </a>
          </div>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          {ui.text("leads-retail-" + (row[1] + 27), row[25])}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          {ui.text("leads-retail-" + (row[1] + 29), row[26])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 30), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 30)}
          >
            {ui.text("leads-retail-" + (row[1] + 31), row[27])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 32), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 32)}
        >
          {ui.text("leads-retail-" + (row[1] + 33), row[28])}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          {ui.text("leads-retail-" + (row[1] + 35), row[29])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 36), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 36)}
          >
            {ui.text("leads-retail-" + (row[1] + 37), row[30])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 38), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 38)}
        >
          {ui.text("leads-retail-" + (row[1] + 39), row[31])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 40), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 40)}
          >
            {ui.text("leads-retail-" + (row[1] + 41), row[32])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 42), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 42)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 43)}>{ui.text("leads-retail-" + (row[1] + 44), row[33])}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 45), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 45)}
          >
            <i style={{ width: row[34] }} data-native-key={"leads-retail-" + (row[1] + 46)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 47)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 48), row[35])}
            data-native-key={"leads-retail-" + (row[1] + 48)}
          >
            {ui.text("leads-retail-" + (row[1] + 49), row[36])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 50), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 50)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 51), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 51)}
          >
            {ui.text("leads-retail-" + (row[1] + 52), row[37])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 53), row[38])}
          data-native-key={"leads-retail-" + (row[1] + 53)}
        >
          {ui.text("leads-retail-" + (row[1] + 54), row[39])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 55), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 55)}
          >
            {ui.text("leads-retail-" + (row[1] + 56), row[40])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 57)}>
          {ui.text("leads-retail-" + (row[1] + 58), row[41])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 59), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 59)}
          >
            {ui.text("leads-retail-" + (row[1] + 60), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 61)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 62), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 62)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 63), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 63)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 63), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 64)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 65)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 66)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 67)}
                ></circle>
              </svg>
            </span>
            <div
              className={ui.className("leads-retail-" + (row[1] + 68), "dropdown")}
              hidden={true}
              data-native-key={"leads-retail-" + (row[1] + 68)}
            >
              <div data-native-key={"leads-retail-" + (row[1] + 69)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 70)}
                >
                  <path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key={"leads-retail-" + (row[1] + 71)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 72), " Edit lead")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 73)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 74)}
                >
                  <rect
                    x={"3"}
                    y={"3"}
                    width={"18"}
                    height={"18"}
                    rx={"2"}
                    data-native-key={"leads-retail-" + (row[1] + 75)}
                  ></rect>
                  <path d={"M9 11l2 2 4-4"} data-native-key={"leads-retail-" + (row[1] + 76)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 77), " Create follow-up task")}
              </div>
              <div
                className={ui.className("leads-retail-" + (row[1] + 78), "pb-gen")}
                data-native-key={"leads-retail-" + (row[1] + 78)}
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
                  data-native-key={"leads-retail-" + (row[1] + 79)}
                >
                  <path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-retail-" + (row[1] + 80)}></path>
                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key={"leads-retail-" + (row[1] + 81)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 82), " Generate proposal")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 83)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 84)}
                >
                  <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key={"leads-retail-" + (row[1] + 85)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 86), " Download estimate")}
              </div>
              <hr data-native-key={"leads-retail-" + (row[1] + 87)} />
              <div
                className={ui.className("leads-retail-" + (row[1] + 88), "danger")}
                data-native-key={"leads-retail-" + (row[1] + 88)}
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
                  data-native-key={"leads-retail-" + (row[1] + 89)}
                >
                  <path
                    d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                    data-native-key={"leads-retail-" + (row[1] + 90)}
                  ></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 91), " Move to trash")}
              </div>
            </div>
            <span
              className={ui.className("leads-retail-" + (row[1] + 92), "mk")}
              data-native-key={"leads-retail-" + (row[1] + 92)}
            >
              {ui.text("leads-retail-" + (row[1] + 93), "10")}
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={"L-0190"}
        data-state={"Telangana"}
        data-owner={"Anil"}
        data-stage={"Proposal Sent"}
        data-fuel={"Indian coal (G-grade)"}
        data-plant={"Agro processing (rice, spices, tea, seeds)"}
        data-prio={"Medium"}
        data-open={"1"}
        data-due={"1"}
        data-over={"1"}
        data-today={"0"}
        data-kg={"0"}
        data-sav={"0"}
        data-won={"0"}
        data-text={
          "annapurna rice mills medchal telangana gopal 98xxx xxxxx burner trial on dryer 2 done; very price-sensitive owner. l-0190 anil agro processing (rice, spices, tea, seeds)"
        }
        data-lead-id={"L-0190"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "Annapurna Rice Mills")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "Paddy dryer · parboiling boiler · ")}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), "L-0190")}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), "Medchal")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>
          {ui.text("leads-retail-" + (row[1] + 14), "Agro processing (rice, spices, tea, seeds)")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), "Gopal")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), "Owner")}
          </span>
          <div style={{ marginTop: "4px" }} data-native-key={"leads-retail-" + (row[1] + 19)}>
            <a
              className={ui.className("leads-retail-" + (row[1] + 20), "ico")}
              href={"tel:+919000020190"}
              title={"Call +91 90000 20190"}
              data-native-key={"leads-retail-" + (row[1] + 20)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 20), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 21)}
              >
                <path
                  d={
                    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 22)}
                ></path>
              </svg>
            </a>
            <a
              className={ui.className("leads-retail-" + (row[1] + 23), "ico wa")}
              href={
                "https://wa.me/919000020190?text=Hello%20Gopal%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Annapurna%20Rice%20Mills."
              }
              title={"WhatsApp +91 90000 20190"}
              target={"_blank"}
              rel={"noopener"}
              data-native-key={"leads-retail-" + (row[1] + 23)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 23), event)}
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                data-native-key={"leads-retail-" + (row[1] + 24)}
              >
                <path
                  d={
                    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 25)}
                ></path>
              </svg>
            </a>
          </div>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          {ui.text("leads-retail-" + (row[1] + 27), "Indian coal (G-grade)")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          {ui.text("leads-retail-" + (row[1] + 29), "40 t")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 30), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 30)}
          >
            {ui.text("leads-retail-" + (row[1] + 31), "coal / month")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 32), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 32)}
        >
          {ui.text("leads-retail-" + (row[1] + 33), "16")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          {ui.text("leads-retail-" + (row[1] + 35), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 36), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 36)}
        >
          {ui.text("leads-retail-" + (row[1] + 37), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 38), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 38)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 39)}>{ui.text("leads-retail-" + (row[1] + 40), "58")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 41), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 41)}
          >
            <i style={{ width: "58%" }} data-native-key={"leads-retail-" + (row[1] + 42)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 43)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 44), "pill warm")}
            data-native-key={"leads-retail-" + (row[1] + 44)}
          >
            {ui.text("leads-retail-" + (row[1] + 45), "Medium")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 46), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 46)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 47), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 47)}
          >
            {ui.text("leads-retail-" + (row[1] + 48), "Proposal Sent")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 49), "nowrap due-over")}
          data-native-key={"leads-retail-" + (row[1] + 49)}
        >
          {ui.text("leads-retail-" + (row[1] + 50), "02-Dec-2026")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 51), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 51)}
          >
            {ui.text("leads-retail-" + (row[1] + 52), "overdue · task open")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 53)}>
          {ui.text("leads-retail-" + (row[1] + 54), "Anil")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 55), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 55)}
          >
            {ui.text("leads-retail-" + (row[1] + 56), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 57)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 58), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 58)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 59), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 59)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 59), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 60)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 61)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 62)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 63)}
                ></circle>
              </svg>
            </span>
            <div
              className={ui.className("leads-retail-" + (row[1] + 64), "dropdown")}
              hidden={true}
              data-native-key={"leads-retail-" + (row[1] + 64)}
            >
              <div data-native-key={"leads-retail-" + (row[1] + 65)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 66)}
                >
                  <path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key={"leads-retail-" + (row[1] + 67)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 68), " Edit lead")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 69)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 70)}
                >
                  <rect
                    x={"3"}
                    y={"3"}
                    width={"18"}
                    height={"18"}
                    rx={"2"}
                    data-native-key={"leads-retail-" + (row[1] + 71)}
                  ></rect>
                  <path d={"M9 11l2 2 4-4"} data-native-key={"leads-retail-" + (row[1] + 72)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 73), " Create follow-up task")}
              </div>
              <div
                className={ui.className("leads-retail-" + (row[1] + 74), "pb-gen")}
                data-native-key={"leads-retail-" + (row[1] + 74)}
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
                  data-native-key={"leads-retail-" + (row[1] + 75)}
                >
                  <path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-retail-" + (row[1] + 76)}></path>
                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key={"leads-retail-" + (row[1] + 77)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 78), " Generate proposal")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 79)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 80)}
                >
                  <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key={"leads-retail-" + (row[1] + 81)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 82), " Download estimate")}
              </div>
              <hr data-native-key={"leads-retail-" + (row[1] + 83)} />
              <div
                className={ui.className("leads-retail-" + (row[1] + 84), "danger")}
                data-native-key={"leads-retail-" + (row[1] + 84)}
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
                  data-native-key={"leads-retail-" + (row[1] + 85)}
                >
                  <path
                    d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                    data-native-key={"leads-retail-" + (row[1] + 86)}
                  ></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 87), " Move to trash")}
              </div>
            </div>
            <span
              className={ui.className("leads-retail-" + (row[1] + 88), "mk")}
              data-native-key={"leads-retail-" + (row[1] + 88)}
            >
              {ui.text("leads-retail-" + (row[1] + 89), "10")}
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={"L-0530"}
        data-state={"Andhra Pradesh"}
        data-owner={"Naveen Kumar S"}
        data-stage={"New"}
        data-fuel={"HSD / diesel"}
        data-plant={"Food processing"}
        data-prio={"Low"}
        data-open={"1"}
        data-due={"1"}
        data-over={"1"}
        data-today={"0"}
        data-kg={"20280"}
        data-sav={"621835"}
        data-won={"0"}
        data-text={
          "nellore aqua feeds ltd nellore andhra pradesh  98xxx xxxxx steam boiler on hsd; contact not yet reached. l-0530 naveen kumar s food processing"
        }
        data-lead-id={"L-0530"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "Nellore Aqua Feeds Ltd")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "Boiler · ")}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), "L-0530")}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), "Nellore")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Andhra Pradesh")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>
          {ui.text("leads-retail-" + (row[1] + 14), "Food processing")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 16), "muted")}
            data-native-key={"leads-retail-" + (row[1] + 16)}
          >
            {ui.text("leads-retail-" + (row[1] + 17), "—")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 18), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 18)}
          ></span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 19), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 19)}
        >
          {ui.text("leads-retail-" + (row[1] + 20), "HSD / diesel")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 21), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 21)}
        >
          {ui.text("leads-retail-" + (row[1] + 22), "31,200")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 23), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 23)}
          >
            {ui.text("leads-retail-" + (row[1] + 24), "100 L/hr")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 25), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 25)}
        >
          {ui.text("leads-retail-" + (row[1] + 26), "12")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 27), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 27)}
        >
          {ui.text("leads-retail-" + (row[1] + 28), "20,280")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 29), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 29)}
          >
            {ui.text("leads-retail-" + (row[1] + 30), "65 kg/hr")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 31), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 31)}
        >
          {ui.text("leads-retail-" + (row[1] + 32), "₹6,21,835")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 33), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 33)}
          >
            {ui.text("leads-retail-" + (row[1] + 34), "₹1,993/hr · 20.1%")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 35), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 35)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 36)}>{ui.text("leads-retail-" + (row[1] + 37), "44")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 38), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 38)}
          >
            <i style={{ width: "44%" }} data-native-key={"leads-retail-" + (row[1] + 39)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 40)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 41), "pill cold")}
            data-native-key={"leads-retail-" + (row[1] + 41)}
          >
            {ui.text("leads-retail-" + (row[1] + 42), "Low")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 43), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 43)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 44), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 44)}
          >
            {ui.text("leads-retail-" + (row[1] + 45), "New")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 46), "nowrap due-over")}
          data-native-key={"leads-retail-" + (row[1] + 46)}
        >
          {ui.text("leads-retail-" + (row[1] + 47), "02-Dec-2026")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 48), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 48)}
          >
            {ui.text("leads-retail-" + (row[1] + 49), "overdue · task open")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 50)}>
          {ui.text("leads-retail-" + (row[1] + 51), "Naveen Kumar S")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 52), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 52)}
          >
            {ui.text("leads-retail-" + (row[1] + 53), "Andhra Pradesh")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 54)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 55), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 55)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 56), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 56)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 56), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 57)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 58)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 59)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 60)}
                ></circle>
              </svg>
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={"L-0434"}
        data-state={"Telangana"}
        data-owner={""}
        data-stage={"Contacted"}
        data-fuel={"Furnace oil (FO)"}
        data-plant={"Agro processing (rice, spices, tea, seeds)"}
        data-prio={"Low"}
        data-open={"1"}
        data-due={"0"}
        data-over={"0"}
        data-today={"0"}
        data-kg={"0"}
        data-sav={"0"}
        data-won={"0"}
        data-text={
          "vintage coffee and beverages ltd mahabubnagar telangana plant head (name to confirm) 98xxx xxxxx coffee drying; new freeze-dried unit under mou. fuel unconfirmed — consumption to be collected on visit. l-0434  agro processing (rice, spices, tea, seeds)"
        }
        data-lead-id={"L-0434"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "Vintage Coffee and Beverages Ltd")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "Dryer · ")}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), "L-0434")}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), "Mahabubnagar")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>
          {ui.text("leads-retail-" + (row[1] + 14), "Agro processing (rice, spices, tea, seeds)")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), "Plant head (name to confirm)")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), "Plant Head")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 19), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 19)}
        >
          {ui.text("leads-retail-" + (row[1] + 20), "Furnace oil (FO)")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 21), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 21)}
        >
          {ui.text("leads-retail-" + (row[1] + 22), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 23), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 23)}
        >
          {ui.text("leads-retail-" + (row[1] + 24), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 25), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 25)}
        >
          {ui.text("leads-retail-" + (row[1] + 26), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 27), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 27)}
        >
          {ui.text("leads-retail-" + (row[1] + 28), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 29), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 29)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 30)}>{ui.text("leads-retail-" + (row[1] + 31), "26")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 32), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 32)}
          >
            <i style={{ width: "26%" }} data-native-key={"leads-retail-" + (row[1] + 33)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 34)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 35), "pill cold")}
            data-native-key={"leads-retail-" + (row[1] + 35)}
          >
            {ui.text("leads-retail-" + (row[1] + 36), "Low")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 37), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 37)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 38), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 38)}
          >
            {ui.text("leads-retail-" + (row[1] + 39), "Contacted")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 40), "nowrap ")}
          data-native-key={"leads-retail-" + (row[1] + 40)}
        >
          {ui.text("leads-retail-" + (row[1] + 41), "06-Dec-2026")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 42)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 43), "pill cold")}
            data-native-key={"leads-retail-" + (row[1] + 43)}
          >
            {ui.text("leads-retail-" + (row[1] + 44), "Unassigned")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 45), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 45)}
          ></span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 46)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 47), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 47)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 48), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 48)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 48), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 49)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 50)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 51)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 52)}
                ></circle>
              </svg>
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={"L-0296"}
        data-state={"Telangana"}
        data-owner={"Dhiraj"}
        data-stage={"Won"}
        data-fuel={"LPG (converted)"}
        data-plant={"Foam, mattress & coir"}
        data-prio={"Won"}
        data-open={"0"}
        data-due={"0"}
        data-over={"0"}
        data-today={"0"}
        data-kg={"0"}
        data-sav={"0"}
        data-won={"60"}
        data-text={
          "sheela foam limited medchal telangana r. sharma 98xxx xxxxx supplying since may-2026; lpg 60 mt/month. l-0296 dhiraj foam, mattress & coir"
        }
        data-lead-id={"L-0296"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "Sheela Foam Limited")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "Foam curing ovens · ")}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), "L-0296")}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), "Medchal")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>
          {ui.text("leads-retail-" + (row[1] + 14), "Foam, mattress & coir")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), "R. Sharma")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          >
            {ui.text("leads-retail-" + (row[1] + 18), "Plant Head")}
          </span>
          <div style={{ marginTop: "4px" }} data-native-key={"leads-retail-" + (row[1] + 19)}>
            <a
              className={ui.className("leads-retail-" + (row[1] + 20), "ico")}
              href={"tel:+919000020296"}
              title={"Call +91 90000 20296"}
              data-native-key={"leads-retail-" + (row[1] + 20)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 20), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 21)}
              >
                <path
                  d={
                    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 22)}
                ></path>
              </svg>
            </a>
            <a
              className={ui.className("leads-retail-" + (row[1] + 23), "ico wa")}
              href={
                "https://wa.me/919000020296?text=Hello%20R.%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20LPG%20for%20Sheela%20Foam%20Limited."
              }
              title={"WhatsApp +91 90000 20296"}
              target={"_blank"}
              rel={"noopener"}
              data-native-key={"leads-retail-" + (row[1] + 23)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 23), event)}
            >
              <svg
                width={"13"}
                height={"13"}
                viewBox={"0 0 24 24"}
                fill={"currentColor"}
                data-native-key={"leads-retail-" + (row[1] + 24)}
              >
                <path
                  d={
                    "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
                  }
                  data-native-key={"leads-retail-" + (row[1] + 25)}
                ></path>
              </svg>
            </a>
          </div>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          {ui.text("leads-retail-" + (row[1] + 27), "LPG (converted)")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          {ui.text("leads-retail-" + (row[1] + 29), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 30), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 30)}
        >
          {ui.text("leads-retail-" + (row[1] + 31), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 32), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 32)}
        >
          {ui.text("leads-retail-" + (row[1] + 33), "60,000")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 34), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 34)}
          >
            {ui.text("leads-retail-" + (row[1] + 35), "actual offtake")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 36), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 36)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 37), "muted")}
            data-native-key={"leads-retail-" + (row[1] + 37)}
          >
            {ui.text("leads-retail-" + (row[1] + 38), "converted")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 39), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 39)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 40)}>{ui.text("leads-retail-" + (row[1] + 41), "22")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 42), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 42)}
          >
            <i style={{ width: "22%" }} data-native-key={"leads-retail-" + (row[1] + 43)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 44)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 45), "pill won")}
            data-native-key={"leads-retail-" + (row[1] + 45)}
          >
            {ui.text("leads-retail-" + (row[1] + 46), "Won")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 47), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 47)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 48), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 48)}
          >
            {ui.text("leads-retail-" + (row[1] + 49), "Won")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 50), "nowrap ")}
          data-native-key={"leads-retail-" + (row[1] + 50)}
        >
          {ui.text("leads-retail-" + (row[1] + 51), "—")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 52)}>
          {ui.text("leads-retail-" + (row[1] + 53), "Dhiraj")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 54), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 54)}
          >
            {ui.text("leads-retail-" + (row[1] + 55), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 56)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 57), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 57)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 58), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 58)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 58), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 59)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 60)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 61)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 62)}
                ></circle>
              </svg>
            </span>
            <div
              className={ui.className("leads-retail-" + (row[1] + 63), "dropdown")}
              hidden={true}
              data-native-key={"leads-retail-" + (row[1] + 63)}
            >
              <div data-native-key={"leads-retail-" + (row[1] + 64)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 65)}
                >
                  <path d={"M4 20h4l10-10-4-4L4 16z"} data-native-key={"leads-retail-" + (row[1] + 66)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 67), " Edit lead")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 68)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 69)}
                >
                  <rect
                    x={"3"}
                    y={"3"}
                    width={"18"}
                    height={"18"}
                    rx={"2"}
                    data-native-key={"leads-retail-" + (row[1] + 70)}
                  ></rect>
                  <path d={"M9 11l2 2 4-4"} data-native-key={"leads-retail-" + (row[1] + 71)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 72), " Create follow-up task")}
              </div>
              <div
                className={ui.className("leads-retail-" + (row[1] + 73), "pb-gen")}
                data-native-key={"leads-retail-" + (row[1] + 73)}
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
                  data-native-key={"leads-retail-" + (row[1] + 74)}
                >
                  <path d={"M6 2h8l6 6v14H6z"} data-native-key={"leads-retail-" + (row[1] + 75)}></path>
                  <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key={"leads-retail-" + (row[1] + 76)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 77), " Generate proposal")}
              </div>
              <div data-native-key={"leads-retail-" + (row[1] + 78)}>
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key={"leads-retail-" + (row[1] + 79)}
                >
                  <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key={"leads-retail-" + (row[1] + 80)}></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 81), " Download estimate")}
              </div>
              <hr data-native-key={"leads-retail-" + (row[1] + 82)} />
              <div
                className={ui.className("leads-retail-" + (row[1] + 83), "danger")}
                data-native-key={"leads-retail-" + (row[1] + 83)}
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
                  data-native-key={"leads-retail-" + (row[1] + 84)}
                >
                  <path
                    d={"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"}
                    data-native-key={"leads-retail-" + (row[1] + 85)}
                  ></path>
                </svg>
                {ui.text("leads-retail-" + (row[1] + 86), " Move to trash")}
              </div>
            </div>
            <span
              className={ui.className("leads-retail-" + (row[1] + 87), "mk")}
              data-native-key={"leads-retail-" + (row[1] + 87)}
            >
              {ui.text("leads-retail-" + (row[1] + 88), "10")}
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={row[2]}
        data-state={"Telangana"}
        data-owner={"Sneha Verma"}
        data-stage={"Won"}
        data-fuel={"LPG (converted)"}
        data-plant={row[3]}
        data-prio={"Won"}
        data-open={"0"}
        data-due={"0"}
        data-over={"0"}
        data-today={"0"}
        data-kg={"0"}
        data-sav={"0"}
        data-won={row[4]}
        data-text={row[5]}
        data-lead-id={row[6]}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), row[7])}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), row[8])}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), row[9])}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), "Hyderabad")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>{ui.text("leads-retail-" + (row[1] + 14), row[10])}</td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          {ui.text("leads-retail-" + (row[1] + 16), "—")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 17), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 17)}
          ></span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 18), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 18)}
        >
          {ui.text("leads-retail-" + (row[1] + 19), "LPG (converted)")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 20), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 20)}
        >
          {ui.text("leads-retail-" + (row[1] + 21), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 22), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 22)}
        >
          {ui.text("leads-retail-" + (row[1] + 23), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 24), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 24)}
        >
          {ui.text("leads-retail-" + (row[1] + 25), row[11])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 26), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 26)}
          >
            {ui.text("leads-retail-" + (row[1] + 27), "actual offtake")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 29), "muted")}
            data-native-key={"leads-retail-" + (row[1] + 29)}
          >
            {ui.text("leads-retail-" + (row[1] + 30), "converted")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 31), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 31)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 32)}>{ui.text("leads-retail-" + (row[1] + 33), "22")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 34), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 34)}
          >
            <i style={{ width: "22%" }} data-native-key={"leads-retail-" + (row[1] + 35)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 36)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 37), "pill won")}
            data-native-key={"leads-retail-" + (row[1] + 37)}
          >
            {ui.text("leads-retail-" + (row[1] + 38), "Won")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 39), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 39)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 40), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 40)}
          >
            {ui.text("leads-retail-" + (row[1] + 41), "Won")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 42), "nowrap ")}
          data-native-key={"leads-retail-" + (row[1] + 42)}
        >
          {ui.text("leads-retail-" + (row[1] + 43), "—")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 44)}>
          {ui.text("leads-retail-" + (row[1] + 45), "Sneha Verma")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 46), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 46)}
          >
            {ui.text("leads-retail-" + (row[1] + 47), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 48)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 49), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 49)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 50), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 50)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 50), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 51)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 52)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 53)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 54)}
                ></circle>
              </svg>
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={"L-0516"}
        data-state={"Odisha"}
        data-owner={"Bijay Nayak"}
        data-stage={"New"}
        data-fuel={"Indian coal (G-grade)"}
        data-plant={"Dairy"}
        data-prio={"Low"}
        data-open={"1"}
        data-due={"0"}
        data-over={"0"}
        data-today={"0"}
        data-kg={"0"}
        data-sav={"0"}
        data-won={"0"}
        data-text={
          "utkal dairy cooperative bhubaneswar odisha  98xxx xxxxx coal-fired boiler; consumption to be collected on the first visit. l-0516 bijay nayak dairy"
        }
        data-lead-id={"L-0516"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "Utkal Dairy Cooperative")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "Boiler · ")}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), "L-0516")}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), "Bhubaneswar")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Odisha")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>{ui.text("leads-retail-" + (row[1] + 14), "Dairy")}</td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 16), "muted")}
            data-native-key={"leads-retail-" + (row[1] + 16)}
          >
            {ui.text("leads-retail-" + (row[1] + 17), "—")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 18), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 18)}
          ></span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 19), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 19)}
        >
          {ui.text("leads-retail-" + (row[1] + 20), "Indian coal (G-grade)")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 21), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 21)}
        >
          {ui.text("leads-retail-" + (row[1] + 22), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 23), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 23)}
        >
          {ui.text("leads-retail-" + (row[1] + 24), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 25), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 25)}
        >
          {ui.text("leads-retail-" + (row[1] + 26), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 27), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 27)}
        >
          {ui.text("leads-retail-" + (row[1] + 28), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 29), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 29)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 30)}>{ui.text("leads-retail-" + (row[1] + 31), "9")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 32), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 32)}
          >
            <i style={{ width: "9%" }} data-native-key={"leads-retail-" + (row[1] + 33)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 34)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 35), "pill cold")}
            data-native-key={"leads-retail-" + (row[1] + 35)}
          >
            {ui.text("leads-retail-" + (row[1] + 36), "Low")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 37), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 37)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 38), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 38)}
          >
            {ui.text("leads-retail-" + (row[1] + 39), "New")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 40), "nowrap ")}
          data-native-key={"leads-retail-" + (row[1] + 40)}
        >
          {ui.text("leads-retail-" + (row[1] + 41), "10-Dec-2026")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 42)}>
          {ui.text("leads-retail-" + (row[1] + 43), "Bijay Nayak")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 44), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 44)}
          >
            {ui.text("leads-retail-" + (row[1] + 45), "Odisha")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 46)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 47), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 47)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 48), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 48)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 48), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 49)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 50)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 51)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 52)}
                ></circle>
              </svg>
            </span>
          </div>
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        className={ui.className("leads-retail-" + row[1], " ")}
        data-lid={row[2]}
        data-state={"Telangana"}
        data-owner={""}
        data-stage={"New"}
        data-fuel={"Other / to confirm ask on first call"}
        data-plant={row[3]}
        data-prio={"Low"}
        data-open={"1"}
        data-due={"0"}
        data-over={"0"}
        data-today={"0"}
        data-kg={"0"}
        data-sav={"0"}
        data-won={"0"}
        data-text={row[4]}
        data-lead-id={row[5]}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          aria-label={"S.No"}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co v4lk")}
            role={"link"}
            tabIndex={"0"}
            title={"Open the lead page"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), row[6])}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), row[7])}
            <span
              className={ui.className("leads-retail-" + (row[1] + 7), "mono")}
              data-native-key={"leads-retail-" + (row[1] + 7)}
            >
              {ui.text("leads-retail-" + (row[1] + 8), row[8])}
            </span>
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 9)}>
          {ui.text("leads-retail-" + (row[1] + 10), row[9])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 11), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 11)}
          >
            {ui.text("leads-retail-" + (row[1] + 12), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 13)}>{ui.text("leads-retail-" + (row[1] + 14), row[10])}</td>
        <td data-native-key={"leads-retail-" + (row[1] + 15)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 16), "muted")}
            data-native-key={"leads-retail-" + (row[1] + 16)}
          >
            {ui.text("leads-retail-" + (row[1] + 17), "—")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 18), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 18)}
          ></span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 19), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 19)}
        >
          {ui.text("leads-retail-" + (row[1] + 20), "Other / to confirm")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 21), "sub muted")}
            data-native-key={"leads-retail-" + (row[1] + 21)}
          >
            {ui.text("leads-retail-" + (row[1] + 22), "ask on first call")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 23), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 23)}
        >
          {ui.text("leads-retail-" + (row[1] + 24), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 25), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 25)}
        >
          {ui.text("leads-retail-" + (row[1] + 26), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 27), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 27)}
        >
          {ui.text("leads-retail-" + (row[1] + 28), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 29), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 29)}
        >
          {ui.text("leads-retail-" + (row[1] + 30), "—")}
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 31), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 31)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 32)}>{ui.text("leads-retail-" + (row[1] + 33), "7")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 34), "scorebar")}
            data-native-key={"leads-retail-" + (row[1] + 34)}
          >
            <i style={{ width: "7%" }} data-native-key={"leads-retail-" + (row[1] + 35)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 36)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 37), "pill cold")}
            data-native-key={"leads-retail-" + (row[1] + 37)}
          >
            {ui.text("leads-retail-" + (row[1] + 38), "Low")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 39), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 39)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 40), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 40)}
          >
            {ui.text("leads-retail-" + (row[1] + 41), "New")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 42), "nowrap ")}
          data-native-key={"leads-retail-" + (row[1] + 42)}
        >
          {ui.text("leads-retail-" + (row[1] + 43), row[11])}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 44)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 45), "pill cold")}
            data-native-key={"leads-retail-" + (row[1] + 45)}
          >
            {ui.text("leads-retail-" + (row[1] + 46), "Unassigned")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 47), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 47)}
          ></span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 48)}>
          <div
            className={ui.className("leads-retail-" + (row[1] + 49), "menu")}
            data-native-key={"leads-retail-" + (row[1] + 49)}
          >
            <span
              className={ui.className("leads-retail-" + (row[1] + 50), "ico v4menu-b")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"More actions"}
              data-native-key={"leads-retail-" + (row[1] + 50)}
              onClick={(event) => ui.activate("leads-retail-" + (row[1] + 50), event)}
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
                data-native-key={"leads-retail-" + (row[1] + 51)}
              >
                <circle
                  cx={"5"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 52)}
                ></circle>
                <circle
                  cx={"12"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 53)}
                ></circle>
                <circle
                  cx={"19"}
                  cy={"12"}
                  r={"1.6"}
                  fill={"currentColor"}
                  data-native-key={"leads-retail-" + (row[1] + 54)}
                ></circle>
              </svg>
            </span>
          </div>
        </td>
      </tr>
    ),
]

export const renderDivItem6 = [
  (ui, row) => (
    <div
      key={row[1]}
      className={ui.className("leads-retail-" + row[1], row[2])}
      data-native-key={"leads-retail-" + row[1]}
    >
      <div
        className={ui.className("leads-retail-" + (row[1] + 1), "v")}
        data-native-key={"leads-retail-" + (row[1] + 1)}
      >
        {ui.text("leads-retail-" + (row[1] + 2), row[3])}
      </div>
      <div
        className={ui.className("leads-retail-" + (row[1] + 3), "l")}
        data-native-key={"leads-retail-" + (row[1] + 3)}
      >
        {ui.text("leads-retail-" + (row[1] + 4), row[4])}
      </div>
      <div
        className={ui.className("leads-retail-" + (row[1] + 5), "s")}
        data-native-key={"leads-retail-" + (row[1] + 5)}
      >
        {ui.text("leads-retail-" + (row[1] + 6), row[5])}
      </div>
    </div>
  ),
]

export const renderOption7 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption8 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), "Low")}
    </option>
  ),
]

export const renderOption9 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderHeaderCell10 = [
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("leads-retail-" + row[1], "sno")}
      data-native-key={"leads-retail-" + row[1]}
      onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
    >
      {ui.text("leads-retail-" + (row[1] + 1), "S.No")}
    </th>
  ),
  (ui, row) => (
    <th
      key={row[1]}
      className={ui.className("leads-retail-" + row[1], row[2])}
      tabIndex={"0"}
      data-c={row[3]}
      title={row[4]}
      aria-sort={row[5]}
      data-native-key={"leads-retail-" + row[1]}
      onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
    >
      {ui.text("leads-retail-" + (row[1] + 1), row[6])}
      <span
        className={ui.className("leads-retail-" + (row[1] + 2), "v12a")}
        aria-hidden={"true"}
        data-native-key={"leads-retail-" + (row[1] + 2)}
      >
        {ui.text("leads-retail-" + (row[1] + 3), "▾")}
      </span>
    </th>
  ),
]

export const renderTableRow11 = [
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        data-lid={row[2]}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co")}
            data-id={row[3]}
            role={"link"}
            tabIndex={"0"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), row[4])}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub mono")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), row[5])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 7)}>
          {ui.text("leads-retail-" + (row[1] + 8), row[6])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 9), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 9)}
          >
            {ui.text("leads-retail-" + (row[1] + 10), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 11)}>{ui.text("leads-retail-" + (row[1] + 12), row[7])}</td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 13), "r")}
          data-native-key={"leads-retail-" + (row[1] + 13)}
        >
          <b
            className={ui.className("leads-retail-" + (row[1] + 14), "num")}
            data-native-key={"leads-retail-" + (row[1] + 14)}
          >
            {ui.text("leads-retail-" + (row[1] + 15), row[8])}
          </b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 16), "lines sub")}
            data-native-key={"leads-retail-" + (row[1] + 16)}
          >
            {ui.text("leads-retail-" + (row[1] + 17), row[9])}
            <br data-native-key={"leads-retail-" + (row[1] + 18)} />
            {ui.text("leads-retail-" + (row[1] + 19), row[10])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 20)}>
          {ui.text("leads-retail-" + (row[1] + 21), row[11])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 22), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 22)}
          >
            {ui.text("leads-retail-" + (row[1] + 23), row[12])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 24), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 24)}
        >
          {ui.text("leads-retail-" + (row[1] + 25), row[13])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 26), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 26)}
          >
            {ui.text("leads-retail-" + (row[1] + 27), row[14])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 29)}>{ui.text("leads-retail-" + (row[1] + 30), row[15])}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 31), "scoreb")}
            data-native-key={"leads-retail-" + (row[1] + 31)}
          >
            <i style={{ width: row[16] }} data-native-key={"leads-retail-" + (row[1] + 32)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 33)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 34), row[17])}
            data-native-key={"leads-retail-" + (row[1] + 34)}
          >
            {ui.text("leads-retail-" + (row[1] + 35), row[18])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 36), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 36)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 37), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 37)}
          >
            {ui.text("leads-retail-" + (row[1] + 38), row[19])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 39), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 39)}
        >
          {ui.text("leads-retail-" + (row[1] + 40), row[20])}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 41)}>{ui.text("leads-retail-" + (row[1] + 42), row[21])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        data-lid={"L-0542"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co")}
            data-id={"L-0542"}
            role={"link"}
            tabIndex={"0"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "Annapurna Caterers")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub mono")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "L-0542")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 7)}>
          {ui.text("leads-retail-" + (row[1] + 8), "Begumpet")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 9), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 9)}
          >
            {ui.text("leads-retail-" + (row[1] + 10), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 11)}>{ui.text("leads-retail-" + (row[1] + 12), "Caterer")}</td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 13), "r")}
          data-native-key={"leads-retail-" + (row[1] + 13)}
        >
          <b
            className={ui.className("leads-retail-" + (row[1] + 14), "num")}
            data-native-key={"leads-retail-" + (row[1] + 14)}
          >
            {ui.text("leads-retail-" + (row[1] + 15), "800")}
          </b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 16), "lines sub")}
            data-native-key={"leads-retail-" + (row[1] + 16)}
          >
            {ui.text("leads-retail-" + (row[1] + 17), "47.5 kg × 800")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 18)}>
          {ui.text("leads-retail-" + (row[1] + 19), "Indane")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 20), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 20)}
          >
            {ui.text("leads-retail-" + (row[1] + 21), "Lakshmi Indane Services")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 22), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 22)}
        >
          {ui.text("leads-retail-" + (row[1] + 23), "₹4.02 Cr")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 24), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 24)}
          >
            {ui.text("leads-retail-" + (row[1] + 25), "₹33.52 L / month")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 27)}>{ui.text("leads-retail-" + (row[1] + 28), "50")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 29), "scoreb")}
            data-native-key={"leads-retail-" + (row[1] + 29)}
          >
            <i style={{ width: "50%" }} data-native-key={"leads-retail-" + (row[1] + 30)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 31)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 32), "pill warm")}
            data-native-key={"leads-retail-" + (row[1] + 32)}
          >
            {ui.text("leads-retail-" + (row[1] + 33), "Medium")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 35), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 35)}
          >
            {ui.text("leads-retail-" + (row[1] + 36), "Proposal Sent")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 37), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 37)}
        >
          {ui.text("leads-retail-" + (row[1] + 38), "05-Dec-2026")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 39)}>
          {ui.text("leads-retail-" + (row[1] + 40), "Sneha Verma")}
        </td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        data-lid={"L-0452"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co")}
            data-id={"L-0452"}
            role={"link"}
            tabIndex={"0"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "Hotel Minerva Grand")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub mono")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "L-0452")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 7)}>
          {ui.text("leads-retail-" + (row[1] + 8), "Secunderabad")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 9), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 9)}
          >
            {ui.text("leads-retail-" + (row[1] + 10), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 11)}>{ui.text("leads-retail-" + (row[1] + 12), "Hotel")}</td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 13), "r")}
          data-native-key={"leads-retail-" + (row[1] + 13)}
        >
          <b
            className={ui.className("leads-retail-" + (row[1] + 14), "num")}
            data-native-key={"leads-retail-" + (row[1] + 14)}
          >
            {ui.text("leads-retail-" + (row[1] + 15), "46")}
          </b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 16), "lines sub")}
            data-native-key={"leads-retail-" + (row[1] + 16)}
          >
            {ui.text("leads-retail-" + (row[1] + 17), "19 kg × 40")}
            <br data-native-key={"leads-retail-" + (row[1] + 18)} />
            {ui.text("leads-retail-" + (row[1] + 19), "47.5 kg × 6")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 20)}>
          {ui.text("leads-retail-" + (row[1] + 21), "Indane · HP")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 22), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 22)}
          >
            {ui.text("leads-retail-" + (row[1] + 23), "Sri Sai Gas Agency")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 24), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 24)}
        >
          {ui.text("leads-retail-" + (row[1] + 25), "₹11.13 L")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 26), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 26)}
          >
            {ui.text("leads-retail-" + (row[1] + 27), "₹92,740 / month")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 29)}>{ui.text("leads-retail-" + (row[1] + 30), "0")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 31), "scoreb")}
            data-native-key={"leads-retail-" + (row[1] + 31)}
          >
            <i style={{ width: "0%" }} data-native-key={"leads-retail-" + (row[1] + 32)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 33)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 34), "pill cold")}
            data-native-key={"leads-retail-" + (row[1] + 34)}
          >
            {ui.text("leads-retail-" + (row[1] + 35), "Low")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 36), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 36)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 37), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 37)}
          >
            {ui.text("leads-retail-" + (row[1] + 38), "Negotiation")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 39), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 39)}
        >
          {ui.text("leads-retail-" + (row[1] + 40), "05-Dec-2026")}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 41)}>{ui.text("leads-retail-" + (row[1] + 42), "Akshay")}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        data-lid={row[2]}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co")}
            data-id={row[3]}
            role={"link"}
            tabIndex={"0"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), row[4])}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub mono")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), row[5])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 7)}>
          {ui.text("leads-retail-" + (row[1] + 8), row[6])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 9), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 9)}
          >
            {ui.text("leads-retail-" + (row[1] + 10), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 11)}>{ui.text("leads-retail-" + (row[1] + 12), row[7])}</td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 13), "r")}
          data-native-key={"leads-retail-" + (row[1] + 13)}
        >
          <b
            className={ui.className("leads-retail-" + (row[1] + 14), "num")}
            data-native-key={"leads-retail-" + (row[1] + 14)}
          >
            {ui.text("leads-retail-" + (row[1] + 15), row[8])}
          </b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 16), "lines sub")}
            data-native-key={"leads-retail-" + (row[1] + 16)}
          >
            {ui.text("leads-retail-" + (row[1] + 17), row[9])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 18)}>
          {ui.text("leads-retail-" + (row[1] + 19), row[10])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 20), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 20)}
          >
            {ui.text("leads-retail-" + (row[1] + 21), row[11])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 22), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 22)}
        >
          {ui.text("leads-retail-" + (row[1] + 23), row[12])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 24), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 24)}
          >
            {ui.text("leads-retail-" + (row[1] + 25), row[13])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 27)}>{ui.text("leads-retail-" + (row[1] + 28), "0")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 29), "scoreb")}
            data-native-key={"leads-retail-" + (row[1] + 29)}
          >
            <i style={{ width: "0%" }} data-native-key={"leads-retail-" + (row[1] + 30)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 31)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 32), row[14])}
            data-native-key={"leads-retail-" + (row[1] + 32)}
          >
            {ui.text("leads-retail-" + (row[1] + 33), row[15])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 35), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 35)}
          >
            {ui.text("leads-retail-" + (row[1] + 36), row[16])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 37), row[17])}
          data-native-key={"leads-retail-" + (row[1] + 37)}
        >
          {ui.text("leads-retail-" + (row[1] + 38), row[18])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 39), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 39)}
          >
            {ui.text("leads-retail-" + (row[1] + 40), row[19])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 41)}>{ui.text("leads-retail-" + (row[1] + 42), row[20])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        data-lid={row[2]}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co")}
            data-id={row[3]}
            role={"link"}
            tabIndex={"0"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), row[4])}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub mono")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), row[5])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 7)}>
          {ui.text("leads-retail-" + (row[1] + 8), row[6])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 9), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 9)}
          >
            {ui.text("leads-retail-" + (row[1] + 10), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 11)}>{ui.text("leads-retail-" + (row[1] + 12), row[7])}</td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 13), "r")}
          data-native-key={"leads-retail-" + (row[1] + 13)}
        >
          <b
            className={ui.className("leads-retail-" + (row[1] + 14), "num")}
            data-native-key={"leads-retail-" + (row[1] + 14)}
          >
            {ui.text("leads-retail-" + (row[1] + 15), row[8])}
          </b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 16), "lines sub")}
            data-native-key={"leads-retail-" + (row[1] + 16)}
          >
            {ui.text("leads-retail-" + (row[1] + 17), row[9])}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 18)}>
          {ui.text("leads-retail-" + (row[1] + 19), row[10])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 20), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 20)}
          >
            {ui.text("leads-retail-" + (row[1] + 21), row[11])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 22), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 22)}
        >
          {ui.text("leads-retail-" + (row[1] + 23), row[12])}
          <span
            className={ui.className("leads-retail-" + (row[1] + 24), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 24)}
          >
            {ui.text("leads-retail-" + (row[1] + 25), row[13])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 26), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 26)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 27)}>{ui.text("leads-retail-" + (row[1] + 28), "0")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 29), "scoreb")}
            data-native-key={"leads-retail-" + (row[1] + 29)}
          >
            <i style={{ width: "0%" }} data-native-key={"leads-retail-" + (row[1] + 30)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 31)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 32), "pill cold")}
            data-native-key={"leads-retail-" + (row[1] + 32)}
          >
            {ui.text("leads-retail-" + (row[1] + 33), "Low")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 34), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 34)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 35), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 35)}
          >
            {ui.text("leads-retail-" + (row[1] + 36), row[14])}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 37), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 37)}
        >
          {ui.text("leads-retail-" + (row[1] + 38), row[15])}
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 39)}>{ui.text("leads-retail-" + (row[1] + 40), row[16])}</td>
      </tr>
    ),
  (ui, row) =>
    ui.visible("leads-retail-" + row[1]) && (
      <tr
        key={row[1]}
        data-lid={"L-0402"}
        data-native-key={"leads-retail-" + row[1]}
        onClick={(event) => ui.activate("leads-retail-" + row[1], event)}
      >
        <td
          className={ui.className("leads-retail-" + (row[1] + 1), "sno")}
          data-native-key={"leads-retail-" + (row[1] + 1)}
        ></td>
        <td data-native-key={"leads-retail-" + (row[1] + 2)}>
          <span
            className={ui.className("leads-retail-" + (row[1] + 3), "co")}
            data-id={"L-0402"}
            role={"link"}
            tabIndex={"0"}
            data-native-key={"leads-retail-" + (row[1] + 3)}
            onClick={(event) => ui.activate("leads-retail-" + (row[1] + 3), event)}
          >
            {ui.text("leads-retail-" + (row[1] + 4), "Karachi Bakery")}
          </span>
          <span
            className={ui.className("leads-retail-" + (row[1] + 5), "sub mono")}
            data-native-key={"leads-retail-" + (row[1] + 5)}
          >
            {ui.text("leads-retail-" + (row[1] + 6), "L-0402")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 7)}>
          {ui.text("leads-retail-" + (row[1] + 8), "Saroornagar")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 9), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 9)}
          >
            {ui.text("leads-retail-" + (row[1] + 10), "Telangana")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 11)}>{ui.text("leads-retail-" + (row[1] + 12), "Bakery")}</td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 13), "r")}
          data-native-key={"leads-retail-" + (row[1] + 13)}
        >
          <b
            className={ui.className("leads-retail-" + (row[1] + 14), "num")}
            data-native-key={"leads-retail-" + (row[1] + 14)}
          >
            {ui.text("leads-retail-" + (row[1] + 15), "44")}
          </b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 16), "lines sub")}
            data-native-key={"leads-retail-" + (row[1] + 16)}
          >
            {ui.text("leads-retail-" + (row[1] + 17), "47.5 kg × 30")}
            <br data-native-key={"leads-retail-" + (row[1] + 18)} />
            {ui.text("leads-retail-" + (row[1] + 19), "19 kg × 14")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 20)}>
          {ui.text("leads-retail-" + (row[1] + 21), "Bharat · Local refiller")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 22), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 22)}
          >
            {ui.text("leads-retail-" + (row[1] + 23), "Vijaya Bharat Gas")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 24), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 24)}
        >
          {ui.text("leads-retail-" + (row[1] + 25), "₹17.92 L")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 26), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 26)}
          >
            {ui.text("leads-retail-" + (row[1] + 27), "₹1.49 L / month")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 28), "r num")}
          data-native-key={"leads-retail-" + (row[1] + 28)}
        >
          <b data-native-key={"leads-retail-" + (row[1] + 29)}>{ui.text("leads-retail-" + (row[1] + 30), "0")}</b>
          <span
            className={ui.className("leads-retail-" + (row[1] + 31), "scoreb")}
            data-native-key={"leads-retail-" + (row[1] + 31)}
          >
            <i style={{ width: "0%" }} data-native-key={"leads-retail-" + (row[1] + 32)}></i>
          </span>
          <br data-native-key={"leads-retail-" + (row[1] + 33)} />
          <span
            className={ui.className("leads-retail-" + (row[1] + 34), "pill won")}
            data-native-key={"leads-retail-" + (row[1] + 34)}
          >
            {ui.text("leads-retail-" + (row[1] + 35), "Won")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 36), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 36)}
        >
          <span
            className={ui.className("leads-retail-" + (row[1] + 37), "pill stage")}
            data-native-key={"leads-retail-" + (row[1] + 37)}
          >
            {ui.text("leads-retail-" + (row[1] + 38), "Supplying")}
          </span>
        </td>
        <td
          className={ui.className("leads-retail-" + (row[1] + 39), "nowrap")}
          data-native-key={"leads-retail-" + (row[1] + 39)}
        >
          {ui.text("leads-retail-" + (row[1] + 40), "—")}
          <span
            className={ui.className("leads-retail-" + (row[1] + 41), "sub")}
            data-native-key={"leads-retail-" + (row[1] + 41)}
          >
            {ui.text("leads-retail-" + (row[1] + 42), "refill due 07-Dec-2026")}
          </span>
        </td>
        <td data-native-key={"leads-retail-" + (row[1] + 43)}>
          {ui.text("leads-retail-" + (row[1] + 44), "Sneha Verma")}
        </td>
      </tr>
    ),
]

export const renderOption12 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), row[2])}
    </option>
  ),
]

export const renderOption13 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), row[2])}
    </option>
  ),
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), "Low")}
    </option>
  ),
]

export const renderOption14 = [
  (ui, row) => (
    <option key={row[1]} data-native-key={"leads-retail-" + row[1]}>
      {ui.text("leads-retail-" + (row[1] + 1), row[2])}
    </option>
  ),
]

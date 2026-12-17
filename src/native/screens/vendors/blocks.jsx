// Table bodies and other blocks that ui.rows() / ui.boardColumn() read element by element.
// They are plain render functions (not components) so those helpers still see the real <tr>/<div> elements.

export function renderSel(ui) {
  return (
    <tr
      className={ui.className("vendors-2440", "sub sel")}
      data-g={"g1"}
      data-native-key="vendors-2440"
      onClick={(event) => ui.activate("vendors-2440", event)}
    >
      <td data-native-key="vendors-2441">
        <span className={ui.className("vendors-2442", "muted")} data-native-key="vendors-2442">
          {ui.text("vendors-2443", "↳ vendor 1")}
        </span>
        <span className={ui.className("vendors-2444", "sub")} data-native-key="vendors-2444">
          {ui.text("vendors-2445", "Filters & strainers · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-2446">{ui.text("vendors-2447", "Filters & strainers")}</td>
      <td data-native-key="vendors-2448">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2449", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2449"
          onClick={(event) => ui.activate("vendors-2449", event)}
        >
          {ui.text("vendors-2450", "Gas-train dealer – Madas (Mumbai)")}
        </a>
        <span className={ui.className("vendors-2451", "sub")} data-native-key="vendors-2451">
          {ui.text("vendors-2452", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2453">{ui.text("vendors-2454", "Mumbai")}</td>
      <td data-native-key="vendors-2455">
        {ui.text("vendors-2456", "Sales engineer ")}
        <a
          className={ui.className("vendors-2457", "ico")}
          href={"tel:+919000031292"}
          title={"Call +91 90000 31292"}
          data-native-key="vendors-2457"
          onClick={(event) => ui.activate("vendors-2457", event)}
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
            data-native-key="vendors-2458"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-2459"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-2460", "ico wa")}
          href={"https://wa.me/919000031292"}
          title={"WhatsApp +91 90000 31292"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-2460"
          onClick={(event) => ui.activate("vendors-2460", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-2461">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-2462"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-2463", "sub mono")} data-native-key="vendors-2463">
          {ui.text("vendors-2464", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-2465", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-2465"
      >
        {ui.text("vendors-2466", "sales@…")}
      </td>
      <td className={ui.className("vendors-2467", "nowrap")} data-native-key="vendors-2467">
        {ui.text("vendors-2468", "5 days")}
      </td>
      <td data-native-key="vendors-2469">{ui.text("vendors-2470", "Against PI")}</td>
      <td className={ui.className("vendors-2471", "r mono l1cell")} data-native-key="vendors-2471">
        <b style={{ color: "var(--primary)" }} data-native-key="vendors-2472">
          {ui.text("vendors-2473", "₹3,049.65")}
        </b>
        {ui.text("vendors-2474", " ")}
        <span
          className={ui.className("vendors-2475", "pill active")}
          style={{ fontSize: "9.5px" }}
          data-native-key="vendors-2475"
        >
          {ui.text("vendors-2476", "L1")}
        </span>
      </td>
      <td data-native-key="vendors-2477">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Q-2026-118.pdf"}
          data-native-key="vendors-2478"
          onClick={(event) => ui.activate("vendors-2478", event)}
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
            data-native-key="vendors-2479"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2480"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2481"></path>
          </svg>
          {ui.text("vendors-2482", " Q-2026-118.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-2483">
        {ui.text("vendors-2484", "Madas OEM part, DN20, 6 bar, 50 µ element; 12-month warranty")}
      </td>
      <td className={ui.className("vendors-2485", "nowrap")} data-native-key="vendors-2485">
        {ui.text("vendors-2486", "31-Jan-2027")}
      </td>
      <td data-native-key="vendors-2487">
        <span className={ui.className("vendors-2488", "pill active")} data-native-key="vendors-2488">
          {ui.text("vendors-2489", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-2490", "nowrap")} data-native-key="vendors-2490">
        {ui.text("vendors-2491", "Aug-2026 · ₹3,049.65")}
      </td>
      <td className={ui.className("vendors-2492", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-2492">
        {ui.text("vendors-2493", "27XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-2494">
        <span
          className={ui.className("vendors-2495", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-2495"
          onClick={(event) => ui.activate("vendors-2495", event)}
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
            data-native-key="vendors-2496"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2497"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2498"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2499"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderSub(ui) {
  return (
    <tr
      className={ui.className("vendors-2500", "sub ")}
      data-g={"g1"}
      data-native-key="vendors-2500"
      onClick={(event) => ui.activate("vendors-2500", event)}
    >
      <td data-native-key="vendors-2501">
        <span className={ui.className("vendors-2502", "muted")} data-native-key="vendors-2502">
          {ui.text("vendors-2503", "↳ vendor 2")}
        </span>
        <span className={ui.className("vendors-2504", "sub")} data-native-key="vendors-2504">
          {ui.text("vendors-2505", "Filters & strainers · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-2506">{ui.text("vendors-2507", "Filters & strainers")}</td>
      <td data-native-key="vendors-2508">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2509", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2509"
          onClick={(event) => ui.activate("vendors-2509", event)}
        >
          {ui.text("vendors-2510", "Valves & instrumentation stockist (Secunderabad)")}
        </a>
        <span className={ui.className("vendors-2511", "sub")} data-native-key="vendors-2511">
          {ui.text("vendors-2512", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2513">{ui.text("vendors-2514", "Secunderabad")}</td>
      <td data-native-key="vendors-2515">
        {ui.text("vendors-2516", "Partner ")}
        <a
          className={ui.className("vendors-2517", "ico")}
          href={"tel:+919000031862"}
          title={"Call +91 90000 31862"}
          data-native-key="vendors-2517"
          onClick={(event) => ui.activate("vendors-2517", event)}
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
            data-native-key="vendors-2518"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-2519"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-2520", "ico wa")}
          href={"https://wa.me/919000031862"}
          title={"WhatsApp +91 90000 31862"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-2520"
          onClick={(event) => ui.activate("vendors-2520", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-2521">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-2522"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-2523", "sub mono")} data-native-key="vendors-2523">
          {ui.text("vendors-2524", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-2525", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-2525"
      >
        {ui.text("vendors-2526", "stock@…")}
      </td>
      <td className={ui.className("vendors-2527", "nowrap")} data-native-key="vendors-2527">
        {ui.text("vendors-2528", "3 days")}
      </td>
      <td data-native-key="vendors-2529">{ui.text("vendors-2530", "Against PI")}</td>
      <td className={ui.className("vendors-2531", "r mono ")} data-native-key="vendors-2531">
        {ui.text("vendors-2532", "₹3,180.00")}
        <span className={ui.className("vendors-2533", "sub due-over")} data-native-key="vendors-2533">
          {ui.text("vendors-2534", "+₹130.35 · +4.3 %")}
        </span>
      </td>
      <td data-native-key="vendors-2535">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open WhatsApp quote (image)"}
          data-native-key="vendors-2536"
          onClick={(event) => ui.activate("vendors-2536", event)}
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
            data-native-key="vendors-2537"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2538"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2539"></path>
          </svg>
          {ui.text("vendors-2540", " WhatsApp quote (image)")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-2541">
        {ui.text("vendors-2542", "MOQ 5; verify OEM packing")}
      </td>
      <td className={ui.className("vendors-2543", "nowrap")} data-native-key="vendors-2543">
        {ui.text("vendors-2544", "31-Dec-2026")}
      </td>
      <td data-native-key="vendors-2545">
        <span className={ui.className("vendors-2546", "pill active")} data-native-key="vendors-2546">
          {ui.text("vendors-2547", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-2548", "nowrap")} data-native-key="vendors-2548">
        {ui.text("vendors-2549", "—")}
      </td>
      <td className={ui.className("vendors-2550", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-2550">
        {ui.text("vendors-2551", "36XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-2552">
        <span
          className={ui.className("vendors-2553", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-2553"
          onClick={(event) => ui.activate("vendors-2553", event)}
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
            data-native-key="vendors-2554"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2555"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2556"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2557"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderSub2(ui) {
  return (
    <tr
      className={ui.className("vendors-2558", "sub ")}
      data-g={"g1"}
      data-native-key="vendors-2558"
      onClick={(event) => ui.activate("vendors-2558", event)}
    >
      <td data-native-key="vendors-2559">
        <span className={ui.className("vendors-2560", "muted")} data-native-key="vendors-2560">
          {ui.text("vendors-2561", "↳ vendor 3")}
        </span>
        <span className={ui.className("vendors-2562", "sub")} data-native-key="vendors-2562">
          {ui.text("vendors-2563", "Filters & strainers · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-2564">{ui.text("vendors-2565", "Filters & strainers")}</td>
      <td data-native-key="vendors-2566">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2567", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2567"
          onClick={(event) => ui.activate("vendors-2567", event)}
        >
          {ui.text("vendors-2568", "Pipeline & fittings dealer (Hyderabad)")}
        </a>
        <span className={ui.className("vendors-2569", "sub")} data-native-key="vendors-2569">
          {ui.text("vendors-2570", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2571">{ui.text("vendors-2572", "Cherlapally")}</td>
      <td data-native-key="vendors-2573">
        {ui.text("vendors-2574", "Owner ")}
        <a
          className={ui.className("vendors-2575", "ico")}
          href={"tel:+919000031486"}
          title={"Call +91 90000 31486"}
          data-native-key="vendors-2575"
          onClick={(event) => ui.activate("vendors-2575", event)}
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
            data-native-key="vendors-2576"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-2577"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-2578", "ico wa")}
          href={"https://wa.me/919000031486"}
          title={"WhatsApp +91 90000 31486"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-2578"
          onClick={(event) => ui.activate("vendors-2578", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-2579">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-2580"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-2581", "sub mono")} data-native-key="vendors-2581">
          {ui.text("vendors-2582", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-2583", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-2583"
      >
        {ui.text("vendors-2584", "—")}
      </td>
      <td className={ui.className("vendors-2585", "nowrap")} data-native-key="vendors-2585">
        {ui.text("vendors-2586", "ex-stock")}
      </td>
      <td data-native-key="vendors-2587">{ui.text("vendors-2588", "15 days")}</td>
      <td className={ui.className("vendors-2589", "r mono ")} data-native-key="vendors-2589">
        {ui.text("vendors-2590", "₹3,400.00")}
        <span className={ui.className("vendors-2591", "sub due-over")} data-native-key="vendors-2591">
          {ui.text("vendors-2592", "+₹350.35 · +11.5 %")}
        </span>
      </td>
      <td data-native-key="vendors-2593">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Q-2026-127.pdf"}
          data-native-key="vendors-2594"
          onClick={(event) => ui.activate("vendors-2594", event)}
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
            data-native-key="vendors-2595"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2596"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2597"></path>
          </svg>
          {ui.text("vendors-2598", " Q-2026-127.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-2599">
        {ui.text("vendors-2600", "Ex-stock Hyderabad; price incl. local delivery")}
      </td>
      <td className={ui.className("vendors-2601", "nowrap")} data-native-key="vendors-2601">
        {ui.text("vendors-2602", "15-Jan-2027")}
      </td>
      <td data-native-key="vendors-2603">
        <span className={ui.className("vendors-2604", "pill active")} data-native-key="vendors-2604">
          {ui.text("vendors-2605", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-2606", "nowrap")} data-native-key="vendors-2606">
        {ui.text("vendors-2607", "Sep-2026 · ₹3,400.00")}
      </td>
      <td className={ui.className("vendors-2608", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-2608">
        {ui.text("vendors-2609", "36XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-2610">
        <span
          className={ui.className("vendors-2611", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-2611"
          onClick={(event) => ui.activate("vendors-2611", event)}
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
            data-native-key="vendors-2612"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2613"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2614"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2615"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderSelHidden(ui) {
  return (
    <tr
      className={ui.className("vendors-2641", "sub sel hidden")}
      data-g={"g2"}
      data-native-key="vendors-2641"
      onClick={(event) => ui.activate("vendors-2641", event)}
    >
      <td data-native-key="vendors-2642">
        <span className={ui.className("vendors-2643", "muted")} data-native-key="vendors-2643">
          {ui.text("vendors-2644", "↳ vendor 1")}
        </span>
        <span className={ui.className("vendors-2645", "sub")} data-native-key="vendors-2645">
          {ui.text("vendors-2646", "Valves · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-2647">{ui.text("vendors-2648", "Valves")}</td>
      <td data-native-key="vendors-2649">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2650", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2650"
          onClick={(event) => ui.activate("vendors-2650", event)}
        >
          {ui.text("vendors-2651", "Valves & instrumentation stockist (Secunderabad)")}
        </a>
        <span className={ui.className("vendors-2652", "sub")} data-native-key="vendors-2652">
          {ui.text("vendors-2653", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2654">{ui.text("vendors-2655", "Secunderabad")}</td>
      <td data-native-key="vendors-2656">
        {ui.text("vendors-2657", "Partner ")}
        <a
          className={ui.className("vendors-2658", "ico")}
          href={"tel:+919000031862"}
          title={"Call +91 90000 31862"}
          data-native-key="vendors-2658"
          onClick={(event) => ui.activate("vendors-2658", event)}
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
            data-native-key="vendors-2659"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-2660"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-2661", "ico wa")}
          href={"https://wa.me/919000031862"}
          title={"WhatsApp +91 90000 31862"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-2661"
          onClick={(event) => ui.activate("vendors-2661", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-2662">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-2663"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-2664", "sub mono")} data-native-key="vendors-2664">
          {ui.text("vendors-2665", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-2666", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-2666"
      >
        {ui.text("vendors-2667", "stock@…")}
      </td>
      <td className={ui.className("vendors-2668", "nowrap")} data-native-key="vendors-2668">
        {ui.text("vendors-2669", "3 days")}
      </td>
      <td data-native-key="vendors-2670">{ui.text("vendors-2671", "Against PI")}</td>
      <td className={ui.className("vendors-2672", "r mono l1cell")} data-native-key="vendors-2672">
        <b style={{ color: "var(--primary)" }} data-native-key="vendors-2673">
          {ui.text("vendors-2674", "₹5,100.00")}
        </b>
        {ui.text("vendors-2675", " ")}
        <span
          className={ui.className("vendors-2676", "pill active")}
          style={{ fontSize: "9.5px" }}
          data-native-key="vendors-2676"
        >
          {ui.text("vendors-2677", "L1")}
        </span>
      </td>
      <td data-native-key="vendors-2678">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Q-2026-131.pdf"}
          data-native-key="vendors-2679"
          onClick={(event) => ui.activate("vendors-2679", event)}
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
            data-native-key="vendors-2680"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2681"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2682"></path>
          </svg>
          {ui.text("vendors-2683", " Q-2026-131.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-2684">
        {ui.text("vendors-2685", "Alternate make; API 607 cert attached")}
      </td>
      <td className={ui.className("vendors-2686", "nowrap")} data-native-key="vendors-2686">
        {ui.text("vendors-2687", "31-Dec-2026")}
      </td>
      <td data-native-key="vendors-2688">
        <span className={ui.className("vendors-2689", "pill active")} data-native-key="vendors-2689">
          {ui.text("vendors-2690", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-2691", "nowrap")} data-native-key="vendors-2691">
        {ui.text("vendors-2692", "—")}
      </td>
      <td className={ui.className("vendors-2693", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-2693">
        {ui.text("vendors-2694", "36XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-2695">
        <span
          className={ui.className("vendors-2696", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-2696"
          onClick={(event) => ui.activate("vendors-2696", event)}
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
            data-native-key="vendors-2697"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2698"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2699"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2700"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderHidden(ui) {
  return (
    <tr
      className={ui.className("vendors-2701", "sub hidden")}
      data-g={"g2"}
      data-native-key="vendors-2701"
      onClick={(event) => ui.activate("vendors-2701", event)}
    >
      <td data-native-key="vendors-2702">
        <span className={ui.className("vendors-2703", "muted")} data-native-key="vendors-2703">
          {ui.text("vendors-2704", "↳ vendor 2")}
        </span>
        <span className={ui.className("vendors-2705", "sub")} data-native-key="vendors-2705">
          {ui.text("vendors-2706", "Valves · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-2707">{ui.text("vendors-2708", "Valves")}</td>
      <td data-native-key="vendors-2709">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2710", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2710"
          onClick={(event) => ui.activate("vendors-2710", event)}
        >
          {ui.text("vendors-2711", "Pipeline & fittings dealer (Hyderabad)")}
        </a>
        <span className={ui.className("vendors-2712", "sub")} data-native-key="vendors-2712">
          {ui.text("vendors-2713", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2714">{ui.text("vendors-2715", "Cherlapally")}</td>
      <td data-native-key="vendors-2716">
        {ui.text("vendors-2717", "Owner ")}
        <a
          className={ui.className("vendors-2718", "ico")}
          href={"tel:+919000031486"}
          title={"Call +91 90000 31486"}
          data-native-key="vendors-2718"
          onClick={(event) => ui.activate("vendors-2718", event)}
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
            data-native-key="vendors-2719"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-2720"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-2721", "ico wa")}
          href={"https://wa.me/919000031486"}
          title={"WhatsApp +91 90000 31486"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-2721"
          onClick={(event) => ui.activate("vendors-2721", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-2722">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-2723"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-2724", "sub mono")} data-native-key="vendors-2724">
          {ui.text("vendors-2725", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-2726", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-2726"
      >
        {ui.text("vendors-2727", "—")}
      </td>
      <td className={ui.className("vendors-2728", "nowrap")} data-native-key="vendors-2728">
        {ui.text("vendors-2729", "ex-stock")}
      </td>
      <td data-native-key="vendors-2730">{ui.text("vendors-2731", "15 days")}</td>
      <td className={ui.className("vendors-2732", "r mono ")} data-native-key="vendors-2732">
        {ui.text("vendors-2733", "₹5,200.00")}
        <span className={ui.className("vendors-2734", "sub due-over")} data-native-key="vendors-2734">
          {ui.text("vendors-2735", "+₹100.00 · +2.0 %")}
        </span>
      </td>
      <td data-native-key="vendors-2736">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Q-2026-127.pdf"}
          data-native-key="vendors-2737"
          onClick={(event) => ui.activate("vendors-2737", event)}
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
            data-native-key="vendors-2738"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2739"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2740"></path>
          </svg>
          {ui.text("vendors-2741", " Q-2026-127.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-2742">
        {ui.text("vendors-2743", "ASA300 fire-safe, SS trim")}
      </td>
      <td className={ui.className("vendors-2744", "nowrap")} data-native-key="vendors-2744">
        {ui.text("vendors-2745", "15-Jan-2027")}
      </td>
      <td data-native-key="vendors-2746">
        <span className={ui.className("vendors-2747", "pill active")} data-native-key="vendors-2747">
          {ui.text("vendors-2748", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-2749", "nowrap")} data-native-key="vendors-2749">
        {ui.text("vendors-2750", "Sep-2026 · ₹5,200.00")}
      </td>
      <td className={ui.className("vendors-2751", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-2751">
        {ui.text("vendors-2752", "36XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-2753">
        <span
          className={ui.className("vendors-2754", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-2754"
          onClick={(event) => ui.activate("vendors-2754", event)}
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
            data-native-key="vendors-2755"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2756"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2757"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2758"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderTrBlock(ui) {
  return (
    <tr
      className={ui.className("vendors-2759", " ")}
      data-native-key="vendors-2759"
      onClick={(event) => ui.activate("vendors-2759", event)}
    >
      <td data-native-key="vendors-2760">
        <b data-native-key="vendors-2761">
          {ui.text("vendors-2762", "LOT Cylinder Manifold for 2 Nos of 425/450 Kg Cylinders with 25MM outlet")}
        </b>
        <span className={ui.className("vendors-2763", "sub")} data-native-key="vendors-2763">
          {ui.text("vendors-2764", "Manifolds & LOT · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-2765">{ui.text("vendors-2766", "Manifolds & LOT")}</td>
      <td data-native-key="vendors-2767">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2768", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2768"
          onClick={(event) => ui.activate("vendors-2768", event)}
        >
          {ui.text("vendors-2769", "Manifold fabricator (Hyderabad)")}
        </a>
        <span className={ui.className("vendors-2770", "sub")} data-native-key="vendors-2770">
          {ui.text("vendors-2771", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2772">{ui.text("vendors-2773", "Jeedimetla")}</td>
      <td data-native-key="vendors-2774">
        {ui.text("vendors-2775", "Partner ")}
        <a
          className={ui.className("vendors-2776", "ico")}
          href={"tel:+919000031224"}
          title={"Call +91 90000 31224"}
          data-native-key="vendors-2776"
          onClick={(event) => ui.activate("vendors-2776", event)}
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
            data-native-key="vendors-2777"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-2778"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-2779", "ico wa")}
          href={"https://wa.me/919000031224"}
          title={"WhatsApp +91 90000 31224"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-2779"
          onClick={(event) => ui.activate("vendors-2779", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-2780">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-2781"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-2782", "sub mono")} data-native-key="vendors-2782">
          {ui.text("vendors-2783", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-2784", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-2784"
      >
        {ui.text("vendors-2785", "—")}
      </td>
      <td className={ui.className("vendors-2786", "nowrap")} data-native-key="vendors-2786">
        {ui.text("vendors-2787", "2 wks")}
      </td>
      <td data-native-key="vendors-2788">{ui.text("vendors-2789", "15 days")}</td>
      <td className={ui.className("vendors-2790", "r mono ")} data-native-key="vendors-2790">
        {ui.text("vendors-2791", "₹28,746.00")}
      </td>
      <td data-native-key="vendors-2792">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Q-2026-102.pdf"}
          data-native-key="vendors-2793"
          onClick={(event) => ui.activate("vendors-2793", event)}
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
            data-native-key="vendors-2794"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2795"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2796"></path>
          </svg>
          {ui.text("vendors-2797", " Q-2026-102.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-2798">
        {ui.text("vendors-2799", "SCH80 seamless, hydro-tested; 2 × 425 kg")}
      </td>
      <td className={ui.className("vendors-2800", "nowrap")} data-native-key="vendors-2800">
        {ui.text("vendors-2801", "31-Dec-2026")}
      </td>
      <td data-native-key="vendors-2802">
        <span className={ui.className("vendors-2803", "pill active")} data-native-key="vendors-2803">
          {ui.text("vendors-2804", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-2805", "nowrap")} data-native-key="vendors-2805">
        {ui.text("vendors-2806", "01-Sep-2026")}
      </td>
      <td className={ui.className("vendors-2807", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-2807">
        {ui.text("vendors-2808", "36XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-2809">
        <span
          className={ui.className("vendors-2810", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-2810"
          onClick={(event) => ui.activate("vendors-2810", event)}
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
            data-native-key="vendors-2811"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2812"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2813"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2814"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderTrBlock2(ui) {
  return (
    <tr
      className={ui.className("vendors-2815", " ")}
      data-native-key="vendors-2815"
      onClick={(event) => ui.activate("vendors-2815", event)}
    >
      <td data-native-key="vendors-2816">
        <b data-native-key="vendors-2817">
          {ui.text("vendors-2818", "VapoRight WBC Hot Water Bath Type LPG Vaporiser 150 Kg/hr")}
        </b>
        <span className={ui.className("vendors-2819", "sub")} data-native-key="vendors-2819">
          {ui.text("vendors-2820", "Vaporisers · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-2821">{ui.text("vendors-2822", "Vaporisers")}</td>
      <td data-native-key="vendors-2823">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2824", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2824"
          onClick={(event) => ui.activate("vendors-2824", event)}
        >
          {ui.text("vendors-2825", "Vaporiser OEM (forced draft)")}
        </a>
        <span className={ui.className("vendors-2826", "sub")} data-native-key="vendors-2826">
          {ui.text("vendors-2827", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2828">{ui.text("vendors-2829", "Ahmedabad")}</td>
      <td data-native-key="vendors-2830">
        {ui.text("vendors-2831", "Proprietor ")}
        <a
          className={ui.className("vendors-2832", "ico")}
          href={"tel:+919000031122"}
          title={"Call +91 90000 31122"}
          data-native-key="vendors-2832"
          onClick={(event) => ui.activate("vendors-2832", event)}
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
            data-native-key="vendors-2833"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-2834"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-2835", "ico wa")}
          href={"https://wa.me/919000031122"}
          title={"WhatsApp +91 90000 31122"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-2835"
          onClick={(event) => ui.activate("vendors-2835", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-2836">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-2837"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-2838", "sub mono")} data-native-key="vendors-2838">
          {ui.text("vendors-2839", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-2840", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-2840"
      >
        {ui.text("vendors-2841", "info@…")}
      </td>
      <td className={ui.className("vendors-2842", "nowrap")} data-native-key="vendors-2842">
        {ui.text("vendors-2843", "4 wks")}
      </td>
      <td data-native-key="vendors-2844">{ui.text("vendors-2845", "30 days")}</td>
      <td className={ui.className("vendors-2846", "r mono ")} data-native-key="vendors-2846">
        {ui.text("vendors-2847", "₹1,84,290.00")}
      </td>
      <td data-native-key="vendors-2848">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Q-2026-096.pdf"}
          data-native-key="vendors-2849"
          onClick={(event) => ui.activate("vendors-2849", event)}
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
            data-native-key="vendors-2850"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2851"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2852"></path>
          </svg>
          {ui.text("vendors-2853", " Q-2026-096.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-2854">
        {ui.text("vendors-2855", "150 kg/hr; includes solenoid shut-off")}
      </td>
      <td className={ui.className("vendors-2856", "nowrap")} data-native-key="vendors-2856">
        {ui.text("vendors-2857", "31-Jan-2027")}
      </td>
      <td data-native-key="vendors-2858">
        <span className={ui.className("vendors-2859", "pill active")} data-native-key="vendors-2859">
          {ui.text("vendors-2860", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-2861", "nowrap")} data-native-key="vendors-2861">
        {ui.text("vendors-2862", "20-Jul-2026")}
      </td>
      <td className={ui.className("vendors-2863", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-2863">
        {ui.text("vendors-2864", "24XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-2865">
        <span
          className={ui.className("vendors-2866", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-2866"
          onClick={(event) => ui.activate("vendors-2866", event)}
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
            data-native-key="vendors-2867"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2868"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2869"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2870"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderTrBlock3(ui) {
  return (
    <tr
      className={ui.className("vendors-2871", " ")}
      data-native-key="vendors-2871"
      onClick={(event) => ui.activate("vendors-2871", event)}
    >
      <td data-native-key="vendors-2872">
        <b data-native-key="vendors-2873">{ui.text("vendors-2874", "TBR FGR 16 A.C.250 burner, 500–10,000 kW")}</b>
        <span className={ui.className("vendors-2875", "sub")} data-native-key="vendors-2875">
          {ui.text("vendors-2876", "Burners · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-2877">{ui.text("vendors-2878", "Burners")}</td>
      <td data-native-key="vendors-2879">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2880", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2880"
          onClick={(event) => ui.activate("vendors-2880", event)}
        >
          {ui.text("vendors-2881", "Burner OEM – TBR")}
        </a>
        <span className={ui.className("vendors-2882", "sub")} data-native-key="vendors-2882">
          {ui.text("vendors-2883", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2884">{ui.text("vendors-2885", "Pune")}</td>
      <td data-native-key="vendors-2886">
        {ui.text("vendors-2887", "Sales engineer ")}
        <a
          className={ui.className("vendors-2888", "ico")}
          href={"tel:+919000030658"}
          title={"Call +91 90000 30658"}
          data-native-key="vendors-2888"
          onClick={(event) => ui.activate("vendors-2888", event)}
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
            data-native-key="vendors-2889"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-2890"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-2891", "ico wa")}
          href={"https://wa.me/919000030658"}
          title={"WhatsApp +91 90000 30658"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-2891"
          onClick={(event) => ui.activate("vendors-2891", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-2892">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-2893"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-2894", "sub mono")} data-native-key="vendors-2894">
          {ui.text("vendors-2895", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-2896", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-2896"
      >
        {ui.text("vendors-2897", "sales@…")}
      </td>
      <td className={ui.className("vendors-2898", "nowrap")} data-native-key="vendors-2898">
        {ui.text("vendors-2899", "6–8 wks")}
      </td>
      <td data-native-key="vendors-2900">{ui.text("vendors-2901", "50 % adv · 50 % on dispatch")}</td>
      <td className={ui.className("vendors-2902", "r mono ")} data-native-key="vendors-2902">
        <span className={ui.className("vendors-2903", "muted")} data-native-key="vendors-2903">
          {ui.text("vendors-2904", "on request")}
        </span>
      </td>
      <td data-native-key="vendors-2905">
        <span className={ui.className("vendors-2906", "muted")} data-native-key="vendors-2906">
          {ui.text("vendors-2907", "—")}
        </span>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-2908">
        {ui.text("vendors-2909", "Price on request per burner sizing")}
      </td>
      <td className={ui.className("vendors-2910", "nowrap")} data-native-key="vendors-2910">
        {ui.text("vendors-2911", "—")}
      </td>
      <td data-native-key="vendors-2912">
        <span className={ui.className("vendors-2913", "pill active")} data-native-key="vendors-2913">
          {ui.text("vendors-2914", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-2915", "nowrap")} data-native-key="vendors-2915">
        {ui.text("vendors-2916", "12-Aug-2026")}
      </td>
      <td className={ui.className("vendors-2917", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-2917">
        {ui.text("vendors-2918", "27XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-2919">
        <span
          className={ui.className("vendors-2920", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-2920"
          onClick={(event) => ui.activate("vendors-2920", event)}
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
            data-native-key="vendors-2921"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2922"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2923"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2924"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderTrBlock4(ui) {
  return (
    <tr
      className={ui.className("vendors-2925", " ")}
      data-native-key="vendors-2925"
      onClick={(event) => ui.activate("vendors-2925", event)}
    >
      <td data-native-key="vendors-2926">
        <b data-native-key="vendors-2927">
          {ui.text("vendors-2928", "Detect Right Fixed Type Gas Detector for LPG /NG (Catalytic sensing)")}
        </b>
        <span className={ui.className("vendors-2929", "sub")} data-native-key="vendors-2929">
          {ui.text("vendors-2930", "Detection & safety · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-2931">{ui.text("vendors-2932", "Detection & safety")}</td>
      <td data-native-key="vendors-2933">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2934", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2934"
          onClick={(event) => ui.activate("vendors-2934", event)}
        >
          {ui.text("vendors-2935", "Gas detection – Detect Right")}
        </a>
        <span className={ui.className("vendors-2936", "sub")} data-native-key="vendors-2936">
          {ui.text("vendors-2937", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2938">{ui.text("vendors-2939", "Bengaluru")}</td>
      <td data-native-key="vendors-2940">
        {ui.text("vendors-2941", "Dealer ")}
        <a
          className={ui.className("vendors-2942", "ico")}
          href={"tel:+919000031107"}
          title={"Call +91 90000 31107"}
          data-native-key="vendors-2942"
          onClick={(event) => ui.activate("vendors-2942", event)}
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
            data-native-key="vendors-2943"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-2944"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-2945", "ico wa")}
          href={"https://wa.me/919000031107"}
          title={"WhatsApp +91 90000 31107"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-2945"
          onClick={(event) => ui.activate("vendors-2945", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-2946">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-2947"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-2948", "sub mono")} data-native-key="vendors-2948">
          {ui.text("vendors-2949", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-2950", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-2950"
      >
        {ui.text("vendors-2951", "orders@…")}
      </td>
      <td className={ui.className("vendors-2952", "nowrap")} data-native-key="vendors-2952">
        {ui.text("vendors-2953", "3 wks")}
      </td>
      <td data-native-key="vendors-2954">{ui.text("vendors-2955", "Against PI")}</td>
      <td className={ui.className("vendors-2956", "r mono ")} data-native-key="vendors-2956">
        {ui.text("vendors-2957", "₹16,675.00")}
      </td>
      <td data-native-key="vendors-2958">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Q-2026-110.pdf"}
          data-native-key="vendors-2959"
          onClick={(event) => ui.activate("vendors-2959", event)}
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
            data-native-key="vendors-2960"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-2961"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-2962"></path>
          </svg>
          {ui.text("vendors-2963", " Q-2026-110.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-2964">
        {ui.text("vendors-2965", "Catalytic LPG/NG, PESO flameproof")}
      </td>
      <td className={ui.className("vendors-2966", "nowrap")} data-native-key="vendors-2966">
        {ui.text("vendors-2967", "31-Jan-2027")}
      </td>
      <td data-native-key="vendors-2968">
        <span className={ui.className("vendors-2969", "pill active")} data-native-key="vendors-2969">
          {ui.text("vendors-2970", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-2971", "nowrap")} data-native-key="vendors-2971">
        {ui.text("vendors-2972", "28-Aug-2026")}
      </td>
      <td className={ui.className("vendors-2973", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-2973">
        {ui.text("vendors-2974", "29XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-2975">
        <span
          className={ui.className("vendors-2976", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-2976"
          onClick={(event) => ui.activate("vendors-2976", event)}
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
            data-native-key="vendors-2977"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2978"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2979"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-2980"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderTrBlock5(ui) {
  return (
    <tr
      className={ui.className("vendors-2981", " ")}
      data-native-key="vendors-2981"
      onClick={(event) => ui.activate("vendors-2981", event)}
    >
      <td data-native-key="vendors-2982">
        <b data-native-key="vendors-2983">{ui.text("vendors-2984", "150 sqm LPG shed, plinth, bund (civil)")}</b>
        <span className={ui.className("vendors-2985", "sub")} data-native-key="vendors-2985">
          {ui.text("vendors-2986", "Civil & fabrication · per job")}
        </span>
      </td>
      <td data-native-key="vendors-2987">{ui.text("vendors-2988", "Civil & fabrication")}</td>
      <td data-native-key="vendors-2989">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-2990", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-2990"
          onClick={(event) => ui.activate("vendors-2990", event)}
        >
          {ui.text("vendors-2991", "Civil & shed contractor")}
        </a>
        <span className={ui.className("vendors-2992", "sub")} data-native-key="vendors-2992">
          {ui.text("vendors-2993", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-2994">{ui.text("vendors-2995", "L B Nagar")}</td>
      <td data-native-key="vendors-2996">
        {ui.text("vendors-2997", "Owner ")}
        <a
          className={ui.className("vendors-2998", "ico")}
          href={"tel:+919000030918"}
          title={"Call +91 90000 30918"}
          data-native-key="vendors-2998"
          onClick={(event) => ui.activate("vendors-2998", event)}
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
            data-native-key="vendors-2999"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-3000"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-3001", "ico wa")}
          href={"https://wa.me/919000030918"}
          title={"WhatsApp +91 90000 30918"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-3001"
          onClick={(event) => ui.activate("vendors-3001", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-3002">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-3003"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-3004", "sub mono")} data-native-key="vendors-3004">
          {ui.text("vendors-3005", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-3006", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-3006"
      >
        {ui.text("vendors-3007", "—")}
      </td>
      <td className={ui.className("vendors-3008", "nowrap")} data-native-key="vendors-3008">
        {ui.text("vendors-3009", "site")}
      </td>
      <td data-native-key="vendors-3010">{ui.text("vendors-3011", "RA bills")}</td>
      <td className={ui.className("vendors-3012", "r mono ")} data-native-key="vendors-3012">
        <span className={ui.className("vendors-3013", "muted")} data-native-key="vendors-3013">
          {ui.text("vendors-3014", "on request")}
        </span>
      </td>
      <td data-native-key="vendors-3015">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Estimate.pdf"}
          data-native-key="vendors-3016"
          onClick={(event) => ui.activate("vendors-3016", event)}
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
            data-native-key="vendors-3017"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-3018"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-3019"></path>
          </svg>
          {ui.text("vendors-3020", " Estimate.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-3021">
        {ui.text("vendors-3022", "Rate per sqm; RA bills")}
      </td>
      <td className={ui.className("vendors-3023", "nowrap")} data-native-key="vendors-3023">
        {ui.text("vendors-3024", "—")}
      </td>
      <td data-native-key="vendors-3025">
        <span className={ui.className("vendors-3026", "pill active")} data-native-key="vendors-3026">
          {ui.text("vendors-3027", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-3028", "nowrap")} data-native-key="vendors-3028">
        {ui.text("vendors-3029", "10-Sep-2026")}
      </td>
      <td className={ui.className("vendors-3030", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-3030">
        {ui.text("vendors-3031", "36XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-3032">
        <span
          className={ui.className("vendors-3033", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-3033"
          onClick={(event) => ui.activate("vendors-3033", event)}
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
            data-native-key="vendors-3034"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3035"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3036"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3037"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderTrBlock6(ui) {
  return (
    <tr
      className={ui.className("vendors-3038", " ")}
      data-native-key="vendors-3038"
      onClick={(event) => ui.activate("vendors-3038", event)}
    >
      <td data-native-key="vendors-3039">
        <b data-native-key="vendors-3040">{ui.text("vendors-3041", "425 kg cylinder transport, statewide")}</b>
        <span className={ui.className("vendors-3042", "sub")} data-native-key="vendors-3042">
          {ui.text("vendors-3043", "Services & labour · per trip")}
        </span>
      </td>
      <td data-native-key="vendors-3044">{ui.text("vendors-3045", "Services & labour")}</td>
      <td data-native-key="vendors-3046">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-3047", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-3047"
          onClick={(event) => ui.activate("vendors-3047", event)}
        >
          {ui.text("vendors-3048", "Cylinder transporter")}
        </a>
        <span className={ui.className("vendors-3049", "sub")} data-native-key="vendors-3049">
          {ui.text("vendors-3050", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-3051">{ui.text("vendors-3052", "Hyderabad")}</td>
      <td data-native-key="vendors-3053">
        {ui.text("vendors-3054", "Fleet manager ")}
        <a
          className={ui.className("vendors-3055", "ico")}
          href={"tel:+919000030807"}
          title={"Call +91 90000 30807"}
          data-native-key="vendors-3055"
          onClick={(event) => ui.activate("vendors-3055", event)}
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
            data-native-key="vendors-3056"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-3057"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-3058", "ico wa")}
          href={"https://wa.me/919000030807"}
          title={"WhatsApp +91 90000 30807"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-3058"
          onClick={(event) => ui.activate("vendors-3058", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-3059">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-3060"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-3061", "sub mono")} data-native-key="vendors-3061">
          {ui.text("vendors-3062", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-3063", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-3063"
      >
        {ui.text("vendors-3064", "—")}
      </td>
      <td className={ui.className("vendors-3065", "nowrap")} data-native-key="vendors-3065">
        {ui.text("vendors-3066", "—")}
      </td>
      <td data-native-key="vendors-3067">{ui.text("vendors-3068", "—")}</td>
      <td className={ui.className("vendors-3069", "r mono ")} data-native-key="vendors-3069">
        <span className={ui.className("vendors-3070", "muted")} data-native-key="vendors-3070">
          {ui.text("vendors-3071", "on request")}
        </span>
      </td>
      <td data-native-key="vendors-3072">
        <span className={ui.className("vendors-3073", "muted")} data-native-key="vendors-3073">
          {ui.text("vendors-3074", "—")}
        </span>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-3075">
        {ui.text("vendors-3076", "Blacklisted — delivery failures Jul-2026")}
      </td>
      <td className={ui.className("vendors-3077", "nowrap")} data-native-key="vendors-3077">
        {ui.text("vendors-3078", "—")}
      </td>
      <td data-native-key="vendors-3079">
        <span className={ui.className("vendors-3080", "pill black")} data-native-key="vendors-3080">
          {ui.text("vendors-3081", "Blacklisted")}
        </span>
      </td>
      <td className={ui.className("vendors-3082", "nowrap")} data-native-key="vendors-3082">
        {ui.text("vendors-3083", "—")}
      </td>
      <td className={ui.className("vendors-3084", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-3084">
        {ui.text("vendors-3085", "36XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-3086">
        <span
          className={ui.className("vendors-3087", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-3087"
          onClick={(event) => ui.activate("vendors-3087", event)}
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
            data-native-key="vendors-3088"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3089"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3090"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3091"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderV4gone(ui) {
  return (
    <tr
      className={ui.className("vendors-3093", "v4gone")}
      data-v7tid={"Vendor:VEN-0141"}
      data-native-key="vendors-3093"
      onClick={(event) => ui.activate("vendors-3093", event)}
    >
      <td data-native-key="vendors-3094">
        <b data-native-key="vendors-3095">{ui.text("vendors-3096", "Gas regulator 25 mm, 2-stage")}</b>
        <span className={ui.className("vendors-3097", "sub")} data-native-key="vendors-3097">
          {ui.text("vendors-3098", "Regulators & valves · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-3099">{ui.text("vendors-3100", "Regulators & valves")}</td>
      <td data-native-key="vendors-3101">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-3102", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-3102"
          onClick={(event) => ui.activate("vendors-3102", event)}
        >
          {ui.text("vendors-3103", "Shakti Gas Equipments (Pune)")}
        </a>
        <span className={ui.className("vendors-3104", "sub")} data-native-key="vendors-3104">
          {ui.text("vendors-3105", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-3106">{ui.text("vendors-3107", "Pune")}</td>
      <td data-native-key="vendors-3108">
        {ui.text("vendors-3109", "Partner ")}
        <a
          className={ui.className("vendors-3110", "ico")}
          href={"tel:+919000031224"}
          title={"Call +91 90000 31224"}
          data-native-key="vendors-3110"
          onClick={(event) => ui.activate("vendors-3110", event)}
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
            data-native-key="vendors-3111"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-3112"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-3113", "ico wa")}
          href={"https://wa.me/919000031224"}
          title={"WhatsApp +91 90000 31224"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-3113"
          onClick={(event) => ui.activate("vendors-3113", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-3114">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-3115"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-3116", "sub mono")} data-native-key="vendors-3116">
          {ui.text("vendors-3117", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-3118", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-3118"
      >
        {ui.text("vendors-3119", "—")}
      </td>
      <td className={ui.className("vendors-3120", "nowrap")} data-native-key="vendors-3120">
        {ui.text("vendors-3121", "2 wks")}
      </td>
      <td data-native-key="vendors-3122">{ui.text("vendors-3123", "15 days")}</td>
      <td className={ui.className("vendors-3124", "r mono ")} data-native-key="vendors-3124">
        {ui.text("vendors-3125", "₹4,150.00")}
      </td>
      <td data-native-key="vendors-3126">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Q-2026-102.pdf"}
          data-native-key="vendors-3127"
          onClick={(event) => ui.activate("vendors-3127", event)}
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
            data-native-key="vendors-3128"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-3129"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-3130"></path>
          </svg>
          {ui.text("vendors-3131", " Q-2026-096.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-3132">
        {ui.text("vendors-3133", "Vendor stopped supplying Telangana")}
      </td>
      <td className={ui.className("vendors-3134", "nowrap")} data-native-key="vendors-3134">
        {ui.text("vendors-3135", "31-Dec-2026")}
      </td>
      <td data-native-key="vendors-3136">
        <span className={ui.className("vendors-3137", "pill active")} data-native-key="vendors-3137">
          {ui.text("vendors-3138", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-3139", "nowrap")} data-native-key="vendors-3139">
        {ui.text("vendors-3140", "—")}
      </td>
      <td className={ui.className("vendors-3141", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-3141">
        {ui.text("vendors-3142", "36XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-3143">
        <span
          className={ui.className("vendors-3144", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-3144"
          onClick={(event) => ui.activate("vendors-3144", event)}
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
            data-native-key="vendors-3145"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3146"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3147"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3148"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

export function renderV4gone2(ui) {
  return (
    <tr
      className={ui.className("vendors-3149", "v4gone")}
      data-v7tid={"Quote:Q-2026-109"}
      data-native-key="vendors-3149"
      onClick={(event) => ui.activate("vendors-3149", event)}
    >
      <td data-native-key="vendors-3150">
        <b data-native-key="vendors-3151">{ui.text("vendors-3152", "Gas filter Madas FM060000-D20 (DN20, 6 bar)")}</b>
        <span className={ui.className("vendors-3153", "sub")} data-native-key="vendors-3153">
          {ui.text("vendors-3154", "Filters & strainers · per No.")}
        </span>
      </td>
      <td data-native-key="vendors-3155">{ui.text("vendors-3156", "Filters & strainers")}</td>
      <td data-native-key="vendors-3157">
        <a
          href={"#vendor-page"}
          className={ui.className("vendors-3158", "co")}
          style={{ textDecoration: "none" }}
          data-v4tab={"vendor-page"}
          title={"Opens web tab 6 · Vendor page"}
          data-native-key="vendors-3158"
          onClick={(event) => ui.activate("vendors-3158", event)}
        >
          {ui.text("vendors-3159", "Pipeline & fittings dealer (Hyderabad)")}
        </a>
        <span className={ui.className("vendors-3160", "sub")} data-native-key="vendors-3160">
          {ui.text("vendors-3161", "ⓘ vendor page")}
        </span>
      </td>
      <td data-native-key="vendors-3162">{ui.text("vendors-3163", "Cherlapally")}</td>
      <td data-native-key="vendors-3164">
        {ui.text("vendors-3165", "Partner ")}
        <a
          className={ui.className("vendors-3166", "ico")}
          href={"tel:+919000031224"}
          title={"Call +91 90000 31224"}
          data-native-key="vendors-3166"
          onClick={(event) => ui.activate("vendors-3166", event)}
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
            data-native-key="vendors-3167"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendors-3168"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendors-3169", "ico wa")}
          href={"https://wa.me/919000031224"}
          title={"WhatsApp +91 90000 31224"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendors-3169"
          onClick={(event) => ui.activate("vendors-3169", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendors-3170">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendors-3171"
            ></path>
          </svg>
        </a>
        <span className={ui.className("vendors-3172", "sub mono")} data-native-key="vendors-3172">
          {ui.text("vendors-3173", "+91 98XXX XXXXX")}
        </span>
      </td>
      <td
        className={ui.className("vendors-3174", "mono")}
        style={{ fontSize: "11.5px" }}
        data-native-key="vendors-3174"
      >
        {ui.text("vendors-3175", "—")}
      </td>
      <td className={ui.className("vendors-3176", "nowrap")} data-native-key="vendors-3176">
        {ui.text("vendors-3177", "2 wks")}
      </td>
      <td data-native-key="vendors-3178">{ui.text("vendors-3179", "15 days")}</td>
      <td className={ui.className("vendors-3180", "r mono ")} data-native-key="vendors-3180">
        {ui.text("vendors-3181", "₹3,520.00")}
      </td>
      <td data-native-key="vendors-3182">
        <a
          href={"#"}
          data-v4doc={"1"}
          title={"Open Q-2026-102.pdf"}
          data-native-key="vendors-3183"
          onClick={(event) => ui.activate("vendors-3183", event)}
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
            data-native-key="vendors-3184"
          >
            <path d={"M6 2h8l6 6v14H6z"} data-native-key="vendors-3185"></path>
            <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="vendors-3186"></path>
          </svg>
          {ui.text("vendors-3187", " Q-2026-109.pdf")}
        </a>
      </td>
      <td style={{ minWidth: "170px", fontSize: "11.5px" }} data-native-key="vendors-3188">
        {ui.text("vendors-3189", "Old price — superseded")}
      </td>
      <td className={ui.className("vendors-3190", "nowrap")} data-native-key="vendors-3190">
        {ui.text("vendors-3191", "31-Dec-2026")}
      </td>
      <td data-native-key="vendors-3192">
        <span className={ui.className("vendors-3193", "pill active")} data-native-key="vendors-3193">
          {ui.text("vendors-3194", "Active")}
        </span>
      </td>
      <td className={ui.className("vendors-3195", "nowrap")} data-native-key="vendors-3195">
        {ui.text("vendors-3196", "—")}
      </td>
      <td className={ui.className("vendors-3197", "mono")} style={{ fontSize: "11px" }} data-native-key="vendors-3197">
        {ui.text("vendors-3198", "36XXXXX…")}
      </td>
      <td style={{ position: "relative" }} data-native-key="vendors-3199">
        <span
          className={ui.className("vendors-3200", "ico v4menu-b")}
          role={"button"}
          tabIndex={"0"}
          aria-haspopup={"menu"}
          title={"More actions"}
          data-native-key="vendors-3200"
          onClick={(event) => ui.activate("vendors-3200", event)}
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
            data-native-key="vendors-3201"
          >
            <circle cx={"5"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3202"></circle>
            <circle cx={"12"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3203"></circle>
            <circle cx={"19"} cy={"12"} r={"1.6"} fill={"currentColor"} data-native-key="vendors-3204"></circle>
          </svg>
        </span>
      </td>
    </tr>
  )
}

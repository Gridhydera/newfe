// Table bodies and other blocks that ui.rows() / ui.boardColumn() read element by element.
// They are plain render functions (not components) so those helpers still see the real <tr>/<div> elements.

export function renderTrBlock(ui) {
  return (
    <tr data-native-key="vendor-page-380" onClick={(event) => ui.activate("vendor-page-380", event)}>
      <td data-native-key="vendor-page-381">
        <b data-native-key="vendor-page-382">{ui.text("vendor-page-383", "Sales engineer")}</b>
      </td>
      <td data-native-key="vendor-page-384">{ui.text("vendor-page-385", "Sales / quotations")}</td>
      <td className={ui.className("vendor-page-386", "mono")} data-native-key="vendor-page-386">
        {ui.text("vendor-page-387", "+91 98XXX XXXXX")}
      </td>
      <td data-native-key="vendor-page-388">{ui.text("vendor-page-389", "sales@…")}</td>
      <td data-native-key="vendor-page-390">{ui.text("vendor-page-391", "Quotes, technical selection")}</td>
      <td data-native-key="vendor-page-392">
        <a
          className={ui.className("vendor-page-393", "ico")}
          href={"tel:+919000030031"}
          title={"Call +91 90000 30031"}
          data-native-key="vendor-page-393"
          onClick={(event) => ui.activate("vendor-page-393", event)}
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
            data-native-key="vendor-page-394"
          >
            <path
              d={
                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
              }
              data-native-key="vendor-page-395"
            ></path>
          </svg>
        </a>
        <a
          className={ui.className("vendor-page-396", "ico wa")}
          href={"https://wa.me/919000030031"}
          title={"WhatsApp +91 90000 30031"}
          target={"_blank"}
          rel={"noopener"}
          data-native-key="vendor-page-396"
          onClick={(event) => ui.activate("vendor-page-396", event)}
        >
          <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="vendor-page-397">
            <path
              d={
                "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
              }
              data-native-key="vendor-page-398"
            ></path>
          </svg>
        </a>
      </td>
    </tr>
  )
}

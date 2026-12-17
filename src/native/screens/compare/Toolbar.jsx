export default function Toolbar({ ui }) {
  return (
    <div className={ui.className("compare-322", "toolbar")} style={{ marginTop: "8px" }} data-native-key="compare-322">
      <button
        className={ui.className("compare-323", "btn sm ")}
        style={{ flex: "1", justifyContent: "center" }}
        type={"button"}
        data-native-key="compare-323"
        onClick={(event) => ui.activate("compare-323", event)}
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
          data-native-key="compare-324"
        >
          <path d={"M6 2h8l6 6v14H6z"} data-native-key="compare-325"></path>
          <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="compare-326"></path>
        </svg>
        {ui.text("compare-327", " Raise PO")}
      </button>
      <a
        className={ui.className("compare-328", "btn sm")}
        href={"tel:+919000030038"}
        title={"Call Valves & instrumentation stockist (Secunderabad) · +91 90000 30038"}
        aria-label={"Call Valves & instrumentation stockist (Secunderabad)"}
        data-native-key="compare-328"
        onClick={(event) => ui.activate("compare-328", event)}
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
          data-native-key="compare-329"
        >
          <path
            d={
              "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z"
            }
            data-native-key="compare-330"
          ></path>
        </svg>
      </a>
      <a
        className={ui.className("compare-331", "btn sm")}
        href={
          "https://wa.me/919000030038?text=Hello%2C%20this%20is%20Sneha%20Verma%20from%20Clear%20Energy%20about%20your%20quote%20for%20Gas%20filter%20Madas%20FM060000-D20%20(DN20%2C%206%20bar)."
        }
        style={{ color: "#1E8E3E" }}
        title={"WhatsApp Valves & instrumentation stockist (Secunderabad) · +91 90000 30038"}
        target={"_blank"}
        rel={"noopener"}
        aria-label={"WhatsApp Valves & instrumentation stockist (Secunderabad)"}
        data-native-key="compare-331"
        onClick={(event) => ui.activate("compare-331", event)}
      >
        <svg width={"13"} height={"13"} viewBox={"0 0 24 24"} fill={"currentColor"} data-native-key="compare-332">
          <path
            d={
              "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"
            }
            data-native-key="compare-333"
          ></path>
        </svg>
      </a>
    </div>
  )
}

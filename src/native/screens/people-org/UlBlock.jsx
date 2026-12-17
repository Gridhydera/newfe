import LiBlock from "./LiBlock"

export default function UlBlock({ ui }) {
  return (
    <ul data-native-key="people-org-250">
      {ui.rows(
        "people-org-250",
        <>
          <LiBlock ui={ui} />
          <li data-native-key="people-org-375">
            <a
              href={"#"}
              className={ui.className("people-org-376", "v4on")}
              data-ppp={"Naveen Kumar S"}
              data-native-key="people-org-376"
              onClick={(event) => ui.activate("people-org-376", event)}
            >
              <span
                className={ui.className("people-org-377", "avt")}
                title={"Naveen Kumar S"}
                style={{ background: "#6B5BD6", width: "30px", height: "30px", fontSize: "11px" }}
                data-native-key="people-org-377"
              >
                {ui.text("people-org-378", "NK")}
              </span>
              <span data-native-key="people-org-379">
                <b data-native-key="people-org-380">{ui.text("people-org-381", "Naveen Kumar S")}</b>
                <small data-native-key="people-org-382">{ui.text("people-org-383", "Head of Operations")}</small>
                <span className={ui.className("people-org-384", "v4att b")} data-native-key="people-org-384">
                  {ui.text("people-org-385", "On leave")}
                </span>
              </span>
            </a>
          </li>
        </>
      )}
    </ul>
  )
}

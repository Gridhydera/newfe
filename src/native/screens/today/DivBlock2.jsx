import V4card2 from "./V4card2"
import V4card3 from "./V4card3"

export default function DivBlock2({ ui }) {
  return (
    <div data-native-key="today-601">
      <V4card2 ui={ui} />
      <V4card3 ui={ui} />
      <section className={ui.className("today-778", "v4card")} id={"td-ann"} data-native-key="today-778">
        <div className={ui.className("today-779", "v4ch")} data-native-key="today-779">
          <h3 data-native-key="today-780" onClick={(event) => ui.fold("today-780", event)}>
            {ui.text("today-781", "Announcements")}
          </h3>
          <a
            href={"#"}
            className={ui.className("today-782", "v4l")}
            data-tdopen={"announcements"}
            data-native-key="today-782"
            onClick={(event) => ui.activate("today-782", event)}
          >
            {ui.text("today-783", "All →")}
          </a>
        </div>
        <div className={ui.className("today-784", "note")} data-native-key="today-784">
          {ui.text("today-785", "No announcements.")}
        </div>
      </section>
    </div>
  )
}

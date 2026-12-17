import {
  renderTrBlock,
  renderTrBlock2,
  renderTrBlock3,
  renderTrBlock4,
  renderTrBlock5,
  renderTrBlock6,
  renderTrBlock7,
  renderTrBlock8,
  renderTrBlock9,
  renderTrBlock10,
  renderTrBlock11,
  renderTrBlock12,
  renderTrBlock13,
  renderTrBlock14,
  renderTrBlock15,
  renderTrBlock16,
  renderTrBlock17,
  renderTrBlock18,
  renderTrBlock19,
  renderTrBlock20,
  renderTrBlock21,
  renderTrBlock22,
  renderTrBlock23,
  renderTrBlock24,
  renderTrBlock25,
  renderTrBlock26,
  renderTrBlock27,
  renderTrBlock28,
  renderTrBlock29,
} from "./blocks"

export default function LdBody({ ui }) {
  return (
    <tbody id={"ldBody"} data-native-key="leads-621">
      {ui.rows(
        "leads-621",
        <>
          {ui.visible("leads-622") && renderTrBlock(ui)}
          {ui.visible("leads-690") && renderTrBlock2(ui)}
          {ui.visible("leads-784") && renderTrBlock3(ui)}
          {ui.visible("leads-850") && renderTrBlock4(ui)}
          {ui.visible("leads-920") && renderTrBlock5(ui)}
          {ui.visible("leads-988") && renderTrBlock6(ui)}
          {ui.visible("leads-1054") && renderTrBlock7(ui)}
          {ui.visible("leads-1120") && renderTrBlock8(ui)}
          {ui.visible("leads-1186") && renderTrBlock9(ui)}
          {ui.visible("leads-1252") && renderTrBlock10(ui)}
          {ui.visible("leads-1344") && renderTrBlock11(ui)}
          {ui.visible("leads-1436") && renderTrBlock12(ui)}
          {ui.visible("leads-1528") && renderTrBlock13(ui)}
          {ui.visible("leads-1622") && renderTrBlock14(ui)}
          {ui.visible("leads-1714") && renderTrBlock15(ui)}
          {ui.visible("leads-1782") && renderTrBlock16(ui)}
          {ui.visible("leads-1876") && renderTrBlock17(ui)}
          {ui.visible("leads-1942") && renderTrBlock18(ui)}
          {ui.visible("leads-2032") && renderTrBlock19(ui)}
          {ui.visible("leads-2098") && renderTrBlock20(ui)}
          {ui.visible("leads-2192") && renderTrBlock21(ui)}
          {ui.visible("leads-2284") && renderTrBlock22(ui)}
          {ui.visible("leads-2345") && renderTrBlock23(ui)}
          {ui.visible("leads-2398") && renderTrBlock24(ui)}
          {ui.visible("leads-2487") && renderTrBlock25(ui)}
          {ui.visible("leads-2542") && renderTrBlock26(ui)}
          {ui.visible("leads-2597") && renderTrBlock27(ui)}
          {ui.visible("leads-2650") && renderTrBlock28(ui)}
          {ui.visible("leads-2705") && renderTrBlock29(ui)}
        </>,
      )}
    </tbody>
  )
}

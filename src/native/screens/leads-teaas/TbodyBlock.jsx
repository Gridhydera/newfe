import { renderTrBlock, renderTrBlock2, renderTrBlock3, renderTrBlock4, renderTrBlock5, renderTrBlock6 } from "./blocks"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="leads-teaas-3861">
      {ui.rows(
        "leads-teaas-3861",
        <>
          {ui.visible("leads-teaas-3862") && renderTrBlock(ui)}
          {ui.visible("leads-teaas-3913") && renderTrBlock2(ui)}
          {ui.visible("leads-teaas-3960") && renderTrBlock3(ui)}
          {ui.visible("leads-teaas-4007") && renderTrBlock4(ui)}
          {ui.visible("leads-teaas-4060") && renderTrBlock5(ui)}
          {ui.visible("leads-teaas-4105") && renderTrBlock6(ui)}
        </>,
      )}
    </tbody>
  )
}

import { renderTrBlock } from "./blocks"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="proposal-prices-297">
      {ui.rows("proposal-prices-297", <>{ui.visible("proposal-prices-298") && renderTrBlock(ui)}</>)}
    </tbody>
  )
}

import { renderTrBlock } from "./blocks"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="proposal-297">
      {ui.rows("proposal-297", <>{ui.visible("proposal-298") && renderTrBlock(ui)}</>)}
    </tbody>
  )
}

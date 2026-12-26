import AppShell from "./AppShell"
import ReportViewerModal from "../../../components/ReportViewerModal"
import ReportKpiDrawer from "../../../components/ReportKpiDrawer"

export default function Reports({ ui }) {
  return (
    <section className={ui.className("reports-1", "mockup-section active")} id={"reports"} data-native-key="reports-1">
      <AppShell ui={ui} />
      {ui.text("reports-2575", "\n")}
      <div className={ui.className("reports-2576", "rc-tip")} hidden={true} data-native-key="reports-2576"></div>
      <ReportViewerModal
        state={ui.reportViewer}
        onClose={ui.closeReportViewer}
        onChangePeriod={ui.changeReportViewerPeriod}
        onExport={ui.exportReportViewer}
      />
      <ReportKpiDrawer
        state={ui.kpiDrawer}
        onClose={ui.closeKpiDrawer}
        onExport={ui.exportKpiDrawer}
        onOpenReport={ui.openKpiInReport}
      />
    </section>
  )
}

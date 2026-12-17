import { lazy } from 'react'
export const screens = {
  'announcements-new': {
    Component: lazy(() => import('./screens/AnnouncementsNewScreen')),
    metadata: () => import('./metadata/announcements-new.json').then((m) => m.default),
  },
  announcements: {
    Component: lazy(() => import('./screens/AnnouncementsScreen')),
    metadata: () => import('./metadata/announcements.json').then((m) => m.default),
  },
  compare: {
    Component: lazy(() => import('./screens/CompareScreen')),
    metadata: () => import('./metadata/compare.json').then((m) => m.default),
  },
  dashboard: {
    Component: lazy(() => import('./screens/DashboardScreen')),
    metadata: () => import('./metadata/dashboard.json').then((m) => m.default),
  },
  'field-activity-checkins': {
    Component: lazy(() => import('./screens/FieldActivityCheckinsScreen')),
    metadata: () => import('./metadata/field-activity-checkins.json').then((m) => m.default),
  },
  'field-activity-perf': {
    Component: lazy(() => import('./screens/FieldActivityPerfScreen')),
    metadata: () => import('./metadata/field-activity-perf.json').then((m) => m.default),
  },
  'field-activity-report': {
    Component: lazy(() => import('./screens/FieldActivityReportScreen')),
    metadata: () => import('./metadata/field-activity-report.json').then((m) => m.default),
  },
  'field-activity': {
    Component: lazy(() => import('./screens/FieldActivityScreen')),
    metadata: () => import('./metadata/field-activity.json').then((m) => m.default),
  },
  'inventory-dlv': {
    Component: lazy(() => import('./screens/InventoryDlvScreen')),
    metadata: () => import('./metadata/inventory-dlv.json').then((m) => m.default),
  },
  'inventory-mv': {
    Component: lazy(() => import('./screens/InventoryMvScreen')),
    metadata: () => import('./metadata/inventory-mv.json').then((m) => m.default),
  },
  'inventory-sn': {
    Component: lazy(() => import('./screens/InventorySnScreen')),
    metadata: () => import('./metadata/inventory-sn.json').then((m) => m.default),
  },
  inventory: {
    Component: lazy(() => import('./screens/InventoryScreen')),
    metadata: () => import('./metadata/inventory.json').then((m) => m.default),
  },
  items: {
    Component: lazy(() => import('./screens/ItemsScreen')),
    metadata: () => import('./metadata/items.json').then((m) => m.default),
  },
  'lead-detail': {
    Component: lazy(() => import('./screens/LeadDetailScreen')),
    metadata: () => import('./metadata/lead-detail.json').then((m) => m.default),
  },
  'lead-followups': {
    Component: lazy(() => import('./screens/LeadFollowupsScreen')),
    metadata: () => import('./metadata/lead-followups.json').then((m) => m.default),
  },
  'lead-form': {
    Component: lazy(() => import('./screens/LeadFormScreen')),
    metadata: () => import('./metadata/lead-form.json').then((m) => m.default),
  },
  'leads-retail': {
    Component: lazy(() => import('./screens/LeadsRetailScreen')),
    metadata: () => import('./metadata/leads-retail.json').then((m) => m.default),
  },
  'leads-teaas': {
    Component: lazy(() => import('./screens/LeadsTeaasScreen')),
    metadata: () => import('./metadata/leads-teaas.json').then((m) => m.default),
  },
  leads: {
    Component: lazy(() => import('./screens/LeadsScreen')),
    metadata: () => import('./metadata/leads.json').then((m) => m.default),
  },
  'leave-appeals': {
    Component: lazy(() => import('./screens/LeaveAppealsScreen')),
    metadata: () => import('./metadata/leave-appeals.json').then((m) => m.default),
  },
  'leave-new': {
    Component: lazy(() => import('./screens/LeaveNewScreen')),
    metadata: () => import('./metadata/leave-new.json').then((m) => m.default),
  },
  masters: {
    Component: lazy(() => import('./screens/MastersScreen')),
    metadata: () => import('./metadata/masters.json').then((m) => m.default),
  },
  overview: {
    Component: lazy(() => import('./screens/OverviewScreen')),
    metadata: () => import('./metadata/overview.json').then((m) => m.default),
  },
  'people-cal': {
    Component: lazy(() => import('./screens/PeopleScreen')),
    metadata: () => import('./metadata/people.json').then((m) => m.default),
  },
  'people-att': {
    Component: lazy(() => import('./screens/PeopleAttScreen')),
    metadata: () => import('./metadata/people-att.json').then((m) => m.default),
  },
  'people-cards': {
    Component: lazy(() => import('./screens/PeopleCardsScreen')),
    metadata: () => import('./metadata/people-cards.json').then((m) => m.default),
  },
  'people-detail': {
    Component: lazy(() => import('./screens/PeopleDetailScreen')),
    metadata: () => import('./metadata/people-detail.json').then((m) => m.default),
  },
  'people-leave': {
    Component: lazy(() => import('./screens/PeopleLeaveScreen')),
    metadata: () => import('./metadata/people-leave.json').then((m) => m.default),
  },
  'people-new': {
    Component: lazy(() => import('./screens/PeopleNewScreen')),
    metadata: () => import('./metadata/people-new.json').then((m) => m.default),
  },
  'people-org': {
    Component: lazy(() => import('./screens/PeopleOrgScreen')),
    metadata: () => import('./metadata/people-org.json').then((m) => m.default),
  },
  people: {
    Component: lazy(() => import('./screens/PeopleScreen')),
    metadata: () => import('./metadata/people.json').then((m) => m.default),
  },
  priority: {
    Component: lazy(() => import('./screens/PriorityScreen')),
    metadata: () => import('./metadata/priority.json').then((m) => m.default),
  },
  'proposal-prices': {
    Component: lazy(() => import('./screens/ProposalPricesScreen')),
    metadata: () => import('./metadata/proposal-prices.json').then((m) => m.default),
  },
  'proposal-saved': {
    Component: lazy(() => import('./screens/ProposalSavedScreen')),
    metadata: () => import('./metadata/proposal-saved.json').then((m) => m.default),
  },
  proposal: {
    Component: lazy(() => import('./screens/ProposalScreen')),
    metadata: () => import('./metadata/proposal.json').then((m) => m.default),
  },
  'reminders-comments': {
    Component: lazy(() => import('./screens/RemindersCommentsScreen')),
    metadata: () => import('./metadata/reminders-comments.json').then((m) => m.default),
  },
  'report-1': {
    Component: lazy(() => import('./screens/Report1Screen')),
    metadata: () => import('./metadata/report-1.json').then((m) => m.default),
  },
  'report-10': {
    Component: lazy(() => import('./screens/Report10Screen')),
    metadata: () => import('./metadata/report-10.json').then((m) => m.default),
  },
  'report-11': {
    Component: lazy(() => import('./screens/Report11Screen')),
    metadata: () => import('./metadata/report-11.json').then((m) => m.default),
  },
  'report-12': {
    Component: lazy(() => import('./screens/Report12Screen')),
    metadata: () => import('./metadata/report-12.json').then((m) => m.default),
  },
  'report-13': {
    Component: lazy(() => import('./screens/Report13Screen')),
    metadata: () => import('./metadata/report-13.json').then((m) => m.default),
  },
  'report-14': {
    Component: lazy(() => import('./screens/Report14Screen')),
    metadata: () => import('./metadata/report-14.json').then((m) => m.default),
  },
  'report-15': {
    Component: lazy(() => import('./screens/Report15Screen')),
    metadata: () => import('./metadata/report-15.json').then((m) => m.default),
  },
  'report-16': {
    Component: lazy(() => import('./screens/Report16Screen')),
    metadata: () => import('./metadata/report-16.json').then((m) => m.default),
  },
  'report-17': {
    Component: lazy(() => import('./screens/Report17Screen')),
    metadata: () => import('./metadata/report-17.json').then((m) => m.default),
  },
  'report-2': {
    Component: lazy(() => import('./screens/Report2Screen')),
    metadata: () => import('./metadata/report-2.json').then((m) => m.default),
  },
  'report-3': {
    Component: lazy(() => import('./screens/Report3Screen')),
    metadata: () => import('./metadata/report-3.json').then((m) => m.default),
  },
  'report-4': {
    Component: lazy(() => import('./screens/Report4Screen')),
    metadata: () => import('./metadata/report-4.json').then((m) => m.default),
  },
  'report-5': {
    Component: lazy(() => import('./screens/Report5Screen')),
    metadata: () => import('./metadata/report-5.json').then((m) => m.default),
  },
  'report-6': {
    Component: lazy(() => import('./screens/Report6Screen')),
    metadata: () => import('./metadata/report-6.json').then((m) => m.default),
  },
  'report-7': {
    Component: lazy(() => import('./screens/Report7Screen')),
    metadata: () => import('./metadata/report-7.json').then((m) => m.default),
  },
  'report-8': {
    Component: lazy(() => import('./screens/Report8Screen')),
    metadata: () => import('./metadata/report-8.json').then((m) => m.default),
  },
  'report-9': {
    Component: lazy(() => import('./screens/Report9Screen')),
    metadata: () => import('./metadata/report-9.json').then((m) => m.default),
  },
  'reporting-timings': {
    Component: lazy(() => import('./screens/ReportingTimingsScreen')),
    metadata: () => import('./metadata/reporting-timings.json').then((m) => m.default),
  },
  reports: {
    Component: lazy(() => import('./screens/ReportsScreen')),
    metadata: () => import('./metadata/reports.json').then((m) => m.default),
  },
  'settings-channels': {
    Component: lazy(() => import('./screens/SettingsChannelsScreen')),
    metadata: () => import('./metadata/settings-channels.json').then((m) => m.default),
  },
  'settings-general': {
    Component: lazy(() => import('./screens/SettingsGeneralScreen')),
    metadata: () => import('./metadata/settings-general.json').then((m) => m.default),
  },
  'settings-leave': {
    Component: lazy(() => import('./screens/SettingsLeaveScreen')),
    metadata: () => import('./metadata/settings-leave.json').then((m) => m.default),
  },
  'settings-notif': {
    Component: lazy(() => import('./screens/SettingsNotifScreen')),
    metadata: () => import('./metadata/settings-notif.json').then((m) => m.default),
  },
  'settings-offices': {
    Component: lazy(() => import('./screens/SettingsOfficesScreen')),
    metadata: () => import('./metadata/settings-offices.json').then((m) => m.default),
  },
  'settings-roles': {
    Component: lazy(() => import('./screens/SettingsRolesScreen')),
    metadata: () => import('./metadata/settings-roles.json').then((m) => m.default),
  },
  'settings-timings': {
    Component: lazy(() => import('./screens/SettingsTimingsScreen')),
    metadata: () => import('./metadata/settings-timings.json').then((m) => m.default),
  },
  'system-activity': {
    Component: lazy(() => import('./screens/SystemActivityScreen')),
    metadata: () => import('./metadata/system-activity.json').then((m) => m.default),
  },
  'task-filters': {
    Component: lazy(() => import('./screens/TaskFiltersScreen')),
    metadata: () => import('./metadata/task-filters.json').then((m) => m.default),
  },
  'tasks-cal': {
    Component: lazy(() => import('./screens/TasksCalScreen')),
    metadata: () => import('./metadata/tasks-cal.json').then((m) => m.default),
  },
  'tasks-detail': {
    Component: lazy(() => import('./screens/TasksDetailScreen')),
    metadata: () => import('./metadata/tasks-detail.json').then((m) => m.default),
  },
  'tasks-edit': {
    Component: lazy(() => import('./screens/TasksNewScreen')),
    metadata: () => import('./metadata/tasks-new.json').then((m) => m.default),
  },
  'tasks-list': {
    Component: lazy(() => import('./screens/TasksListScreen')),
    metadata: () => import('./metadata/tasks-list.json').then((m) => m.default),
  },
  'tasks-new': {
    Component: lazy(() => import('./screens/TasksNewScreen')),
    metadata: () => import('./metadata/tasks-new.json').then((m) => m.default),
  },
  'tasks-tl': {
    Component: lazy(() => import('./screens/TasksTlScreen')),
    metadata: () => import('./metadata/tasks-tl.json').then((m) => m.default),
  },
  'tasks-trash': {
    Component: lazy(() => import('./screens/TasksTrashScreen')),
    metadata: () => import('./metadata/tasks-trash.json').then((m) => m.default),
  },
  today: {
    Component: lazy(() => import('./screens/TodayScreen')),
    metadata: () => import('./metadata/today.json').then((m) => m.default),
  },
  'vendor-form': {
    Component: lazy(() => import('./screens/VendorFormScreen')),
    metadata: () => import('./metadata/vendor-form.json').then((m) => m.default),
  },
  'vendor-page': {
    Component: lazy(() => import('./screens/VendorPageScreen')),
    metadata: () => import('./metadata/vendor-page.json').then((m) => m.default),
  },
  vendors: {
    Component: lazy(() => import('./screens/VendorsScreen')),
    metadata: () => import('./metadata/vendors.json').then((m) => m.default),
  },
}

import { Children, useEffect, useMemo, useRef, useState } from 'react'
import { formatDateOnly, formatDateTime } from '../../lib/dateTime'
import seed from '../demo-data.json'
import crmRecords from '../lib/crmRecords.cjs'
import structuredExport from '../lib/structuredExport.cjs'
import { useMutationEpoch } from '../../lib/mutationSync'
import PeopleOfficeCalendar from '../screens/PeopleOfficeCalendar'
import PeopleProfilePage from '../screens/PeopleProfilePage'
import DeletePersonDialog from '../components/DeletePersonDialog'
import peopleDelete from '../lib/peopleDelete.cjs'
import peopleData from '../lib/peopleData.cjs'
const { canDeletePerson } = peopleDelete
const { enrichEmployees, filterAndSortEmployees, computePeopleKpis, pendingPeopleLeaves, formatTimeInTimezone } = peopleData
import { useNative, routeFor } from '../NativeContext'
import { apiRequest } from '../../lib/api'
import { invalidateApiCache } from '../../lib/apiCache'
import { io } from 'socket.io-client'
import { apiUrl, socketOrigin } from '../../lib/apiUrl'
import { canAccessModule, canUseAction, moduleForRoute, moduleForScreen } from '../../lib/roleAccess'
import { buildLeadConsumptionFields, buildTeaasEstimateDisplay, computeDerivedConsumption, decodeTeaasProposedFuels, parseLeadConsumption, parseLeadConsumptionRange, resolveTeaasProposedFuelIds, teaasCalculationMetrics, validateGstin } from '../lib/leadCalculationPayload'
import { FOLLOW_UP_CADENCE_KEYS, buildFollowUpReminderPayload, resolveFollowUpActivityCounts } from '../lib/followUpHelpers'
import { cylinderInputKey, findPriorityRuleBySegment, formatPriorityRubricRows, fuelInputKey } from '../lib/priorityHelpers'
import { buildDashboardQueryParams } from '../lib/dashboardHelpers'
import reportsHelpers from '../lib/reportsHelpers.cjs'
const { buildReportRunPayload, mapReportCardKeyToId } = reportsHelpers
import reportsAnalytics from '../lib/reportsAnalytics.cjs'
const { computeReportsAnalytics } = reportsAnalytics
import { buildOrgTree, summarizeOrgChart } from '../lib/orgChartHelpers'
import fieldActivityData from '../lib/fieldActivityData.cjs'
const { listFromResponse, normalizeContactChannel, contactChannelCount, filterContactHistory, filterFieldEmployees, visitDurationLabel, projectFieldMapLocations, mergeLiveLocations, computeFieldKpis, formatWithinRadiusLabel, formatTravelToSiteLabel, buildCheckinsModel, buildDayReportFlags, buildPersonTimeline, resolvePerfDateRange, buildPerformanceRows, buildFieldExportPayload, findActiveVisit, resolveVisitCheckoutFields } = fieldActivityData
import systemActivityData from '../lib/systemActivityData.cjs'
const { canViewSystemActivity, normalizeActivityEvent, filterActivityEvents, buildActivitySummary } = systemActivityData
import trackingData from '../lib/trackingData.cjs'
const { applyLocation } = trackingData
import taskManagementData from '../lib/taskManagementData.cjs'
const { localDate: taskLocalDate, taskAgeDays, taskPriority, taskStatus, normalizeDateMode, normalizeDateRange, normalizeAgeRange, filterTasks, buildTaskFilterChips, computeMemberOpenCounts, taskBoardColumn } = taskManagementData
import itemApprovalData from '../lib/itemApprovals.cjs'
const { itemRequestBody, quoteItems, requestStatus } = itemApprovalData
import todayModuleData from '../lib/todayModuleData.cjs'
const { makeTodayValues } = todayModuleData
import backNav from '../lib/backNav.cjs'
const { resolveBackTarget, formatBackLabel } = backNav
const baseModule = (screen) =>
  screen.startsWith('leads-')
    ? 'leads'
    : screen.startsWith('lead-')
      ? 'leads'
    : screen.startsWith('tasks') || screen === 'task-filters'
      ? 'tasks'
      : screen.startsWith('people')
        ? 'people'
        : screen.startsWith('settings') || screen === 'reporting-timings'
          ? 'settings'
          : screen.startsWith('announcements')
            ? 'announcements'
            : screen.startsWith('leave')
              ? 'leave'
              : screen.startsWith('report-')
                ? 'reports'
                : screen
                    .replace(/-(form|detail|page|new)$/, '')
                    .replace(/^lead$/, 'leads')
                    .replace(/^vendor$/, 'vendors')
const initialFilters = { search: '', role: 'All', scope: '', priority: '', segment: 'ind', facets: {} }
const EMPTY_VALUES = Object.freeze({})
const googleMapsApiKey = String(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '').trim()
let googleMapsConfigErrorLogged = false
let googleMapsApiPromise = null
function loadGoogleMapsApi() {
  if (!googleMapsApiKey) return Promise.reject(new Error('Google Maps API key is not configured'))
  if (globalThis.google?.maps) return Promise.resolve(globalThis.google.maps)
  if (!googleMapsApiPromise) {
    googleMapsApiPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(googleMapsApiKey)}`
      script.async = true
      script.onload = () => globalThis.google?.maps ? resolve(globalThis.google.maps) : reject(new Error('Google Maps loaded without its Maps API'))
      script.onerror = () => reject(new Error('Google Maps JavaScript API could not load'))
      document.head.appendChild(script)
    })
  }
  return googleMapsApiPromise
}
export function useScreenUI(screen, metadata, support = {}) {
  const ctx = useNative(),
    { state, dispatch, field, navigate, View, Toast, Dialog, router, user } = ctx
  const [filters, Filters] = useState(initialFilters),
    [menu, Menu] = useState(null),
    [active, Active] = useState({}),
    [leadScopes, LeadScopes] = useState([]),
    [followUpRange, FollowUpRange] = useState('all'),
    [contactFilter, ContactFilter] = useState('All'),
    [taskActivityFilter, TaskActivityFilter] = useState('all'),
    [taskCalendarMonth, TaskCalendarMonth] = useState(() => {
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
      return today.slice(0, 7)
    }),
    [taskReplyToCommentId, TaskReplyToCommentId] = useState(''),
    [reminderModal, setReminderModal] = useState({ open: false, entityType: 'tasks', items: [] }),
    [contactFiles, ContactFiles] = useState([]),
    [contactUploading, ContactUploading] = useState(false),
    [contactSaving, ContactSaving] = useState(false),
    [leadFormMapOpen, LeadFormMapOpen] = useState(false),
    [leadFormLocationBusy, LeadFormLocationBusy] = useState(false),
    [leadFormLocationMessage, LeadFormLocationMessage] = useState(''),
    [leadFormPinAccuracy, LeadFormPinAccuracy] = useState(null),
    [leadFormMapQuery, LeadFormMapQuery] = useState(''),
    [leadFormGeocodeBusy, LeadFormGeocodeBusy] = useState(false),
    [openLeadMenuId, OpenLeadMenuId] = useState(''),
    leadFormMapNode = useRef(null),
    leadFormMapNodeElement = useRef(null),
    leadFormMap = useRef(null),
    leadFormMapLayers = useRef({ marker: null, radius: null, accuracy: null }),
    [visitPosition, VisitPosition] = useState(null),
    [visitAddress, VisitAddress] = useState(''),
    [visitManualMode, VisitManualMode] = useState(false),
    [stageOverflowOpen, StageOverflowOpen] = useState(false),
    leadSiteMapNode = useRef(null),
    leadSiteMap = useRef(null),
    leadSiteMapLayers = useRef({ site: null, current: null, checkout: null, radius: null, accuracy: null }),
    [visitCollapsed, VisitCollapsed] = useState(false),
    [visitLocationMessage, VisitLocationMessage] = useState(''),
    [visitDetecting, VisitDetecting] = useState(false),
    [visitSubmitting, VisitSubmitting] = useState(false),
    [visitPinSaving, VisitPinSaving] = useState(false),
    [visitFiles, VisitFiles] = useState([]),
    [visitRecording, VisitRecording] = useState(false),
    [visitUploading, VisitUploading] = useState(false),
    [visitNow, VisitNow] = useState(Date.now()),
    [estimate, Estimate] = useState(null),
    [dashboard, Dashboard] = useState(null),
    [dashboardLoading, DashboardLoading] = useState(false),
    [dashboardError, DashboardError] = useState(''),
    [fieldActivity, FieldActivity] = useState(null),
    [fieldActivityLoading, FieldActivityLoading] = useState(screen.startsWith('field-activity')),
    [fieldActivityError, FieldActivityError] = useState(''),
    [selectedFieldEmployeeId, SelectedFieldEmployeeId] = useState(''),
    [fieldRouteData, FieldRouteData] = useState(null),
    [fieldChipFilter, FieldChipFilter] = useState('all'),
    [fieldSocketState, FieldSocketState] = useState('Connecting'),
    [fieldMapZoom, FieldMapZoom] = useState(0),
    [fieldReplayPlaying, FieldReplayPlaying] = useState(false),
    [fieldUpdatedAt, FieldUpdatedAt] = useState(null),
    [fieldRoutesByEmployee, FieldRoutesByEmployee] = useState({}),
    [fieldCheckinsChip, FieldCheckinsChip] = useState('all'),
    [fieldRemindBusyId, FieldRemindBusyId] = useState(''),
    [fieldAbsentBusyId, FieldAbsentBusyId] = useState(''),
    [followUpRemindBusyId, FollowUpRemindBusyId] = useState(''),
    [absentRemindBusyId, AbsentRemindBusyId] = useState(''),
    [absentMarkBusyId, AbsentMarkBusyId] = useState(''),
    [taskRemindBusyMap, TaskRemindBusyMap] = useState({}),
    [taskRemindedMap, TaskRemindedMap] = useState({}),
    [absentRemindedMap, AbsentRemindedMap] = useState({}),
    [followUpRemindSent, FollowUpRemindSent] = useState({}),
    [fieldActionNotice, FieldActionNotice] = useState(''),
    [fieldRefreshEpoch, FieldRefreshEpoch] = useState(0),
    [fieldPerfPreset, FieldPerfPreset] = useState('today'),
    [fieldPerfStripFilter, FieldPerfStripFilter] = useState('all'),
    [expandedPerfEmployeeId, ExpandedPerfEmployeeId] = useState(''),
    [expandedPerfRoute, ExpandedPerfRoute] = useState(null),
    fieldExportingRef = useRef(false),
    visitSubmittingRef = useRef(false),
    fieldMutationEpoch = useMutationEpoch(['field', 'visits', '/field', '/visits']),
    [sysActivity, SysActivity] = useState(null),
    [sysActivityLoading, SysActivityLoading] = useState(screen === 'system-activity'),
    [sysActivityError, SysActivityError] = useState(''),
    [sysActivityPageSize, SysActivityPageSize] = useState(25),
    [sysActivitySort, SysActivitySort] = useState('desc'),
    [sysActivityRefresh, SysActivityRefresh] = useState(0),
    [sysActivityTab, SysActivityTab] = useState('log'),
    [sysNotifications, SysNotifications] = useState([]),
    [followUpSaving, FollowUpSaving] = useState(false),
    [channelsState, ChannelsState] = useState({ loaded: false, version: 1, emailConfigured: false, emailProvider: 'smtp', emailHost: '', emailPort: 587, emailSecure: false, emailUser: '', whatsappConfigured: false, whatsappEnabled: true, templates: [], showNewTemplate: false }),
    [estimateMessage, EstimateMessage] = useState('Re-calculates as you type. Shown to the sales engineer only; the customer proposal is generated from the Proposal Builder.')
  const [orgVersion, setOrgVersion] = useState(1)
  useEffect(() => {
    if (screen !== 'settings-general') return
    let active = true
    apiRequest('/settings/organisation').then((res) => {
      if (!active) return
      const org = res?.data ?? res ?? {}
      if (org.name) field('settings-general', 'settings-general-220', org.name)
      if (org.version) setOrgVersion(Number(org.version))
    }).catch(() => {})
    return () => { active = false }
  }, [screen])
  useEffect(() => {
    if (screen !== 'settings-channels') return
    let cancelled = false
    Promise.all([
      apiRequest('/settings/channels').catch(() => null),
      apiRequest('/notification-templates?pageSize=100').catch(() => null),
    ]).then(([chRes, tplRes]) => {
      if (cancelled) return
      const ch = chRes?.data || chRes || {}
      const tpls = tplRes?.data || tplRes?.items || []
      if (ch.senderName !== undefined) field('settings-channels', 'settings-channels-230', ch.senderName || '')
      if (ch.fromEmail !== undefined) field('settings-channels', 'settings-channels-234', ch.fromEmail || '')
      if (ch.replyToEmail !== undefined) field('settings-channels', 'settings-channels-238', ch.replyToEmail || '')
      if (ch.footer !== undefined) field('settings-channels', 'settings-channels-242', ch.footer || '')
      if (ch.sendingWindow !== undefined) field('settings-channels', 'settings-channels-285', ch.sendingWindow || '08:00 am – 09:00 pm')
      ChannelsState((prev) => ({
        ...prev,
        loaded: true,
        version: Number(ch.version || 1),
        emailConfigured: Boolean(ch.emailConfigured),
        emailProvider: ch.emailProvider || 'smtp',
        emailHost: ch.emailHost || '',
        emailPort: ch.emailPort || (ch.emailProvider === 'zoho_mail' ? 465 : 587),
        emailSecure: ch.emailSecure ?? (ch.emailProvider === 'zoho_mail'),
        emailUser: ch.emailUser || '',
        whatsappConfigured: Boolean(ch.whatsappConfigured),
        whatsappEnabled: ch.whatsappEnabled !== false,
        templates: Array.isArray(tpls) ? tpls : [],
      }))
    })
    return () => { cancelled = true }
  }, [screen])
  useEffect(() => {
    if (['lead-detail', 'lead-form'].includes(screen) && !googleMapsApiKey && !googleMapsConfigErrorLogged) {
      console.error('[Grid Maps] NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not configured. Add a Google Maps JavaScript API key to newfe/.env.local (or the deployed frontend environment), then restart or redeploy the frontend.')
      googleMapsConfigErrorLogged = true
    }
  }, [screen])
  useEffect(() => {
    if (screen !== 'lead-form' || !leadFormMapOpen || !googleMapsApiKey) return
    const pin = parseLeadPinCoordinates(value('lead-form-396', ''))
    let cancelled = false
    loadGoogleMapsApi().then((maps) => {
      const node = leadFormMapNode.current
      if (cancelled || !node) return
      const center = pin ? { lat: pin.latitude, lng: pin.longitude } : { lat: 20.5937, lng: 78.9629 }
      if (leadFormMapNodeElement.current !== node) {
        leadFormMapNodeElement.current = node
        leadFormMap.current = null
        leadFormMapLayers.current = { marker: null, radius: null, accuracy: null }
      }
      if (!leadFormMap.current) {
        const map = new maps.Map(node, { center, zoom: pin ? 16 : 5, mapTypeControl: true, streetViewControl: false, fullscreenControl: true })
        leadFormMap.current = map
        map.addListener('click', (event) => {
          const latitude = event.latLng?.lat?.()
          const longitude = event.latLng?.lng?.()
          if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return
          field('lead-form', 'lead-form-396', `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`)
          LeadFormPinAccuracy(null)
          LeadFormLocationMessage('Site pin selected from the map. Save the lead to use this pin for check-in.')
        })
      }
      const map = leadFormMap.current
      const layers = leadFormMapLayers.current
      if (pin) {
        const position = { lat: pin.latitude, lng: pin.longitude }
        if (!layers.marker) {
          layers.marker = new maps.Marker({ map, position, title: 'Lead site pin', draggable: true })
          layers.marker.addListener('dragend', (event) => {
            const latitude = event.latLng?.lat?.()
            const longitude = event.latLng?.lng?.()
            if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return
            field('lead-form', 'lead-form-396', `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`)
            LeadFormPinAccuracy(null)
            LeadFormLocationMessage('Site pin moved. Save the lead to use the updated pin for check-in.')
          })
        } else { layers.marker.setPosition(position); layers.marker.setMap(map) }
        if (!layers.radius) layers.radius = new maps.Circle({ map, center: position, radius: Number(support.lead?.fieldPolicy?.siteRadiusMetres) || 200, fillColor: '#1B5E3F', fillOpacity: .1, strokeColor: '#1B5E3F', strokeOpacity: .8, strokeWeight: 1.5, clickable: false })
        else { layers.radius.setCenter(position); layers.radius.setRadius(Number(support.lead?.fieldPolicy?.siteRadiusMetres) || 200); layers.radius.setMap(map) }
        if (Number.isFinite(Number(leadFormPinAccuracy)) && Number(leadFormPinAccuracy) > 0) {
          if (!layers.accuracy) layers.accuracy = new maps.Circle({ map, center: position, radius: Number(leadFormPinAccuracy), fillColor: '#2F5D8A', fillOpacity: .08, strokeColor: '#2F5D8A', strokeOpacity: .45, strokeWeight: 1, clickable: false })
          else { layers.accuracy.setCenter(position); layers.accuracy.setRadius(Number(leadFormPinAccuracy)); layers.accuracy.setMap(map) }
        } else layers.accuracy?.setMap(null)
        map.setCenter(position)
      } else { layers.marker?.setMap(null); layers.radius?.setMap(null); layers.accuracy?.setMap(null); map.setCenter(center); map.setZoom(5) }
    }).catch((cause) => {
      if (!cancelled) {
        LeadFormLocationMessage(cause?.message || 'Could not load Google Maps for the site pin.')
        console.error('[Grid Maps] Could not open the lead site pin map. Check that the Maps JavaScript API is enabled and the frontend key allows this domain.', cause?.message || cause)
      }
    })
    return () => { cancelled = true }
  }, [screen, leadFormMapOpen, state.forms?.[screen]?.['lead-form-396'], leadFormPinAccuracy, support.lead?.fieldPolicy?.siteRadiusMetres, support.lead?.detail?.siteLatitude, support.lead?.detail?.siteLongitude])
  useEffect(() => {
    if (screen !== 'lead-detail') return
    const lead = support.lead?.detail
    const hasSite = hasCoordinate(lead?.siteLatitude) && hasCoordinate(lead?.siteLongitude)
    const visitRows = (support.lead?.related?.visits || []).slice().sort((a, b) => Date.parse(b.checkInAt || b.createdAt || 0) - Date.parse(a.checkInAt || a.createdAt || 0))
    const activeVisit = visitRows.find((visit) => !visit.checkOutAt && !['completed', 'checked_out', 'closed'].includes(String(visit.status || '').toLowerCase()))
    const latestVisit = visitRows[0]
    const sourceVisit = activeVisit || latestVisit
    const visitIn = sourceVisit && hasCoordinate(sourceVisit.latitude ?? sourceVisit.checkInLatitude) && hasCoordinate(sourceVisit.longitude ?? sourceVisit.checkInLongitude)
      ? { lat: Number(sourceVisit.latitude ?? sourceVisit.checkInLatitude), lng: Number(sourceVisit.longitude ?? sourceVisit.checkInLongitude), accuracy: Number(sourceVisit.accuracyMetres) }
      : null
    const savedCheckout = latestVisit?.checkOutLocation
    const checkout = hasCoordinate(savedCheckout?.latitude) && hasCoordinate(savedCheckout?.longitude)
      ? { lat: Number(savedCheckout.latitude), lng: Number(savedCheckout.longitude) }
      : null
    const hasDetected = hasCoordinate(visitPosition?.latitude) && hasCoordinate(visitPosition?.longitude)
    const current = hasDetected ? { lat: Number(visitPosition.latitude), lng: Number(visitPosition.longitude) } : visitIn
    if ((!hasSite && !current && !checkout) || !googleMapsApiKey) return
    let cancelled = false
    loadGoogleMapsApi().then((maps) => {
      const node = leadSiteMapNode.current
      if (cancelled || !node) return
      const site = hasSite ? { lat: Number(lead.siteLatitude), lng: Number(lead.siteLongitude) } : null
      if (!leadSiteMap.current) leadSiteMap.current = new maps.Map(node, { center: current || checkout || site, zoom: 15, mapTypeControl: false, streetViewControl: false, fullscreenControl: true })
      const map = leadSiteMap.current
      const layer = leadSiteMapLayers.current
      if (layer.clickListener) {
        maps.event.removeListener(layer.clickListener)
        layer.clickListener = null
      }
      if (visitManualMode) {
        layer.clickListener = map.addListener('click', (event) => {
          const lat = event?.latLng?.lat?.()
          const lng = event?.latLng?.lng?.()
          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            VisitPosition({ latitude: lat, longitude: lng, manualPin: true })
            VisitManualMode(false)
            VisitLocationMessage('Manual pin placed on map (flagged for manager review).')
            reverseGeocodePosition(lat, lng).then((addr) => { if (addr) VisitAddress(addr) })
          }
        })
      }
      if (site) {
        if (!layer.site) layer.site = new maps.Marker({ map, position: site, title: 'Saved lead site pin', label: { text: 'S', color: '#fff', fontWeight: '700' }, icon: { path: maps.SymbolPath.CIRCLE, scale: 9, fillColor: '#C8183A', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 }, zIndex: 2 })
        else { layer.site.setPosition(site); layer.site.setMap(map) }
        const radius = Number(support.lead?.fieldPolicy?.siteRadiusMetres)
        if (Number.isFinite(radius) && radius > 0) {
          if (!layer.radius) layer.radius = new maps.Circle({ map, center: site, radius, fillColor: '#1B5E3F', fillOpacity: .10, strokeColor: '#1B5E3F', strokeOpacity: .8, strokeWeight: 1.5, clickable: false })
          else { layer.radius.setCenter(site); layer.radius.setRadius(radius); layer.radius.setMap(map) }
        }
      } else { layer.site?.setMap(null); layer.radius?.setMap(null) }
      if (current) {
        const currentAccuracy = hasDetected ? Number(visitPosition.accuracyMetres) : Number(visitIn?.accuracy)
        const currentTitle = hasDetected ? 'Current detected location' : activeVisit ? 'Recorded check-in location' : 'Most recent visit location'
        if (!layer.current) layer.current = new maps.Marker({ map, position: current, title: currentTitle, label: { text: hasDetected ? 'Y' : 'I', color: '#fff', fontWeight: '700' }, icon: { path: maps.SymbolPath.CIRCLE, scale: 8, fillColor: '#2F5D8A', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 }, zIndex: 3 })
        else { layer.current.setPosition(current); layer.current.setTitle(currentTitle); layer.current.setLabel({ text: hasDetected ? 'Y' : 'I', color: '#fff', fontWeight: '700' }); layer.current.setMap(map) }
        const accuracy = currentAccuracy
        if (Number.isFinite(accuracy) && accuracy > 0) {
          if (!layer.accuracy) layer.accuracy = new maps.Circle({ map, center: current, radius: accuracy, fillColor: '#2F5D8A', fillOpacity: .08, strokeColor: '#2F5D8A', strokeOpacity: .45, strokeWeight: 1, clickable: false })
          else { layer.accuracy.setCenter(current); layer.accuracy.setRadius(accuracy); layer.accuracy.setMap(map) }
        } else layer.accuracy?.setMap(null)
      } else { layer.current?.setMap(null); layer.accuracy?.setMap(null) }
      if (checkout) {
        if (!layer.checkout) layer.checkout = new maps.Marker({ map, position: checkout, title: 'Recorded check-out location', label: { text: 'O', color: '#fff', fontWeight: '700' }, icon: { path: maps.SymbolPath.CIRCLE, scale: 8, fillColor: '#B66A00', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 }, zIndex: 4 })
        else { layer.checkout.setPosition(checkout); layer.checkout.setMap(map) }
      } else layer.checkout?.setMap(null)
      const radius = Number(support.lead?.fieldPolicy?.siteRadiusMetres) || 200
      const visitPointsInsideRadius = [current, checkout].filter(Boolean).every((point) => visitDistanceFromPin({ latitude: point.lat, longitude: point.lng }) <= radius)
      const visiblePoints = [site, current, checkout].filter(Boolean)
      if (site && current && visitPointsInsideRadius) { map.setCenter(site); map.setZoom(15) }
      else if (visiblePoints.length === 1) { map.setCenter(visiblePoints[0]); map.setZoom(15) }
      else { const bounds = new maps.LatLngBounds(); visiblePoints.forEach((point) => bounds.extend(point)); map.fitBounds(bounds, 36) }
    }).catch((cause) => {
      if (!cancelled) console.error('[Grid Maps] Could not render the lead site/current location map. Check that the Maps JavaScript API is enabled and the frontend key allows this domain.', cause?.message || cause)
    })
    return () => { cancelled = true }
  }, [screen, support.lead?.detail?.siteLatitude, support.lead?.detail?.siteLongitude, support.lead?.fieldPolicy?.siteRadiusMetres, support.lead?.related?.visits, visitPosition?.latitude, visitPosition?.longitude, visitPosition?.accuracyMetres, visitManualMode])
  useEffect(() => {
    for (const element of document.querySelectorAll('[data-crm-folded]')) element.removeAttribute('data-crm-folded')
    for (const [key, folded] of Object.entries(state.folded || {})) {
      if (!folded) continue
      const header = document.querySelector(`[data-native-key="${key}"]`)
      const panel = header?.closest('.v4card,.v11box,.panel,.card')
      if (panel && panel !== header) panel.setAttribute('data-crm-folded', 'true')
    }
  }, [screen, state.folded])
  const entries = metadata?.entries || {},
    fields = metadata?.fields || [],
    module = baseModule(screen),
    values = state.forms[screen] || EMPTY_VALUES
  const estimateSequence = useRef(0)
  const dashboardRequestSeqRef = useRef(0)
  const dashboardEpoch = useMutationEpoch(['/dashboard', '/leads', '/tasks', '/visits', '/follow-ups', '/proposals'])
  const orgEpoch = useMutationEpoch(['/employees', '/offices', '/organisation/chart'])
  const [orgChart, OrgChart] = useState([])
  const [orgChartLoading, OrgChartLoading] = useState(false)
  const [orgChartError, OrgChartError] = useState('')
  const [reportsCatalog, setReportsCatalog] = useState([])
  const [reportsLive, setReportsLive] = useState(null)
  const [reportsMeta, setReportsMeta] = useState({ states: [], employees: [] })
  const [reportsLoading, setReportsLoading] = useState(false)
  const [reportViewer, setReportViewer] = useState({ open: false, id: '', title: '', period: 'all', fromDate: '', toDate: '', filters: {}, criterion: null, loading: false, error: '', data: null, exporting: '' })
  const [kpiDrawer, setKpiDrawer] = useState({ open: false, keyBase: null, title: '', subtitle: '', reportId: '1', criterion: null, rows: [], exporting: false })
  const rptSearch = value('reports-183', '')
  const rptRange = value('reports-359', '6')
  const rptFrom = value('reports-377', '')
  const rptTo = value('reports-380', '')
  const rptState = value('reports-386', 'All states')
  const rptOwner = value('reports-402', 'All engineers')
  const [rptEpoch, setRptEpoch] = useState(0)

  const runReportById = async (id, period = 'all', fromDate = '', toDate = '', stateLabel = '', ownerLabel = '', criterion = null, extraFilters = null) => {
    const body = buildReportRunPayload({ period, fromDate, toDate, stateLabel, ownerLabel })
    if (extraFilters && typeof extraFilters === 'object') {
      const cleaned = Object.fromEntries(Object.entries(extraFilters).filter(([, v]) => v != null && v !== ''))
      if (Object.keys(cleaned).length) body.filters = { ...(body.filters || {}), ...cleaned }
    }
    if (Array.isArray(criterion) && criterion.length) body.criterion = criterion
    const res = await apiRequest(`/reports/${encodeURIComponent(id)}/run`, { method: 'POST', body })
    return res?.data ?? res
  }

  const openReportViewer = async (id, defaultTitle = '', options = {}) => {
    const meta = reportsCatalog.find((r) => String(r.id) === String(id))
    const title = meta?.name || defaultTitle || `Report ${id}`
    const period = options.period || 'all'
    const fromDate = options.fromDate || ''
    const toDate = options.toDate || ''
    const criterion = options.criterion || null
    const filters = options.filters || {}
    setReportViewer({ open: true, id: String(id), title, period, fromDate, toDate, filters, criterion, loading: true, error: '', data: null, exporting: '' })
    try {
      const data = await runReportById(id, period, fromDate, toDate, rptState, rptOwner, criterion, filters)
      setReportViewer((s) => (s.open && s.id === String(id) ? { ...s, loading: false, data, title: data?.title || title } : s))
    } catch (err) {
      setReportViewer((s) => (s.open && s.id === String(id) ? { ...s, loading: false, error: err?.payload?.error?.message || err?.message || 'Could not load report.' } : s))
    }
  }

  const changeReportViewerPeriod = async (period, fromDate = '', toDate = '') => {
    setReportViewer((s) => ({ ...s, period, fromDate, toDate, loading: true, error: '' }))
    try {
      const data = await runReportById(reportViewer.id, period, fromDate, toDate, rptState, rptOwner, reportViewer.criterion, reportViewer.filters)
      setReportViewer((s) => ({ ...s, loading: false, data }))
    } catch (err) {
      setReportViewer((s) => ({ ...s, loading: false, error: err?.payload?.error?.message || err?.message || 'Could not run report.' }))
    }
  }

  const changeReportViewerFilter = async (filterKey, filterVal) => {
    const nextFilters = { ...(reportViewer.filters || {}), [filterKey]: filterVal }
    if (!filterVal) delete nextFilters[filterKey]
    setReportViewer((s) => ({ ...s, filters: nextFilters, loading: true, error: '' }))
    try {
      const data = await runReportById(reportViewer.id, reportViewer.period, reportViewer.fromDate, reportViewer.toDate, '', '', reportViewer.criterion, nextFilters)
      setReportViewer((s) => ({ ...s, loading: false, data }))
    } catch (err) {
      setReportViewer((s) => ({ ...s, loading: false, error: err?.payload?.error?.message || err?.message || 'Could not filter report.' }))
    }
  }

  const resetReportViewerFilters = async () => {
    setReportViewer((s) => ({ ...s, period: 'all', fromDate: '', toDate: '', filters: {}, criterion: null, loading: true, error: '' }))
    try {
      const data = await runReportById(reportViewer.id, 'all', '', '', '', '', null, {})
      setReportViewer((s) => ({ ...s, loading: false, data }))
    } catch (err) {
      setReportViewer((s) => ({ ...s, loading: false, error: err?.payload?.error?.message || err?.message || 'Could not reset report.' }))
    }
  }

  const clearReportCriterion = async () => {
    setReportViewer((s) => ({ ...s, criterion: null, loading: true, error: '' }))
    try {
      const data = await runReportById(reportViewer.id, reportViewer.period, reportViewer.fromDate, reportViewer.toDate, rptState, rptOwner, null, reportViewer.filters)
      setReportViewer((s) => ({ ...s, loading: false, data }))
    } catch (err) {
      setReportViewer((s) => ({ ...s, loading: false, error: err?.payload?.error?.message || err?.message || 'Could not run report.' }))
    }
  }

  const triggerReportDownload = async (id, format, period, fromDate, toDate, criterion = null, extraFilters = null) => {
    const body = { ...buildReportRunPayload({ period, fromDate, toDate, stateLabel: rptState, ownerLabel: rptOwner }), format }
    if (extraFilters && typeof extraFilters === 'object') {
      const cleaned = Object.fromEntries(Object.entries(extraFilters).filter(([, v]) => v != null && v !== ''))
      if (Object.keys(cleaned).length) body.filters = { ...(body.filters || {}), ...cleaned }
    }
    if (Array.isArray(criterion) && criterion.length) body.criterion = criterion
    const res = await apiRequest(`/reports/${encodeURIComponent(id)}/export`, { method: 'POST', body })
    const job = res?.data ?? res
    const fileId = job?.resultFileId || job?.fileId
    if (!fileId) { Toast('The server returned no export file.'); return }
    const ext = format === 'xlsx' ? 'xlsx' : format === 'pdf' ? 'pdf' : 'csv'
    Dialog({ kind: 'download', title: `Download Report ${String(id).padStart(2, '0')}`, url: apiUrl(`/files/${encodeURIComponent(fileId)}/download`), filename: `Grid_report_${String(id).padStart(2, '0')}.${ext}` })
  }

  const exportReportViewer = async (format) => {
    if (!reportViewer.id) return
    setReportViewer((s) => ({ ...s, exporting: format }))
    try {
      await triggerReportDownload(reportViewer.id, format, reportViewer.period, reportViewer.fromDate, reportViewer.toDate, reportViewer.criterion, reportViewer.filters)
    } catch (err) {
      Toast(err?.payload?.error?.message || err?.message || 'Export failed.')
    } finally {
      setReportViewer((s) => ({ ...s, exporting: '' }))
    }
  }

  const openRaisePoDialog = (presetVendorId = '', presetItemId = '', presetRate = '', presetVendorQuotes = []) => {
    const vSup = support.vendor
    if (!vSup) return
    Dialog({
      kind: 'purchase-order',
      vendors: (vSup.vendors || []).filter((v) => String(v.status || 'Active').toLowerCase() !== 'blacklisted'),
      items: (vSup.items || []).filter((it) => it.active !== false && it.status !== 'merged'),
      presetVendorId,
      presetVendorQuotes,
      presetItemId,
      presetRate,
      onCreated: (po) => {
        vSup.refresh()
        Toast(`Purchase Order ${po?.code || ''} created with linked delivery task.`)
      },
    })
  }
  const openAddQuoteForItem = (presetVendorId = '', presetItemId = '') => {
    const vSup = support.vendor
    if (!vSup) return
    const masters = vSup.masters || {}
    Dialog({
      kind: 'add-quote',
      vendors: vSup.vendors || [],
      items: vSup.items || [],
      units: masters.units || [],
      presetVendorId,
      presetItemId,
      onSaved: () => {
        vSup.refresh()
        Toast('Quotation saved (any previous quote from this vendor for this item is superseded in history).')
      },
    })
  }
  const openMergeItemDialog = (survivingItem) => {
    const vSup = support.vendor
    if (!vSup || !survivingItem?.id) return
    const candidates = (vSup.items || [])
      .filter((it) => it.id !== survivingItem.id && it.active !== false && it.status !== 'merged')
      .sort((a, b) => {
        const base = String(survivingItem.name || '').toLowerCase().slice(0, 12)
        const aMatch = String(a.name || '').toLowerCase().includes(base) ? 0 : 1
        const bMatch = String(b.name || '').toLowerCase().includes(base) ? 0 : 1
        return aMatch - bMatch || String(a.name || '').localeCompare(String(b.name || ''))
      })
    if (!candidates.length) {
      Toast('No other active items available to merge.')
      return
    }
    Dialog({
      kind: 'form',
      title: `Merge duplicate into "${survivingItem.name}"`,
      submitLabel: 'Merge duplicate',
      fields: [
        {
          name: 'Duplicate item to absorb (quotes, POs & Zoho IDs move to surviving item)',
          key: 'duplicateItemId',
          type: 'select',
          required: true,
          options: candidates.slice(0, 300).map((it) => ({ value: it.id, label: `${it.name}${it.sku ? ` (${it.sku})` : ''}` })),
        },
      ],
      onSave: async (input) => {
        const res = await vSup.mergeItem(survivingItem.id, input.duplicateItemId)
        support.itemApprovals?.refresh?.()
        Toast(`Merged duplicate into "${survivingItem.name}" (${res?.reassigned?.quotes ?? 0} quotes moved).`)
      },
    })
  }
  const getFilteredItemsData = () => {
    const approval = support.itemApprovals
    const vSup = support.vendor
    const rawItems = (approval?.items?.length ? approval.items : vSup?.items || [])
    const categories = approval?.categories?.length ? approval.categories : vSup?.masters?.itemCategories || []
    const subcategories = approval?.subcategories?.length ? approval.subcategories : vSup?.masters?.itemSubcategories || []
    const units = approval?.units?.length ? approval.units : vSup?.masters?.units || []
    const activeQuotes = (vSup?.activeQuotes || (vSup?.allQuotes || []).filter((q) => !q.superseded))
    const vendorById = new Map((vSup?.vendors || []).map((v) => [v.id, v]))
    const todayIso = new Date().toISOString().slice(0, 10)
    const quotesByItem = new Map()
    for (const q of activeQuotes) {
      const k = q.itemId
      if (!k) continue
      if (!quotesByItem.has(k)) quotesByItem.set(k, [])
      quotesByItem.get(k).push(q)
    }
    const onlyActive = state.forms.items?.['items-only-active'] !== false
    const onlyMulti = Boolean(state.forms.items?.['items-only-multi'])
    const searchQ = String(value('items-311', '') || '').trim().toLowerCase()
    const catFilter = String(value('items-313', 'All categories') || 'All categories')
    const subFilter = String(value('items-350', 'All sub-categories') || 'All sub-categories')
    const catObj = catFilter && catFilter !== 'All categories'
      ? categories.find((c) => c.id === catFilter || String(c.name || '').toLowerCase() === catFilter.toLowerCase())
      : null
    const subObj = subFilter && subFilter !== 'All sub-categories'
      ? subcategories.find((s) => s.id === subFilter || String(s.name || '').toLowerCase() === subFilter.toLowerCase())
      : null
    const catById = new Map(categories.map((c) => [c.id, c]))
    const subById = new Map(subcategories.map((s) => [s.id, s]))
    const unitById = new Map(units.map((u) => [u.id, u]))
    const baseItems = rawItems.filter((it) => it.status !== 'merged' && (!onlyActive || (it.active !== false && it.status !== 'inactive')))
    const filtered = baseItems.filter((it) => {
      if (catObj && it.categoryId !== catObj.id) return false
      if (subObj && it.subcategoryId !== subObj.id) return false
      const iQuotes = quotesByItem.get(it.id) || []
      if (onlyMulti) {
        const distinctVendors = new Set(iQuotes.map((q) => q.vendorId || q.vendor?.id || q.id))
        if (distinctVendors.size < 2) return false
      }
      if (searchQ) {
        const hay = `${it.name || ''} ${it.sku || ''} ${it.hsnCode || it.hsn || ''} ${it.make || ''} ${catById.get(it.categoryId)?.name || ''} ${subById.get(it.subcategoryId)?.name || ''}`.toLowerCase()
        if (!hay.includes(searchQ)) return false
      }
      return true
    })
    const quotedItemCount = baseItems.filter((it) => (quotesByItem.get(it.id) || []).length > 0).length
    const multiQuotedItemCount = baseItems.filter((it) => new Set((quotesByItem.get(it.id) || []).map((q) => q.vendorId || q.vendor?.id || q.id)).size >= 2).length
    const normCounts = baseItems.reduce((acc, it) => {
      const norm = String(it.name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').slice(0, 3).join(' ')
      if (norm.length >= 6) acc[norm] = (acc[norm] || 0) + 1
      return acc
    }, {})
    const probableDuplicates = Object.values(normCounts).filter((c) => c >= 2).length
    return { baseItems, filtered, categories, subcategories, catById, subById, unitById, quotesByItem, vendorById, todayIso, catObj, quotedItemCount, multiQuotedItemCount, probableDuplicates }
  }
  const openKpiDrawer = (keyBase, defaultTitle = '') => {
    const leadRows = Array.isArray(reportsLive?.leadPipeline?.data) ? reportsLive.leadPipeline.data : []
    const visitRows = Array.isArray(reportsLive?.siteCheckins?.data) ? reportsLive.siteCheckins.data : []
    let title = defaultTitle
    let reportId = '1'
    let criterion = null
    let rows = leadRows
    if (keyBase === 446) { title = 'Leads created'; criterion = null; rows = leadRows }
    else if (keyBase === 457) { title = 'Proposals sent'; criterion = [['hasp', 'Yes']]; rows = leadRows.filter((r) => r.hasp === 'Yes') }
    else if (keyBase === 468) { title = 'Won'; criterion = [['status', 'Won']]; rows = leadRows.filter((r) => r.status === 'Won') }
    else if (keyBase === 479) { title = 'Win rate (proposals & won)'; criterion = [['hasp', 'Yes']]; rows = leadRows.filter((r) => r.hasp === 'Yes' || r.status === 'Won') }
    else if (keyBase === 490) { title = 'Saving pipeline / yr'; criterion = [['status', 'Open']]; rows = leadRows.filter((r) => r.status === 'Open') }
    else if (keyBase === 501) { title = 'Visits'; reportId = '6'; criterion = null; rows = visitRows }
    else if (keyBase === 512) { title = 'Days to proposal'; criterion = [['hasp', 'Yes']]; rows = leadRows.filter((r) => r.c && r.pd) }
    const subtitle = `${rptOwner || 'All engineers'} · ${rptState || 'All states'}`
    setKpiDrawer({ open: true, keyBase, title, subtitle, reportId, criterion, rows, exporting: false })
  }

  const exportKpiDrawer = async () => {
    if (!kpiDrawer.open) return
    setKpiDrawer((s) => ({ ...s, exporting: true }))
    try {
      await triggerReportDownload(kpiDrawer.reportId, 'xlsx', rptRange, rptFrom, rptTo, kpiDrawer.criterion)
    } catch (err) {
      Toast(err?.payload?.error?.message || err?.message || 'Excel export failed.')
    } finally {
      setKpiDrawer((s) => ({ ...s, exporting: false }))
    }
  }

  const openKpiInReport = () => {
    const { reportId, title, criterion } = kpiDrawer
    setKpiDrawer((s) => ({ ...s, open: false }))
    void openReportViewer(reportId, reportId === '6' ? 'Site check-ins' : 'Lead pipeline', {
      period: rptRange || '6',
      fromDate: rptFrom,
      toDate: rptTo,
      criterion,
    })
  }

  useEffect(() => {
    if (screen !== 'reports') return undefined
    let active = true
    setReportsLoading(true)
    const dashParams = buildDashboardQueryParams({ range: ['today', 'yesterday', '3', '6', '12'].includes(rptRange) ? rptRange : '6', fromDate: rptFrom, toDate: rptTo })
    Promise.all([
      apiRequest('/reports').catch(() => null),
      apiRequest(`/dashboard?${dashParams}`).catch(() => null),
      runReportById('1', rptRange, rptFrom, rptTo, rptState, rptOwner).catch(() => null),
      runReportById('6', rptRange, rptFrom, rptTo, rptState, rptOwner).catch(() => null),
      runReportById('9', rptRange, rptFrom, rptTo, rptState, rptOwner).catch(() => null),
      runReportById('13', 'all', '', '', '', '').catch(() => null),
      apiRequest('/masters/states?pageSize=100').catch(() => null),
      apiRequest('/employees?pageSize=200').catch(() => null),
      apiRequest('/vendors?pageSize=200').catch(() => null),
      apiRequest('/masters/item-categories?pageSize=100').catch(() => null),
    ]).then(([catRes, dashRes, rpt1, rpt6, rpt9, rpt13, statesRes, empRes, vendorsRes, catsRes]) => {
      if (!active) return
      const list = Array.isArray(catRes?.data ?? catRes) ? (catRes?.data ?? catRes) : []
      if (list.length) setReportsCatalog(list)
      const statesList = Array.isArray(statesRes?.data ?? statesRes?.items) ? (statesRes?.data ?? statesRes?.items) : []
      const empList = Array.isArray(empRes?.data ?? empRes?.items) ? (empRes?.data ?? empRes?.items) : []
      const vendorList = Array.isArray(vendorsRes?.data ?? vendorsRes?.items) ? (vendorsRes?.data ?? vendorsRes?.items) : []
      const catList = Array.isArray(catsRes?.data ?? catsRes?.items) ? (catsRes?.data ?? catsRes?.items) : []
      setReportsMeta({ states: statesList, employees: empList })
      const analytics = computeReportsAnalytics({
        leadRows: Array.isArray(rpt1?.data) ? rpt1.data : [],
        visitRows: Array.isArray(rpt6?.data) ? rpt6.data : [],
        quoteRows: Array.isArray(rpt9?.data) ? rpt9.data : [],
        priceBasisRows: Array.isArray(rpt13?.data) ? rpt13.data : [],
        vendors: vendorList,
        itemCategories: catList,
      })
      setReportsLive({
        dash: dashRes?.data ?? dashRes,
        leadPipeline: rpt1,
        siteCheckins: rpt6,
        vendorQuotes: rpt9,
        priceBases: rpt13,
        analytics,
      })
    }).finally(() => {
      if (active) setReportsLoading(false)
    })
    return () => { active = false }
  }, [screen, rptRange, rptFrom, rptTo, rptState, rptOwner, rptEpoch])
  useEffect(() => {
    if (screen !== 'people-org') return undefined
    let active = true
    OrgChartLoading(true)
    OrgChartError('')
    apiRequest('/organisation/chart')
      .then((res) => { if (active) OrgChart(Array.isArray(res?.data ?? res) ? (res?.data ?? res) : []) })
      .catch((cause) => { if (active) OrgChartError(cause?.payload?.error?.message || cause?.message || 'Could not load organisation chart.') })
      .finally(() => { if (active) OrgChartLoading(false) })
    return () => { active = false }
  }, [screen, orgEpoch])
  const taskSubmitLock = useRef(false)
  const [memberErrors, MemberErrors] = useState({})
  const [memberSaving, MemberSaving] = useState(false)
  const memberSavingRef = useRef(false)
  const memberCreatedRef = useRef(false)
  const [deletePersonTarget, setDeletePersonTarget] = useState(null)
  const handlePersonDeleted = async (deleted) => {
    const label = deleted?.fullName || deletePersonTarget?.fullName || 'Person'
    const wasProfile = screen === 'people-detail'
    setDeletePersonTarget(null)
    Toast(`${label} was permanently deleted.`)
    try {
      await support.people?.refresh?.()
      await ctx.refreshNavCounts?.()
    } catch {}
    if (wasProfile) navigate('/people')
  }
  const renderPeopleDeleteDialog = () => (
    <DeletePersonDialog
      person={deletePersonTarget}
      onClose={() => setDeletePersonTarget(null)}
      onDeleted={handlePersonDeleted}
    />
  )
  const peopleDeleteButton = (person) =>
    canDeletePerson(user, person) ? (
      <button
        type="button"
        className="btn sm native-btn-danger-outline"
        style={{ marginLeft: 6 }}
        aria-label={`Delete ${person.fullName || person.name || 'person'}`}
        onClick={(event) => {
          event.stopPropagation()
          setDeletePersonTarget(person)
        }}
      >
        Delete
      </button>
    ) : null
  const peopleFilters = state.forms['people-shared'] || EMPTY_VALUES
  const peopleEntries = useMemo(() => enrichEmployees(support.people || {}), [support.people])
  const peopleRows = filterAndSortEmployees(peopleEntries, { ...peopleFilters, sort: state.sort.people })
  const peopleKpis = computePeopleKpis(support.people || {})
  const kpiKeys = ['present', 'checked_in', 'late', 'leave', 'absent', 'leave_requests']
  const kpiLabels = ['Present', 'Checked in', 'Late today', 'On leave', 'Absent', 'Leave requests']
  const setPeopleFilter = (key, next) => field('people-shared', key, next)
  const peopleContacts = (entry) => <span className="v4ct">{[['Call', entry.contact.telHref, 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z'], ['WhatsApp', entry.contact.whatsappHref, 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z'], ['Email', entry.contact.mailtoHref, 'M4 4h16v16H4z M4 4l8 8 8-8']].filter(([, href]) => href).map(([label, href, path]) => <a key={label} href={href} title={`${label} ${entry.fullName}`} aria-label={`${label} ${entry.fullName}`} target={label === 'WhatsApp' ? '_blank' : undefined} rel={label === 'WhatsApp' ? 'noopener noreferrer' : undefined} onClick={(event) => event.stopPropagation()}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg></a>)}</span>
  const goPeopleView = (name) => {
    const tab = ({ 'people-cards': 'cards', 'people-att': 'att', 'people-leave': 'leave', 'people-org': 'org', 'people-cal': 'cal' })[name]
    const query = { ...router.query }; delete query.personId; delete query.new
    if (tab) query.tab = tab; else delete query.tab
    View(null)
    router.push({ pathname: '/people', query }, undefined, { shallow: true, scroll: false })
  }
  useEffect(() => {
    if (['people', 'people-cards'].includes(screen) && peopleFilters.view !== screen) field('people-shared', 'view', screen)
  }, [screen, peopleFilters.view, field])
  const calendarMonth = peopleFilters.calendarMonth || support.people?.todayDate?.slice(0, 7) || ''
  const calendarOffice = peopleFilters.calendarOffice || 'All'
  const calendarReady = !!support.people && !support.people.loading
  useEffect(() => {
    if (screen === 'people-cal' && calendarMonth && calendarReady) support.people.loadCalendar(calendarMonth, calendarOffice)
  }, [screen, calendarMonth, calendarOffice, calendarReady, support.people?.loadCalendar, support.people?.dataEpoch])
  function peopleManagerOptions() {
    return crmRecords.reportingManagers(support.people?.employees || [], support.people?.detail?.id).map((employee) => ({ value: employee.id, label: employee.fullName }))
  }
  const sharedTaskFilters = state.forms['task-filters-shared'] || EMPTY_VALUES
  const taskToday = useMemo(() => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date()), [])
  const todayValues = useMemo(() => makeTodayValues(support.today?.data, user, support.today?.loading, support.today?.error), [support.today?.data, support.today?.loading, support.today?.error, user?.fullName])
  const taskFilterValue = (suffix, fallback) => sharedTaskFilters[suffix] ?? values[`${screen}-${suffix}`] ?? fallback
  const taskMemberIds = useMemo(() => {
    if (Array.isArray(sharedTaskFilters.memberIds)) return sharedTaskFilters.memberIds.filter(Boolean)
    return sharedTaskFilters.memberId ? [sharedTaskFilters.memberId] : []
  }, [sharedTaskFilters.memberIds, sharedTaskFilters.memberId])
  const taskMemberOptions = useMemo(
    () => computeMemberOpenCounts(support.task?.tasks || [], support.task?.employees || [], support.task?.statuses || []),
    [support.task?.tasks, support.task?.employees, support.task?.statuses],
  )
  const taskPriorityFilter = sharedTaskFilters.priority ?? filters.priority
  const taskDateMode = taskFilterValue('213', 'due')
  const taskDateRange = taskFilterValue('220', 'any')
  const taskAgeRange = taskFilterValue('238', 'any')
  const taskRows = useMemo(() => filterTasks(support.task?.tasks || [], {
    search: taskFilterValue('208', filters.search),
    dateMode: taskDateMode,
    dateRange: taskDateRange,
    age: taskAgeRange,
    memberIds: taskMemberIds,
    priority: taskPriorityFilter,
    customFrom: sharedTaskFilters.customFrom,
    customTo: sharedTaskFilters.customTo,
  }, { today: taskToday, employees: support.task?.employees, priorities: support.task?.priorities, leads: support.task?.leads }), [support.task?.tasks, support.task?.employees, support.task?.priorities, support.task?.leads, filters.search, taskPriorityFilter, taskDateMode, taskDateRange, taskAgeRange, taskMemberIds, taskToday, sharedTaskFilters])
  const taskCalendarModel = useMemo(() => {
    const calendarRows = filterTasks(support.task?.tasks || [], {
      search: taskFilterValue('208', filters.search), dateMode: taskDateMode, dateRange: taskDateRange, age: taskAgeRange,
      memberIds: taskMemberIds, priority: taskPriorityFilter,
      customFrom: sharedTaskFilters.customFrom, customTo: sharedTaskFilters.customTo,
    }, { today: taskToday, employees: support.task?.employees, priorities: support.task?.priorities, leads: support.task?.leads })
    const [year, month] = taskCalendarMonth.split('-').map(Number)
    const first = new Date(Date.UTC(year, month - 1, 1))
    const offset = (first.getUTCDay() + 6) % 7
    const dayCount = new Date(Date.UTC(year, month, 0)).getUTCDate()
    const cellCount = Math.ceil((offset + dayCount) / 7) * 7
    const dateFor = (task) => taskLocalDate(taskDateMode.includes('creat') ? task.createdAt : taskDateMode.includes('mod') ? task.updatedAt : task.dueDate)
    const rowsByDate = new Map()
    for (const task of calendarRows) {
      const date = dateFor(task)
      if (!date) continue
      if (!rowsByDate.has(date)) rowsByDate.set(date, [])
      rowsByDate.get(date).push(task)
    }
    const cells = Array.from({ length: cellCount }, (_, index) => {
      const date = new Date(Date.UTC(year, month - 1, index - offset + 1)).toISOString().slice(0, 10)
      const tasks = (rowsByDate.get(date) || []).map((task) => {
        const lead = (support.task?.leads || []).find((row) => row.id === task.leadId)
        const priority = taskPriority(task, support.task?.priorities || [])
        const assigneeNames = (task.assigneeIds || []).map((id) => support.task?.employees?.find((employee) => employee.id === id)?.fullName).filter(Boolean).join(', ')
        const status = taskStatus(task, support.task?.statuses || [])
        return { ...task, displayTitle: [task.title || task.code || 'Task', lead?.companyName].filter(Boolean).join(' · '), priority, assigneeNames, done: ['done', 'complete', 'completed', 'closed'].includes(status) }
      })
      return { date, day: Number(date.slice(-2)), inMonth: date.slice(0, 7) === taskCalendarMonth, tasks }
    })
    const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(first)
    return { monthLabel, cells, filteredCount: calendarRows.length, totalCount: (support.task?.tasks || []).length, loading: Boolean(support.task?.loading), today: taskToday }
  }, [support.task?.tasks, support.task?.employees, support.task?.priorities, support.task?.statuses, support.task?.leads, support.task?.loading, taskCalendarMonth, taskFilterValue, filters.search, taskDateMode, taskDateRange, taskAgeRange, taskMemberIds, taskPriorityFilter, taskToday, sharedTaskFilters.customFrom, sharedTaskFilters.customTo])
  const taskAssigneeIds = values['task-assignee-ids'] ?? (['tasks-edit', 'tasks-detail'].includes(screen)
    ? support.task?.detail?.assigneeIds || []
    : user?.employeeId ? [user.employeeId] : [])
  const selectedTaskAssignees = (support.task?.employees || []).filter((employee) => taskAssigneeIds.includes(employee.id))
  const taskDetail = support.task?.detail
  const taskDetailComments = (support.task?.comments || []).filter((comment) => comment.entityId === taskDetail?.id && !comment.deletedAt && taskActivityFilter !== 'updates').slice().sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0))
  const taskDetailReminders = (support.task?.reminders || []).filter((reminder) => reminder.entityId === taskDetail?.id && !reminder.deletedAt && reminder.status !== 'cancelled' && taskActivityFilter !== 'comments').slice().sort((a, b) => Date.parse(b.createdAt || b.scheduledAt || 0) - Date.parse(a.createdAt || a.scheduledAt || 0))
  const taskStatusRow = (support.task?.statuses || []).find((row) => row.id === taskDetail?.statusId || row.systemStateCode === taskDetail?.status || row.code === taskDetail?.status || row.name === taskDetail?.status)
  useEffect(() => {
    if (screen !== 'tasks-detail') return
    const wantsRemind = String(router.query.remind || '') === '1' || /[?&]remind=1(?:&|$)/.test(String(router.asPath || ''))
    if (!wantsRemind || !taskDetail?.id) return
    if (!['admin', 'manager'].includes(String(user?.roleCode || '').toLowerCase())) return
    setReminderModal({ open: true, entityType: 'tasks', items: [taskDetail] })
  }, [screen, router.query.remind, router.asPath, taskDetail?.id, user?.roleCode])
  const taskStatusSelectId = taskStatusRow?.id || ''
  const taskDetailLead = (support.task?.leads || []).find((lead) => lead.id === taskDetail?.leadId)
  const formatTaskDate = (date) => date ? new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(date.length === 10 ? `${date}T12:00:00` : date)) : '—'
  const formatTaskDateTime = (date) => date ? new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date(date)) : '—'
  const taskDisplayStatus = taskStatusRow?.name || taskDetail?.status || '—'
  const taskDueDate = taskManagementData.localDate(taskDetail?.dueDate)
  const taskOverdueDays = taskDueDate && taskDueDate < taskToday ? Math.floor((Date.parse(`${taskToday}T00:00:00Z`) - Date.parse(`${taskDueDate}T00:00:00Z`)) / 86400000) : 0
  const taskCreator = (support.task?.employees || []).find((employee) => employee.id === taskDetail?.createdBy)
  const taskCommentAuthor = (comment) => (support.task?.employees || []).find((employee) => employee.id === comment.createdBy || employee.id === comment.ownerId)?.fullName || comment.ownerName || 'Team member'
  const recordId =
    router.query.leadId || router.query.vendorId || router.query.personId || router.query.taskId
  const visitRecords = support.lead?.related?.visits || []

  const fv = (suffix, fallback = '') => values[`${screen}-${suffix}`] ?? values[`field-activity-${suffix}`] ?? fallback
  const fieldDateKey = screen === 'field-activity' ? 'field-activity-204' : screen === 'field-activity-checkins' ? 'field-activity-checkins-879' : screen === 'field-activity-report' ? 'field-activity-report-1238' : 'field-activity-perf-1732'
  const fieldToday = taskToday
  const rawFieldDate = values[fieldDateKey] || fv('204') || fv('879') || fv('1238') || fv('1732') || fieldToday
  const fieldDate = String(rawFieldDate).match(/^(\d{4}-\d{2}-\d{2})(?:$|[T\s])/)?.[1] || fieldToday
  const perfRange = screen === 'field-activity-perf'
    ? resolvePerfDateRange(fieldPerfPreset, fieldToday, { date: fieldDate, fromDate: fv('1737'), toDate: fv('1740') })
    : { fromDate: fieldDate, toDate: fieldDate }
  const fieldFromDate = perfRange.fromDate
  const fieldToDate = perfRange.toDate
  const fieldEmployeeSelection = fv('1773') || ''
  const fieldEmployeeId = /^[0-9a-f-]{36}$/i.test(fv('live-employee')) ? fv('live-employee') : /^[0-9a-f-]{36}$/i.test(fv('report-employee')) ? fv('report-employee') : ''
  const fieldManagerId = /^[0-9a-f-]{36}$/i.test(fieldEmployeeSelection) ? fieldEmployeeSelection : ''
  const fieldOfficeSelection = fv('1761') || ''
  const fieldOfficeId = /^[0-9a-f-]{36}$/i.test(fieldOfficeSelection) ? fieldOfficeSelection : ''
  const fieldStatus = fv('1785') || ''
  const fieldSearch = screen === 'field-activity-checkins' ? fv('980') : screen === 'field-activity' ? fv('live-search') : fv('1757')
  const activeLeadVisit = findActiveVisit(visitRecords)
  const visitPhotoInputRef = useRef(null)
  const visitRecorderRef = useRef(null)
  const visitFilePreviews = useMemo(() => visitFiles.map((file) => ({ file, url: typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(file) : '' })), [visitFiles])
  useEffect(() => {
    return () => {
      visitFilePreviews.forEach((item) => {
        if (item.url && typeof URL !== 'undefined' && URL.revokeObjectURL) URL.revokeObjectURL(item.url)
      })
    }
  }, [visitFilePreviews])
  const selected = support.lead?.detail || (support.lead ? null :
    (state.records[module] || []).find((r) => r.id === recordId) ||
    (module === 'leads' ? seed.leads : module === 'tasks' ? seed.tasks : [])?.find((r) => r.id === recordId))
  const initials = (user?.fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((x) => x[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  const leadLoadList = support.lead?.loadList
  const leadOptions = support.lead?.options
  const leadEmployees = support.lead?.employees || []
  const leadStates = support.lead?.states || []
  useEffect(() => {
    ContactFiles([])
    ContactFilter('All')
    VisitPosition(null)
    VisitCollapsed(false)
    VisitLocationMessage('')
    field(screen, 'lead-detail-live-visit-outcome', '')
    field(screen, 'lead-detail-live-visit-result', '')
    field(screen, 'lead-detail-live-visit-next', '')
    field(screen, 'lead-detail-live-visit-next-text', '')
    field(screen, 'lead-detail-live-visit-achievement', '')
    field(screen, 'lead-detail-live-visit-follow-up', '')
    field(screen, 'lead-detail-live-visit-notes', '')
    VisitFiles([])
  }, [support.lead?.detail?.id, field, screen])
  useEffect(() => {
    if (!activeLeadVisit?.checkInAt) return undefined
    VisitNow(Date.now())
    const timer = setInterval(() => VisitNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [activeLeadVisit?.id, activeLeadVisit?.checkInAt])
  useEffect(() => {
    if (!screen.startsWith('field-activity')) return undefined
    if (screen === 'field-activity-perf' && fieldFromDate > fieldToDate) {
      FieldActivityError('From date must be on or before To date.')
      return undefined
    }
    let current = true
    let timer
    const load = async () => {
      FieldActivityLoading(true)
      try {
        const summaryParams = new URLSearchParams()
        if (screen === 'field-activity-perf') {
          if (fieldFromDate) summaryParams.set('fromDate', fieldFromDate)
          if (fieldToDate) summaryParams.set('toDate', fieldToDate)
        } else if (fieldDate) summaryParams.set('date', fieldDate)
        if (fieldEmployeeId) summaryParams.set('employeeId', fieldEmployeeId)
        if (fieldManagerId) summaryParams.set('managerId', fieldManagerId)
        if (fieldOfficeId) summaryParams.set('officeId', fieldOfficeId)
        const managerParams = new URLSearchParams(summaryParams)
        managerParams.delete('managerId')
        const locationQuery = new URLSearchParams()
        if (fieldEmployeeId) locationQuery.set('employeeId', fieldEmployeeId)
        if (fieldOfficeId) locationQuery.set('officeId', fieldOfficeId)
        const [summaryResponse, managerSummaryResponse, visitsResponse, fieldLiveResponse, trackingLiveResponse, leadResponse, officesResponse, attendanceResponse, attendanceSummaryResponse, fieldPolicyResponse] = await Promise.all([
          apiRequest(`/field/${screen === 'field-activity-perf' ? 'performance' : 'day-report'}?${summaryParams.toString()}`),
          fieldManagerId
            ? apiRequest(`/field/${screen === 'field-activity-perf' ? 'performance' : 'day-report'}?${managerParams.toString()}`)
            : Promise.resolve(null),
          apiRequest(`/visits?page=1&pageSize=200&fromDate=${encodeURIComponent(fieldFromDate)}&toDate=${encodeURIComponent(fieldToDate)}${fieldEmployeeId ? `&employeeId=${encodeURIComponent(fieldEmployeeId)}` : ''}`),
          apiRequest(`/field/live?${locationQuery.toString()}`).catch(() => null),
          apiRequest(`/tracking/live?${locationQuery.toString()}`).catch(() => null),
          apiRequest('/leads?page=1&pageSize=200').catch(() => null),
          apiRequest('/offices').catch(() => null),
          screen === 'field-activity-checkins' ? apiRequest(`/attendance?date=${encodeURIComponent(fieldDate)}`).catch(() => null) : Promise.resolve(null),
          screen === 'field-activity-checkins' ? apiRequest(`/attendance/summary?date=${encodeURIComponent(fieldDate)}`).catch(() => null) : Promise.resolve(null),
          apiRequest('/settings/field-policy').catch(() => null),
        ])
        const summary = listFromResponse(summaryResponse)
        const visits = listFromResponse(visitsResponse)
        const fieldLive = listFromResponse(fieldLiveResponse)
        const trackingLive = listFromResponse(trackingLiveResponse)
        const leads = listFromResponse(leadResponse)
        const offices = listFromResponse(officesResponse)
        const attendance = listFromResponse(attendanceResponse)
        const attendanceSummary = attendanceSummaryResponse?.data || attendanceSummaryResponse || null
        const fieldPolicy = fieldPolicyResponse?.data || fieldPolicyResponse || null
        const managerSummary = managerSummaryResponse ? listFromResponse(managerSummaryResponse) : summary
        const managers = [...new Map(managerSummary.filter((row) => row.managerId && row.managerName).map((row) => [row.managerId, { id: row.managerId, name: row.managerName }])).values()].sort((a, b) => a.name.localeCompare(b.name))
        const permittedEmployeeIds = new Set(summary.map((row) => row.employeeId))
        const visibleVisits = fieldManagerId ? visits.filter((visit) => permittedEmployeeIds.has(visit.employeeId)) : visits
        const visibleLocations = mergeLiveLocations(trackingLive, fieldLive, permittedEmployeeIds.size ? permittedEmployeeIds : null)
        if (current) {
          FieldActivity({ summaries: Array.isArray(summary) ? summary : [], visits: Array.isArray(visibleVisits) ? visibleVisits : [], locations: visibleLocations, leads: Array.isArray(leads) ? leads : [], offices: Array.isArray(offices) ? offices : [], attendance: Array.isArray(attendance) ? attendance : [], attendanceSummary, fieldPolicy, managers })
          FieldUpdatedAt(Date.now())
          FieldActivityError('')
          SelectedFieldEmployeeId((prev) => {
            if (prev && permittedEmployeeIds.has(prev)) return prev
            return summary[0]?.employeeId || visibleLocations[0]?.employeeId || ''
          })
          if (screen === 'field-activity-report' && summary.length) {
            Promise.all(
              summary.map((row) =>
                apiRequest(`/field/routes/${encodeURIComponent(row.employeeId)}?fromDate=${encodeURIComponent(fieldDate)}&toDate=${encodeURIComponent(fieldDate)}`)
                  .then((res) => [row.employeeId, res?.data || res || null])
                  .catch(() => [row.employeeId, null]),
              ),
            ).then((entries) => {
              if (current) FieldRoutesByEmployee(Object.fromEntries(entries.filter(([, val]) => val)))
            })
          } else if (screen === 'field-activity-report') {
            FieldRoutesByEmployee({})
          }
        }
      } catch (cause) {
        if (current) {
          FieldActivity(null)
          FieldActivityError(cause?.payload?.error?.message || cause?.message || 'Could not load field activity.')
        }
      } finally {
        if (current) FieldActivityLoading(false)
      }
    }
    load()
    timer = setInterval(load, 60000)
    let socket = null
    if (screen === 'field-activity' && typeof window !== 'undefined') {
      socket = io(`${socketOrigin()}/tracking`, { withCredentials: true, reconnection: true })
      socket.on('connect', () => { if (current) { FieldSocketState('Connected'); load() } })
      socket.on('disconnect', () => { if (current) FieldSocketState('Reconnecting') })
      socket.on('connect_error', () => { if (current) FieldSocketState('Reconnecting') })
      socket.on('tracking:error', () => { if (current) FieldSocketState('Offline') })
      socket.on('tracking:location', (point) => {
        if (!current) return
        FieldActivity((prev) => {
          if (!prev) return prev
          const permitted = new Set((prev.summaries || []).map((s) => s.employeeId))
          if (permitted.size && !permitted.has(point?.employeeId)) return prev
          const exists = (prev.locations || []).some((l) => l.employeeId === point?.employeeId)
          const nextLocations = exists
            ? applyLocation(prev.locations, point)
            : mergeLiveLocations([point], prev.locations, permitted.size ? permitted : null)
          return { ...prev, locations: nextLocations }
        })
        FieldUpdatedAt(Date.now())
      })
      socket.on('tracking:status', (update) => {
        if (!current || !update?.employeeId) return
        FieldActivity((prev) => prev ? {
          ...prev,
          locations: (prev.locations || []).map((row) => row.employeeId === update.employeeId ? { ...row, status: update.status } : row),
        } : prev)
      })
    }
    return () => { current = false; if (timer) clearInterval(timer); if (socket) socket.disconnect() }
  }, [screen, fieldFromDate, fieldToDate, fieldEmployeeId, fieldManagerId, fieldOfficeId, fieldDate, fieldRefreshEpoch, fieldMutationEpoch])
  useEffect(() => {
    if (screen !== 'system-activity') return undefined
    if (!canViewSystemActivity(user)) {
      SysActivity(null)
      SysActivityError('System activity audit logs require Admin or activity approval permission.')
      SysActivityLoading(false)
      return undefined
    }
    let current = true
    SysActivityLoading(true)
    const params = new URLSearchParams({ page: '1', pageSize: '200', sortOrder: sysActivitySort })
    const actDate = values['system-activity-289'] || ''
    const actActor = values['system-activity-308'] || ''
    const actModule = values['system-activity-331'] || ''
    const actAction = values['system-activity-358'] || ''
    const actOffice = values['system-activity-office'] || ''
    const actSearch = values['system-activity-188'] || ''
    if (actDate) { params.set('fromDate', actDate); params.set('toDate', actDate) }
    if (actActor && actActor !== 'All') params.set('actorId', actActor)
    if (actModule && actModule !== 'All') params.set('moduleCode', actModule)
    if (actAction && actAction !== 'All') params.set('actionCode', actAction)
    if (actOffice && actOffice !== 'All') params.set('officeId', actOffice)
    if (actSearch) params.set('search', actSearch)
    Promise.all([
      apiRequest(`/activity?${params.toString()}`),
      apiRequest('/employees?page=1&pageSize=200').catch(() => null),
      apiRequest('/offices').catch(() => null),
      apiRequest('/notifications?page=1&pageSize=100').catch(() => null),
    ])
      .then(([actRes, empRes, offRes, notifRes]) => {
        if (!current) return
        const rawEvents = listFromResponse(actRes)
        const employees = listFromResponse(empRes)
        const offices = listFromResponse(offRes)
        const notifications = listFromResponse(notifRes)
        const employeesById = new Map(employees.map((e) => [e.id, e]))
        const officesById = new Map(offices.map((o) => [o.id, o]))
        const events = rawEvents.map((ev) => normalizeActivityEvent(ev, { employeesById, officesById }))
        const total = Number(actRes?.meta?.total ?? actRes?.data?.meta?.total ?? events.length)
        SysActivity({ events, employees, offices, total })
        SysNotifications(Array.isArray(notifications) ? notifications : [])
        SysActivityError('')
      })
      .catch((cause) => {
        if (!current) return
        SysActivity(null)
        SysActivityError(cause?.payload?.error?.message || cause?.message || 'Could not load system activity logs.')
      })
      .finally(() => {
        if (current) SysActivityLoading(false)
      })
    return () => { current = false }
  }, [screen, user?.id, user?.roleCode, sysActivitySort, sysActivityRefresh, values['system-activity-289'], values['system-activity-308'], values['system-activity-331'], values['system-activity-358'], values['system-activity-office'], values['system-activity-188']])
  useEffect(() => {
    if (screen !== 'field-activity' || !selectedFieldEmployeeId) {
      FieldRouteData(null)
      FieldReplayPlaying(false)
      return undefined
    }
    let active = true
    FieldReplayPlaying(false)
    apiRequest(`/field/routes/${encodeURIComponent(selectedFieldEmployeeId)}?fromDate=${encodeURIComponent(fieldDate)}&toDate=${encodeURIComponent(fieldDate)}`)
      .then((res) => { if (active) FieldRouteData(res?.data || res || null) })
      .catch(() => { if (active) FieldRouteData(null) })
    return () => { active = false }
  }, [screen, selectedFieldEmployeeId, fieldDate])
  useEffect(() => {
    if (screen !== 'field-activity-perf' || !expandedPerfEmployeeId || fieldFromDate !== fieldToDate) {
      ExpandedPerfRoute(null)
      return undefined
    }
    let active = true
    apiRequest(`/field/routes/${encodeURIComponent(expandedPerfEmployeeId)}?fromDate=${encodeURIComponent(fieldFromDate)}&toDate=${encodeURIComponent(fieldToDate)}`)
      .then((res) => { if (active) ExpandedPerfRoute(res?.data || res || null) })
      .catch(() => { if (active) ExpandedPerfRoute(null) })
    return () => { active = false }
  }, [screen, expandedPerfEmployeeId, fieldFromDate, fieldToDate])
  useEffect(() => {
    if (!fieldReplayPlaying || screen !== 'field-activity') return undefined
    const pts = fieldRouteData?.points || []
    if (!pts.length) {
      FieldReplayPlaying(false)
      return undefined
    }
    const step = Math.max(25, Math.ceil(1000 / Math.max(pts.length, 10)))
    let current = Number(values['field-activity-646'] ?? 0)
    if (current >= 1000) current = 0
    const timer = setInterval(() => {
      current = Math.min(1000, current + step)
      field('field-activity', 'field-activity-646', String(current))
      if (current >= 1000) {
        clearInterval(timer)
        FieldReplayPlaying(false)
      }
    }, 300)
    return () => clearInterval(timer)
  }, [fieldReplayPlaying, screen, fieldRouteData])
  useEffect(() => () => {
    const session = visitRecorderRef.current
    if (session?.recorder) {
      session.recorder.onstop = null
      if (session.recorder.state === 'recording') session.recorder.stop()
    }
    session?.stream?.getTracks?.().forEach((track) => track.stop())
  }, [])
  useEffect(() => () => visitFilePreviews.forEach(({ url }) => { if (url) URL.revokeObjectURL(url) }), [visitFilePreviews])
  function toggleLeadScope(scope) {
    LeadScopes((current) => current.includes(scope) ? current.filter((item) => item !== scope) : [...current, scope])
  }
  function leadScopeActive(scope) { return leadScopes.includes(scope) }
  const lastLeadListKeyRef = useRef('')
  useEffect(() => {
    if (!openLeadMenuId && !stageOverflowOpen) return undefined
    const close = () => { OpenLeadMenuId(''); StageOverflowOpen(false) }
    const onKey = (event) => { if (event.key === 'Escape') { OpenLeadMenuId(''); StageOverflowOpen(false) } }
    window.addEventListener('click', close)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('click', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [openLeadMenuId, stageOverflowOpen])
  useEffect(() => {
    if (screen !== 'lead-detail') return
    field('lead-detail', 'lead-detail-709', undefined)
    field('lead-detail', 'lead-detail-879', undefined)
    field('lead-detail', 'lead-detail-804', undefined)
  }, [screen, support.lead?.detail?.id])
  useEffect(() => {
    if (!support.lead || !['leads', 'leads-retail', 'leads-teaas'].includes(screen)) {
      lastLeadListKeyRef.current = ''
      return undefined
    }
    const hasFacetFilter = Boolean(
      filters.facets.leadStageId || filters.facets.leadOwnerId || filters.facets.leadStateId ||
      filters.facets.leadFuelId || filters.facets.leadPlantTypeId || filters.facets.leadPriorityBand
    )
    const buildParams = () => {
      const params = {}
      if (filters.search) params.search = filters.search
      const source = leadOptions || {}
      const findId = (kind, value) => (source[kind] || []).find((row) => row.id === value || row.name === value || row.code === value)?.id
      const stageId = filters.facets.leadStageId ? findId('lead-stages', filters.facets.leadStageId) : undefined
      if (stageId) params.stageId = stageId
      const ownerId = filters.facets.leadOwnerId === 'unassigned'
        ? 'unassigned'
        : filters.facets.leadOwnerId
          ? leadEmployees.find((row) => row.id === filters.facets.leadOwnerId || row.fullName === filters.facets.leadOwnerId)?.id
          : undefined
      if (ownerId) params.ownerId = ownerId
      const stateId = filters.facets.leadStateId ? leadStates.find((row) => row.id === filters.facets.leadStateId || row.name === filters.facets.leadStateId || row.code === filters.facets.leadStateId)?.id : undefined
      if (stateId) params.stateId = stateId
      const fuelId = filters.facets.leadFuelId ? findId('fuels', filters.facets.leadFuelId) : undefined
      if (fuelId) params.fuelId = fuelId
      const plantTypeId = filters.facets.leadPlantTypeId ? findId('plant-types', filters.facets.leadPlantTypeId) : undefined
      if (plantTypeId) params.plantTypeId = plantTypeId
      if (filters.facets.leadPriorityBand) params.priorityBand = filters.facets.leadPriorityBand
      const wanted = screen === 'leads' ? 'industrial' : screen === 'leads-retail' ? 'retail' : 'teaas'
      const leadType = (source['lead-types'] || []).find((row) => {
        const value = String(row.code || row.name || '').toLowerCase()
        return wanted === 'industrial' ? value === 'ind' || value.includes('industrial') : wanted === 'teaas' ? value.includes('teaas') || value.includes('saas') : value.includes(wanted)
      })
      if (leadType?.id) params.leadTypeId = leadType.id
      return params
    }
    const params = buildParams()
    const key = `${screen}|${JSON.stringify(params)}`
    // Avoid firing a duplicate unfiltered -> leadTypeId-only refetch when leadOptions resolves and no facet filter is active;
    // leadListRecords() already filters by segment on the client.
    if (lastLeadListKeyRef.current && !hasFacetFilter && !filters.search && lastLeadListKeyRef.current.startsWith(`${screen}|{}`)) {
      return undefined
    }
    if (lastLeadListKeyRef.current === key) return undefined
    const run = () => {
      lastLeadListKeyRef.current = key
      leadLoadList(params).catch(() => {})
    }
    if (!filters.search) {
      run()
      return undefined
    }
    const timer = setTimeout(run, 250)
    return () => clearTimeout(timer)
  }, [screen, filters.search, filters.facets, leadLoadList, leadOptions, leadEmployees, leadStates])
  function value(key, fallback) {
    if (key === 'people-new-205') return values[key] ?? support.people?.todayDate ?? ''
    if (/^people(?:-cards)?-250$/.test(key)) return peopleFilters.search || ''
    if (/^people(?:-cards)?-259$/.test(key)) return peopleFilters.officeId || 'All'
    if (key === 'people-att-248') return support.people?.attendanceDate || support.people?.todayDate || ''
    if (screen === 'priority' && support.priority) return support.priority.value(key, fallback)
    if (screen === 'tasks-new' && router.query.leadId) {
      const targetLeadId = String(router.query.leadId)
      const linkedLead = (support.task?.leads || []).find((l) => String(l.id) === targetLeadId)
      if (key === 'tasks-new-248') return values[key] ?? targetLeadId
      if (key === 'tasks-new-191' && linkedLead) return values[key] ?? `Follow up · ${linkedLead.companyName || linkedLead.customerName || linkedLead.code || 'Lead'}`
      if (key === 'tasks-new-232') return values[key] ?? 'Medium'
      if (key === 'tasks-new-244') {
        if (values[key]) return values[key]
        const fu = String(linkedLead?.nextFollowUpDate || '').slice(0, 10)
        if (fu && fu >= taskToday) return fu
        const d = new Date(`${taskToday}T00:00:00Z`)
        d.setUTCDate(d.getUTCDate() + 2)
        return d.toISOString().slice(0, 10)
      }
      if (key === 'tasks-new-204' && linkedLead) {
        if (values[key]) return values[key]
        const ownerEmp = (support.task?.employees || []).find((e) => e.id === linkedLead.ownerId || (linkedLead.ownerName && String(e.fullName || '').toLowerCase() === String(linkedLead.ownerName).toLowerCase()))
        if (ownerEmp?.id) return ownerEmp.id
      }
    }
    if (screen === 'tasks-new' && key === 'tasks-new-244') {
      const dueDate = String(values[key] ?? fallback ?? '')
      return dueDate >= taskToday ? dueDate : taskToday
    }
    if (screen === 'tasks-detail' && key === 'tasks-detail-193') return taskStatusSelectId
    if (module === 'tasks') {
      const match = /-(208|213|220|238)$/.exec(key)
      if (match && sharedTaskFilters[match[1]] !== undefined) return sharedTaskFilters[match[1]]
    }
    if (screen.startsWith('field-activity') && ['204', '879', '1238', '1732'].includes(key.slice(key.lastIndexOf('-') + 1)) && values[key] === undefined) return fieldToday
    if (screen === 'dashboard' && key === 'dashboard-177') {
      const selected = values[key] ?? fallback ?? '6'
      return ({ Today: 'today', Yesterday: 'yesterday', 'Last week': 'lastweek', 'Last 3 months': '3', 'Last 6 months': '6', 'Last 12 months': '12', 'Custom dates…': 'custom' })[selected] || selected
    }
    if (values[key] !== undefined) return values[key]
    if (screen === 'tasks-edit' && support.task?.detail) {
      const task = support.task.detail
      if (key === 'tasks-new-191') return task.title || ''
      if (key === 'tasks-new-232') {
        const priority = (support.task.priorities || []).find((row) => row.id === task.priorityId)
        return priority?.name || priority?.code || 'Medium'
      }
      if (key === 'tasks-new-244') return String(task.dueDate || '').slice(0, 10)
      if (key === 'tasks-new-248') return task.leadId || ''
      if (key === 'tasks-new-360') return task.description || ''
    }
    if (screen === 'vendor-page' && key === 'vendor-page-768' && support.vendor?.detail) {
      return support.vendor.detail.notes || ''
    }
    if (screen === 'vendor-form') {
      const editVendorId = String(router.query.vendorId || (router.asPath || '').match(/\/vendor\/([^/?#]+)\/edit/i)?.[1] || '')
      if (editVendorId && support.vendor?.detail?.id && String(support.vendor.detail.id) === editVendorId) {
      const v = support.vendor.detail
      const m = support.vendor.masters || {}
      const catName = v.categoryName || (Array.isArray(v.categoryIds) ? (m.vendorCategories || []).find((c) => c.id === v.categoryIds[0])?.name : '') || ''
      const typeName = v.vendorTypeName || (m.vendorTypes || []).find((t) => t.id === v.vendorTypeId)?.name || ''
      const stateName = v.stateName || (m.states || []).find((s) => s.id === v.stateId)?.name || ''
      const isAdminUser = user?.roleCode === 'Admin'
      const bank = support.vendor.detailBank || v.bankDetails || null
      const bankLine = isAdminUser && bank ? [bank.bankName, bank.accountNumber, bank.ifsc].filter(Boolean).join(' · ') : ''
      const editMap = {
        'vendor-form-192': v.name || '',
        'vendor-form-199': catName || fallback || 'Pipeline & fittings',
        'vendor-form-245': typeName || fallback || 'Manufacturer / OEM',
        'vendor-form-261': v.gstin || '',
        'vendor-form-266': v.pan || '',
        'vendor-form-271': v.udyam || v.msmeNumber || '',
        'vendor-form-276': v.approvalNotes || '',
        'vendor-form-281': v.establishedYear || v.yearEstablished ? String(v.establishedYear || v.yearEstablished) : '',
        'vendor-form-286': Array.isArray(v.brands) ? v.brands.join(', ') : (v.brands || ''),
        'vendor-form-291': Array.isArray(v.deliveryAreas) ? v.deliveryAreas.join(', ') : (v.deliveryAreas || ''),
        'vendor-form-296': v.address || '',
        'vendor-form-301': v.city || '',
        'vendor-form-305': stateName || fallback || 'Telangana',
        'vendor-form-317': v.contactName || '',
        'vendor-form-321': v.designation || '',
        'vendor-form-325': v.phone || '',
        'vendor-form-330': v.email || '',
        'vendor-form-334': v.alternatePhone || '',
        'vendor-form-338': v.website || '',
        'vendor-form-563': v.creditLimit != null ? String(v.creditLimit) : '',
        'vendor-form-568': v.priceValidity || '',
        'vendor-form-573': v.freightTerms || v.minimumOrderQuantity || '',
        'vendor-form-578': [v.warrantyTerms, v.afterSalesTerms].filter(Boolean).join(' · '),
        'vendor-form-583': v.returnTerms || '',
        'vendor-form-588': v.leadTimeDays != null ? String(v.leadTimeDays) : '',
        'vendor-form-593': v.paymentTerms || fallback || 'Against PI',
        'vendor-form-608': v.status || 'Active',
        'vendor-form-623': bankLine,
        'vendor-form-635': v.notes || '',
      }
      if (Object.prototype.hasOwnProperty.call(editMap, key)) return editMap[key]
      }
    }
    if (screen === 'dashboard' && ['dashboard-193', 'dashboard-194'].includes(key)) {
      const current = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
      if (key === 'dashboard-194') return current
      const start = new Date(`${current}T00:00:00Z`)
      start.setUTCDate(1)
      start.setUTCMonth(start.getUTCMonth() - 6)
      return start.toISOString().slice(0, 10)
    }
    if (screen === 'lead-form' && !(router.query.leadId || router.query.id) && /\/new(?:\?|$)/.test(router.asPath || '') && key !== 'lead-form-type') return ''
    if (key === 'lead-form-type' && support.lead) {
      if (values['lead-form-type']) return values['lead-form-type']
      if (router.query.type) return router.query.type
      const detailType = support.lead.options?.['lead-types']?.find((row) => row.id === support.lead.detail?.leadTypeId)
      const code = String(detailType?.code || detailType?.name || '').toLowerCase()
      if (code.includes('retail')) return 'retail'
      if (code.includes('teaas')) return 'teaas'
      return 'ind'
    }
    const lead = screen === 'lead-form' ? support.lead?.detail : null
    if (screen === 'lead-detail' && key === 'lead-detail-709') return support.lead?.detail?.followUpDate ? String(support.lead.detail.followUpDate).slice(0, 10) : ''
    if (lead) {
      const leadFieldMap = {
        'lead-form-212': 'sourceId', 'lead-form-237': 'companyName', 'lead-form-244': 'plantTypeId', 'lead-form-372': 'otherPlantType', 'lead-form-377': 'gstin', 'lead-form-386': 'city',
        'lead-form-407': 'stateId', 'lead-form-412': 'contactName', 'lead-form-417': 'designation', 'lead-form-424': 'phone',
        'lead-form-429': 'email', 'lead-form-434': 'ownerId', 'lead-form-453': 'retailBusinessTypeId', 'lead-form-483': 'existingVendorName',
        'lead-form-527': 'biomassTypeId', 'lead-form-555': 'fuelId', 'lead-form-543': 'tenureYears',
        'lead-form-555': 'fuelId', 'lead-form-657': 'fuelId', 'lead-form-719': 'otherFuel', 'lead-form-759': 'otherEquipment',
        'lead-form-618': 'currentFuelUnitId', 'lead-form-617': 'currentFuelQuantity', 'lead-form-628': 'currentFuelPrice',
        'lead-form-632': 'steamTariff', 'lead-form-636': 'heatTariff',
        'lead-form-786': 'dailyConsumption', 'lead-form-801': 'monthlyConsumption', 'lead-form-815': 'customerFuelPrice',
        'lead-form-824': 'operatingHoursPerDay', 'lead-form-829': 'workingDaysPerMonth', 'lead-form-836': 'consumptionNotes',
        'lead-form-850': 'stageId', 'lead-form-857': 'followUpDate', 'lead-form-866': 'notes',
      }
      if (key === 'lead-form-daily-max') return lead.dailyConsumptionMax ?? ''
      if (key === 'lead-form-396') return [lead.siteLatitude, lead.siteLongitude].filter((part) => part != null).join(', ')
      if (key === 'lead-form-507') return lead.thermalEquipment?.[0]?.equipmentTypeId || ''
      if (key === 'lead-form-737') return lead.equipment?.[0]?.equipmentTypeId || ''
      if (key === 'lead-form-244' && !lead.plantTypeId && lead.otherPlantType) return 'other'
      if (['lead-form-555', 'lead-form-657'].includes(key) && !lead.fuelId && lead.otherFuel) return 'other'
      if (key === 'lead-form-407') {
        const matchedState = (support.lead?.states || []).find((s) => s.id === lead.stateId)
        return matchedState?.name || lead.stateName || (lead.stateId && !/^[0-9a-f-]{36}$/i.test(String(lead.stateId)) ? lead.stateId : '')
      }
      if (key === 'lead-form-543') return lead.tenureYears ? `${lead.tenureYears} years` : ''
      if (leadFieldMap[key]) return lead[leadFieldMap[key]] ?? ''
    }
    return (
      (router.asPath?.includes('/new') &&
      !fields.find((f) => f.key === key)?.options &&
      typeof fallback === 'string'
        ? ''
        : fallback)
    )
  }
  const dashboardRangeValue = value('dashboard-177', '6')
  const dashboardRange = ({ Today: 'today', Yesterday: 'yesterday', 'Last week': 'lastweek', 'Last 3 months': '3', 'Last 6 months': '6', 'Last 12 months': '12', 'Custom dates…': 'custom' })[dashboardRangeValue] || dashboardRangeValue
  const dashboardFrom = value('dashboard-193', '')
  const dashboardTo = value('dashboard-194', '')
  const dashboardOfficeId = value('dashboard-office', '')
  const dashboardOwnerId = value('dashboard-owner', '')
  const dashboardStateId = value('dashboard-state', '')
  const dashboardLeadTypeId = value('dashboard-lead-type', '')
  useEffect(() => {
    if (screen !== 'dashboard') return undefined
    const params = buildDashboardQueryParams({
      range: dashboardRange || '6',
      fromDate: dashboardFrom,
      toDate: dashboardTo,
      officeId: dashboardOfficeId,
      ownerId: dashboardOwnerId,
      stateId: dashboardStateId,
      leadTypeId: dashboardLeadTypeId,
    })
    let current = true
    const seq = ++dashboardRequestSeqRef.current
    DashboardLoading(true)
    DashboardError('')
    apiRequest(`/dashboard?${params}`)
      .then((response) => {
        if (current && seq === dashboardRequestSeqRef.current) Dashboard(response?.data ?? response)
      })
      .catch((cause) => {
        if (!current || seq !== dashboardRequestSeqRef.current) return
        DashboardError(cause?.payload?.error?.message || cause?.message || 'Could not load dashboard data.')
      })
      .finally(() => { if (current && seq === dashboardRequestSeqRef.current) DashboardLoading(false) })
    return () => { current = false }
  }, [screen, dashboardRange, dashboardFrom, dashboardTo, dashboardOfficeId, dashboardOwnerId, dashboardStateId, dashboardLeadTypeId, dashboardEpoch])
  function leadFormChecked(key, defaultValue) {
    if (values[key] !== undefined) return !!values[key]
    if (screen === 'lead-form' && support.lead?.detail?.proposedFuelIds && ['lead-form-519', 'lead-form-522'].includes(key)) {
      const decoded = decodeTeaasProposedFuels(leadOptions?.fuels, support.lead.detail.proposedFuelIds)
      return key === 'lead-form-519' ? decoded.gasChecked : decoded.biomassChecked
    }
    return !!defaultValue
  }
  function leadConsumptionUnitChoices() {
    const selected = value('lead-form-type', router.query.type || 'ind')
    const fuelCandidate = value(selected === 'teaas' ? 'lead-form-555' : 'lead-form-657', support.lead?.detail ? '' : 'Furnace oil (FO)')
    const fuelId = leadOptionValue('fuels', fuelCandidate)
    const fuel = (leadOptions?.fuels || []).find((row) => row.id === fuelId)
    const units = leadOptions?.units || []
    const base = units.find((row) => row.id === fuel?.unitId)
    if (!base) return units.filter((row) => ['L', 'KL'].includes(String(row.code).toUpperCase()))
    const family = (row) => String(row.baseUnitCode || row.code || '').toUpperCase()
    const compatible = units.filter((row) => row.dimension === base.dimension && family(row) === family(base))
    if (base.dimension === 'volume' && family(base) === 'L') {
      const litre = compatible.find((row) => String(row.code).toUpperCase() === 'L')
      const kilolitre = compatible.find((row) => String(row.code).toUpperCase() === 'KL')
      if (litre && kilolitre) return [litre, kilolitre]
    }
    return [base, ...compatible.filter((row) => row.id !== base.id)].slice(0, 2)
  }
  function leadConsumptionUnit(period) {
    const unitKey = period === 'daily' ? 'lead-daily-unit-id' : 'lead-monthly-unit-id'
    const detailKey = period === 'daily' ? 'dailyUnitId' : 'monthlyUnitId'
    const options = leadConsumptionUnitChoices()
    const selected = values[unitKey] || support.lead?.detail?.[detailKey]
    if (selected && options.some((row) => row.id === selected)) return selected
    const fallbackCode = period === 'daily' ? 'KL' : 'L'
    return options.find((row) => String(row.code).toUpperCase() === fallbackCode)?.id || options[0]?.id || ''
  }
  function chooseLeadConsumptionUnit(period, code) {
    const option = leadConsumptionUnitChoices().find((row) => String(row.code).toUpperCase() === code)
    if (option) field(screen, period === 'daily' ? 'lead-daily-unit-id' : 'lead-monthly-unit-id', option.id)
  }
  function change(key, next, event) {
    if (screen === 'people-new') {
      if (memberSavingRef.current || memberCreatedRef.current) return
      MemberErrors((errors) => ({ ...errors, [key]: '', form: '' }))
    }

    if (/^people(?:-cards)?-250$/.test(key)) { setPeopleFilter('search', next); return }
    if (/^people(?:-cards)?-259$/.test(key)) { setPeopleFilter('officeId', next); return }
    if (key === 'people-att-248') { support.people?.loadAttendanceDate(next).catch((error) => Toast(error.message)); return }

    if (screen === 'vendors' && key === 'vendors-346') {
      if (next === '+ Create new item…') { openItemForm('quote'); return }
      field(screen, key, next)
      return
    }
    if (screen === 'priority' && support.priority) { support.priority.change(key, next); return }
    if (screen === 'tasks-detail' && key === 'tasks-detail-193') {
      if (!taskDetail?.id || !next || next === taskStatusSelectId) return
      support.task.changeStatus(taskDetail.id, next).then(() => Toast('Task status updated')).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not update task status.'))
      return
    }
    if (['tasks-new', 'tasks-edit'].includes(screen) && key === 'tasks-new-204') {
      const employee = (support.task?.employees || []).find((row) => row.id === next || row.fullName === next)
      if (employee && !taskAssigneeIds.includes(employee.id)) field(screen, 'task-assignee-ids', [...taskAssigneeIds, employee.id])
      field(screen, key, '')
      return
    }
    if (module === 'tasks' && /-220$/.test(key) && String(next).toLowerCase().includes('custom')) {
      field(screen, key, next)
      field('task-filters-shared', '220', next)
      Dialog({ kind: 'form', title: 'Custom task date range', fields: [
        { name: 'From', key: 'fromDate', type: 'date', required: true },
        { name: 'To', key: 'toDate', type: 'date', required: true },
      ], onSave: (input) => {
        if (input.toDate < input.fromDate) throw new Error('The end date must be on or after the start date.')
        field('task-filters-shared', 'customFrom', input.fromDate)
        field('task-filters-shared', 'customTo', input.toDate)
      } })
      return
    }
    if (screen === 'lead-form' && key === 'lead-form-737') {
      selectLeadEquipment(next)
      return
    }
    const lineMatch = /^lead-cylinder-(\d+)-(brandId|cylinderTypeId|quantityPerMonth|customerPrice|customerDiscount|ourPrice|ourDiscount)$/.exec(key)
    if (lineMatch && screen === 'lead-form') {
      const index = Number(lineMatch[1]), property = lineMatch[2]
      const lines = values['lead-cylinder-lines'] || support.lead?.detail?.cylinderLines || []
      const cylPrices = support.lead?.priceBasis?.cylinderPrices || []
      const nextLines = lines.map((line, row) => {
        if (row !== index) return line
        const updated = { ...line, [property]: next }
        if (property === 'cylinderTypeId') {
          const prevPrice = cylPrices.find((p) => p.cylinderTypeId === line.cylinderTypeId)?.sellingPrice
          const nextPrice = cylPrices.find((p) => p.cylinderTypeId === next)?.sellingPrice
          if (nextPrice != null && (line.ourPrice === '' || line.ourPrice == null || Number(line.ourPrice) === Number(prevPrice))) {
            updated.ourPrice = String(nextPrice)
          }
        }
        return updated
      })
      field(screen, 'lead-cylinder-lines', nextLines)
      return
    }
    const thermalMatch = /^lead-thermal-(\d+)-(equipmentTypeId|steamKgPerHour|heatKcalPerHour|hoursPerDay|workingDaysPerMonth)$/.exec(key)
    if (thermalMatch && screen === 'lead-form') {
      const index = Number(thermalMatch[1]), property = thermalMatch[2]
      const lines = values['lead-thermal-equipment'] || support.lead?.detail?.thermalEquipment || []
      field(screen, 'lead-thermal-equipment', lines.map((line, row) => row === index ? { ...line, [property]: next } : line))
      return
    }
    field(screen, key, next)
    if (module === 'tasks') {
      const match = /-(208|213|220|238)$/.exec(key)
      if (match) field('task-filters-shared', match[1], next)
    }
    if (screen === 'lead-form' && key === 'lead-form-244') {
      field(screen, 'lead-equipment', selectedLeadEquipment(next))
      field(screen, 'lead-form-737', '')
    }
    if (screen === 'lead-form' && (key === 'lead-form-657' || key === 'lead-form-555')) {
      field(screen, 'lead-daily-unit-id', '')
      field(screen, 'lead-monthly-unit-id', '')
    }
    if (screen === 'lead-form' && key === 'lead-form-850') {
      const suggestedDays = leadStageFollowUpDays(next)
      if (suggestedDays != null && suggestedDays > 0) {
        field(screen, 'lead-form-857', dateAfterDays(suggestedDays))
      }
    }
    const e = entries[key],
      f = fields.find((x) => x.key === key)
    if (
      e?.type === 'search' ||
      e?.data?.f === 'q' ||
      key === 'leads-retail-2819' ||
      key === 'leads-teaas-3746' ||
      (screen === 'lead-followups' && key === 'lead-followups-217') ||
      /search|filter|^tq$|^ppq$|^ldq$|^saQ$/i.test(e?.id || '') ||
      /search/i.test(f?.label || '')
    )
      Filters((old) => ({ ...old, search: String(next) }))
    const leadFilterId = e?.id?.startsWith('ld')
      ? e.id
      : ({ 'leads-247': 'ldState', 'leads-261': 'ldOwner', 'leads-287': 'ldStage', 'leads-309': 'ldFuel', 'leads-367': 'ldPlant', 'leads-491': 'ldPrio' })[key]
    if (module === 'leads' && support.lead && leadFilterId) {
      const optionsById = { ldState: 'states', ldOwner: 'employees', ldStage: 'lead-stages', ldFuel: 'fuels', ldPlant: 'plant-types' }
      const kind = optionsById[leadFilterId]
      const selected = kind === 'employees'
        ? (next === 'unassigned' ? { id: 'unassigned' } : leadEmployees.find((row) => row.id === next || row.fullName === next))
        : kind === 'states'
          ? leadStates.find((row) => row.id === next || row.name === next || row.code === next)
          : kind
            ? leadOptions?.[kind]?.find((row) => row.id === next || row.name === next || row.code === next)
            : null
      const facetKey = { ldState: 'leadStateId', ldOwner: 'leadOwnerId', ldStage: 'leadStageId', ldFuel: 'leadFuelId', ldPlant: 'leadPlantTypeId', ldPrio: 'leadPriorityBand' }[leadFilterId]
      if (facetKey) {
        const nextFacetVal = selected?.id || (leadFilterId === 'ldPrio' ? next : '')
        Filters((old) => {
          const nextFacets = { ...old.facets, [facetKey]: nextFacetVal }
          if (leadFilterId === 'ldOwner' && nextFacetVal && nextFacetVal !== 'unassigned') {
            const empStates = leadEmployeeStateIds(selected)
            if (empStates.size === 1) {
              const autoStateId = [...empStates][0]
              nextFacets.leadStateId = autoStateId
              field(screen, 'leads-247', autoStateId)
            }
          }
          if (leadFilterId === 'ldState' && nextFacetVal && old.facets.leadOwnerId && old.facets.leadOwnerId !== 'unassigned') {
            const currentEmp = leadEmployees.find((row) => row.id === old.facets.leadOwnerId)
            const empStates = currentEmp ? leadEmployeeStateIds(currentEmp) : new Set()
            if (empStates.size > 0 && !empStates.has(nextFacetVal)) {
              nextFacets.leadOwnerId = ''
              field(screen, 'leads-261', '')
            }
          }
          return { ...old, facets: nextFacets }
        })
      }
    }
    if (screen === 'lead-form' && ['lead-form-244', 'lead-form-555', 'lead-form-657'].includes(key) && next !== 'other') {
      if (key === 'lead-form-244') field(screen, 'lead-form-372', '')
      if (key === 'lead-form-555' || key === 'lead-form-657') field(screen, 'lead-form-719', '')
    }
    if (
      f?.options &&
      !['leads', 'leads-retail', 'leads-teaas'].includes(screen) &&
      [
        'people',
        'people-cards',
        'vendors',
        'items',
        'system-activity',
        'inventory',
      ].includes(screen)
    ) {
      const text = f.options.find((o) => o.value === next)?.label || ''
      Filters((old) => ({
        ...old,
        facets: { ...old.facets, [key]: !next || /^all|^any|^both/i.test(text) ? '' : text },
      }))
    }
    if (e?.data?.sw) Active((old) => ({ ...old, [key]: next }))
  }
  function allValues() {
    return Object.fromEntries(
      fields.filter((f) => f.type !== 'file').map((f) => [f.label || f.id || f.key, value(f.key, f.initial)]),
    )
  }
  function leadEmployeeStateIds(employee) {
    const ids = new Set()
    if (!employee) return ids
    if (employee.stateId) ids.add(employee.stateId)
    if (employee.officeStateId) ids.add(employee.officeStateId)
    for (const lead of support.lead?.leads || []) {
      if (lead.ownerId === employee.id && lead.stateId) ids.add(lead.stateId)
    }
    return ids
  }
  function leadStageFollowUpDays(stageCandidate) {
    const stageId = leadOptionValue('lead-stages', stageCandidate)
    const stage = (leadOptions?.['lead-stages'] || []).find((row) => row.id === stageId || row.name === stageCandidate || row.code === stageCandidate)
    const rules = leadOptions?.['follow-up-rules'] || []
    const matchedRule = stage ? rules.find((row) => row.stageId === stage.id && row.active !== false) : null
    if (matchedRule && Number.isInteger(Number(matchedRule.intervalDays)) && Number(matchedRule.intervalDays) > 0) {
      return Number(matchedRule.intervalDays)
    }
    if (stage && Number.isInteger(Number(stage.followUpDays)) && Number(stage.followUpDays) > 0) {
      return Number(stage.followUpDays)
    }
    const defaults = { new: 2, contacted: 3, qualified: 7, 'site survey': 7, 'proposal sent': 3, negotiation: 2, 'on hold': 30 }
    const key = String(stage?.name || stage?.code || stageCandidate || '').trim().toLowerCase()
    return defaults[key] ?? null
  }
  function leadDerivedPlaceholders() {
    const dailyRange = parseLeadConsumptionRange(value('lead-form-786', ''), value('lead-form-daily-max', support.lead?.detail?.dailyConsumptionMax || ''))
    const monthlyRange = parseLeadConsumption(value('lead-form-801', ''))
    const units = leadOptions?.units || []
    const dailyUnit = units.find((row) => row.id === leadConsumptionUnit('daily'))
    const monthlyUnit = units.find((row) => row.id === leadConsumptionUnit('monthly'))
    const dailyCode = dailyUnit?.code || 'KL'
    const monthlyCode = monthlyUnit?.code || 'L'
    const baseCode = units.find((row) => row.id === dailyUnit?.baseUnitId)?.code || (String(dailyCode).toUpperCase() === 'KL' || String(dailyCode).toUpperCase() === 'L' ? 'L' : dailyCode)
    const derived = computeDerivedConsumption({
      dailyRange,
      monthlyRange,
      workingDays: value('lead-form-829', ''),
      hoursPerDay: value('lead-form-824', ''),
      dailyMultiplier: Number(dailyUnit?.conversionMultiplier || 1),
      monthlyMultiplier: Number(monthlyUnit?.conversionMultiplier || 1),
    })
    const fmt = (n, digits = 0) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: digits })
    return {
      dailyPlaceholder: derived.derivedDaily != null ? `≈ ${fmt(derived.derivedDaily, 2)} ${dailyCode} (from monthly)` : `e.g. 1.8 or 1.8–2.2 ${dailyCode}`,
      monthlyPlaceholder: derived.derivedMonthly != null ? `≈ ${fmt(derived.derivedMonthly, 0)} ${monthlyCode} (daily × days)` : `Blank → daily × working days`,
      perHourHint: derived.perHourBase != null ? `Derived rate: ${fmt(derived.perHourBase, 1)} ${baseCode}/hr` : '',
    }
  }
  function hasActiveLeadFilters() {
    if (String(filters.search || '').trim()) return true
    if (leadScopes.length > 0) return true
    return Object.values(filters.facets || {}).some((val) => Boolean(val))
  }
  function clearLeadFilters() {
    Filters((old) => ({ ...old, search: '', facets: {} }))
    LeadScopes([])
    ;['leads-245', 'leads-247', 'leads-261', 'leads-287', 'leads-309', 'leads-367', 'leads-491', 'leads-retail-2819', 'leads-teaas-3746'].forEach((k) => field(screen, k, ''))
  }
  function buildLeadExportParams() {
    const params = {}
    if (filters.search) params.search = filters.search
    if (filters.facets.leadStateId) params.stateId = filters.facets.leadStateId
    if (filters.facets.leadOwnerId) params.ownerId = filters.facets.leadOwnerId
    if (filters.facets.leadStageId) params.stageId = filters.facets.leadStageId
    if (filters.facets.leadFuelId) params.fuelId = filters.facets.leadFuelId
    if (filters.facets.leadPlantTypeId) params.plantTypeId = filters.facets.leadPlantTypeId
    if (filters.facets.leadPriorityBand) params.priorityBand = filters.facets.leadPriorityBand
    const wanted = screen === 'leads' ? 'industrial' : screen === 'leads-retail' ? 'retail' : 'teaas'
    const type = (support.lead?.options?.['lead-types'] || []).find((row) => {
      const code = String(row.code || row.name || '').toLowerCase()
      return wanted === 'industrial' ? code === 'ind' || code.includes('industrial') : wanted === 'teaas' ? code.includes('teaas') || code.includes('saas') : code.includes(wanted)
    })
    if (type?.id) params.leadTypeId = type.id
    return params
  }
  function leadOptionRows(kind, allLabel, includeOther = false) {
    if (!support.lead) return []
    let rows = kind === 'states' ? support.lead.states : kind === 'employees' ? support.lead.employees : support.lead.options?.[kind] || []
    const isLeadListScreen = ['leads', 'leads-retail', 'leads-teaas'].includes(screen)
    if (kind === 'employees' && isLeadListScreen && filters.facets.leadStateId) {
      const matching = rows.filter((row) => row.active !== false && leadEmployeeStateIds(row).has(filters.facets.leadStateId))
      if (matching.length > 0) rows = matching
    }
    if (kind === 'equipment-types' && screen === 'lead-form') {
      const plantId = leadOptionValue('plant-types', value('lead-form-244', ''))
      const mappings = plantId ? (support.lead.options?.['plant-equipment-mappings']?.filter((mapping) => mapping.plantTypeId === plantId) || []) : []
      const allowed = new Set(mappings.map((mapping) => mapping.equipmentTypeId))
      if (plantId && allowed.size > 0) rows = rows.filter((row) => allowed.has(row.id))
    }
    return <>
      {allLabel && <option key="all" value="">{allLabel}</option>}
      {kind === 'employees' && isLeadListScreen && <option key="unassigned" value="unassigned">Unassigned</option>}
      {rows.filter((row) => row.active !== false).map((row) => <option key={row.id} value={row.id}>{row.fullName || row.name || row.code}</option>)}
      {includeOther && <option value="other">Other — write the name below</option>}
    </>
  }
  function leadOptionValue(kind, candidate) {
    if (!support.lead || candidate == null) return candidate || ''
    if (candidate === 'other') return 'other'
    const rows = kind === 'states' ? support.lead.states : kind === 'employees' ? support.lead.employees : support.lead.options?.[kind] || []
    const row = rows.find((item) => item.id === candidate || item.name === candidate || item.code === candidate || item.fullName === candidate)
    return row?.id || ''
  }
  function allowedLeadEquipmentIds(plantCandidate = value('lead-form-244', '')) {
    const plantId = leadOptionValue('plant-types', plantCandidate)
    const mappings = support.lead?.options?.['plant-equipment-mappings'] || []
    return new Set(mappings.filter((mapping) => mapping.plantTypeId === plantId).map((mapping) => mapping.equipmentTypeId))
  }
  function selectedLeadEquipment(plantCandidate = value('lead-form-244', '')) {
    const source = values['lead-equipment'] ?? support.lead?.detail?.equipment ?? []
    const allowed = allowedLeadEquipmentIds(plantCandidate)
    if (allowed.size === 0) return source.filter((line) => line.otherName?.trim() || line.equipmentTypeId)
    return source.filter((line) => line.otherName?.trim() || (line.equipmentTypeId && allowed.has(line.equipmentTypeId)))
  }
  function selectLeadEquipment(equipmentTypeId) {
    if (!equipmentTypeId) return
    if (equipmentTypeId === 'other') return
    const plantId = leadOptionValue('plant-types', value('lead-form-244', ''))
    if (!plantId) {
      Toast('Select a plant type before choosing equipment.')
      field(screen, 'lead-form-737', '')
      return
    }
    const allowed = allowedLeadEquipmentIds()
    if (!allowed.has(equipmentTypeId)) {
      const equipmentName = support.lead?.options?.['equipment-types']?.find((row) => row.id === equipmentTypeId)?.name || 'This equipment'
      const plantName = support.lead?.options?.['plant-types']?.find((row) => row.id === plantId)?.name || 'the selected plant type'
      const mappings = support.lead?.options?.['plant-equipment-mappings'] || []
      const mappedPlants = [...new Set(mappings.filter((mapping) => mapping.equipmentTypeId === equipmentTypeId).map((mapping) => support.lead?.options?.['plant-types']?.find((row) => row.id === mapping.plantTypeId)?.name).filter(Boolean))]
      Toast(mappedPlants.length ? `${equipmentName} is mapped to ${mappedPlants.join(', ')}, not ${plantName}.` : `${equipmentName} has no active plant mapping.`)
      field(screen, 'lead-form-737', '')
      return
    }
    const lines = selectedLeadEquipment()
    if (lines.some((line) => line.equipmentTypeId === equipmentTypeId)) {
      field(screen, 'lead-form-737', '')
      return
    }
    field(screen, 'lead-equipment', [...lines, { equipmentTypeId, capacity: '', capacityUnitId: '' }])
    field(screen, 'lead-form-737', '')
  }
  function removeLeadEquipment(index) {
    field(screen, 'lead-equipment', selectedLeadEquipment().filter((_, row) => row !== index))
  }
  function addOtherLeadEquipment(event) {
    event?.preventDefault?.()
    event?.stopPropagation?.()
    const otherName = String(value('lead-form-759', '')).trim()
    if (!otherName) {
      Toast('Enter the equipment name first.')
      return
    }
    const lines = selectedLeadEquipment()
    if (lines.some((line) => !line.equipmentTypeId && line.otherName?.toLowerCase() === otherName.toLowerCase())) {
      Toast('That equipment is already selected.')
      return
    }
    field(screen, 'lead-equipment', [...lines, { otherName, capacity: '', capacityUnitId: '' }])
    field(screen, 'lead-form-759', '')
  }
  function leadEquipmentChips() {
    const lines = selectedLeadEquipment()
    const names = new Map((support.lead?.options?.['equipment-types'] || []).map((row) => [row.id, row.name || row.code]))
    if (!lines.length) return <span className="muted">No equipment selected for this plant type.</span>
    return lines.map((line, index) => <span className="chip on" key={line.id || line.equipmentTypeId || line.otherName || index}>
      <span>✓ {names.get(line.equipmentTypeId) || line.otherName || 'Equipment'} </span>
      <input className="cap" placeholder="capacity" value={line.capacity ?? ''} onChange={(event) => {
        const next = selectedLeadEquipment().map((item, row) => row === index ? { ...item, capacity: event.target.value } : item)
        field(screen, 'lead-equipment', next)
      }} />
      <button type="button" className="x" title="Remove equipment" aria-label={`Remove ${names.get(line.equipmentTypeId) || 'equipment'}`} onClick={() => removeLeadEquipment(index)}>✕</button>
    </span>)
  }
  function removeCylinderLine(index) {
    const lines = values['lead-cylinder-lines'] || support.lead?.detail?.cylinderLines || []
    field(screen, 'lead-cylinder-lines', lines.filter((_, row) => row !== index))
  }
  function removeThermalLine(index) {
    const lines = values['lead-thermal-equipment'] || support.lead?.detail?.thermalEquipment || []
    field(screen, 'lead-thermal-equipment', lines.filter((_, row) => row !== index))
  }
  function thermalEquipmentRows() {
    if (screen !== 'lead-form' || !support.lead) return null
    const lines = values['lead-thermal-equipment'] || support.lead.detail?.thermalEquipment || []
    const equipment = (support.lead.options?.['equipment-types'] || []).filter((row) => row.active !== false)
    return lines.map((line, index) => <div className="grid3" key={line.id || index} style={{ marginTop: 8, alignItems: 'end' }}>
      <label className="field">Equipment<select className="select" value={line.equipmentTypeId || ''} onChange={(event) => change(`lead-thermal-${index}-equipmentTypeId`, event.target.value, event)}><option value="">Select equipment</option>{equipment.map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>
      <label className="field">Steam kg / hour<input className="input" type="number" min="0" value={line.steamKgPerHour ?? ''} onChange={(event) => change(`lead-thermal-${index}-steamKgPerHour`, event.target.value, event)} /></label>
      <label className="field">Heat kcal / hour<input className="input" type="number" min="0" value={line.heatKcalPerHour ?? ''} onChange={(event) => change(`lead-thermal-${index}-heatKcalPerHour`, event.target.value, event)} /></label>
      <label className="field">Hours / day<input className="input" type="number" min="0" max="24" value={line.hoursPerDay ?? ''} onChange={(event) => change(`lead-thermal-${index}-hoursPerDay`, event.target.value, event)} /></label>
      <label className="field">Working days / month<input className="input" type="number" min="0" max="31" value={line.workingDaysPerMonth ?? ''} onChange={(event) => change(`lead-thermal-${index}-workingDaysPerMonth`, event.target.value, event)} /></label>
      <button type="button" className="btn sm" onClick={() => removeThermalLine(index)}>Remove equipment</button>
    </div>)
  }
  useEffect(() => {
    if (screen !== 'lead-form' || !support.lead?.previewEstimate) return
    const request = ++estimateSequence.current
    const readPreview = (label) => { const info = fields.find((field) => label.test(field.label || '')); return info ? value(info.key, info.initial) : '' }
    const companyName = value('lead-form-237', '').trim()
    const sourceId = leadOptionValue('lead-sources', value('lead-form-212', ''))
    const selected = value('lead-form-type', router.query.type || 'ind')
    const typeCode = ({ ind: 'industrial', retail: 'retail', teaas: 'teaas' })[selected] || selected
    const leadType = (leadOptions?.['lead-types'] || []).find((row) => {
      const code = String(row.code || row.name || '').toLowerCase()
      return typeCode === 'industrial' ? code === 'ind' || code.includes('industrial') : typeCode === 'teaas' ? code.includes('teaas') || code.includes('saas') : code.includes(typeCode)
    })
    if (!companyName || !sourceId || !leadType) {
      Estimate(null)
      EstimateMessage('Complete the company name and lead source to calculate an estimate.')
      return
    }
    const fuelKey = selected === 'teaas' ? 'lead-form-555' : 'lead-form-657'
    const fuelCandidate = value(fuelKey, support.lead?.detail ? '' : 'Furnace oil (FO)')
    const fuelId = leadOptionValue('fuels', fuelCandidate)
    // An industrial preview needs a currently valid fuel master ID. In edit mode,
    // a legacy or removed ID resolves to an empty value; do not send that partial
    // form to the calculator, which would otherwise fail its fuel lookup.
    if (typeCode === 'industrial' && !fuelId) {
      Estimate(null)
      EstimateMessage(fuelCandidate === 'other' ? (String(value('lead-form-719', '')).trim() ? 'Add this fuel to Masters with an effective benchmark price and conversion factor before estimating.' : 'Enter the fuel name, then configure its effective benchmark price and conversion factor in Masters.') : fuelCandidate ? 'The saved fuel is no longer available in Masters. Choose a current fuel to calculate prices.' : 'Select a current fuel to calculate prices.')
      return
    }
    if (typeCode === 'industrial' && !support.lead?.priceBasis) {
      Estimate(null)
      EstimateMessage(support.lead?.priceBasisError || 'Loading effective prices…')
      return
    }
    const hasConfiguredFuelPrice = support.lead?.priceBasis?.fuelPrices?.some((price) => price.fuelId === fuelId)
    const customerFuelPrice = Number(value('lead-form-815', ''))
    if (typeCode === 'industrial' && !hasConfiguredFuelPrice && !(customerFuelPrice > 0)) {
      const fuelName = (leadOptions?.fuels || []).find((fuel) => fuel.id === fuelId)?.name || 'This fuel'
      const basisName = support.lead.priceBasis.priceMonth || support.lead.priceBasis.effectiveFrom
      Estimate(null)
      EstimateMessage(`${fuelName} has no price in ${basisName}. Enter the customer fuel price or configure its price in the effective price basis.`)
      return
    }
    EstimateMessage('Calculating from the effective price basis…')
    const dailyRange = parseLeadConsumptionRange(value('lead-form-786', ''), value('lead-form-daily-max', support.lead?.detail?.dailyConsumptionMax || ''))
    const monthlyRange = parseLeadConsumption(value('lead-form-801', ''))
    const unitsList = leadOptions?.units || []
    const dailyUnitObj = unitsList.find((row) => row.id === leadConsumptionUnit('daily'))
    const monthlyUnitObj = unitsList.find((row) => row.id === leadConsumptionUnit('monthly'))
    const workingDaysNum = Number(value('lead-form-829', '') || 30)
    const derivedDailyFromMonthly = !dailyRange && monthlyRange && monthlyRange.minimum > 0 && workingDaysNum > 0
      ? (() => {
          const factor = Number(monthlyUnitObj?.conversionMultiplier || 1) / Number(dailyUnitObj?.conversionMultiplier || 1)
          const dVal = (monthlyRange.minimum * factor) / workingDaysNum
          return dVal > 0 ? { minimum: dVal, maximum: dVal } : null
        })()
      : null
    const effectiveDailyRange = dailyRange || derivedDailyFromMonthly
    if (typeCode === 'industrial' && (!effectiveDailyRange || effectiveDailyRange.minimum <= 0 || effectiveDailyRange.maximum < effectiveDailyRange.minimum)) {
      Estimate(null)
      EstimateMessage('Enter daily or monthly consumption as a positive value or an ordered range.')
      return
    }
    if (typeCode === 'industrial' && value('lead-form-801', '') && (!monthlyRange || monthlyRange.minimum <= 0)) {
      Estimate(null)
      EstimateMessage('Enter monthly consumption as a positive number.')
      return
    }
    const timer = setTimeout(() => {
      const cleanThermal = (values['lead-thermal-equipment'] || support.lead.detail?.thermalEquipment || [])
        .filter((line) => line?.equipmentTypeId)
        .map((line) => ({
          equipmentTypeId: line.equipmentTypeId,
          ...(line.otherName ? { otherName: line.otherName } : {}),
          ...(line.steamKgPerHour !== '' && line.steamKgPerHour != null && Number(line.steamKgPerHour) > 0 ? { steamKgPerHour: String(line.steamKgPerHour) } : {}),
          ...(line.heatKcalPerHour !== '' && line.heatKcalPerHour != null && Number(line.heatKcalPerHour) > 0 ? { heatKcalPerHour: String(line.heatKcalPerHour) } : {}),
          hoursPerDay: Number(line.hoursPerDay) > 0 ? Number(line.hoursPerDay) : 16,
          workingDaysPerMonth: Number(line.workingDaysPerMonth) > 0 ? Number(line.workingDaysPerMonth) : 26,
          ...(line.specifications ? { specifications: line.specifications } : {}),
        }))
      const cleanCylinders = (values['lead-cylinder-lines'] || support.lead.detail?.cylinderLines || [])
        .filter((line) => line?.brandId && line?.cylinderTypeId && line.quantityPerMonth !== '' && Number(line.quantityPerMonth) > 0)
        .map((line) => ({
          brandId: line.brandId,
          ...(line.otherBrandName ? { otherBrandName: line.otherBrandName } : {}),
          cylinderTypeId: line.cylinderTypeId,
          quantityPerMonth: Number(line.quantityPerMonth),
          ...(line.customerPrice !== '' && line.customerPrice != null ? { customerPrice: Number(line.customerPrice) } : {}),
          ...(line.customerDiscount !== '' && line.customerDiscount != null ? { customerDiscount: Number(line.customerDiscount) } : {}),
          ...(line.ourPrice !== '' && line.ourPrice != null ? { ourPrice: Number(line.ourPrice) } : {}),
          ...(line.ourDiscount !== '' && line.ourDiscount != null ? { ourDiscount: Number(line.ourDiscount) } : {}),
        }))
      support.lead.previewEstimate({
        companyName, sourceId, leadTypeId: leadType.id,
        stageId: leadOptionValue('lead-stages', value('lead-form-850', '')) || undefined,
        phone: readPreview(/phone \/ mobile/i) || undefined,
        email: readPreview(/^email$/i) || undefined,
        designation: readPreview(/designation/i) || undefined,
        plantTypeId: leadOptionValue('plant-types', value('lead-form-244', '')) || undefined,
        fuelId: fuelId || undefined,
        ...(typeCode === 'industrial' ? {
          ...buildLeadConsumptionFields({ daily: effectiveDailyRange, monthly: monthlyRange, dailyUnitId: leadConsumptionUnit('daily'), monthlyUnitId: leadConsumptionUnit('monthly') }),
          customerFuelPrice: value('lead-form-815', '') || undefined,
          operatingHoursPerDay: value('lead-form-824', '') || undefined,
          workingDaysPerMonth: value('lead-form-829', '') || undefined,
        } : {}),
        ...(selected === 'teaas' ? {
          currentFuelQuantity: value('lead-form-617', '') || undefined,
          currentFuelUnitId: leadOptionValue('units', value('lead-form-618', '')) || undefined,
          currentFuelPrice: value('lead-form-628', '') || undefined,
          steamTariff: value('lead-form-632', '') || undefined,
          heatTariff: value('lead-form-636', '') || undefined,
          proposedFuelIds: resolveTeaasProposedFuelIds(leadOptions?.fuels, { gasChecked: leadFormChecked('lead-form-519', true), biomassChecked: leadFormChecked('lead-form-522', false) }),
          biomassTypeId: leadFormChecked('lead-form-522', false) ? (leadOptionValue('biomass-types', value('lead-form-527', '')) || undefined) : undefined,
          tenureYears: String(value('lead-form-543', '') || '').match(/\d+/)?.[0] || undefined,
          thermalEquipment: cleanThermal,
        } : {}),
        ...(selected === 'retail' ? {
          retailBusinessTypeId: leadOptionValue('retail-business-types', value('lead-form-453', '')) || undefined,
          cylinderLines: cleanCylinders,
        } : {}),
      }).then((result) => {
        if (request !== estimateSequence.current) return
        Estimate(result?.calculation || result)
        EstimateMessage('Estimate calculated from the effective price basis.')
      }).catch((cause) => {
        if (request !== estimateSequence.current) return
        Estimate(null)
        EstimateMessage(cause?.payload?.error?.message || cause?.message || 'Estimate could not be calculated.')
      })
    }, 450)
    return () => { clearTimeout(timer); estimateSequence.current += 1 }
  }, [screen, values, leadOptions, support.lead?.previewEstimate, support.lead?.priceBasis, support.lead?.priceBasisError, router.query.type])
  function checkLeadDuplicate() {
    if (screen !== 'lead-form' || !support.lead) return
    const companyName = value('lead-form-237', '').trim()
    if (companyName.length < 2) return
    support.lead.getDuplicate(companyName, support.lead.detail?.id).then((result) => {
      if (result?.duplicate) Toast(`A lead for ${result.lead?.companyName || companyName} already exists.`)
    }).catch((cause) => Toast(cause?.payload?.error?.message || 'Could not check for a duplicate lead.'))
  }
  function followUpDateDirty() {
    const lead = support.lead?.detail
    const nextDate = value('lead-detail-709', '')
    return Boolean(lead?.id && nextDate && nextDate !== String(lead.followUpDate || '').slice(0, 10))
  }
  async function saveFollowUpDate() {
    const lead = support.lead?.detail
    const nextDate = value('lead-detail-709', '')
    if (!lead?.id || !nextDate || !followUpDateDirty() || followUpSaving) return
    FollowUpSaving(true)
    try {
      await support.lead.changeFollowUp(lead.id, { followUpDate: nextDate, version: lead.version })
      field('lead-detail', 'lead-detail-709', undefined)
      Toast('Next follow-up saved')
    } catch (cause) {
      Toast(cause?.payload?.error?.message || cause?.message || 'Could not save the follow-up date.')
    } finally {
      FollowUpSaving(false)
    }
  }
  function leadListKpiText(key, fallback) {
    const leadSupport = support.lead
    if (!leadSupport) return '—'
    const rows = leadListRecords()
    if (leadSupport.loading && !rows.length) return '…'
    const stages = leadSupport.options?.['lead-stages'] || []
    const stageFor = (lead) => stages.find((stage) => stage.id === lead.stageId)
    const isWon = (lead) => {
      const stage = stageFor(lead)
      return String(stage?.code || stage?.name || '').toLowerCase() === 'won'
    }
    const isOpen = (lead) => {
      const stage = stageFor(lead)
      const state = String(stage?.code || stage?.name || '').toLowerCase()
      return stage?.closesLead === false ? true : stage?.closesLead === true ? false : !['won', 'lost'].includes(state)
    }
    const openRows = rows.filter(isOpen)
    const wonRows = rows.filter(isWon)
    const getKg = (lead) => Number(lead.calculation?.lpgKgPerMonth ?? lead.lpgKgPerMonth ?? 0) || 0
    const getSavings = (lead) => Number(lead.calculation?.monthlySavings ?? lead.monthlySavings ?? 0) || 0
    const sum = (list, mapper) => list.reduce((total, row) => total + mapper(row), 0)
    const number = (value, fractionDigits = 0) => Number(value).toLocaleString('en-IN', { maximumFractionDigits: fractionDigits })
    const tons = (kg) => `${number(kg / 1000, kg < 100000 ? 1 : 0)} t`
    const rupees = (amount) => amount >= 10000000 ? `₹${number(amount / 10000000, 2)} Cr` : amount >= 100000 ? `₹${number(amount / 100000, 2)} L` : `₹${number(amount)}`
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
    const dueRows = openRows.filter((lead) => lead.followUpDate).map((lead) => String(lead.followUpDate).slice(0, 10))
    const overdue = dueRows.filter((date) => date < today).length
    const dueToday = dueRows.filter((date) => date === today).length
    const bands = rows.reduce((counts, lead) => {
      const band = String(lead.priorityBand || '').toLowerCase()
      if (band === 'medium') counts.medium += 1
      if (band === 'low') counts.low += 1
      return counts
    }, { medium: 0, low: 0 })
    const pipelineKg = sum(openRows, getKg)
    const wonKg = sum(wonRows, getKg)
    const money = (value) => {
      const amount = Number(value) || 0
      return amount >= 10000000 ? `₹${number(amount / 10000000, 2)} Cr` : amount >= 100000 ? `₹${number(amount / 100000, 2)} L` : `₹${number(amount)}`
    }
    const countHigh = rows.filter((lead) => String(lead.priorityBand || '').toLowerCase() === 'high').length
    const countWon = wonRows.length
    const retailCylinders = (lead) => (lead.cylinderLines || []).reduce((total, line) => total + (Number(line.quantityPerMonth ?? line.quantity ?? 0) || 0), 0)
    const teaasHeat = (lead) => teaasCalculationMetrics(lead).heatKcalPerHour
    const teaasBilling = (lead) => teaasCalculationMetrics(lead).monthlyBill
    const teaasSavings = (lead) => teaasCalculationMetrics(lead).monthlySavings
    switch (key) {
      case 'leads-190': return number(openRows.length)
      case 'leads-195': return `${number(rows.length)} total · ${number(countWon)} won`
      case 'leads-201': return number(countHigh)
      case 'leads-205': return `${number(bands.medium)} medium · ${number(bands.low)} low`
      case 'leads-209': return number(overdue + dueToday)
      case 'leads-213': return `${number(overdue)} overdue · ${number(dueToday)} today`
      case 'leads-219':
        if (screen === 'leads-retail') return number(sum(openRows, retailCylinders))
        if (screen === 'leads-teaas') return `${number(sum(openRows, teaasHeat))} kcal/hr`
        return tons(pipelineKg)
      case 'leads-223':
        if (screen === 'leads-retail') return money(sum(openRows, (lead) => Number(lead.calculation?.annualRevenue ?? lead.annualRevenue ?? 0) / 12))
        if (screen === 'leads-teaas') return `${number(sum(openRows, (lead) => teaasCalculationMetrics(lead).steamKgPerHour) / 1000, 1)} TPH steam`
        return `≈ ${number(pipelineKg / 1000 / 30 / 0.425)} × 425 kg cylinders a day`
      case 'leads-227':
        if (screen === 'leads-retail') return number(sum(wonRows, retailCylinders))
        if (screen === 'leads-teaas') return money(sum(openRows, teaasBilling))
        return rupees(sum(openRows, getSavings))
      case 'leads-231':
        if (screen === 'leads-retail') return 'Calculated from matching retail leads'
        if (screen === 'leads-teaas') return 'Calculated from matching TEaaS leads'
        return 'Current estimates across open leads'
      case 'leads-235':
        if (screen === 'leads-teaas') return money(sum(openRows, teaasSavings))
        return tons(wonKg)
      case 'leads-239':
        if (screen === 'leads-teaas') return `${number(openRows.filter((lead) => teaasSavings(lead) > 0).length)} open leads with a saving`
        if (screen === 'leads-retail') return `${number(wonRows.length)} supplying`
        return `${number(wonRows.filter((lead) => getKg(lead) > 0).length)} plants supplied`
      default: return fallback
    }
  }
  function followUpRows(applyRange = true) {
    const leadSupport = support.lead
    if (!leadSupport) return []
    const employees = leadSupport.employees || []
    const stages = leadSupport.options?.['lead-stages'] || []
    const selectedOwner = String(value('lead-followups-221', 'All owners')).trim()
    const selectedStage = String(value('lead-followups-246', 'All stages')).trim()
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
    const todayDate = new Date(`${today}T00:00:00Z`)
    const weekEnd = new Date(todayDate)
    const daysUntilSunday = 7 - (todayDate.getUTCDay() || 7)
    weekEnd.setUTCDate(weekEnd.getUTCDate() + daysUntilSunday)
    const weekEndKey = weekEnd.toISOString().slice(0, 10)
    const leads = leadSupport.leads || []
    const openTasks = (leadSupport.followUpTasks || []).filter((task) => task.status !== 'done' && !task.completedAt)
    const tasksByLead = new Map()
    for (const task of openTasks) {
      const leadId = task.leadId || task.followUpOf
      if (leadId && !tasksByLead.has(leadId)) tasksByLead.set(leadId, task)
    }
    const scheduledLeadIds = new Set()
    const scheduledRows = leads.flatMap((lead) => {
      const task = tasksByLead.get(lead.id)
      const dueDate = String(lead.followUpDate || task?.dueDate || '').slice(0, 10)
      if (!dueDate) return []
      scheduledLeadIds.add(lead.id)
      return [{
        task: task || { id: `scheduled-${lead.id}`, leadId: lead.id, dueDate, updatedAt: lead.updatedAt, createdAt: lead.updatedAt, automatic: true },
        lead,
        dueDate,
      }]
    })
    const taskOnlyRows = openTasks.flatMap((task) => {
      const leadId = task.leadId || task.followUpOf
      if (!leadId || scheduledLeadIds.has(leadId)) return []
      const lead = leads.find((row) => row.id === leadId) || task.lead
      const dueDate = String(task.dueDate || '').slice(0, 10)
      if (!dueDate) return []
      scheduledLeadIds.add(leadId)
      const fallbackCompany = String(task.title || '').replace(/^(?:Follow up|Assign an owner)\s*[·:]\s*/i, '').trim()
      return [{
        task,
        lead: lead || { id: leadId, companyName: fallbackCompany || `Lead ${leadId}`, ownerId: null },
        dueDate,
      }]
    })
    return [...scheduledRows, ...taskOnlyRows].flatMap(({ task, lead, dueDate }) => {
      const stageRecord = stages.find((row) => row.id === lead.stageId)
      if (stageRecord?.closesLead) return []
      const owner = lead.ownerId ? (lead.ownerName || employees.find((row) => row.id === lead.ownerId || row.userId === lead.ownerId)?.fullName || 'Unassigned') : 'Unassigned'
      const stage = stages.find((row) => row.id === lead.stageId)?.name || lead.stageId || '—'
      if (filters.search && !`${lead.companyName || ''} ${lead.city || ''} ${lead.code || ''}`.toLowerCase().includes(filters.search.toLowerCase())) return []
      if (selectedOwner && !/^all/i.test(selectedOwner) && owner !== selectedOwner) return []
      if (selectedStage && !/^all/i.test(selectedStage) && stage !== selectedStage) return []
      if (applyRange && followUpRange === 'over' && dueDate >= today) return []
      if (applyRange && followUpRange === 'today' && dueDate !== today) return []
      if (applyRange && followUpRange === 'week' && (dueDate < today || dueDate > weekEndKey)) return []
      return [{ task, lead, dueDate, owner, stage }]
    }).sort((a, b) => a.dueDate.localeCompare(b.dueDate))
  }
  function leadFollowUpKpiText(key, fallback) {
    if (!support.lead) return '—'
    const allRows = followUpRows(false)
    if (support.lead.loading && !support.lead.followUpTasks?.length) return '…'
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
    const overdue = allRows.filter((row) => row.dueDate < today).length
    const dueToday = allRows.filter((row) => row.dueDate === today).length
    const upcoming = allRows.filter((row) => row.dueDate > today).length
    const leads = new Set(allRows.map((row) => row.lead.id))
    const number = (value) => Number(value).toLocaleString('en-IN')
    if (key === 'lead-followups-185') return number(leads.size)
    if (key === 'lead-followups-192') return number(overdue)
    if (key === 'lead-followups-199') return number(dueToday)
    if (key === 'lead-followups-206') return number(upcoming)
    return fallback
  }
  function leadListRecords(ignoredScope = '') {
    const leadSupport = support.lead
    const options = leadSupport?.options || {}
    const stages = options['lead-stages'] || []
    const expected = screen === 'lead-followups' ? '' : screen === 'leads' ? 'industrial' : screen === 'leads-retail' ? 'retail' : 'teaas'
    const stageFor = (lead) => stages.find((stage) => stage.id === lead.stageId)
    const isOpen = (lead) => {
      const stage = stageFor(lead)
      const code = String(stage?.code || stage?.name || '').toLowerCase()
      return stage?.closesLead === false ? true : stage?.closesLead === true ? false : !['won', 'lost'].includes(code)
    }
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
    const currentEmployeeId = user?.employeeId || leadEmployees.find((employee) => employee.userId === user?.id)?.id
    return (leadSupport?.leads || []).filter((lead) => {
      const type = (options['lead-types'] || []).find((row) => row.id === lead.leadTypeId)
      const typeValue = String(type?.code || type?.name || '').toLowerCase()
      if (expected && !(expected === 'industrial' ? typeValue === 'ind' || typeValue.includes('industrial') : expected === 'teaas' ? typeValue.includes('teaas') || typeValue.includes('saas') : typeValue.includes(expected))) return false
      if (filters.search && !JSON.stringify(lead).toLowerCase().includes(filters.search.toLowerCase())) return false
      if (filters.facets.leadStageId && lead.stageId !== filters.facets.leadStageId) return false
      if (filters.facets.leadOwnerId === 'unassigned') {
        if (lead.ownerId) return false
      } else if (filters.facets.leadOwnerId && lead.ownerId !== filters.facets.leadOwnerId) {
        return false
      }
      if (filters.facets.leadStateId && lead.stateId !== filters.facets.leadStateId) return false
      if (filters.facets.leadFuelId && lead.fuelId !== filters.facets.leadFuelId) return false
      if (filters.facets.leadPlantTypeId && lead.plantTypeId !== filters.facets.leadPlantTypeId) return false
      if (filters.facets.leadPriorityBand && lead.priorityBand !== filters.facets.leadPriorityBand) return false
      if (leadScopes.includes('mine') && ignoredScope !== 'mine' && (!currentEmployeeId || lead.ownerId !== currentEmployeeId)) return false
      if (leadScopes.includes('open') && ignoredScope !== 'open' && !isOpen(lead)) return false
      if (leadScopes.includes('due') && ignoredScope !== 'due') {
        const dueDate = lead.followUpDate ? String(lead.followUpDate).slice(0, 10) : ''
        if (!isOpen(lead) || !dueDate || dueDate > today) return false
      }
      return true
    }).slice().sort((a, b) => {
      const sorting = state.sort.leads
      const col = String(sorting?.column || '').replace(/[▾▴↕↑↓]/g, '').trim().toLowerCase()
      const dir = sorting?.order === 1 ? 1 : -1
      const numCmp = (x, y) => {
        const nx = x != null && Number.isFinite(Number(x)) ? Number(x) : -1
        const ny = y != null && Number.isFinite(Number(y)) ? Number(y) : -1
        return (nx - ny) * dir
      }
      const strCmp = (x, y) => String(x || '').localeCompare(String(y || ''), 'en-IN', { sensitivity: 'base' }) * dir
      const lookupName = (kind, id, fallback = '') => {
        const list = kind === 'employees' ? leadEmployees : kind === 'states' ? leadStates : (options[kind] || [])
        return list.find((row) => row.id === id)?.fullName || list.find((row) => row.id === id)?.name || fallback || ''
      }
      if (col && !/score/.test(col)) {
        let diff = 0
        if (/company|customer/.test(col)) diff = strCmp(a.companyName, b.companyName)
        else if (/city|area/.test(col)) diff = strCmp(a.city, b.city)
        else if (/plant|business|industry/.test(col)) diff = strCmp(lookupName('plant-types', a.plantTypeId, a.otherPlantType || lookupName('retail-business-types', a.retailBusinessTypeId)), lookupName('plant-types', b.plantTypeId, b.otherPlantType || lookupName('retail-business-types', b.retailBusinessTypeId)))
        else if (/contact/.test(col)) diff = strCmp(a.contactName, b.contactName)
        else if (/fuel/.test(col)) diff = strCmp(lookupName('fuels', a.fuelId, a.otherFuel), lookupName('fuels', b.fuelId, b.otherFuel))
        else if (/monthly/.test(col)) diff = numCmp(crmRecords.monthlyConsumption(a), crmRecords.monthlyConsumption(b))
        else if (/cylinders/.test(col)) diff = numCmp((a.cylinderLines || []).reduce((s, l) => s + (Number(l.quantityPerMonth ?? l.quantity ?? 0) || 0), 0), (b.cylinderLines || []).reduce((s, l) => s + (Number(l.quantityPerMonth ?? l.quantity ?? 0) || 0), 0))
        else if (/hrs|hours/.test(col)) diff = numCmp(a.operatingHoursPerDay, b.operatingHoursPerDay)
        else if (/lpg/.test(col)) diff = numCmp(a.calculation?.lpgKgPerMonth ?? a.lpgKgPerMonth, b.calculation?.lpgKgPerMonth ?? b.lpgKgPerMonth)
        else if (/saving/.test(col)) diff = numCmp(a.calculation?.monthlySavings ?? a.monthlySavings, b.calculation?.monthlySavings ?? b.monthlySavings)
        else if (/deal/.test(col)) diff = numCmp(a.calculation?.annualRevenue ?? a.annualRevenue, b.calculation?.annualRevenue ?? b.annualRevenue)
        else if (/heat/.test(col)) diff = numCmp(a.calculation?.heatKcalPerHour, b.calculation?.heatKcalPerHour)
        else if (/stage/.test(col)) diff = strCmp(lookupName('lead-stages', a.stageId), lookupName('lead-stages', b.stageId))
        else if (/follow/.test(col)) diff = strCmp(a.followUpDate || '9999-99-99', b.followUpDate || '9999-99-99')
        else if (/owner/.test(col)) diff = strCmp(lookupName('employees', a.ownerId, a.ownerName || 'Unassigned'), lookupName('employees', b.ownerId, b.ownerName || 'Unassigned'))
        if (diff !== 0) return diff
      }
      const sa = a.score ?? a.calculation?.score
      const sb = b.score ?? b.calculation?.score
      const na = sa != null && Number.isFinite(Number(sa)) ? Number(sa) : -1
      const nb = sb != null && Number.isFinite(Number(sb)) ? Number(sb) : -1
      const scoreOrder = col && /score/.test(col) ? dir : -1
      if (na !== nb) return (na - nb) * scoreOrder
      return String(a.companyName || '').localeCompare(String(b.companyName || ''), 'en-IN')
    })
  }
  function leadListCountText() {
    const leadSupport = support.lead
    const options = leadSupport?.options || {}
    const expected = screen === 'leads' ? 'industrial' : screen === 'leads-retail' ? 'retail' : 'teaas'
    const segmentRows = (leadSupport?.leads || []).filter((lead) => {
      const type = (options['lead-types'] || []).find((row) => row.id === lead.leadTypeId)
      const typeValue = String(type?.code || type?.name || '').toLowerCase()
      return expected === 'industrial' ? typeValue === 'ind' || typeValue.includes('industrial') : expected === 'teaas' ? typeValue.includes('teaas') || typeValue.includes('saas') : typeValue.includes(expected)
    })
    if (leadSupport?.loading && !segmentRows.length) return 'Loading leads…'
    const visibleCount = leadListRecords().length
    return `${visibleCount} of ${segmentRows.length}`
  }
  function leadDueCountText() {
    if (support.lead?.loading && !(support.lead?.leads || []).length) return '…'
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
    const stages = support.lead?.options?.['lead-stages'] || []
    const dueCount = leadListRecords('due').filter((lead) => {
      const stage = stages.find((row) => row.id === lead.stageId)
      const code = String(stage?.code || stage?.name || '').toLowerCase()
      const isOpen = stage?.closesLead === false ? true : stage?.closesLead === true ? false : !['won', 'lost'].includes(code)
      const dueDate = lead.followUpDate ? String(lead.followUpDate).slice(0, 10) : ''
      return isOpen && dueDate && dueDate <= today
    }).length
    return String(dueCount)
  }
  function contactHistory() {
    const logs = support.lead?.related?.contacts || []
    const channels = ['All', ...new Set(['Call', 'WhatsApp', 'Email', 'Meeting', ...logs.map((log) => normalizeContactChannel(log.channel)).filter(Boolean)])]
    const channelCount = (channel) => contactChannelCount(logs, channel)
    const visibleLogs = filterContactHistory(logs, contactFilter)
      .slice()
      .sort((a, b) => Date.parse(b.contactedAt || b.createdAt || 0) - Date.parse(a.contactedAt || a.createdAt || 0))
    const employees = support.lead?.employees || []
    const iconFor = (channel) => ({ Call: '📞', WhatsApp: '💬', Email: '✉️', Meeting: '👥' })[channel] || '•'
    const dateFor = (log) => {
      const timestamp = log.contactedAt || log.createdAt
      return timestamp ? formatDateTime(timestamp) : '—'
    }
    return <>
      <div className="v7chips">
        {channels.map((channel) => <button key={channel} type="button" className={`chip ${contactFilter === channel ? 'on' : ''}`} aria-pressed={contactFilter === channel} onClick={() => ContactFilter(channel)}>
          {channel} <span className="cnt">{channelCount(channel)}</span>
        </button>)}
      </div>
      <div className="v7clog">
        {support.lead?.loading && !support.lead?.detail ? <div className="note">Loading contact history…</div> : support.lead?.contactError ? <div className="note" role="alert">{support.lead.contactError} <button type="button" className="btn sm" onClick={() => support.lead.loadDetail(support.lead.detail?.id).catch(() => {})}>Retry</button></div> : !visibleLogs.length ? <div className="note">No contact history recorded.</div> : visibleLogs.map((log) => {
          const owner = employees.find((employee) => employee.id === log.ownerId || employee.employeeId === log.ownerId)?.fullName || log.employeeName || '—'
          return <div className="v7cl" key={log.id}>
            <span className={`v7ico ${String(log.channel || '').toLowerCase()}`}>{iconFor(log.channel)}</span>
            <div>
              <b>{log.channel || 'Contact'}{log.direction ? ` · ${log.direction.toLowerCase()}` : ''}</b>
              {log.outcome ? <> <span className="muted">{log.outcome}</span></> : null}
              {log.notes ? <div>{log.notes}</div> : null}
            {Array.isArray(log.attachmentIds) && log.attachmentIds.length ? <div className="v7files">{log.attachmentIds.map((fileId, index) => <a key={fileId} href={apiUrl(`/files/${encodeURIComponent(fileId)}/download`)} download>Attachment {index + 1}</a>)}</div> : null}
              <small className="muted">{dateFor(log)} · {owner}{log.durationSeconds ? ` · ${Math.round(Number(log.durationSeconds) / 60)} min` : ''}</small>
            </div>
          </div>
        })}
      </div>
    </>
  }
  async function selectContactFiles(fileList) {
    const leadId = support.lead?.detail?.id
    const files = Array.from(fileList || [])
    if (!files.length) return
    if (!leadId || leadId === 'example') { Toast('Save this lead before attaching files.'); return }
    if (!canUseAction(user, moduleForScreen(screen), 'write')) { Toast('Your role does not allow this action.'); return }
    const allowedTypes = new Set(['application/pdf', 'text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/png', 'image/jpeg', 'image/webp', 'audio/mpeg', 'audio/webm', 'audio/wav'])
    const unsupported = files.find((file) => file.size > 10 * 1024 * 1024 || !allowedTypes.has(file.type))
    if (unsupported) { Toast(`${unsupported.name} is not a supported file type or exceeds 10 MB.`); return }
    ContactFiles((current) => [...current, ...files])
    Toast(`${files.length} attachment${files.length === 1 ? '' : 's'} selected`)
  }
  function removeContactFile(fileName) { ContactFiles((current) => current.filter((file, index) => `${file.name}-${index}` !== fileName)) }
  function contactOwnerStatus() {
    const lead = support.lead?.detail
    if (!lead?.ownerId) return 'No lead owner assigned'
    const owner = (support.lead?.employees || []).find((employee) => employee.id === lead.ownerId || employee.employeeId === lead.ownerId)
    const currentUserOwnsLead = [user?.id, user?.employeeId].filter(Boolean).includes(lead.ownerId)
    return currentUserOwnsLead ? 'You own this lead' : `Owned by ${owner?.fullName || lead.ownerName || 'another team member'}`
  }
  async function submitContactLog() {
    const lead = support.lead?.detail
    if (!lead?.id || lead.id === 'example') { Toast('Open a saved lead before logging contact.'); return }
    if (!canUseAction(user, moduleForScreen(screen), 'write')) { Toast('Your role does not allow this action.'); return }
    if (contactSaving || contactUploading) return
    const channel = String(value('lead-detail-962', 'Call')).trim()
      const outcome = String(value('lead-detail-986', '')).trim()
    const notes = String(value('lead-detail-998', '')).trim()
    const contactedAt = String(value('lead-detail-982', '')).trim()
    if (!channel) { Toast('Choose a contact channel.'); return }
    ContactSaving(true)
    const attachmentIds = []
    try {
      ContactUploading(true)
      for (const file of contactFiles) {
        const result = await support.lead.uploadContactAttachment(lead.id, file)
        const item = result?.file || result
        if (!item?.id) throw new Error(`The server did not return an attachment ID for ${file.name}.`)
        attachmentIds.push(item.id)
      }
      const direction = String(value('lead-detail-direction', 'Outgoing')).trim()
      await support.lead.logContact(lead.id, {
        channel,
        ...(direction ? { direction } : {}),
        ...(outcome ? { outcome } : {}),
        ...(contactedAt ? { contactedAt: new Date(contactedAt).toISOString() } : {}),
        ...(notes ? { notes } : {}),
        ...(attachmentIds.length ? { attachmentIds } : {}),
      })
      field(screen, 'lead-detail-998', '')
      field(screen, 'lead-detail-982', '')
      ContactFiles([])
      Toast('Contact logged')
    } catch (cause) {
      if (attachmentIds.length) await Promise.allSettled(attachmentIds.map((fileId) => support.lead.deleteContactAttachment(fileId)))
      Toast(cause?.payload?.error?.message || cause?.message || 'Could not log this contact.')
    } finally {
      ContactUploading(false)
      ContactSaving(false)
    }
  }
  function leadNotes() {
    const lead = support.lead?.detail
    const notes = (support.lead?.related?.notes || []).slice().sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0))
    if (typeof lead?.notes === 'string' && lead.notes.trim()) {
      notes.unshift({ id: `lead-note-${lead.id}`, text: lead.notes, createdBy: lead.updatedBy || lead.createdBy, createdAt: lead.updatedAt || lead.createdAt, isLeadRemarks: true })
    } else if (Array.isArray(lead?.notes)) {
      lead.notes.forEach((n, idx) => {
        if (n && typeof n === 'object' && String(n.text || '').trim()) {
          notes.unshift({ id: n.id || `lead-note-${lead.id}-${idx}`, text: String(n.text), createdBy: n.authorName || n.createdBy || lead.updatedBy, createdAt: n.createdAt || lead.updatedAt, isLeadRemarks: true })
        }
      })
    }
    const employees = support.lead?.employees || []
    if (support.lead?.loading && !lead) return <div className="note">Loading notes…</div>
    if (!notes.length) return <div className="note">No notes recorded for this lead.</div>
    return notes.map((note) => {
      const author = note.ownerName || employees.find((employee) => employee.id === note.ownerId || employee.id === note.createdBy)?.fullName || 'Team member'
      const date = note.createdAt ? formatDateTime(note.createdAt) : ''
      return <div className="n" key={note.id}><small><b>{author}</b>{date ? ` · ${date}` : ''}{note.isLeadRemarks ? ' · lead remarks' : ''}</small>{note.text || '—'}</div>
    })
  }
  function leadComments() {
    const comments = (support.lead?.related?.comments || []).slice().sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0))
    const employees = support.lead?.employees || []
    if (support.lead?.loading && !support.lead?.detail) return <div className="note">Loading comments…</div>
    if (!comments.length) return <div className="note">No comments yet. Start the conversation below.</div>
    return comments.map((comment) => {
      const author = comment.ownerName || employees.find((employee) => employee.id === comment.ownerId || employee.id === comment.createdBy)?.fullName || 'Team member'
      return <div className="n" key={comment.id}><small><b>{author}</b>{comment.createdAt ? ` · ${formatDateTime(comment.createdAt)}` : ''}</small>{comment.text || '—'}</div>
    })
  }
  function leadSiteLocation() {
    const lead = support.lead?.detail
    const latitude = lead?.siteLatitude
    const longitude = lead?.siteLongitude
    const address = lead?.siteAddress || [lead?.city, (support.lead?.states || []).find((row) => row.id === lead?.stateId)?.name].filter(Boolean).join(', ')
    const hasSitePin = hasCoordinate(latitude) && hasCoordinate(longitude)
    const visits = (support.lead?.related?.visits || []).slice().sort((a, b) => Date.parse(b.checkInAt || b.createdAt || 0) - Date.parse(a.checkInAt || a.createdAt || 0))
    const activeVisit = visits.find((visit) => !visit.checkOutAt && !['completed', 'checked_out', 'closed'].includes(String(visit.status || '').toLowerCase()))
    const latestVisit = visits[0]
    const recordedPosition = activeVisit
      ? { latitude: activeVisit.latitude ?? activeVisit.checkInLatitude, longitude: activeVisit.longitude ?? activeVisit.checkInLongitude }
      : hasCoordinate(latestVisit?.checkOutLocation?.latitude) && hasCoordinate(latestVisit?.checkOutLocation?.longitude)
        ? { latitude: latestVisit.checkOutLocation.latitude, longitude: latestVisit.checkOutLocation.longitude }
        : { latitude: latestVisit?.latitude ?? latestVisit?.checkInLatitude, longitude: latestVisit?.longitude ?? latestVisit?.checkInLongitude }
    const mapLatitude = hasSitePin ? latitude : visitPosition?.latitude ?? recordedPosition.latitude
    const mapLongitude = hasSitePin ? longitude : visitPosition?.longitude ?? recordedPosition.longitude
    if (!hasCoordinate(mapLatitude) || !hasCoordinate(mapLongitude)) return <div className="note">No site pin has been saved for this lead yet. Detect your location to preview the map, then save the site pin.{address ? ` Site address: ${address}` : ''}</div>
    const coordinates = `${Number(mapLatitude).toFixed(5)}, ${Number(mapLongitude).toFixed(5)}`
    if (!googleMapsApiKey) return <div className="note" role="status">Google Maps cannot load because the frontend API key is missing. Configure NEXT_PUBLIC_GOOGLE_MAPS_API_KEY and reload this page.</div>
    return <div className="vm-location-map">
      <div className="vm-map" style={{ position: 'relative', overflow: 'hidden', borderRadius: 10, minHeight: 190, background: '#EDF2E6' }}>
        <div ref={leadSiteMapNode} role="application" aria-label={`Map showing ${hasSitePin ? 'the saved site pin' : 'a visit location'}${visitPosition ? ' and your current location' : visits.length ? ' and recorded visit locations' : ''}`} style={{ display: 'block', width: '100%', height: 210 }} />
        <span className="vm-badge" style={{ position: 'absolute', top: 8, left: 8, background: '#fff', borderRadius: 6, padding: '3px 7px', boxShadow: '0 1px 4px #0002' }}>Google Maps</span>
      </div>
      <div className="vm-meta" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
        <span style={{ display: 'grid', gap: 3 }}><span>{hasSitePin ? 'Site pin' : visitPosition ? 'Detected location · not saved as site pin' : 'Recorded visit location'} <b className="mono">{coordinates}</b>{address ? <span className="sub">{address}</span> : null}</span><small><span style={{ color: '#C8183A' }}>●</span> Site pin {visitPosition ? <><span style={{ color: '#2F5D8A', marginLeft: 8 }}>●</span> Current location</> : visits.length ? <><span style={{ color: '#2F5D8A', marginLeft: 8 }}>●</span> Check-in location</> : null}{latestVisit?.checkOutLocation && hasCoordinate(latestVisit.checkOutLocation.latitude) && hasCoordinate(latestVisit.checkOutLocation.longitude) ? <><span style={{ color: '#B66A00', marginLeft: 8 }}>●</span> Check-out location</> : null}{hasSitePin ? <span style={{ color: '#1B5E3F', marginLeft: 8 }}>◌ {Number(support.lead?.fieldPolicy?.siteRadiusMetres) || 200} m radius</span> : null}</small></span>
        <a href={`https://www.google.com/maps?q=${encodeURIComponent(coordinates)}`} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
      </div>
    </div>
  }
  function leadVisitPanel() {
    const visits = (support.lead?.related?.visits || []).slice().sort((a, b) => Date.parse(b.checkInAt || b.createdAt || 0) - Date.parse(a.checkInAt || a.createdAt || 0))
    const activeVisit = visitCollapsed ? null : visits.find((visit) => !visit.checkOutAt && !['completed', 'checked_out', 'closed'].includes(String(visit.status || '').toLowerCase()))
    const lastVisit = visits[0]
    const latestCheckoutLocation = lastVisit?.checkOutLocation
    const savedVisitPosition = activeVisit && hasCoordinate(activeVisit.latitude ?? activeVisit.checkInLatitude) && hasCoordinate(activeVisit.longitude ?? activeVisit.checkInLongitude)
      ? { latitude: Number(activeVisit.latitude ?? activeVisit.checkInLatitude), longitude: Number(activeVisit.longitude ?? activeVisit.checkInLongitude), accuracyMetres: activeVisit.accuracyMetres }
      : hasCoordinate(latestCheckoutLocation?.latitude) && hasCoordinate(latestCheckoutLocation?.longitude)
        ? { latitude: Number(latestCheckoutLocation.latitude), longitude: Number(latestCheckoutLocation.longitude), accuracyMetres: latestCheckoutLocation.accuracyMetres }
        : lastVisit && hasCoordinate(lastVisit.latitude ?? lastVisit.checkInLatitude) && hasCoordinate(lastVisit.longitude ?? lastVisit.checkInLongitude)
          ? { latitude: Number(lastVisit.latitude ?? lastVisit.checkInLatitude), longitude: Number(lastVisit.longitude ?? lastVisit.checkInLongitude), accuracyMetres: lastVisit.accuracyMetres }
          : null
    const displayedPosition = visitPosition || savedVisitPosition
    const displayedCoordinates = displayedPosition ? `${Number(displayedPosition.latitude).toFixed(5)}, ${Number(displayedPosition.longitude).toFixed(5)}` : '—'
    const outcomeId = value('lead-detail-live-visit-outcome', activeVisit?.outcomeId || '')
    const achievement = value('lead-detail-live-visit-achievement', activeVisit?.objectiveResult || '')
    const nextStepId = value('lead-detail-live-visit-next', activeVisit?.nextStepTypeId || '')
    const nextStepText = value('lead-detail-live-visit-next-text', activeVisit?.nextStepText || '')
    const selectedNextStep = (support.lead?.options?.['next-step-types'] || []).find((row) => row.id === nextStepId)
    const isOtherNextStep = String(selectedNextStep?.code || selectedNextStep?.name || '').toLowerCase() === 'other'
    const distance = displayedPosition ? visitDistanceFromPin(displayedPosition) : null
    const visitDistance = activeVisit?.distanceMetres ?? distance
    const currentStage = (support.lead?.options?.['lead-stages'] || []).find((row) => row.id === support.lead?.detail?.stageId)
    const suggestedDays = Number(currentStage?.followUpDays)
    const suggestedFollowUp = Number.isInteger(suggestedDays) && suggestedDays >= 0 ? dateAfterDays(suggestedDays) : ''
    const followUpDate = value('lead-detail-live-visit-follow-up', activeVisit?.followUpDate || support.lead?.detail?.followUpDate || suggestedFollowUp)
    const followUpHint = activeVisit?.followUpDate || support.lead?.detail?.followUpDate ? 'Current follow-up date · saved to the lead on check-out' : suggestedFollowUp ? `Auto · ${currentStage.name} +${suggestedDays} day${suggestedDays === 1 ? '' : 's'}` : 'Optional · saved to the lead and follow-up task'
    const hasSitePin = hasCoordinate(support.lead?.detail?.siteLatitude) && hasCoordinate(support.lead?.detail?.siteLongitude)
    const radius = Number(support.lead?.fieldPolicy?.siteRadiusMetres)
    const hasRadius = Number.isFinite(radius) && radius > 0
    const isInsideRadius = distance != null && hasRadius ? distance <= radius : null
    const siteAddress = support.lead?.detail?.siteAddress || [support.lead?.detail?.city, (support.lead?.states || []).find((row) => row.id === support.lead?.detail?.stateId)?.name].filter(Boolean).join(', ')
    return <div className="vm-side" style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
      <div className="vm-state">{support.lead?.visitError ? support.lead.visitError : activeVisit ? `Checked in · ${activeVisit.checkInAt ? formatDateTime(activeVisit.checkInAt) : 'time unavailable'}` : lastVisit ? `Last visit · ${lastVisit.checkInAt ? formatDateTime(lastVisit.checkInAt) : 'time unavailable'}` : 'Not checked in'}</div>
      {support.lead?.visitError ? <button type="button" className="btn sm" onClick={() => support.lead.loadDetail(support.lead.detail?.id).catch(() => {})}>Retry loading visits</button> : null}
      {displayedPosition && !support.lead?.visitError ? <div className="vm-meta" style={{ display: 'grid', gap: 7, padding: 10, border: '1px solid var(--border)', borderRadius: 9, background: '#fff' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}><span className="muted">Coordinates</span><span className="mono">{displayedCoordinates}{displayedPosition.manualPin ? <span className="pill hold" style={{ marginLeft: 6 }}>Manual pin</span> : null}</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}><span className="muted">Accuracy</span><span>{displayedPosition.manualPin ? 'Pinned manually' : displayedPosition.accuracyMetres != null ? `±${Math.round(displayedPosition.accuracyMetres)} m` : '—'}</span></div>
        {visitAddress ? <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}><span className="muted">Detected street</span><span style={{ textAlign: 'right' }}>{visitAddress}</span></div> : null}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}><span className="muted">Site address</span><span style={{ textAlign: 'right' }}>{siteAddress || 'No site address saved'}</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}><span className="muted">From site pin</span><span>{distance == null ? '—' : `${Math.round(distance)} m`}</span></div>
        {isInsideRadius == null ? <small className="muted">{hasSitePin ? 'The workspace radius is checked when you check in.' : 'Save a site pin to compare your location.'}</small> : <div style={{ padding: '6px 8px', borderRadius: 7, background: isInsideRadius ? '#e5f1ea' : '#fff0e8', color: isInsideRadius ? 'var(--green,#1E5B3E)' : '#a64b18', fontWeight: 700 }}>{isInsideRadius ? `✓ Inside the ${radius} m check-in radius` : `${Math.round(distance)} m away · a reason is required to check in`}</div>}
        {isInsideRadius === false && !activeVisit ? <label className="field" style={{ marginTop: 4 }}>Reason for checking in outside {radius} m<input className="input" placeholder="e.g. Met customer at their corporate office / gate on another road" value={value('lead-detail-live-outside-reason', '')} onChange={(event) => change('lead-detail-live-outside-reason', event.target.value, event)} /></label> : null}
      </div> : null}
      {support.lead?.visitError ? null : activeVisit ? <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span className="btn primary" style={{ pointerEvents: 'none', opacity: .65 }}>Checked in {activeVisit.checkInAt ? new Date(activeVisit.checkInAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : '—'}</span>
          <span style={{ color: 'var(--green,#1E5B3E)', fontVariantNumeric: 'tabular-nums' }}>● {(() => { const startedAt = Date.parse(activeVisit.checkInAt || ''); const elapsed = Number.isFinite(startedAt) ? Math.max(0, Math.floor((visitNow - startedAt) / 1000)) : 0; return `${String(Math.floor(elapsed / 3600)).padStart(2, '0')}:${String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}` })()} on site</span>
        </div>
        <div><b>Log the visit while you are on it</b><div className="muted">Fill these in after check-in, then check out. Outcome and next step are required.</div></div>
        <div style={{ borderLeft: '2px solid var(--border)', marginLeft: 10, paddingLeft: 16, display: 'grid', gap: 14 }}>
          <div><b style={{ color: 'var(--green,#1E5B3E)' }}>1&nbsp; CHECK IN</b><div style={{ marginTop: 5 }}>Checked in {activeVisit.checkInAt ? new Date(activeVisit.checkInAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : '—'}{visitDistance == null ? '' : ` · ${Math.round(Number(visitDistance))} m from the site pin`}</div></div>
          <div>
            <label className="field">2&nbsp; OUTCOME<select className="select" value={outcomeId} onChange={(event) => change('lead-detail-live-visit-outcome', event.target.value, event)}><option value="">Choose an outcome</option>{(support.lead?.options?.['visit-outcomes'] || []).filter((row) => row.active !== false).map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>
            <div role="group" aria-label="Visit objective result" style={{ display: 'flex', gap: 4, marginTop: 6 }}>
              {['Met', 'Partly met', 'Not met'].map((status) => <button key={status} type="button" className="btn sm" aria-pressed={achievement === status} style={{ background: achievement === status ? 'var(--green,#1E5B3E)' : undefined, color: achievement === status ? '#fff' : undefined }} onClick={(event) => change('lead-detail-live-visit-achievement', status, event)}>{status}</button>)}
            </div>
            <small className="muted">Choose how much of the visit objective was achieved.</small>
          </div>
          <div>
            <label className="field">3&nbsp; NEXT STEP<select className="select" value={nextStepId} onChange={(event) => change('lead-detail-live-visit-next', event.target.value, event)}><option value="">Select the next step…</option>{(support.lead?.options?.['next-step-types'] || []).filter((row) => row.active !== false).map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>
            {isOtherNextStep ? <input className="input" style={{ marginTop: 6 }} placeholder="Describe the next step" value={nextStepText} onChange={(event) => change('lead-detail-live-visit-next-text', event.target.value, event)} /> : null}
            <div style={{ marginTop: 7, padding: 9, borderRadius: 9, background: 'var(--surface-muted,#f3f4f1)', display: 'grid', gap: 5 }}>
              <label className="field">Next follow-up<input type="date" className="input" value={followUpDate} onChange={(event) => change('lead-detail-live-visit-follow-up', event.target.value, event)} /></label>
              <small className="muted">{followUpHint}</small>
            </div>
          </div>
          <div>
            <label className="field">4&nbsp; NOTES, PHOTOS AND VOICE<textarea className="input" style={{ minHeight: 72 }} placeholder="What happened on this visit…" value={value('lead-detail-live-visit-notes', activeVisit.notes || '')} onChange={(event) => change('lead-detail-live-visit-notes', event.target.value, event)} /></label>
            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginTop: 6 }}>
              <input ref={visitPhotoInputRef} type="file" accept="image/png,image/jpeg,image/webp,video/mp4,video/webm,video/quicktime" multiple hidden onChange={selectVisitPhotos} />
              <button type="button" className="btn sm" onClick={() => visitPhotoInputRef.current?.click()}>📷 Add photo/video</button>
              <button type="button" className="btn sm" disabled={visitUploading} onClick={toggleVisitVoiceRecording}>{visitRecording ? '■ Stop voice note' : '🎙 Record voice note'}</button>
            </div>
            {visitFilePreviews.length || activeVisit.attachments?.length ? <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(130px,1fr))', gap: 6, marginTop: 7 }}>
              {visitFilePreviews.map((preview, index) => visitMediaPreview(preview, index, preview.url, true))}
              {(activeVisit.attachments || []).map((attachment, index) => visitMediaPreview(attachment, visitFilePreviews.length + index))}
              {(activeVisit.attachmentIds || []).filter((fileId) => !(activeVisit.attachments || []).some((file) => file.id === fileId)).map((fileId, index) => <a key={fileId} href={apiUrl(`/files/${encodeURIComponent(fileId)}/download`)} target="_blank" rel="noopener noreferrer" download>Attachment {index + 1} ↗</a>)}
            </div> : null}
          </div>
          <div>
            <b style={{ color: 'var(--green,#1E5B3E)' }}>5&nbsp; CHECK OUT</b>
            <div className="muted" style={{ margin: '5px 0 8px' }}>{nextStepId || nextStepText ? 'Check-out works from anywhere. Your location will be saved with the visit.' : 'Choose a next step to enable check-out.'}</div>
            <button type="button" className="btn primary" aria-busy={visitDetecting || visitSubmitting} disabled={visitSubmitting || visitDetecting || visitRecording || !canUseAction(user, 'field', 'write')} onClick={() => checkOutLead(activeVisit)}>{visitDetecting ? 'Detecting location…' : visitSubmitting ? (visitUploading ? 'Uploading visit files…' : 'Saving visit…') : '📍 Detect location & check out'}</button>
          </div>
        </div>
      </div>
        : <>
          {!user?.employeeId ? <div className="note" role="status">Your login account is not linked to an employee profile. Ask an administrator to link this account in People before checking in.</div> : null}
          {visitLocationMessage ? <small className="note" role="status">{visitLocationMessage}</small> : null}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button type="button" className="btn" aria-busy={visitDetecting} disabled={visitDetecting || visitSubmitting || !canUseAction(user, 'field', 'write')} onClick={detectVisitLocation}>{visitDetecting ? 'Detecting location…' : visitPosition ? '📍 Detect my location again' : '📍 Detect my location'}</button>
            {googleMapsApiKey && hasSitePin ? <button type="button" className="btn sm" disabled={visitSubmitting || !canUseAction(user, 'field', 'write')} onClick={() => { VisitManualMode((m) => !m); Toast(visitManualMode ? 'Manual pin cancelled.' : 'Click the map to drop your manual check-in pin (flagged for manager).') }}>{visitManualMode ? 'Cancel manual pin' : '📌 Pin manually on map'}</button> : null}
          </div>
          {hasSitePin ? <button type="button" className="btn primary" disabled={support.lead?.loading || visitDetecting || visitSubmitting || visitPinSaving || !visitPosition || !canUseAction(user, 'field', 'write')} onClick={() => checkInLead()}>{visitSubmitting ? 'Checking in…' : 'Check in'}</button> : <div className="note">
            Save the customer site pin before checking in.
            {visitPosition ? <button type="button" className="btn sm" disabled={visitPinSaving || visitSubmitting || !canUseAction(user, 'field', 'write')} onClick={saveDetectedSitePin}>{visitPinSaving ? 'Saving site pin…' : 'Use detected location as site pin'}</button> : null}
            <button type="button" className="btn sm" disabled={!canUseAction(user, 'leads', 'write')} onClick={() => navigate(`/lead/${encodeURIComponent(support.lead?.detail?.id || '')}/edit`)}>Edit site pin</button>
          </div>}
        </>}
      {lastVisit?.outcomeName || lastVisit?.outcome ? <small className="muted">Last outcome: {lastVisit.outcomeName || lastVisit.outcome}</small> : null}
      {!activeVisit && lastVisit?.attachments?.length ? <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(130px,1fr))', gap: 6 }}>{lastVisit.attachments.map((attachment, index) => visitMediaPreview(attachment, index))}</div> : null}
    </div>
  }
  function hasCoordinate(value) {
    return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value))
  }
  function parseLeadPinCoordinates(value) {
    const parts = String(value || '').split(',').map((part) => Number(part.trim()))
    if (parts.length !== 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1]) || Math.abs(parts[0]) > 90 || Math.abs(parts[1]) > 180) return null
    return { latitude: parts[0], longitude: parts[1] }
  }
  async function useCurrentLocationForLeadPin() {
    if (!canUseAction(user, 'leads', 'write')) { Toast('Your role does not allow this action.'); return }
    if (leadFormLocationBusy) return
    LeadFormLocationBusy(true)
    LeadFormLocationMessage('')
    try {
      const position = await getCurrentPosition()
      field('lead-form', 'lead-form-396', `${position.latitude.toFixed(6)}, ${position.longitude.toFixed(6)}`)
      LeadFormPinAccuracy(position.accuracyMetres)
      if (googleMapsApiKey) LeadFormMapOpen(true)
      const msg = 'Current location set as the site pin. Save the lead to use it for check-in.'
      LeadFormLocationMessage(msg)
      Toast(msg)
    } catch (cause) {
      const errMsg = cause?.message || 'Could not detect your location.'
      LeadFormLocationMessage(errMsg)
      Toast(errMsg)
      console.error('[Grid Maps] Could not use the current device location for the lead site pin.', errMsg)
    } finally { LeadFormLocationBusy(false) }
  }
  async function searchLeadSiteAddress() {
    const query = String(leadFormMapQuery || '').trim()
    if (!query) { Toast('Enter an address or place name to search.'); return }
    if (!googleMapsApiKey) { Toast('Google Maps API key is not configured.'); return }
    LeadFormGeocodeBusy(true)
    LeadFormLocationMessage('')
    try {
      const maps = await loadGoogleMapsApi()
      const geocoder = new maps.Geocoder()
      const results = await new Promise((resolve, reject) => {
        geocoder.geocode({ address: query }, (res, status) => {
          if (status === 'OK' && res?.length) resolve(res)
          else reject(new Error(status === 'ZERO_RESULTS' ? 'No location matched that address.' : `Address lookup failed (${status}).`))
        })
      })
      const loc = results[0].geometry.location
      const lat = loc.lat(), lng = loc.lng()
      field('lead-form', 'lead-form-396', `${lat.toFixed(6)}, ${lng.toFixed(6)}`)
      LeadFormPinAccuracy(null)
      if (leadFormMap.current) {
        leadFormMap.current.panTo({ lat, lng })
        leadFormMap.current.setZoom(16)
      }
      const msg = `Pinned ${results[0].formatted_address || query}. Drag the pin to refine.`
      LeadFormLocationMessage(msg)
      Toast(msg)
    } catch (cause) {
      const errMsg = cause?.message || 'Could not locate that address.'
      LeadFormLocationMessage(errMsg)
      Toast(errMsg)
    } finally {
      LeadFormGeocodeBusy(false)
    }
  }
  function leadFormSiteMapPanel() {
    if (screen !== 'lead-form' || !leadFormMapOpen) return null
    return <div style={{ display: 'grid', gap: 6, marginTop: 8 }}>
      {googleMapsApiKey ? <>
        <div style={{ display: 'flex', gap: 6 }}>
          <input
            className="input"
            type="text"
            placeholder="Search plant address, industrial area or city…"
            aria-label="Search site address"
            value={leadFormMapQuery}
            onChange={(event) => LeadFormMapQuery(event.target.value)}
            onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); searchLeadSiteAddress() } }}
          />
          <button type="button" className="btn sm" disabled={leadFormGeocodeBusy} onClick={searchLeadSiteAddress}>
            {leadFormGeocodeBusy ? 'Searching…' : 'Search'}
          </button>
        </div>
        <div ref={leadFormMapNode} role="application" aria-label="Lead site pin map; click or drag the marker to set the check-in location" style={{ width: '100%', height: 260, borderRadius: 9, overflow: 'hidden', border: '1px solid var(--border)' }} />
      </> : <div className="note" role="alert">Google Maps cannot open because NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not configured.</div>}
      <small className="muted">Search an address, click the map, or drag the pin to set the customer site. The green circle shows the check-in radius.</small>
      {leadFormLocationMessage ? <small role="status" className="muted">{leadFormLocationMessage}</small> : null}
    </div>
  }
  function getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!globalThis.isSecureContext) { reject(new Error('Location requires a secure HTTPS connection. Open Grid over HTTPS and allow location access for this site.')); return }
      if (!globalThis.navigator?.geolocation) { reject(new Error('This browser does not provide location services. Try a supported browser with device location enabled.')); return }
      const toResult = (position) => ({ latitude: position.coords.latitude, longitude: position.coords.longitude, accuracyMetres: position.coords.accuracy })
      const toError = (error) => new Error(
        error?.code === 1
          ? 'Location permission was denied. Allow location for this site in your browser settings, then tap Detect my location again.'
          : error?.code === 2
            ? 'Your device could not determine its location. Turn on device location services and try again.'
            : error?.code === 3
              ? 'Location detection timed out. Check device location services and try again.'
              : error?.message || 'Could not read your location.'
      )
      globalThis.navigator.geolocation.getCurrentPosition(
        (position) => resolve(toResult(position)),
        (error) => {
          if (error?.code === 1) { reject(toError(error)); return }
          globalThis.navigator.geolocation.getCurrentPosition(
            (fallbackPos) => resolve(toResult(fallbackPos)),
            (fallbackErr) => reject(toError(fallbackErr)),
            { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 },
          )
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 15000 },
      )
    })
  }
  function visitDistanceMetres(a, b) {
    const radians = (degrees) => degrees * Math.PI / 180
    const dLat = radians(b.latitude - a.latitude)
    const dLon = radians(b.longitude - a.longitude)
    const lat1 = radians(a.latitude)
    const lat2 = radians(b.latitude)
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2
    return 6371000 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
  }
  function visitDistanceFromPin(position) {
    const lead = support.lead?.detail
    if (!lead || lead.siteLatitude == null || lead.siteLongitude == null) return null
    return visitDistanceMetres(position, { latitude: Number(lead.siteLatitude), longitude: Number(lead.siteLongitude) })
  }
  function dateAfterDays(days) {
    const date = new Date(`${new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())}T12:00:00Z`)
    date.setUTCDate(date.getUTCDate() + days)
    return date.toISOString().slice(0, 10)
  }
  async function reverseGeocodePosition(latitude, longitude) {
    if (!googleMapsApiKey || !Number.isFinite(Number(latitude)) || !Number.isFinite(Number(longitude))) return ''
    try {
      const maps = await loadGoogleMapsApi()
      const geocoder = new maps.Geocoder()
      return await new Promise((resolve) => {
        geocoder.geocode({ location: { lat: Number(latitude), lng: Number(longitude) } }, (results, status) => {
          resolve(status === 'OK' && results?.[0]?.formatted_address ? results[0].formatted_address : '')
        })
      })
    } catch { return '' }
  }
  async function detectVisitLocation({ checkInWhenInside = false } = {}) {
    if (!canUseAction(user, 'field', 'write')) { Toast('Your role does not allow this action.'); return }
    VisitDetecting(true)
    VisitLocationMessage('')
    VisitAddress('')
    VisitManualMode(false)
    try {
      const position = await getCurrentPosition()
      VisitPosition(position)
      VisitLocationMessage('')
      reverseGeocodePosition(position.latitude, position.longitude).then((addr) => { if (addr) VisitAddress(addr) })
      const lead = support.lead?.detail
      const radius = Number(support.lead?.fieldPolicy?.siteRadiusMetres)
      const hasSitePin = hasCoordinate(lead?.siteLatitude) && hasCoordinate(lead?.siteLongitude)
      if (checkInWhenInside && hasSitePin && Number.isFinite(radius) && radius > 0 && visitDistanceFromPin(position) <= radius) await checkInLead(position, true)
    } catch (cause) {
      VisitPosition(null)
      VisitLocationMessage(`${cause?.message || 'Could not read your location.'} You can use "Pin manually on map" instead (flagged manual for your manager).`)
    } finally {
      VisitDetecting(false)
    }
  }
  async function saveDetectedSitePin() {
    const lead = support.lead?.detail
    if (!lead?.id || !visitPosition || visitPinSaving) return
    if (!canUseAction(user, 'field', 'write')) { Toast('Your role does not allow this action.'); return }
    VisitPinSaving(true)
    try {
      const address = lead.siteAddress || [lead.city, (support.lead?.states || []).find((row) => row.id === lead.stateId)?.name].filter(Boolean).join(', ') || undefined
      await support.lead.changeSiteLocation(lead.id, {
        latitude: visitPosition.latitude,
        longitude: visitPosition.longitude,
        accuracyMetres: visitPosition.accuracyMetres,
        ...(address ? { address } : {}),
        version: lead.version,
      })
      Toast('Site pin saved from detected location')
    } catch (cause) {
      Toast(cause?.payload?.error?.message || cause?.message || 'Could not save the site pin.')
    } finally {
      VisitPinSaving(false)
    }
  }
  function selectVisitPhotos(event) {
    const selectedFiles = Array.from(event.target.files || [])
    VisitFiles((current) => [...current, ...selectedFiles].slice(0, 8))
    event.target.value = ''
  }
  function removeVisitFile(index) {
    VisitFiles((current) => current.filter((_, fileIndex) => fileIndex !== index))
  }
  function visitMediaPreview(media, index, previewUrl, removable = false) {
    const file = media?.file || media
    const mimeType = String(file?.type || media?.mimeType || '').toLowerCase()
    const name = file?.name || media?.originalName || `Visit attachment ${index + 1}`
    const fileId = media?.id
    const isMedia = mimeType.startsWith('image/') || mimeType.startsWith('video/') || mimeType.startsWith('audio/')
    const previewHref = previewUrl || (fileId && isMedia ? apiUrl(`/files/${encodeURIComponent(fileId)}/preview`) : '')
    const downloadHref = fileId ? apiUrl(`/files/${encodeURIComponent(fileId)}/download`) : ''
    const openHref = previewHref || downloadHref
    const mediaStyle = { display: 'block', width: '100%', maxHeight: 180, objectFit: 'contain', borderRadius: 7, background: '#111' }
    return <div key={fileId || `${name}-${index}`} style={{ minWidth: 130, maxWidth: 220, padding: 6, border: '1px solid var(--border)', borderRadius: 8, background: '#fff' }}>
      {mimeType.startsWith('image/') && previewHref ? (
        <a href={openHref} target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
          <img
            src={previewHref}
            alt={name}
            loading="lazy"
            crossOrigin="use-credentials"
            style={mediaStyle}
            onError={(ev) => {
              const img = ev.currentTarget
              img.style.display = 'none'
              const fb = img.nextElementSibling
              if (fb) fb.style.display = 'flex'
            }}
          />
          <span style={{ display: 'none', alignItems: 'center', justifyContent: 'center', height: 84, borderRadius: 7, background: '#f5f2ea', color: '#6e7470', fontSize: 11, textAlign: 'center', padding: 6 }}>Preview unavailable · click Open/Download</span>
        </a>
      ) : mimeType.startsWith('video/') && previewHref ? (
        <video src={previewHref} controls playsInline preload="metadata" crossOrigin="use-credentials" aria-label={name} style={mediaStyle} />
      ) : mimeType.startsWith('audio/') && previewHref ? (
        <audio src={previewHref} controls preload="metadata" crossOrigin="use-credentials" aria-label={name} style={{ display: 'block', width: '100%' }} />
      ) : null}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 6 }}>
        <small style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 600 }} title={name}>{name}</small>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 11 }}>
          {openHref ? <a href={openHref} target="_blank" rel="noopener noreferrer">Open ↗</a> : null}
          {downloadHref ? <a href={downloadHref} target="_blank" rel="noopener noreferrer" download={name}>Download</a> : null}
          {removable ? <button type="button" className="btn sm" aria-label={`Remove ${name}`} onClick={() => removeVisitFile(index)}>Remove</button> : null}
        </div>
      </div>
    </div>
  }
  async function toggleVisitVoiceRecording() {
    const session = visitRecorderRef.current
    if (session?.recorder?.state === 'recording') {
      session.recorder.stop()
      return
    }
    if (!globalThis.navigator?.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) {
      Toast('Voice recording is not available in this browser.')
      return
    }
    try {
      const stream = await globalThis.navigator.mediaDevices.getUserMedia({ audio: true })
      const preferredType = globalThis.MediaRecorder.isTypeSupported?.('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm'
      const recorder = new globalThis.MediaRecorder(stream, { mimeType: preferredType })
      const chunks = []
      recorder.ondataavailable = (event) => { if (event.data?.size) chunks.push(event.data) }
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop())
        if (chunks.length) {
          const blob = new Blob(chunks, { type: 'audio/webm' })
          const file = new File([blob], `visit-voice-note-${Date.now()}.webm`, { type: 'audio/webm' })
          VisitFiles((current) => [...current, file].slice(0, 8))
        }
        VisitRecording(false)
        visitRecorderRef.current = null
      }
      visitRecorderRef.current = { recorder, stream }
      recorder.start()
      VisitRecording(true)
    } catch (cause) {
      visitRecorderRef.current?.stream?.getTracks?.().forEach((track) => track.stop())
      visitRecorderRef.current = null
      VisitRecording(false)
      Toast(cause?.message || 'Could not start voice recording.')
    }
  }
  async function checkInLead(positionOverride = null, locationJustDetected = false) {
    const lead = support.lead?.detail
    if (!lead?.id) return
    if (!canUseAction(user, 'field', 'write')) { Toast('Your role does not allow this action.'); return }
    if (activeLeadVisit) { Toast('You already have an active visit for this site.'); return }
    if (!hasCoordinate(lead.siteLatitude) || !hasCoordinate(lead.siteLongitude)) { Toast('Save a site pin in Edit before checking in.'); return }
    const position = positionOverride || visitPosition
    if (!position) { Toast('Detect your location before checking in.'); return }
    if (visitSubmittingRef.current || visitSubmitting || (visitDetecting && !locationJustDetected)) return
    visitSubmittingRef.current = true
    VisitSubmitting(true)
    try {
      const inlineReason = String(value('lead-detail-live-outside-reason', '') || '').trim()
      const basePayload = {
        leadId: lead.id,
        ...position,
        ...(visitAddress ? { address: visitAddress } : {}),
        ...(position.manualPin ? { manualPin: true, locationSource: 'manual' } : {}),
        ...(inlineReason ? { outsideRadiusReason: inlineReason } : {}),
      }
      try { await support.lead.checkIn(basePayload) }
      catch (cause) {
        if (!/radius|outside|reason/i.test(cause?.payload?.error?.message || cause?.message || '')) throw cause
        const outsideRadiusReason = inlineReason || globalThis.prompt?.('You are outside the site radius. Enter a reason to check in:')?.trim()
        if (!outsideRadiusReason) return
        await support.lead.checkIn({ ...basePayload, outsideRadiusReason })
      }
      VisitPosition(null)
      VisitAddress('')
      VisitManualMode(false)
      field(screen, 'lead-detail-live-outside-reason', '')
      VisitCollapsed(false)
      VisitLocationMessage('')
      FieldRefreshEpoch((n) => n + 1)
      Toast(position.manualPin ? 'Checked in at site (manual pin flagged)' : 'Checked in at site')
    } catch (cause) { Toast(cause?.payload?.error?.message || cause?.message || 'Could not check in.') }
    finally { visitSubmittingRef.current = false; VisitSubmitting(false) }
  }
  async function checkOutLead(visit) {
    if (!visit?.id) return
    if (visit.checkOutAt || String(visit.status || '').toLowerCase() === 'completed') { Toast('This visit is already checked out.'); return }
    if (visitSubmittingRef.current || visitSubmitting || visitDetecting) return
    try {
      const currentStage = (support.lead?.options?.['lead-stages'] || []).find((row) => row.id === support.lead?.detail?.stageId)
      const suggestedDays = Number(currentStage?.followUpDays)
      const suggestedFollowUp = Number.isInteger(suggestedDays) && suggestedDays >= 0 ? dateAfterDays(suggestedDays) : ''
      const { outcomeId, achievement, nextStepTypeId, nextStepText, notes, followUpDate } = resolveVisitCheckoutFields(
        visit,
        values,
        support.lead?.detail?.followUpDate || '',
        suggestedFollowUp,
      )
      if (!outcomeId || !achievement || (!nextStepTypeId && !nextStepText)) { Toast('Choose an outcome, whether the objective was met, and the next step before checking out.'); return }
      if (visitRecording) { Toast('Stop the voice recording before checking out.'); return }
      if (!canUseAction(user, 'field', 'write')) { Toast('Your role does not allow this action.'); return }
      visitSubmittingRef.current = true
      VisitSubmitting(true)
      VisitUploading(visitFiles.length > 0)
      const uploadedFiles = []
      for (const file of visitFiles) {
        const purpose = file.type.startsWith('audio/') ? 'visit-voice-note' : file.type.startsWith('video/') ? 'visit-video' : 'visit-photo'
        const uploaded = await support.lead.uploadVisitAttachment(visit.id, file, purpose)
        if (uploaded?.id) uploadedFiles.push(uploaded.id)
      }
      const attachmentIds = [...new Set([...(visit.attachmentIds || []), ...uploadedFiles])]
      const updatedVisit = await support.lead.saveVisitOutcome(visit.id, {
        outcomeId,
        objectiveResult: achievement,
        ...(nextStepTypeId ? { nextStepTypeId } : {}),
        ...(nextStepText ? { nextStepText } : {}),
        followUpDate: followUpDate || undefined,
        notes,
        attachmentIds,
        version: visit.version,
      })
      if (uploadedFiles.length) VisitFiles([])
      let position
      VisitDetecting(true)
      try {
        position = await getCurrentPosition()
        const checkoutAddr = await reverseGeocodePosition(position.latitude, position.longitude)
        if (checkoutAddr) position = { ...position, address: checkoutAddr }
      }
      catch (cause) {
        const locationUnavailableReason = globalThis.prompt?.(`Could not read your location (${cause.message}). Enter a reason to check out:`)?.trim()
        if (!locationUnavailableReason) { await support.lead.loadDetail(support.lead.detail?.id); return }
        position = { locationUnavailableReason }
      } finally { VisitDetecting(false) }
      await support.lead.checkOut(visit.id, { ...position, version: updatedVisit.version }, support.lead.detail?.id)
      VisitCollapsed(true)
      VisitPosition(null)
      VisitLocationMessage('')
      field(screen, 'lead-detail-live-visit-outcome', '')
      field(screen, 'lead-detail-live-visit-result', '')
      field(screen, 'lead-detail-live-visit-next', '')
      field(screen, 'lead-detail-live-visit-next-text', '')
      field(screen, 'lead-detail-live-visit-achievement', '')
      field(screen, 'lead-detail-live-visit-follow-up', '')
      field(screen, 'lead-detail-live-visit-notes', '')
      Toast('Checked out')
      FieldRefreshEpoch((n) => n + 1)
    } catch (cause) { Toast(cause?.payload?.error?.message || cause?.message || 'Could not check out.') }
    finally { visitSubmittingRef.current = false; VisitSubmitting(false); VisitUploading(false) }
  }
  function leadContactLink(kind) {
    const lead = support.lead?.detail
    const phone = String(lead?.phone || '').trim()
    const phoneDigits = phone.replace(/\D/g, '')
    const phoneWithCountry = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits
    const latestProposal = (support.lead?.related?.proposals || [])
      .slice()
      .sort((a, b) => Date.parse(b.updatedAt || b.createdAt || 0) - Date.parse(a.updatedAt || a.createdAt || 0))[0]
    const proposalRef = latestProposal?.referenceNumber || latestProposal?.code || ''
    const refPart = proposalRef ? ` (Proposal ref: ${proposalRef})` : ''
    if (kind === 'tel') return phone ? `tel:${phone.startsWith('+') ? '+' : ''}${phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits}` : undefined
    if (kind === 'whatsapp') return phone ? `https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(`Hello ${lead.contactName || 'there'}, this is ${user?.fullName || ''} from Clear Energy regarding ${lead.companyName || 'your enquiry'}${refPart}.`)}` : undefined
    if (kind === 'email') return lead?.email ? `mailto:${lead.email}?subject=${encodeURIComponent(`Clear Energy — ${lead.companyName || 'LPG Proposal'}${proposalRef ? ` (${proposalRef})` : ''}`)}` : undefined
    return undefined
  }
  function leadDetailText(key, fallback) {
    const lead = support.lead?.detail
    if (!lead) return support.lead?.loading ? 'Loading…' : '—'
    const options = support.lead.options || {}
    const leadTypeObj = (options['lead-types'] || []).find((row) => row.id === lead.leadTypeId)
    const leadTypeCode = String(leadTypeObj?.code || leadTypeObj?.name || lead.segment || '').toLowerCase()
    const isThermalLead = leadTypeCode.includes('teaas') || leadTypeCode.includes('saas') || (Array.isArray(lead.thermalEquipment) && lead.thermalEquipment.length > 0 && !lead.dailyConsumption)
    const isRetailLead = !isThermalLead && (leadTypeCode.includes('retail') || (Array.isArray(lead.cylinderLines) && lead.cylinderLines.length > 0))
    const label = (kind, id) => {
      if (!id) return ''
      const rows = kind === 'states' ? (support.lead.states || []) : kind === 'employees' ? (support.lead.employees || []) : (options[kind] || [])
      return rows.find((row) => row.id === id)?.name || rows.find((row) => row.id === id)?.fullName || ''
    }
    const unitLabel = (id) => { const unit = (options.units || []).find((row) => row.id === id); return unit?.code || unit?.name || '' }
    const number = (value, digits = 0) => value == null || value === '' || !Number.isFinite(Number(value)) ? '—' : Number(value).toLocaleString('en-IN', { maximumFractionDigits: digits })
    const rupees = (value) => value == null || value === '' || !Number.isFinite(Number(value)) ? '—' : `₹${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
    const lakh = (value) => {
      if (value == null || value === '' || !Number.isFinite(Number(value))) return '—'
      const n = Number(value)
      if (Math.abs(n) >= 10000000) return `₹${(n / 10000000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Cr`
      if (Math.abs(n) >= 100000) return `₹${(n / 100000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} L`
      return rupees(n)
    }
    const calculation = lead.calculation || support.lead.related?.estimate?.calculation || support.lead.related?.estimate || {}
    const liveScore = support.lead.related?.score || {}
    const scoreValue = liveScore.score ?? lead.score ?? calculation.score
    const priorityValue = liveScore.priorityBand || lead.priorityBand || calculation.priorityBand
    const stateName = label('states', lead.stateId) || lead.stateName || ''
    const location = [lead.city, stateName].filter(Boolean).join(', ') || lead.address || lead.siteAddress
    const ownerName = lead.ownerId ? (lead.ownerName || label('employees', lead.ownerId) || (support.lead.employees || []).find((row) => row.userId === lead.ownerId)?.fullName || '') : ''
    const equipment = (lead.equipment || []).map((line) => {
      const name = line.otherName || label('equipment-types', line.equipmentTypeId)
      const capacity = [line.capacity, unitLabel(line.capacityUnitId)].filter(Boolean).join(' ')
      return [name, capacity].filter(Boolean).join(' · ')
    }).filter(Boolean).join(', ')
    const thermalEquipmentText = (lead.thermalEquipment || []).map((line) => {
      const name = label('equipment-types', line.equipmentTypeId) || line.otherName || line.name || ''
      const cap = Number(line.steamKgPerHour) > 0 ? `${Number(line.steamKgPerHour) >= 1000 ? `${(Number(line.steamKgPerHour) / 1000).toFixed(1)} TPH` : `${number(line.steamKgPerHour)} kg/hr`}` : Number(line.heatKcalPerHour || line.heatLoadKcalPerHr) > 0 ? `${number(line.heatKcalPerHour || line.heatLoadKcalPerHr)} kcal/hr` : ''
      return [name, cap].filter(Boolean).join(' · ')
    }).filter(Boolean).join(' · ')
    const retailLinesText = (lead.cylinderLines || []).map((line) => {
      const qty = line.quantityPerMonth ?? line.cylindersPerMonth ?? line.quantity
      const cyl = label('cylinder-types', line.cylinderTypeId) || line.cylinderType || ''
      const brand = label('brands', line.brandId) || line.otherBrandName || line.supplierName || ''
      return [cyl, brand, qty ? `× ${number(qty)}/mo` : ''].filter(Boolean).join(' ')
    }).filter(Boolean).join(' · ')
    const fuelName = lead.otherFuel || label('fuels', lead.fuelId) || lead.fuelName || ''
    const monthlyUnit = unitLabel(lead.monthlyUnitId) || calculation.fuelUnitCode || 'unit'
    const dailyUnit = unitLabel(lead.dailyUnitId) || calculation.fuelUnitCode || 'unit'
    const monthlyConsumption = lead.monthlyConsumption || calculation.monthlyConsumptionBase
    const hours = Number(lead.operatingHoursPerDay || 0)
    const liquidPerHour = calculation.liquidFuelPerHour ?? (hours > 0 && monthlyConsumption ? Number(monthlyConsumption) / Number(lead.workingDaysPerMonth || 30) / hours : null)
    const lpgPerHour = calculation.lpgKgPerHour
    const source = label('lead-sources', lead.sourceId) || lead.sourceName || ''
    const noteRows = (support.lead.related?.notes || []).slice().sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0))
    const latestNote = noteRows[0]
    const leadNoteCount = typeof lead.notes === 'string' ? (lead.notes.trim() ? 1 : 0) : (Array.isArray(lead.notes) ? lead.notes.length : 0)
    const noteCount = noteRows.length + leadNoteCount
    const commentCount = support.lead.related?.comments?.length || 0
    const steamT = String(lead.steamTariff || '').trim()
    const heatT = String(lead.heatTariff || '').trim()
    switch (key) {
      case 'lead-detail-164': return lead.code || lead.id || '—'
      case 'lead-detail-169': return `${label('lead-stages', lead.stageId) || lead.stageName || '—'} ▾`
      case 'lead-detail-171': return `${isThermalLead ? 'TEaaS · ' : isRetailLead ? 'Retail · ' : ''}${priorityValue || '—'}${scoreValue == null ? '' : ` · ${scoreValue}`}`
      case 'lead-detail-173': return `📍 ${support.lead.related?.visits?.length || 0} check-ins`
      case 'lead-detail-246': return (support.lead.related?.visits || []).some((visit) => !visit.checkOutAt && !['completed', 'checked_out', 'closed'].includes(String(visit.status || '').toLowerCase())) ? '📍 Check out' : '📍 Check in'
      case 'lead-detail-273': return isThermalLead ? (calculation.monthlySavings == null ? '—' : lakh(calculation.monthlySavings)) : isRetailLead ? (calculation.monthlyRevenue == null ? '—' : lakh(calculation.monthlyRevenue)) : rupees(calculation.monthlySavings)
      case 'lead-detail-275': return isThermalLead ? 'customer saving / month' : isRetailLead ? 'deal value / month' : 'saving / month'
      case 'lead-detail-278': return isThermalLead ? (calculation.monthlyBill == null || Number(calculation.monthlyBill) <= 0 ? '—' : lakh(calculation.monthlyBill)) : isRetailLead ? (calculation.annualRevenue == null ? '—' : lakh(calculation.annualRevenue)) : (calculation.annualSavings == null ? '—' : lakh(calculation.annualSavings))
      case 'lead-detail-280': return isThermalLead ? 'TEaaS billing / month' : isRetailLead ? 'deal value / year' : 'saving / year'
      case 'lead-detail-283': return isThermalLead ? (Number(calculation.heatKcalPerHour) > 0 ? `${number(calculation.heatKcalPerHour)} kcal/hr` : '—') : isRetailLead ? (calculation.cylinderQuantity == null ? '—' : number(calculation.cylinderQuantity)) : (calculation.lpgKgPerMonth == null ? '—' : `${number(calculation.lpgKgPerMonth)} kg`)
      case 'lead-detail-285': return isThermalLead ? 'heat load' : isRetailLead ? 'cylinders / month' : 'LPG / month'
      case 'lead-detail-288': return isThermalLead ? (lead.tenureYears ? `${lead.tenureYears} yrs` : '—') : isRetailLead ? (label('retail-business-types', lead.retailBusinessTypeId) || lead.equipmentSummary || '—') : (calculation.co2AvoidedKg == null ? '—' : `${number(Number(calculation.co2AvoidedKg) * 12 / 1000, 1)} t`)
      case 'lead-detail-290': return isThermalLead ? 'contract tenure' : isRetailLead ? 'business' : 'CO₂ avoided / yr'
      case 'lead-detail-303': return lead.contactName || '—'
      case 'lead-detail-304': return lead.designation ? ` · ${lead.designation}` : ''
      case 'lead-detail-308': return lead.phone || '—'
      case 'lead-detail-318': return lead.email || '—'
      case 'lead-detail-322': return location || '—'
      case 'lead-detail-326': return lead.gstin || '—'
      case 'lead-detail-330': return ownerName || 'Unassigned'
      case 'lead-detail-334': return source || '—'
      case 'lead-detail-344': return isThermalLead ? (thermalEquipmentText || '—') : isRetailLead ? (retailLinesText || equipment || '—') : (equipment || '—')
      case 'lead-detail-348': return location || '—'
      case 'lead-detail-350': return isThermalLead ? 'Industry' : isRetailLead ? 'Business type' : 'Plant type'
      case 'lead-detail-352': return isRetailLead ? (label('retail-business-types', lead.retailBusinessTypeId) || lead.equipmentSummary || '—') : (label('plant-types', lead.plantTypeId) || lead.plantTypeName || lead.otherPlantType || '—')
      case 'lead-detail-354': return isThermalLead ? 'Current fuel' : 'Fuel'
      case 'lead-detail-356': return isThermalLead
        ? ([fuelName || '—', lead.currentFuelQuantity && lead.currentFuelPrice ? `${number(lead.currentFuelQuantity)} ${unitLabel(lead.currentFuelUnitId) || 'unit'}/mo × ₹${number(lead.currentFuelPrice)}${calculation.currentFuelCost ? ` = ${lakh(calculation.currentFuelCost)}/mo` : ''}` : ''].filter(Boolean).join(' · '))
        : (fuelName || '—')
      case 'lead-detail-358': return isThermalLead ? 'Heat / steam load' : isRetailLead ? 'Monthly volume' : 'Consumption'
      case 'lead-detail-360': return isThermalLead
        ? (Number(calculation.heatKcalPerHour) > 0 ? `${number(calculation.heatKcalPerHour)} kcal/hr${Number(calculation.steamKgPerHour) > 0 ? ` · ${(Number(calculation.steamKgPerHour) / 1000).toFixed(2)} TPH` : ''}` : '— (enter steam/heat demand)')
        : isRetailLead
          ? (calculation.cylinderQuantity != null ? `${number(calculation.cylinderQuantity)} cylinders / month` : '—')
          : (monthlyConsumption ? `${number(monthlyConsumption)} ${monthlyUnit}/month${liquidPerHour == null ? '' : ` · ${number(liquidPerHour, 1)} ${calculation.fuelUnitCode || monthlyUnit}/hr`}` : lead.dailyConsumption ? `${number(lead.dailyConsumption, 2)}${lead.dailyConsumptionMax && lead.dailyConsumptionMax !== lead.dailyConsumption ? `–${number(lead.dailyConsumptionMax, 2)}` : ''} ${dailyUnit}/day` : '—')
      case 'lead-detail-362': return isThermalLead ? 'Tariff' : isRetailLead ? 'Existing vendor' : 'Operating'
      case 'lead-detail-364': return isThermalLead
        ? ([steamT ? `Steam ₹${number(steamT)}/t` : null, heatT ? `Heat ₹${heatT}/1,000 kcal` : null].filter(Boolean).join(' · ') || '—')
        : isRetailLead
          ? (lead.existingVendorName || '—')
          : (lead.operatingHoursPerDay ? `${number(lead.operatingHoursPerDay)} hrs/day` : '—')
      case 'lead-detail-366': return isThermalLead ? 'TEaaS billing' : isRetailLead ? 'Annual deal value' : 'LPG'
      case 'lead-detail-368': return isThermalLead
        ? (calculation.monthlyBill == null || Number(calculation.monthlyBill) <= 0 ? '— (enter equipment demand & tariff)' : `${rupees(calculation.monthlyBill)}/month`)
        : isRetailLead
          ? (calculation.annualRevenue == null ? '—' : `${lakh(calculation.annualRevenue)} / year`)
          : (calculation.lpgKgPerMonth == null ? '—' : `${number(calculation.lpgKgPerMonth)} kg/month${lpgPerHour == null ? '' : ` · ${number(lpgPerHour, 1)} kg/hr`}`)
      case 'lead-detail-370': return isThermalLead ? 'Customer saving' : isRetailLead ? 'Monthly margin' : 'Saving'
      case 'lead-detail-372': return isThermalLead
        ? (calculation.monthlySavings == null ? '— (requires both current fuel cost & TEaaS bill)' : `${rupees(calculation.monthlySavings)}/month${calculation.annualSavings != null ? ` · ${lakh(calculation.annualSavings)}/yr` : ''}`)
        : isRetailLead
          ? (calculation.monthlyMargin == null ? '—' : `${rupees(calculation.monthlyMargin)}/month`)
          : `${calculation.hourlySavings == null ? '—' : `${rupees(calculation.hourlySavings)}/hr`}${calculation.savingPercent == null ? '' : ` · ${number(calculation.savingPercent, 1)}%`}`
      case 'lead-detail-824': return scoreValue == null ? '—' : String(scoreValue)
      case 'lead-detail-826': return priorityValue || '—'
      case 'lead-detail-830': return isThermalLead ? 'Heat load' : 'Volume'
      case 'lead-detail-870': return String(noteCount)
      case 'lead-detail-883': return latestNote ? `Last note ${latestNote.createdAt ? formatDateTime(latestNote.createdAt) : ''} · ${(support.lead.employees || []).find((employee) => employee.id === latestNote.ownerId)?.fullName || 'Team member'}` : (typeof lead.notes === 'string' ? lead.notes.trim() : (Array.isArray(lead.notes) && lead.notes.length > 0)) ? 'Lead remarks saved' : 'No notes yet'
      case 'lead-detail-797': return `${commentCount} comments · same thread as Lead follow-ups`
      case 'lead-detail-801': return commentCount ? '' : 'No comments yet. Start the conversation below.'
      case 'lead-detail-383': return support.lead.visitError ? 'Check-in count unavailable' : `${support.lead.related?.visits?.length || 0} check-ins on this lead`
      case 'lead-detail-393': {
        const radius = Number(support.lead.fieldPolicy?.siteRadiusMetres)
        return Number.isFinite(radius) && radius > 0 ? ` The engineer must be inside the ${radius} m site radius (or give a reason).` : ' The engineer must be inside the workspace site radius (or give a reason).'
      }
      case 'lead-detail-379': return lead.siteAddress || location || 'Site location not set'
      case 'lead-detail-451': return lead.siteLatitude != null && lead.siteLongitude != null ? `${lead.siteLatitude}, ${lead.siteLongitude}` : 'No site pin saved'
      case 'lead-detail-861': return `Score uses the current lead details and estimate${scoreValue == null ? '; score unavailable' : ` · ${scoreValue} points`}.`
      case 'lead-detail-700': return String((support.lead.related?.tasks?.length || 0) + (support.lead.related?.followUps?.length || 0))
      case 'lead-detail-711': {
        if (!lead.followUpDate) return 'No follow-up scheduled'
        const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
        const due = String(lead.followUpDate).slice(0, 10)
        const days = Math.round((Date.parse(`${due}T00:00:00`) - Date.parse(`${today}T00:00:00`)) / 86400000)
        return days < 0 ? `Overdue by ${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'}` : days === 0 ? 'Due today' : `Due in ${days} day${days === 1 ? '' : 's'}`
      }
      case 'lead-detail-715': return `Follow-up thread · ${commentCount} comments`
      default: return fallback
    }
  }
  function priorityPillClass() {
    const band = String(support.lead?.related?.score?.priorityBand || support.lead?.detail?.priorityBand || '').toLowerCase()
    return `pill${band === 'high' ? ' hot' : band === 'medium' ? ' hold' : ''}`
  }
  function scoreBreakdownRows() {
    const lead = support.lead?.detail
    if (!lead) return []
    const score = support.lead?.related?.score || {}
    const parts = score.parts || lead.calculation?.parts || score.scoreBreakdown || lead.calculation?.scoreBreakdown || {}
    const leadType = (support.lead?.options?.['lead-types'] || []).find((row) => row.id === lead.leadTypeId)
    const typeCode = String(leadType?.code || leadType?.name || '').toLowerCase()
    const total = score.score ?? lead.score ?? lead.calculation?.score
    if (typeCode.includes('retail')) {
      const value = total == null || !Number.isFinite(Number(total)) ? null : Number(total)
      return [{ key: 'retail-margin', label: 'Retail margin', value, maximum: 100, width: `${value == null ? 0 : Math.max(0, Math.min(100, value))}%` }]
    }
    const thermal = typeCode.includes('teaas') || typeCode.includes('saas')
    const definitions = [
      { key: thermal ? 'heatLoad' : 'volume', label: thermal ? 'Heat load' : 'Volume', maximum: 30 },
      { key: 'savings', label: 'Savings', maximum: 20 },
      { key: 'fuelFit', label: 'Fuel fit', maximum: 15 },
      { key: 'contact', label: 'Contact', maximum: 15 },
      { key: 'stage', label: 'Stage', maximum: 20 },
    ]
    return definitions.map((row) => {
      const value = parts[row.key] == null || !Number.isFinite(Number(parts[row.key])) ? null : Number(parts[row.key])
      return { ...row, value, width: `${value == null ? 0 : Math.max(0, Math.min(100, value / row.maximum * 100))}%` }
    })
  }
  function leadStageData() {
    const lead = support.lead?.detail
    const stages = (leadOptions?.['lead-stages'] || [])
      .filter((stage) => stage.active !== false)
      .slice()
    const hasConfiguredOrder = stages.some((stage) => stage.sortOrder != null && Number.isFinite(Number(stage.sortOrder)))
    const defaultOrder = ['new', 'contacted', 'qualified', 'site survey', 'proposal sent', 'negotiation', 'on hold', 'won', 'lost']
    stages.sort((a, b) => {
      if (hasConfiguredOrder) return Number(a.sortOrder ?? 999) - Number(b.sortOrder ?? 999)
      const aName = String(a.code || a.name || '').toLowerCase()
      const bName = String(b.code || b.name || '').toLowerCase()
      const aIndex = defaultOrder.indexOf(aName)
      const bIndex = defaultOrder.indexOf(bName)
      if (aIndex >= 0 || bIndex >= 0) return (aIndex < 0 ? 999 : aIndex) - (bIndex < 0 ? 999 : bIndex)
      return aName.localeCompare(bName)
    })
    const reachedMap = { ...(lead?.stageHistory || {}) }
    if (lead?.createdAt && stages[0] && !reachedMap[stages[0].id]) {
      reachedMap[stages[0].id] = String(lead.createdAt).slice(0, 10)
    }
    for (const ev of support.lead?.related?.timeline || []) {
      const nextStageId = ev?.changes?.after?.stageId
      if (nextStageId && ev.createdAt && !reachedMap[nextStageId]) {
        reachedMap[nextStageId] = String(ev.createdAt).slice(0, 10)
      }
    }
    if (lead?.stageId && !reachedMap[lead.stageId]) {
      reachedMap[lead.stageId] = String(lead.updatedAt || lead.createdAt || '').slice(0, 10)
    }
    const formatShortDay = (iso) => {
      if (!iso) return ''
      const d = new Date(`${String(iso).slice(0, 10)}T12:00:00Z`)
      return Number.isFinite(d.getTime()) ? d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', timeZone: 'UTC' }) : String(iso).slice(0, 10)
    }
    const isOverflowStage = (stage) => {
      const key = String(stage.code || stage.name || '').trim().toLowerCase()
      return stage.closesLead === true || ['won', 'lost', 'on hold', 'on-hold', 'hold'].includes(key)
    }
    const pipeline = stages.filter((s) => !isOverflowStage(s))
    const overflow = stages.filter((s) => isOverflowStage(s))
    const currentPipelineIndex = pipeline.findIndex((stage) => stage.id === lead?.stageId)
    const decorate = (stage, index, inPipeline) => {
      const isCur = stage.id === lead?.stageId
      const isDone = inPipeline && currentPipelineIndex >= 0 && index < currentPipelineIndex
      const reached = formatShortDay(reachedMap[stage.id])
      return {
        ...stage,
        state: isCur ? 'cur' : isDone ? 'done' : '',
        marker: reached || (isCur ? 'now' : isDone ? '✓' : '—'),
      }
    }
    return {
      pipeline: pipeline.map((s, i) => decorate(s, i, true)),
      overflow: overflow.map((s, i) => decorate(s, i, false)),
    }
  }
  function leadStageSteps() {
    return leadStageData().pipeline
  }
  function leadClosedStages() {
    return leadStageData().overflow
  }
  async function changeLeadStage(stageId) {
    const lead = support.lead?.detail
    if (!lead?.id || !stageId || stageId === lead.stageId) return
    if (!canUseAction(user, moduleForScreen(screen), 'write')) {
      Toast('Your role does not allow this action.')
      return
    }
    const targetStage = (leadOptions?.['lead-stages'] || []).find((row) => row.id === stageId)
    const targetName = targetStage?.name || targetStage?.code || 'selected stage'
    const isClosingOrHold = targetStage?.closesLead === true || ['won', 'lost', 'on hold', 'on-hold'].includes(String(targetName).toLowerCase())
    const runMove = async () => {
      try {
        const updated = await support.lead.changeStage(lead.id, stageId, lead.version)
        const nextFu = updated?.followUpDate ? String(updated.followUpDate).slice(0, 10) : ''
        Toast(nextFu ? `Moved to ${targetName} · next follow-up suggested for ${nextFu}` : `Moved to ${targetName}`)
      } catch (cause) {
        Toast(cause?.payload?.error?.message || cause?.message || 'Could not update the lead stage.')
      }
    }
    if (isClosingOrHold) {
      Dialog({
        kind: 'confirm',
        title: `Mark lead as ${targetName}?`,
        message: `Move ${lead.companyName || 'this lead'} to ${targetName}?${targetStage?.closesLead ? ' Open follow-up tasks will be closed.' : ''}`,
        onConfirm: runMove,
      })
      return
    }
    await runMove()
  }
  function save(title) {
    if (!canUseAction(user, moduleForScreen(screen), 'write')) {
      Toast('Your role does not allow changes here.')
      return false
    }
    const inputs = allValues(),
      selectedSegment = screen === 'lead-form' ? value('lead-form-type', router.query.type || 'ind') : '',
      required = fields.filter((f) => {
        if (!f.label.includes('*') || f.type === 'checkbox' || f.type === 'radio') return false
        if (screen !== 'lead-form') return true
        if (/business type/i.test(f.label)) return selectedSegment === 'retail'
        if (/add equipment/i.test(f.label)) return selectedSegment === 'teaas'
        if (/current fuel/i.test(f.label)) return selectedSegment === 'ind'
        return true
      })
    const missing = required.find((f) => {
      if (screen === 'lead-form' && /add equipment/i.test(f.label)) {
        const addedThermal = values['lead-thermal-equipment'] || support.lead?.detail?.thermalEquipment || []
        if (addedThermal.length > 0) return false
      }
      return !String(value(f.key, f.initial) || '').trim()
    })
    if (missing) {
      Toast('Please complete ' + missing.label.replace('*', '').trim())
      return false
    }
    if ((screen === 'tasks-new' || screen === 'tasks-edit') && support.task) {
      if (taskSubmitLock.current) return false
      const taskTitle = String(value('tasks-new-191', '') || '').trim()
      const priorityName = String(value('tasks-new-232', 'Medium') || '').trim()
      const priority = (support.task.priorities || []).find((row) => row.id === priorityName || row.name?.toLowerCase() === priorityName.toLowerCase() || row.code?.toLowerCase() === priorityName.toLowerCase())
      const dueDate = String(value('tasks-new-244', taskToday) || '').slice(0, 10)
      const selectedLead = String(value('tasks-new-248', '') || '').trim()
      const lead = (support.task.leads || []).find((row) => row.id === selectedLead || row.companyName?.toLowerCase() === selectedLead.toLowerCase() || row.code === selectedLead)
      const editing = screen === 'tasks-edit'
      const uiTaskEditStatus = String(values['tasks-edit-status'] ?? taskStatusRow?.systemStateCode ?? taskStatusRow?.code ?? taskDetail?.status ?? '')
      const selectedTaskStatus = (support.task.statuses || []).find((row) => [row.id, row.systemStateCode, row.code, row.name].includes(uiTaskEditStatus))
      if (!taskTitle) { Toast('Enter what needs doing.'); return false }
      if (!taskAssigneeIds.length) { Toast('Assign this task to at least one active person.'); return false }
      if (!priority?.id) { Toast('Choose a valid task priority.'); return false }
      if (!dueDate || (screen === 'tasks-new' && dueDate < taskToday)) { Toast('Choose a due date that is today or later.'); return false }
      if (editing && !selectedTaskStatus) { Toast('Choose a valid task status.'); return false }
      const body = {
        title: taskTitle,
        assigneeIds: taskAssigneeIds,
        priorityId: priority.id,
        dueDate,
        description: String(value('tasks-new-360', '') || '').trim(),
        ...(lead ? { leadId: lead.id } : editing ? { leadId: null } : {}),
      }
      const taskId = support.task.detail?.id || router.query.taskId
      if (editing && !support.task.detail) { Toast('Task details are still loading. Try again shortly.'); return false }
      taskSubmitLock.current = true
      const request = editing ? support.task.update(taskId, body) : support.task.create(body)
      request
        .then((updated) => editing && selectedTaskStatus.id !== taskStatusRow?.id
          ? support.task.changeStatus(taskId, selectedTaskStatus.id, updated?.version)
          : updated)
        .then(() => { dispatch({ type: 'reset', screen: editing ? 'tasks-edit' : 'tasks-new' }); Toast(editing ? 'Task updated' : 'Task created'); navigate(editing ? `/task/${encodeURIComponent(taskId)}` : '/task') })
        .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || (editing ? 'Could not update the task.' : 'Could not create task.')))
        .finally(() => { taskSubmitLock.current = false })
      return true
    }
    if (module === 'leads' && support.lead) {
      const read = (fieldId, labelPattern) => {
        const fieldInfo = (fieldId ? fields.find((f) => f.id === fieldId) : null) || fields.find((f) => labelPattern?.test(f.label || ''))
        return fieldInfo ? value(fieldInfo.key, fieldInfo.initial) : ''
      }
      const optionId = (kind, valueText) => (support.lead.options?.[kind] || []).find((row) => row.id === valueText || row.name === valueText || row.code === valueText)?.id
      const segmentSelection = screen === 'lead-form' ? selectedSegment : screen.replace('leads-', '')
      const segment = ({ ind: 'industrial', retail: 'retail', teaas: 'teaas' })[segmentSelection] || segmentSelection
      const dailyMinimum = value('lead-form-786', '')
      const dailyMaximum = value('lead-form-daily-max', support.lead?.detail?.dailyConsumptionMax || '')
      const dailyValues = parseLeadConsumptionRange(dailyMinimum, dailyMaximum)
      const monthlyValue = read('', /^monthly consumption$/i)
      const monthlyValues = monthlyValue ? parseLeadConsumption(monthlyValue) : null
      const saveUnits = support.lead.options?.units || []
      const saveDailyUnit = saveUnits.find((row) => row.id === leadConsumptionUnit('daily'))
      const saveMonthlyUnit = saveUnits.find((row) => row.id === leadConsumptionUnit('monthly'))
      const saveWorkingDays = Number(value('lead-form-829', '') || 30)
      const derivedDaily = !dailyValues && monthlyValues && monthlyValues.minimum > 0 && saveWorkingDays > 0
        ? (() => {
            const factor = Number(saveMonthlyUnit?.conversionMultiplier || 1) / Number(saveDailyUnit?.conversionMultiplier || 1)
            const dVal = (monthlyValues.minimum * factor) / saveWorkingDays
            return dVal > 0 ? { minimum: dVal, maximum: dVal } : null
          })()
        : null
      const effectiveDailyValues = dailyValues || derivedDaily
      if (segment === 'industrial' && (!effectiveDailyValues || effectiveDailyValues.minimum <= 0 || effectiveDailyValues.maximum < effectiveDailyValues.minimum)) {
        Toast('Enter daily or monthly consumption as a positive value or an ordered range.')
        return false
      }
      if (segment === 'industrial' && monthlyValue && (!monthlyValues || monthlyValues.minimum <= 0)) {
        Toast('Enter monthly consumption as a positive number.')
        return false
      }
      const rawGstin = String(read('', /gstin/i) || '').trim()
      if (rawGstin) {
        const gstCheck = validateGstin(rawGstin)
        if (!gstCheck.valid) {
          Toast(gstCheck.message || 'Enter a valid 15-character GSTIN.')
          return false
        }
      }
      const leadType = (support.lead.options?.['lead-types'] || []).find((row) => {
        const typeValue = String(row.code || row.name || '').toLowerCase()
        return segment === 'industrial' ? typeValue === 'ind' || typeValue.includes('industrial') : segment === 'teaas' ? typeValue.includes('teaas') || typeValue.includes('saas') : typeValue.includes(segment)
      })
      const location = String(read('siteLL', /site location/i) || '').split(',').map((part) => part.trim())
      const ownerInput = read('', /owner \(sales engineer\)/i)
      const matchedOwner = support.lead.employees.find((row) => row.id === ownerInput || row.fullName === ownerInput)
      const body = {
        companyName: read('', /company \*/i),
        leadTypeId: leadType?.id,
        sourceId: optionId('lead-sources', read('v12src', /lead source/i)),
        gstin: rawGstin ? rawGstin.toUpperCase() : undefined,
        pan: read('', /^pan$/i) || undefined,
        cin: read('', /^cin$/i) || undefined,
        udyam: read('', /udyam/i) || undefined,
        plantTypeId: optionId('plant-types', read('plantSel', /plant type/i)) || undefined,
        otherPlantType: read('', /other.*plant type/i) || undefined,
        city: read('', /city \/ location/i) || undefined,
        stateId: support.lead.states.find((row) => {
          const raw = String(read('', /^state$/i) || '').trim().toLowerCase()
          return raw && (String(row.id).toLowerCase() === raw || String(row.name || '').toLowerCase() === raw || String(row.code || '').toLowerCase() === raw)
        })?.id,
        contactName: read('', /contact person/i) || undefined,
        designation: read('', /designation/i) || undefined,
        phone: read('', /phone \/ mobile/i) || undefined,
        email: read('', /^email$/i) || undefined,
        ownerId: matchedOwner?.id || null,
        siteLatitude: location.length === 2 ? location[0] : undefined,
        siteLongitude: location.length === 2 ? location[1] : undefined,
        fuelId: segment === 'industrial'
          ? (optionId('fuels', read('fuelSel', /current fuel/i)) || undefined)
          : segment === 'teaas'
            ? (optionId('fuels', read('v12cfuel', /current fuel/i)) || undefined)
            : undefined,
        ...(segment === 'industrial' ? {
          ...buildLeadConsumptionFields({ daily: effectiveDailyValues, monthly: monthlyValues, dailyUnitId: leadConsumptionUnit('daily'), monthlyUnitId: leadConsumptionUnit('monthly') }),
          customerFuelPrice: value('lead-form-815', '') || undefined,
          operatingHoursPerDay: value('lead-form-824', '') || undefined,
          workingDaysPerMonth: value('lead-form-829', '') || undefined,
          consumptionNotes: value('lead-form-836', '') || undefined,
          otherFuel: read('', /other.*name of the fuel/i) || undefined,
          equipment: selectedLeadEquipment().map((line) => ({
            ...(line.equipmentTypeId ? { equipmentTypeId: line.equipmentTypeId } : {}),
            ...(line.otherName ? { otherName: line.otherName } : {}),
            ...(line.capacity ? { capacity: line.capacity } : {}),
            ...(line.capacityUnitId ? { capacityUnitId: line.capacityUnitId } : {}),
            ...(line.make ? { make: line.make } : {}),
            ...(line.specifications ? { specifications: line.specifications } : {}),
          })),
        } : {}),
        notes: read('', /notes \/ remarks/i) || undefined,
        ...(segment === 'retail' ? {
          retailBusinessTypeId: optionId('retail-business-types', read('v12biz', /business type/i)) || undefined,
          cylinderLines: (values['lead-cylinder-lines'] || support.lead.detail?.cylinderLines || [])
            .filter((line) => line.brandId && line.cylinderTypeId && line.quantityPerMonth !== '' && Number(line.quantityPerMonth) > 0)
            .map((line) => ({
              brandId: line.brandId,
              ...(line.otherBrandName ? { otherBrandName: line.otherBrandName } : {}),
              cylinderTypeId: line.cylinderTypeId,
              quantityPerMonth: Number(line.quantityPerMonth),
              ...(line.customerPrice !== '' && line.customerPrice != null ? { customerPrice: Number(line.customerPrice) } : {}),
              ...(line.customerDiscount !== '' && line.customerDiscount != null ? { customerDiscount: Number(line.customerDiscount) } : {}),
              ...(line.ourPrice !== '' && line.ourPrice != null ? { ourPrice: Number(line.ourPrice) } : {}),
              ...(line.ourDiscount !== '' && line.ourDiscount != null ? { ourDiscount: Number(line.ourDiscount) } : {}),
            })),
        } : {}),
        ...(segment === 'teaas' ? {
          biomassTypeId: leadFormChecked('lead-form-522', false) ? (optionId('biomass-types', read('v12biot', /biomass type/i)) || undefined) : undefined,
          proposedFuelIds: resolveTeaasProposedFuelIds(leadOptions?.fuels, { gasChecked: leadFormChecked('lead-form-519', true), biomassChecked: leadFormChecked('lead-form-522', false) }),
          tenureYears: String(read('v12ten', /contract tenure/i) || '').match(/\d+/)?.[0] || undefined,
          steamTariff: read('v12tst', /tariff.*tonne/i) || undefined,
          heatTariff: read('v12tkc', /tariff.*kcal/i) || undefined,
          thermalEquipment: (values['lead-thermal-equipment'] || support.lead.detail?.thermalEquipment || (() => { const id = optionId('equipment-types', read('v12eqsel', /add equipment/i)); return id ? [{ equipmentTypeId: id, hoursPerDay: 16, workingDaysPerMonth: 26 }] : [] })())
            .filter((line) => line?.equipmentTypeId)
            .map((line) => ({
              equipmentTypeId: line.equipmentTypeId,
              ...(line.otherName ? { otherName: line.otherName } : {}),
              ...(line.steamKgPerHour !== '' && line.steamKgPerHour != null && Number(line.steamKgPerHour) > 0 ? { steamKgPerHour: String(line.steamKgPerHour) } : {}),
              ...(line.heatKcalPerHour !== '' && line.heatKcalPerHour != null && Number(line.heatKcalPerHour) > 0 ? { heatKcalPerHour: String(line.heatKcalPerHour) } : {}),
              hoursPerDay: Number(line.hoursPerDay) > 0 ? Number(line.hoursPerDay) : 16,
              workingDaysPerMonth: Number(line.workingDaysPerMonth) > 0 ? Number(line.workingDaysPerMonth) : 26,
              ...(line.specifications ? { specifications: line.specifications } : {}),
            })),
          currentFuelQuantity: read('v12cqty', /^monthly quantity$/i) || undefined,
          currentFuelUnitId: optionId('units', read('v12cunit', /^monthly quantity$/i)) || undefined,
          currentFuelPrice: read('v12cpr', /their price/i) || undefined,
        } : {}),
      }
      if (!body.companyName || !body.leadTypeId || !body.sourceId) {
        Toast('Choose a lead source and enter a company name before saving.')
        return false
      }
      if (segment === 'teaas' && (!body.thermalEquipment || body.thermalEquipment.length === 0)) {
        Toast('Add at least one equipment item before saving.')
        return false
      }
      if (segment === 'teaas' && body.thermalEquipment.some((line) => !(Number(line.steamKgPerHour) > 0 || Number(line.heatKcalPerHour) > 0))) {
        Toast('Enter steam kg/hour or heat kcal/hour greater than 0 for each TEaaS equipment item.')
        return false
      }
      if (segment === 'industrial' && read('plantSel', /plant type/i) === 'other' && !body.otherPlantType?.trim()) {
        Toast('Enter the plant type name.')
        return false
      }
      if (segment === 'industrial' && (read('fuelSel', /current fuel/i) === 'other' || read('v12cfuel', /current fuel/i) === 'other') && !body.otherFuel?.trim()) {
        Toast('Enter the fuel name.')
        return false
      }
      const requestedStageId = optionId('lead-stages', value('lead-form-850', '') || read('', /^stage$/i))
      const requestedFollowUp = String(value('lead-form-857', '') || read('', /follow-up date/i) || '').slice(0, 10)
      const goToCreateTask = /create task/i.test(String(title || ''))
      support.lead.save(body, recordId).then(async (saved) => {
        let current = saved
        if (requestedStageId && requestedStageId !== current.stageId) current = await support.lead.changeStage(current.id, requestedStageId, current.version)
        if (requestedFollowUp && /^\d{4}-\d{2}-\d{2}$/.test(requestedFollowUp) && requestedFollowUp !== String(current.followUpDate || '').slice(0, 10)) {
          await support.lead.changeFollowUp(current.id, { followUpDate: requestedFollowUp, version: current.version })
        }
        Toast('Lead saved')
        if (goToCreateTask && current?.id) {
          navigate(`/task/new?leadId=${encodeURIComponent(current.id)}`)
        } else {
          navigate(segment === 'teaas' ? '/lead?segment=teaas' : segment === 'retail' ? '/lead?segment=retail' : '/lead')
        }
      }).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not save the lead.'))
      return true
    }
    const name =
      Object.entries(inputs).find(([key]) => /company|title|full name|e\.g\.|person.*name/i.test(key))?.[1] ||
      Object.values(inputs).find((v) => typeof v === 'string' && v.trim()) ||
      title
    const record = {
      id:
        router.query.leadId ||
        router.query.vendorId ||
        router.query.personId ||
        router.query.taskId ||
        'react-' + Date.now(),
      name: String(name),
      values: inputs,
      createdAt: new Date().toISOString(),
      status: /draft/i.test(title) ? 'Draft' : 'Active',
    }
    dispatch({ type: 'record', module, record })
    Toast(title + ' saved.')
    View(null)
    if (
      ['lead-form', 'vendor-form', 'tasks-new', 'people-new', 'announcements-new', 'leave-new'].includes(
        screen,
      )
    )
      navigate(
        {
          leads: '/lead',
          vendors: '/vendor',
          tasks: '/task',
          people: '/people',
          announcements: '/announcements',
          leave: '/leave',
        }[module] || '/',
      )
    return true
  }
  function download(context = {}) {
    if (!canUseAction(user, moduleForScreen(screen), 'export')) { Toast('Export permission is required.'); return }
    let records = [], filename = `Grid-${module}.csv`
    if (/estimate/i.test(context.text || '') && support.lead?.detail) {
      try { records = structuredExport.estimateRows(support.lead.detail, support.lead.related?.estimate) }
      catch (error) { Toast(error.message); return }
      filename = `Estimate-${support.lead.detail.code || support.lead.detail.id}.csv`
    } else if (module === 'leads' && support.lead) {
      const format = context.format === 'xlsx' ? 'xlsx' : 'csv'
      const params = buildLeadExportParams()
      support.lead.exportLeads({
        format,
        filters: params,
        sortBy: state.sort.leads?.column,
        sortOrder: state.sort.leads?.order === 1 ? 'asc' : 'desc',
      }).then((result) => {
        const id = result.resultFileId || result.fileId
        if (id) Dialog({ kind: 'download', title: 'Download leads', url: apiUrl(`/files/${encodeURIComponent(id)}/download`), filename: `Grid-Leads.${format}` })
        else Toast('The server returned no export file.')
      }).catch((error) => Toast(error.message))
      return
    } else if (module === 'tasks') {
      records = taskRows.map((task) => ({ Task:task.code || task.id, Title:task.title, Status:support.task.statuses.find((row) => row.id === task.statusId || row.systemStateCode === task.status)?.name || task.status, Assignees:(task.assigneeIds || []).map((id) => support.task.employees.find((row) => row.id === id)?.fullName || 'Unavailable').join(', '), DueDate:task.dueDate, Lead:support.task.leads.find((row) => row.id === task.leadId)?.companyName || '' }))
    } else if (screen === 'priority' && support.priority) {
      records = support.priority.history.flatMap((basis) => (basis.fuelPrices?.length ? basis.fuelPrices : [{}]).map((fuel) => ({ EffectiveFrom:basis.effectiveFrom, EffectiveUntil:basis.effectiveUntil || '', Month:basis.priceMonth, LPGPricePerKg:basis.lpgPricePerKg, Fuel:support.priority.fuels.find((row) => row.id === fuel.fuelId)?.name || '', BenchmarkPrice:fuel.benchmarkPrice, AdderPerUnit:fuel.adderPerUnit, LiquidTransport:basis.liquidTransportPerUnit, MaintenancePercent:basis.maintenancePercent, StandardBoqFunded:basis.standardBoqFunded })))
      filename = 'Price-Basis-History.csv'
    } else if (screen === 'dashboard' && dashboard) {
      records = Object.entries(dashboard.sales || {}).map(([name, value]) => ({ Metric:name, Value:Math.round(Number(value.value ?? value.current ?? 0) * 100) / 100, From:dashboard.period.from, To:dashboard.period.to, Scope:name === 'annualSaving' ? 'Current open pipeline snapshot' : 'Selected sales period' }))
    } else if (screen === 'system-activity') {
      if (!canViewSystemActivity(user)) { Toast('System activity export requires Admin or activity approval permission.'); return }
      const rawFormat = /pdf/i.test(context.text || '') ? 'pdf' : /excel|xlsx/i.test(context.text || '') ? 'xlsx' : 'csv'
      const downloadAll = /download all activity/i.test(context.text || '') || context.key === 'system-activity-195' || context.key === 'system-activity-926'
      const exportFilters = {}
      if (!downloadAll) {
        const actDate = values['system-activity-289'] || ''
        const actRole = values['system-activity-role'] || ''
        const actActor = values['system-activity-308'] || ''
        const actModule = values['system-activity-331'] || ''
        const actAction = values['system-activity-358'] || ''
        const actOffice = values['system-activity-office'] || ''
        const actSearch = values['system-activity-188'] || ''
        if (actDate) { exportFilters.fromDate = actDate; exportFilters.toDate = actDate }
        if (actRole && actRole !== 'All') exportFilters.roleCode = actRole
        if (actActor && actActor !== 'All') exportFilters.actorId = actActor
        if (actModule && actModule !== 'All') exportFilters.moduleCode = actModule
        if (actAction && actAction !== 'All') exportFilters.actionCode = actAction
        if (actOffice && actOffice !== 'All') exportFilters.officeId = actOffice
        if (actSearch) exportFilters.search = actSearch
      }
      apiRequest('/activity/export', { method: 'POST', body: { format: rawFormat, filters: exportFilters, sortOrder: sysActivitySort } })
        .then((res) => {
          const data = res?.data || res || {}
          const fileId = data.resultFileId || data.fileId
          if (fileId) Dialog({ kind: 'download', title: 'Download system activity', url: apiUrl(`/files/${encodeURIComponent(fileId)}/download`), filename: `Grid-Activity.${rawFormat}` })
          else Toast('The server returned no export file.')
        })
        .catch((err) => Toast(err?.payload?.error?.message || err?.message || 'Could not export activity logs.'))
      return
    } else if (screen.startsWith('field-activity')) {
      if (fieldExportingRef.current) { Toast('An export is already in progress.'); return }
      const { payload, filename, error } = buildFieldExportPayload({
        screen,
        text: context.text || '',
        format: context.format || '',
        fromDate: fieldFromDate,
        toDate: fieldToDate,
        employeeId: fieldEmployeeId,
        officeId: fieldOfficeId,
        managerId: fieldManagerId,
      })
      if (error) { Toast(error); return }
      fieldExportingRef.current = true
      apiRequest('/field/export', { method: 'POST', body: payload })
        .then((res) => {
          const data = res?.data || res || {}
          const fileId = data.resultFileId || data.fileId
          if (fileId) {
            Dialog({ kind: 'download', title: `Download ${payload.reportType}`, url: apiUrl(`/files/${encodeURIComponent(fileId)}/download`), filename })
          } else {
            Toast('The server returned no export file.')
          }
        })
        .catch((err) => Toast(err?.payload?.error?.message || err?.message || 'Could not export field activity report.'))
        .finally(() => { fieldExportingRef.current = false })
      return
    } else { Toast('A structured export is not available for this view.'); return }
    const keys = [...new Set(records.flatMap((row) => Object.keys(row)))]
    const columns = keys.length ? keys.map((key) => ({key,label:key})) : [{key:'Record',label:'Record'}]
    const url = URL.createObjectURL(new Blob([structuredExport.csv(columns, records)], { type: 'text/csv;charset=utf-8' }))
    Dialog({ kind: 'download', title: 'Download ' + module, url, filename })
  }
  function openGeneric(title, kind = 'form', extra = {}) {
    Dialog({ kind, title, ...extra })
  }
  function submitTaskComment() {
    const commentText = String(value('tasks-detail-304', '') || '').trim()
    if (!taskDetail?.id || !commentText) { Toast('Write a comment before sending.'); return }
    support.task.addComment(taskDetail.id, commentText, Boolean(values['tasks-detail-333']), taskReplyToCommentId || undefined)
      .then(() => { field(screen, 'tasks-detail-304', ''); TaskReplyToCommentId(''); Toast(taskReplyToCommentId ? 'Reply sent' : 'Comment sent') })
      .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not send the comment.'))
  }
  function replyToTaskComment(commentId) {
    if (!commentId) return
    TaskReplyToCommentId(commentId)
    document.querySelector('[data-native-key="tasks-detail-304"]')?.focus()
  }
  function toggleTaskCommentPin(comment) {
    support.task.pinComment(comment).then(() => Toast(comment.pinned ? 'Comment unpinned' : 'Comment pinned'))
      .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not update the pin.'))
  }
  function toggleTaskCommentReaction(comment) {
    support.task.toggleCommentReaction(comment, 'like').catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not update the reaction.'))
  }
  function itemFormFields(taxRatesOverride = null) {
    const approval = support.itemApprovals
    const taxList = Array.isArray(taxRatesOverride) && taxRatesOverride.length ? taxRatesOverride : (approval?.taxRates || [])
    return [
      { name: 'Item name', key: 'name', required: true, minLength: 2, fullWidth: true, placeholder: 'e.g. Gas filter Madas FM25 (DN25, 6 bar, 50 μ)' },
      { name: 'Category', key: 'categoryId', type: 'select', required: true, options: (approval?.categories || []).filter((row) => row.active !== false).map((row) => ({ value: row.id, label: row.name })), resets: ['subcategoryId'] },
      { name: 'Sub-category', key: 'subcategoryId', type: 'select', required: true, options: (input) => (approval?.subcategories || []).filter((row) => row.active !== false && row.categoryId === input.categoryId).map((row) => ({ value: row.id, label: row.name })) },
      { name: 'Cost / Purchase price (₹)', key: 'purchaseCost', type: 'number', required: true, min: 0, step: 'any', placeholder: '0.00' },
      { name: 'Selling price (₹)', key: 'sellingPrice', type: 'number', min: 0, step: 'any', placeholder: '0.00' },
      { name: 'HSN code', key: 'hsnCode', maxLength: 8, placeholder: 'e.g. 84213990' },
      { name: 'GST / applicable tax', key: 'gstRateId', type: 'select', options: taxList.filter((row) => row.active !== false).map((row) => ({ value: row.id, label: String(row.name || `${row.percent}%`).trim() })) },
      { name: 'Unit of measurement (UOM)', key: 'unitId', type: 'select', required: true, options: (approval?.units || []).filter((row) => row.active !== false).map((row) => ({ value: row.id, label: row.code || row.name })) },
      { name: 'Pack quantity', key: 'packQuantity', type: 'number', min: 1, step: '1', placeholder: '1' },
      { name: 'Product description', key: 'description', fullWidth: true, placeholder: 'What it is and where it is used' },
      { name: 'Item specifications', key: 'specifications', fullWidth: true, placeholder: 'Size, rating, make / model, material, standard (IS / EN)...' },
      { name: 'SKU / part code', key: 'sku', placeholder: 'optional' },
      { name: 'Make / brand', key: 'make', placeholder: 'optional' },
      { name: 'Sample images of the item', key: 'attachments', type: 'file', multiple: true, accept: 'image/*,.pdf', fullWidth: true },
    ]
  }
  async function itemBody(input, origin, existing) {
    const files = Array.isArray(input.attachments) ? input.attachments : input.attachments ? [input.attachments] : []
    const uploaded = files.length ? await Promise.all(files.map((file) => support.itemApprovals.upload(file))) : []
    const attachmentIds = [...(existing?.attachmentIds || []), ...uploaded.map((file) => file.id).filter(Boolean)]
    return itemRequestBody(input, origin, attachmentIds)
  }
  function itemInitialValues(row = {}, taxRatesOverride = null) {
    const spec = row.specifications
    const taxList = Array.isArray(taxRatesOverride) && taxRatesOverride.length ? taxRatesOverride : (support.itemApprovals?.taxRates || [])
    const matchedTax = row.gstRateId
      ? row.gstRateId
      : (row.gstPercent != null && row.gstPercent !== ''
        ? (taxList.find((t) => Number(t.percent) === Number(row.gstPercent))?.id || '')
        : '')
    return {
      name: row.name || '', categoryId: row.categoryId || '', subcategoryId: row.subcategoryId || '',
      purchaseCost: row.purchaseCost ?? '', sellingPrice: row.sellingPrice ?? '', hsnCode: row.hsnCode || '',
      gstRateId: matchedTax, unitId: row.unitId || '', packQuantity: row.packQuantity ?? '',
      description: row.description || '', specifications: typeof spec === 'string' ? spec : spec?.notes || (spec ? JSON.stringify(spec) : ''),
      sku: row.sku || '', make: row.make || '', reason: '',
    }
  }
  function openItemForm(origin = 'items', request = null, direct = false, taxRatesOverride = null) {
    const approval = support.itemApprovals
    if (!approval) { Toast('Item approval service is unavailable.'); return }
    if (request && user?.roleCode !== 'Admin') { Toast('Only an Admin can review item requests.'); return }
    if (direct && user?.roleCode !== 'Admin') { Toast('Only an Admin can create an item directly.'); return }
    if (!request && !direct && !canUseAction(user, 'item-requests', 'write')) { Toast('You do not have permission to request a new item.'); return }
    const title = request ? `Review ${request.code || 'item request'}` : 'Create new item'
    const subtitle = request
      ? 'Review the submitted details before approving to the Items & Services master'
      : direct
        ? 'You are Admin · the item joins the Items & Services master straight away'
        : 'Your request goes to Admin for approval before joining the Items & Services master'
    const empMatch = request
      ? (approval?.employees || []).find((e) => e.id === request.ownerId || e.userId === request.ownerId || e.id === request.createdBy || e.userId === request.createdBy)
      : null
    const submitterName = request
      ? (request.submittedByName || request.requesterName || empMatch?.fullName || request.createdByName || 'Team member')
      : ''
    const submittedAtText = request && (request.submittedAt || request.createdAt) ? formatDateTime(request.submittedAt || request.createdAt) : ''
    const originLabel = request?.origin === 'quote' ? 'From a quotation' : request?.origin ? String(request.origin) : 'Item master'
    const renderSummary = request ? (vals) => {
      const cost = Number(vals.purchaseCost)
      const sell = vals.sellingPrice === '' || vals.sellingPrice == null ? NaN : Number(vals.sellingPrice)
      const hasMarkup = Number.isFinite(cost) && cost > 0 && Number.isFinite(sell)
      const diff = hasMarkup ? sell - cost : 0
      const pct = hasMarkup ? (diff / cost) * 100 : 0
      return (
        <div style={{ marginBottom: 14, padding: '10px 14px', borderRadius: 10, background: '#FAF7F0', border: '1px solid #E6E0D0', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, fontSize: 12 }}>
          <div>
            <span style={{ color: '#6E7470', display: 'block', fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Submitted by</span>
            <strong style={{ color: '#1F2421' }}>{submitterName}</strong>
            {submittedAtText ? <span style={{ color: '#6E7470' }}> · {submittedAtText}</span> : null}
            <span style={{ color: '#6E7470' }}> · {originLabel}</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ color: '#6E7470', display: 'block', fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Price markup</span>
            <strong style={{ color: hasMarkup ? (diff >= 0 ? '#0F4A3A' : '#9C2E21') : '#6E7470' }}>
              {hasMarkup ? `₹${diff.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%)` : '—'}
            </strong>
          </div>
        </div>
      )
    } : undefined
    Dialog({
      kind: 'form',
      title,
      subtitle,
      saveLabel: request ? 'Approve item' : 'Create item',
      rejectLabel: request ? 'Reject' : undefined,
      renderSummary,
      fields: itemFormFields(taxRatesOverride),
      initialValues: itemInitialValues(request || {}, taxRatesOverride),
      onReject: request ? async (reason) => {
        await approval.reject(request, reason)
        invalidateApiCache(['/item-requests', '/today', '/dashboard'])
        if (screen === 'today') await support.today?.refresh?.().catch(() => {})
        Toast(`${request.code || 'Item request'} rejected.`)
      } : undefined,
      onSave: async (input) => {
        const purchaseCost = Number(input.purchaseCost)
        if (!String(input.name || '').trim()) throw new Error('Item name is required.')
        if (!input.categoryId) throw new Error('Pick a category.')
        if (!input.subcategoryId) throw new Error('Pick a sub-category.')
        if (!(purchaseCost > 0)) throw new Error('Enter a positive purchase cost.')
        if (input.hsnCode && !/^\d{4}(?:\d{2}|\d{4})?$/.test(String(input.hsnCode).trim())) throw new Error('HSN must be 4, 6 or 8 digits.')
        const body = await itemBody(input, origin, request)
        if (direct) delete body.origin
        if (request) {
          await approval.approve(request, body)
          if (screen === 'today') await support.today?.refresh?.().catch(() => {})
          Toast(`${request.code || 'Item request'} approved and added to the item master.`)
        } else if (direct) {
          await approval.createDirect(body)
          Toast('Item created in the item master.')
        } else {
          const created = await approval.submit(body)
          if (origin === 'quote' && created?.status === 'pending') field('vendors', 'vendors-346', `request:${created.id}`)
          Toast(created?.status === 'approved' ? 'Item created in the item master.' : `${created?.code || 'Item request'} sent for Admin approval.`)
        }
      },
    })
  }
  async function reviewItemRequest(request) {
    if (user?.roleCode !== 'Admin') { Toast('Only an Admin can review item requests.'); return }
    try {
      const bundle = support.itemApprovals.loadRequestBundle
        ? await support.itemApprovals.loadRequestBundle(request.id)
        : { request: await support.itemApprovals.loadRequest(request.id), taxRates: support.itemApprovals.taxRates || [] }
      const merged = bundle.request ? { ...request, ...bundle.request, submittedByName: bundle.request.submittedByName || request.submittedByName || request.requesterName, requesterName: bundle.request.requesterName || request.requesterName } : request
      openItemForm('items', merged, false, bundle.taxRates)
    } catch (cause) { Toast(cause?.payload?.error?.message || cause?.message || 'Could not load this item request.') }
  }
  function activate(key, event) {
    const e = entries[key]
    if (!e) return
    const d = e.data || {},
      text = e.text || '',
      id = e.id || ''
    if (event) {
      event.preventDefault()
      event.stopPropagation()
    }
    if (screen === 'lead-form' && key === 'lead-form-397') { useCurrentLocationForLeadPin(); return }
    if (screen === 'lead-form' && key === 'lead-form-399') {
      LeadFormMapOpen((open) => !open)
      LeadFormLocationMessage('')
      return
    }
    if (screen === 'lead-detail' && key === 'lead-detail-250') {
      const targetLeadId = support.lead?.detail?.id || router.query.leadId
      if (!targetLeadId || targetLeadId === 'example') { Toast('Open a saved lead first.'); return }
      const leadRec = support.lead?.detail || {}
      const opts = support.lead?.options || {}
      const resolveLabel = (kind, id, fallbackName = '') => {
        const rows = kind === 'states' ? (support.lead?.states || []) : (opts[kind] || [])
        return rows.find((r) => r.id === id)?.name || fallbackName || '—'
      }
      const ltRow = (opts['lead-types'] || []).find((r) => r.id === leadRec.leadTypeId)
      const ltCode = String(ltRow?.code || ltRow?.name || leadRec.segment || '').toLowerCase()
      const isTeaas = ltCode.includes('teaas') || ltCode.includes('saas')
      const isRetail = ltCode.includes('retail')
      apiRequest(`/leads/${encodeURIComponent(targetLeadId)}/estimate`)
        .catch(() => null)
        .then((res) => {
          const est = res?.data?.calculation ?? res?.data ?? res?.calculation ?? res ?? leadRec.calculation ?? {}
          const csvCell = (v) => {
            const s = String(v ?? '—')
            return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
          }
          const code = leadRec.code || targetLeadId
          const company = leadRec.companyName || leadRec.customerName || code
          const stateName = resolveLabel('states', leadRec.stateId, leadRec.stateName || '')
          const plantName = resolveLabel('plant-types', leadRec.plantTypeId, leadRec.plantTypeName || leadRec.otherPlantType || '')
          const fuelName = leadRec.otherFuel || resolveLabel('fuels', leadRec.fuelId, leadRec.fuelName || '')
          const stageName = resolveLabel('lead-stages', leadRec.stageId, leadRec.stageName || '')
          const scoreVal = est?.score ?? leadRec.score
          const bandVal = est?.priorityBand || leadRec.priorityBand || ''
          const fmtRs = (v) => v != null && Number.isFinite(Number(v)) ? `₹${Number(v).toLocaleString('en-IN', { maximumFractionDigits: 2 })}` : '—'
          const rows = [
            ['Field', 'Value'],
            ['Lead', code],
            ['Segment', isTeaas ? 'SAAS / TEaaS' : isRetail ? 'Retail Business' : 'Industrial'],
            ['Company', company],
            ['City', [leadRec.city, stateName !== '—' ? stateName : ''].filter(Boolean).join(', ') || '—'],
            ['Industry / Plant type', isRetail ? resolveLabel('retail-business-types', leadRec.retailBusinessTypeId, leadRec.equipmentSummary || '') : plantName],
          ]
          if (isTeaas) {
            const eqText = (leadRec.thermalEquipment || []).map((e) => resolveLabel('equipment-types', e.equipmentTypeId, e.otherName || '')).filter((x) => x && x !== '—').join(' · ')
            rows.push(
              ['Equipment', eqText || '—'],
              ['Current fuel', fuelName],
              ['Current fuel expenditure / month', fmtRs(est?.currentFuelCost)],
              ['Heat load (kcal/hr)', Number(est?.heatKcalPerHour) > 0 ? Number(est.heatKcalPerHour).toLocaleString('en-IN') : '—'],
              ['Steam capacity (kg/hr)', Number(est?.steamKgPerHour) > 0 ? Number(est.steamKgPerHour).toLocaleString('en-IN') : '—'],
              ['Steam tariff (₹/tonne)', leadRec.steamTariff ? String(leadRec.steamTariff).trim() : '—'],
              ['Heat tariff (₹/1,000 kcal)', leadRec.heatTariff ? String(leadRec.heatTariff).trim() : '—'],
              ['TEaaS billing / month', fmtRs(est?.monthlyBill)],
              ['Customer saving / month', fmtRs(est?.monthlySavings)],
              ['Customer saving / year', fmtRs(est?.annualSavings)],
              ['Contract tenure (years)', leadRec.tenureYears || '—'],
            )
          } else if (isRetail) {
            rows.push(
              ['Cylinders / month', est?.cylinderQuantity ?? '—'],
              ['Deal value / month', fmtRs(est?.monthlyRevenue)],
              ['Deal value / year', fmtRs(est?.annualRevenue)],
              ['Margin / month', fmtRs(est?.monthlyMargin)],
            )
          } else {
            const equipStr = Array.isArray(leadRec.equipment)
              ? leadRec.equipment.map((e) => resolveLabel('equipment-types', e.equipmentTypeId, e.otherName || e.name || '')).filter((x) => x && x !== '—').join(' · ')
              : (leadRec.equipmentSummary || '—')
            rows.push(
              ['Equipment', equipStr || '—'],
              ['Fuel today', fuelName],
              ['Monthly consumption (L)', est?.monthlyConsumptionBase ?? leadRec.monthlyConsumption ?? '—'],
              ['Hours per day', leadRec.operatingHoursPerDay || '—'],
              ['LPG kg per month', est?.lpgKgPerMonth ?? '—'],
              ['Saving per month', fmtRs(est?.monthlySavings)],
              ['Saving per year', fmtRs(est?.annualSavings)],
              ['Saving per hour', est?.hourlySavings != null ? `${fmtRs(est.hourlySavings)}/hr` : '—'],
              ['CO2 avoided (kg/mo)', est?.co2AvoidedKg != null ? Number(est.co2AvoidedKg).toLocaleString('en-IN', { maximumFractionDigits: 1 }) : '—'],
            )
          }
          rows.push(
            ['Score', scoreVal != null ? `${scoreVal}${bandVal ? ` (${bandVal})` : ''}` : '—'],
            ['Stage', stageName],
            ['Next follow-up', leadRec.followUpDate ? String(leadRec.followUpDate).slice(0, 10) : '—'],
            ['Prepared', `${new Date().toISOString().slice(0, 10)} by ${user?.fullName || 'Grid User'}`],
          )
          const csvText = '\ufeff' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n'
          const fileName = `Estimate ${code} · ${company.replace(/[^\w &-]/g, '')}.csv`
          const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8' })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = fileName
          document.body.appendChild(a)
          a.click()
          a.remove()
          setTimeout(() => URL.revokeObjectURL(url), 1000)
          Toast(`Downloaded ${fileName}`)
        })
      return
    }
    if (screen === 'lead-detail' && ['lead-detail-216', 'lead-detail-309', 'lead-detail-220', 'lead-detail-312', 'lead-detail-224'].includes(key)) {
      const lead = support.lead?.detail
      if (!lead?.id) { Toast('Lead details are still loading.'); return }
      const isCall = key === 'lead-detail-216' || key === 'lead-detail-309'
      const isWa = key === 'lead-detail-220' || key === 'lead-detail-312'
      const href = leadContactLink(isCall ? 'tel' : isWa ? 'whatsapp' : 'email')
      if (!href) {
        Toast(isCall || isWa ? 'No phone number saved on this lead.' : 'No email address saved on this lead.')
        return
      }
      const channel = isCall ? 'Call' : isWa ? 'WhatsApp' : 'Email'
      if (canUseAction(user, 'leads', 'write')) {
        support.lead.logContact(lead.id, {
          channel,
          direction: 'Outgoing',
          notes: `${channel} initiated from lead page (${isCall || isWa ? lead.phone : lead.email})`,
        }).catch(() => {})
      }
      if (isCall) {
        if (globalThis.navigator?.clipboard?.writeText && lead.phone) {
          globalThis.navigator.clipboard.writeText(String(lead.phone)).catch(() => {})
          Toast(`Calling ${lead.phone} (copied to clipboard) · logged to timeline`)
        } else {
          Toast(`Calling ${lead.phone} · logged to timeline`)
        }
        if (typeof window !== 'undefined') window.location.href = href
      } else if (isWa) {
        Toast('Opening WhatsApp · logged to timeline')
        if (typeof window !== 'undefined') window.open(href, '_blank', 'noopener,noreferrer')
      } else {
        Toast(`Opening email to ${lead.email} · logged to timeline`)
        if (typeof window !== 'undefined') window.location.href = href
      }
      return
    }
    if (screen === 'lead-detail' && key === 'lead-detail-232') {
      const targetLeadId = support.lead?.detail?.id || router.query.leadId
      router.push(targetLeadId ? `/task/new?leadId=${encodeURIComponent(targetLeadId)}` : '/task/new')
      return
    }
    if (screen === 'lead-detail' && ['lead-detail-245', 'lead-detail-172', 'lead-detail-522'].includes(key)) {
      VisitCollapsed(false)
      const activeVisit = (support.lead?.related?.visits || []).find((visit) => !visit.checkOutAt && !['completed', 'checked_out', 'closed'].includes(String(visit.status || '').toLowerCase()))
      requestAnimationFrame(() => {
        const section = document.getElementById('lead-site-visit-live')
        section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        if (key === 'lead-detail-245' && activeVisit) section?.querySelector('select')?.focus({ preventScroll: true })
      })
      if (key === 'lead-detail-245' && !activeVisit && !visitDetecting) {
        const lead = support.lead?.detail
        if (visitPosition && hasCoordinate(lead?.siteLatitude) && hasCoordinate(lead?.siteLongitude)) checkInLead()
        else if (!visitPosition) detectVisitLocation({ checkInWhenInside: true })
      }
      return
    }
    const collapseHeader = event?.currentTarget?.closest?.('h3')
    if (collapseHeader && /chev|collapse|fold|toggle/i.test(`${e.className || ''} ${e.label || ''}`)) { const headerKey = collapseHeader.dataset.nativeKey; if (headerKey) dispatch({type:'fold',key:headerKey}); return }
    if (e.tag === 'h3' || d.act === 'fold' || d.act === 'collapse') { dispatch({ type: 'fold', key }); return }
    if (screen === 'today') {
      event?.preventDefault?.()
      if (d.tdqa === 'tdnewtask') { router.push('/task/new?from=today'); return }
      if (d.tdqa === 'tdnewann') { router.push('/announcements?new=1&from=today'); return }
      if (d.tdqa === 'tdnewemp') { router.push('/people?new=1&from=today'); return }
      if (d.tdqa === 'tdopen:dashboard' || d.tdopen === 'dashboard') { router.push('/dashboard?from=today'); return }
      if (d.tdjump) {
        document.querySelector(d.tdjump)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      if (d.tdopen === 'task-filters') { router.push('/task?from=today'); return }
      if (d.tdopen === 'lead-followups') { router.push('/lead/follow-ups?from=today'); return }
      if (d.tdopen === 'announcements') { router.push('/announcements?from=today'); return }
      if (d.tdpeople === 'att') { router.push('/people?tab=att&from=today'); return }
      if (d.tdpeople === 'cal') { router.push('/people?tab=cal&from=today'); return }
      if (d.tdann) { router.push('/announcements?from=today'); return }
      if (d.tdlv) { router.push('/leave?from=today'); return }
      if (d.tdcal) { router.push('/people?tab=cal&from=today'); return }
      if (key === 'today-293' || key === 'today-310') { router.push('/people?tab=att&from=today'); return }
      if (key === 'today-326') {
        const emp = support.today?.data?.absences?.[0]?.employee
        const phone = String(emp?.phone || '').replace(/[^\d+]/g, '')
        if (!phone) { Toast('No phone number saved for this employee.'); return }
        if (typeof window !== 'undefined') window.location.href = `tel:${phone}`
        return
      }
      if (key === 'today-334' || d.tdabs !== undefined) {
        const absence = support.today?.data?.absences?.[0]
        const emp = absence?.employee
        if (!emp?.id) { Toast('No employee currently needs attendance action.'); return }
        if (absentMarkBusyId === emp.id) return
        const isMarked = Boolean(absence?.result?.markedAbsent)
        const targetDate = support.today?.data?.date
        AbsentMarkBusyId(emp.id)
        const endpoint = isMarked ? '/attendance/unmark-absent' : '/attendance/mark-absent'
        const payload = isMarked
          ? { employeeId: emp.id, date: targetDate, reason: 'Undone from Today' }
          : { employeeId: emp.id, date: targetDate, reason: 'Marked absent from Today' }
        apiRequest(endpoint, { method: 'POST', body: payload })
          .then(() => {
            invalidateApiCache(['/today', '/attendance', '/field', '/reports', '/dashboard'])
            Toast(isMarked ? `Restored ${emp.fullName || 'employee'} — no longer marked absent.` : `Marked ${emp.fullName || 'employee'} absent.`)
            return support.today?.refresh?.()
          })
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || (isMarked ? 'Could not undo marked absent.' : 'Could not mark absent.')))
          .finally(() => AbsentMarkBusyId(''))
        return
      }
      if (key === 'today-330') {
        const absence = support.today?.data?.absences?.[0]
        const employee = absence?.employee
        if (!employee?.id) { Toast('No employee currently needs a check-in reminder.'); return }
        const remindDate = support.today?.data?.date || taskToday
        const remindKey = `${employee.id}|${remindDate}`
        if (absentRemindBusyId === employee.id) return
        if (absentRemindedMap[remindKey] || absence?.reminded) {
          Toast(`Reminder already queued for ${employee.fullName || 'the employee'} today.`)
          return
        }
        AbsentRemindBusyId(employee.id)
        apiRequest('/reminders', { method: 'POST', body: { entityType: 'employees', entityId: employee.id, recipientIds: [employee.id], channels: ['App'], message: 'Please check in for today or contact your manager.', scheduleType: 'now' } })
          .then((res) => {
            const created = res?.data || res || {}
            AbsentRemindedMap((prev) => ({ ...prev, [remindKey]: { status: created.status || 'queued', at: created.createdAt || new Date().toISOString() } }))
            Toast(`Reminder queued for ${employee.fullName || 'the employee'}.`)
            if (support.today?.refresh) support.today.refresh().catch(() => {})
          })
          .catch((cause) => {
            const status = cause?.status ?? cause?.payload?.status
            const msg = cause?.payload?.error?.message || cause?.message || 'Could not send the reminder.'
            if (status === 409 || /already queued/i.test(msg)) {
              AbsentRemindedMap((prev) => ({ ...prev, [remindKey]: { status: 'queued', at: new Date().toISOString() } }))
              Toast(msg)
              if (support.today?.refresh) support.today.refresh().catch(() => {})
              return
            }
            Toast(msg)
          })
          .finally(() => AbsentRemindBusyId(''))
        return
      }
      if (key === 'today-384' || key === 'today-400') { router.push('/inventory?from=today'); return }
      const attendanceRows = support.today?.data?.attendance || []
      const fieldIds = new Set((support.today?.data?.activeVisits || []).map((visit) => visit.employeeId))
      const attendanceGroups = {
        late: attendanceRows.filter((row) => row.result?.status === 'late'),
        absent: attendanceRows.filter((row) => row.result?.status === 'absent'),
        leave: attendanceRows.filter((row) => row.result?.status === 'leave'),
        field: attendanceRows.filter((row) => fieldIds.has(row.employee?.id)),
        office: attendanceRows.filter((row) => row.result?.checkInAt && !fieldIds.has(row.employee?.id)),
      }
      const personSlots = {
        'today-615': ['late', 0], 'today-622': ['late', 1], 'today-636': ['absent', 0], 'today-648': ['leave', 0],
        'today-660': ['field', 0], 'today-667': ['field', 1], 'today-674': ['field', 2], 'today-681': ['field', 3], 'today-688': ['field', 4],
        'today-702': ['office', 0], 'today-709': ['office', 1], 'today-716': ['office', 2],
      }
      if (Object.prototype.hasOwnProperty.call(personSlots, key)) {
        const [group, slot] = personSlots[key]
        const employee = attendanceGroups[group][slot]?.employee
        if (employee?.id) router.push(`/people/${encodeURIComponent(employee.id)}?from=today`)
        return
      }
      const taskSlotByKey = { 'today-423': 0, 'today-434': 1, 'today-445': 2, 'today-456': 3, 'today-467': 4, 'today-427': 0, 'today-438': 1, 'today-449': 2, 'today-460': 3, 'today-471': 4 }
      if (Object.prototype.hasOwnProperty.call(taskSlotByKey, key)) {
        const tasks = (support.today?.data?.dueTasks || []).filter((task) => task.dueDate < (support.today?.data?.date || taskToday)).slice().sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))
        const task = tasks[taskSlotByKey[key]]
        if (!task) { Toast('This task is no longer due. Refresh Today and try again.'); return }
        if (key === 'today-427' || key === 'today-438' || key === 'today-449' || key === 'today-460' || key === 'today-471') {
          const remindDate = support.today?.data?.date || taskToday
          const remindKey = `${task.id}|${remindDate}`
          if (taskRemindBusyMap[task.id]) return
          if (taskRemindedMap[remindKey] || task.reminded) {
            Toast('Reminder already sent for this task today.')
            return
          }
          TaskRemindBusyMap((prev) => ({ ...prev, [task.id]: true }))
          support.task.remind(task.id)
            .then((created) => {
              TaskRemindedMap((prev) => ({ ...prev, [remindKey]: { status: created?.status || 'queued', at: created?.createdAt || new Date().toISOString() } }))
              invalidateApiCache(['/today', '/tasks', '/reminders'])
              Toast('Reminder sent')
              if (support.today?.refresh) support.today.refresh().catch(() => {})
            })
            .catch((cause) => {
              const status = cause?.status ?? cause?.payload?.status
              const msg = cause?.payload?.error?.message || cause?.message || 'Could not send reminder.'
              if (status === 409 || /already (sent|queued)/i.test(msg)) {
                TaskRemindedMap((prev) => ({ ...prev, [remindKey]: { status: 'queued', at: new Date().toISOString() } }))
                Toast(msg)
                if (support.today?.refresh) support.today.refresh().catch(() => {})
                return
              }
              Toast(msg)
            })
            .finally(() => TaskRemindBusyMap((prev) => { const next = { ...prev }; delete next[task.id]; return next }))
        } else navigate(`/task/${encodeURIComponent(task.id)}`)
        return
      }
      const followupSlotByKey = { 'today-484': 0, 'today-496': 1, 'today-505': 2, 'today-517': 3, 'today-526': 4, 'today-538': 5, 'today-550': 6, 'today-559': 7, 'today-571': 8, 'today-583': 9, 'today-595': 10, 'today-491': 0, 'today-500': 1, 'today-512': 2, 'today-521': 3, 'today-533': 4, 'today-545': 5, 'today-554': 6, 'today-566': 7, 'today-578': 8, 'today-590': 9, 'today-599': 10 }
      if (Object.prototype.hasOwnProperty.call(followupSlotByKey, key)) {
        const leads = (support.today?.data?.dueFollowups || []).slice().sort((a, b) => String(a.followUpDate || '').localeCompare(String(b.followUpDate || '')))
        const lead = leads[followupSlotByKey[key]]
        if (!lead) { Toast('This follow-up is no longer due. Refresh Today and try again.'); return }
        if (key === 'today-491' || key === 'today-500' || key === 'today-512' || key === 'today-521' || key === 'today-533' || key === 'today-545' || key === 'today-554' || key === 'today-566' || key === 'today-578' || key === 'today-590' || key === 'today-599') {
          navigate(`/lead/${encodeURIComponent(lead.id)}/follow-ups?from=today`)
        } else navigate(`/lead/${encodeURIComponent(lead.id)}`)
        return
      }
      const itemSlotByKey = { 'today-350': 0, 'today-366': 1 }
      if (Object.prototype.hasOwnProperty.call(itemSlotByKey, key)) {
        const request = (support.today?.data?.pendingItemRequests || [])[itemSlotByKey[key]]
        if (!request) { Toast('This item request is no longer waiting. Refresh Today and try again.'); return }
        reviewItemRequest(request)
        return
      }
      if (key === 'today-256' && support.today?.data?.pendingLeaves?.[0]) {
        const request = support.today.data.pendingLeaves[0]
        apiRequest(`/leave/requests/${encodeURIComponent(request.id)}/approve`, { method: 'POST', body: { version: request.version } })
          .then(() => Promise.all([support.today.refresh(), Toast('Leave request approved.')]))
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not approve this leave request.'))
        return
      }
      if ([260, 276].includes(Number(key.slice(key.lastIndexOf('-') + 1)))) { navigate('leave'); return }
    }
    if (screen === 'items' && key === 'items-222') { openItemForm('items'); return }
    if (screen === 'masters' && key === 'masters-183') { openItemForm('items', null, true); return }
    if (screen === 'tasks-detail' && d.act === 'filt') {
      TaskActivityFilter(({ all: 'all', c: 'comments', s: 'updates' })[d.f] || 'all')
      return
    }
    if (screen === 'tasks-detail' && (d.act === 'reply' || /\breply\b/i.test(text))) {
      document.querySelector('[data-native-key="tasks-detail-304"]')?.focus()
      return
    }
    if (screen === 'tasks-detail' && key === 'tasks-detail-340') {
      submitTaskComment()
      return
    }
    if (screen === 'tasks-detail' && (key === 'tasks-detail-206' || id === 'tdel')) {
      if (!taskDetail?.id || taskDetail.version == null) { Toast('Task details are still loading. Please try again.'); return }
      if (!canUseAction(user, 'tasks', 'delete')) { Toast('Your role does not allow deleting tasks.'); return }
      Dialog({
        kind: 'confirm',
        title: 'Move task to trash?',
        message: `Move ${taskDetail.title || taskDetail.code || 'this task'} to Trash?`,
        onConfirm: async () => {
          await support.task.remove(taskDetail.id, taskDetail.version)
          Toast('Task moved to Trash')
          navigate('/task')
        },
      })
      return
    }
    if (screen === 'tasks-detail' && key === 'tasks-detail-210') {
      if (!taskDetail?.id) { Toast('Task details are still loading.'); return }
      if (!['admin', 'manager'].includes(String(user?.roleCode || '').toLowerCase())) { Toast('Only managers and admins can send reminders.'); return }
      setReminderModal((prev) => (prev.open && prev.entityType === 'tasks' && prev.items?.[0]?.id === taskDetail.id ? { open: false, entityType: 'tasks', items: [] } : { open: true, entityType: 'tasks', items: [taskDetail] }))
      return
    }
    if (screen === 'lead-followups' && key === 'lead-followups-176') {
      navigate('/lead/new')
      return
    }
    if (screen === 'lead-followups' && d.fu) {
      FollowUpRange(d.fu)
      return
    }
    if (screen === 'tasks-cal' && d.tcm) {
      const [year, month] = taskCalendarMonth.split('-').map(Number)
      const next = new Date(Date.UTC(year, month - 1 + Number(d.tcm), 1))
      TaskCalendarMonth(`${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, '0')}`)
      return
    }
    if (module === 'tasks' && id === 'tmem') {
      const options = [{ value: '', label: 'All members' }, ...(support.task?.employees || []).filter((employee) => employee.active !== false).map((employee) => ({ value: employee.id, label: employee.fullName }))]
      Dialog({ kind: 'form', title: 'Filter tasks by member', fields: [{ name: 'Member', key: 'memberId', type: 'select', options }], onSave: (input) => field('task-filters-shared', 'memberId', input.memberId || '') })
      return
    }
    if (module === 'tasks' && d.rem) {
      const task = (support.task?.tasks || []).find((row) => row.id === d.rem || row.code === d.rem)
      if (!task) { Toast('This task is not available. Refresh the task list and try again.'); return }
      if (!['admin', 'manager'].includes(String(user?.roleCode || '').toLowerCase())) { Toast('Only managers and admins can send reminders.'); return }
      setReminderModal({ open: true, entityType: 'tasks', items: [task] })
      return
    }
    if (screen === 'dashboard' && key === 'dashboard-195') {
      const params = buildDashboardQueryParams({
        range: dashboardRange || '6',
        fromDate: dashboardFrom,
        toDate: dashboardTo,
        officeId: dashboardOfficeId,
        ownerId: dashboardOwnerId,
        stateId: dashboardStateId,
        leadTypeId: dashboardLeadTypeId,
      })
      const seq = ++dashboardRequestSeqRef.current
      DashboardLoading(true)
      apiRequest(`/dashboard?${params}`)
        .then((response) => { if (seq === dashboardRequestSeqRef.current) Dashboard(response?.data ?? response) })
        .catch((cause) => { if (seq === dashboardRequestSeqRef.current) DashboardError(cause?.payload?.error?.message || cause?.message || 'Could not load dashboard data.') })
        .finally(() => { if (seq === dashboardRequestSeqRef.current) DashboardLoading(false) })
      return
    }
    if (screen === 'priority' && support.priority) {
      if (key === 'priority-844') { support.priority.save(); return }
      if (key === 'priority-846') { support.priority.reset(); return }
      if (key === 'priority-1305') { support.priority.startNewRecord?.(); return }
      if (/^priority-\d+$/.test(key) && (key === 'priority-1053' || key === 'priority-1092' || key === 'priority-1128' || key === 'priority-1164' || key === 'priority-1200' || key === 'priority-1236' || key === 'priority-1272')) {
        Toast('Historical price records load from the API. Edit a record from its details after opening it.'); return
      }
    }
    if (e.className === 'cmdk' || e.className === 'gsearch') {
      event?.preventDefault?.()
      event?.stopPropagation?.()
      Dialog({ kind: 'search', title: 'Search CRM' })
      return
    }
    if (e.className === 'brand-logo') {
      navigate('/')
      return
    }
    if (screen === 'lead-form' && key === 'lead-form-760') {
      addOtherLeadEquipment(event)
      return
    }
    if (screen === 'dashboard' && key === 'dashboard-197') { download({text:'Dashboard CSV'}); return }

    if (d.tdjump) {
      event?.preventDefault?.()
      if (typeof document !== 'undefined') {
        document.querySelector(d.tdjump)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      return
    }
    const inSidebar = Boolean(event?.currentTarget?.closest?.('aside.side, nav.nav'))
    const tdPeopleTarget = d.tdpeople === 'att' ? 'people:att' : d.tdpeople === 'cal' ? 'people:leave' : d.tdpeople ? 'people' : ''
    const tdQaTarget = d.tdqa?.startsWith('tdopen:') ? d.tdqa.slice('tdopen:'.length) : ''
    const dbOrTdTarget = d.dbopen || d.tdopen || tdQaTarget || tdPeopleTarget || (d.dblv || d.tdlv ? 'leave-appeals' : '') || (d.tdann ? 'announcements' : '') || (d.tdcal ? 'people:cal' : '') || (d.dbp || d.tdp ? `people:person=${d.dbp || d.tdp}` : '') || (d.tdlead ? 'leads' : '')
    const navRoute = d.v4 || d.v4tab || d.v101go || d.pfopen || d.go || dbOrTdTarget || ((module === 'field-activity' || inSidebar) ? d.tab : '')
    if (navRoute) {
      event?.preventDefault?.()
      if (!canAccessModule(user, moduleForRoute(navRoute), 'read')) {
        Toast('Your role does not allow access to that page.')
        return
      }
      navigate(navRoute)
      return
    }
    const requiredAction = /export|download/i.test(`${text} ${id}`)
      ? 'export'
      : /\b(delete|remove|purge|trash)\b/i.test(`${text} ${id}`)
        ? 'delete'
        : /approve|reject/i.test(`${text} ${id}`)
          ? 'approve'
          : /save|send|create|add|edit|update|submit|invite|assign|publish|restore|import/i.test(`${text} ${id}`)
            ? 'write'
            : null
    if (requiredAction && !canUseAction(user, moduleForScreen(screen), requiredAction)) {
      Toast('Your role does not allow this action.')
      return
    }
    if (module === 'leads' && support.lead) {
      const lead = support.lead.detail
      const leadId = lead?.id || recordId
      if (screen === 'lead-form' && key === 'lead-form-489') {
        const lines = values['lead-cylinder-lines'] || lead?.cylinderLines || []
        const defaultCylId = support.lead.options?.['cylinder-types']?.find((row) => row.active !== false)?.id || ''
        const defaultPrice = (support.lead.priceBasis?.cylinderPrices || []).find((p) => p.cylinderTypeId === defaultCylId)?.sellingPrice
        field(screen, 'lead-cylinder-lines', [...lines, {
          brandId: support.lead.options?.brands?.find((row) => row.active !== false)?.id || '',
          cylinderTypeId: defaultCylId,
          quantityPerMonth: '', customerPrice: '', customerDiscount: '', ourPrice: defaultPrice != null ? String(defaultPrice) : '', ourDiscount: '',
        }])
        return
      }
      if (key === 'leads-532') {
        if (!canUseAction(user, 'leads', 'export')) { Toast('Export permission is required.'); return }
        Dialog({
          kind: 'form',
          title: 'Download filtered leads',
          submitLabel: 'Download',
          initialValues: { format: 'xlsx' },
          fields: [
            {
              name: 'Format',
              key: 'format',
              type: 'select',
              required: true,
              options: [
                { value: 'xlsx', label: 'Excel (.xlsx) — estimates, score & breakdown' },
                { value: 'csv', label: 'CSV (.csv) — spreadsheet compatible' },
              ],
            },
          ],
          onSave: async (input) => {
            const fmt = input.format === 'csv' ? 'csv' : 'xlsx'
            const result = await support.lead.exportLeads({
              format: fmt,
              filters: buildLeadExportParams(),
              sortBy: state.sort.leads?.column,
              sortOrder: state.sort.leads?.order === 1 ? 'asc' : 'desc',
            })
            const fileId = result?.resultFileId || result?.fileId
            if (fileId) Dialog({ kind: 'download', title: 'Download leads', url: apiUrl(`/files/${encodeURIComponent(fileId)}/download`), filename: `Grid-Leads.${fmt}` })
            else Toast('The server returned no export file.')
          },
        })
        return
      }
      if (screen === 'lead-form' && key === 'lead-form-508') {
        const selectedId = leadOptionValue('equipment-types', value('lead-form-507', ''))
        if (!selectedId) { Toast('Select equipment before adding it.'); return }
        const lines = values['lead-thermal-equipment'] || lead?.thermalEquipment || []
        if (lines.some((line) => line.equipmentTypeId === selectedId)) { Toast('This equipment is already on the lead.'); return }
        field(screen, 'lead-thermal-equipment', [...lines, { equipmentTypeId: selectedId, hoursPerDay: 16, workingDaysPerMonth: 26 }])
        field(screen, 'lead-form-507', '')
        return
      }
      if ((key === 'lead-detail-260' || /move to trash|delete lead|remove lead|^\s*trash\s*$/i.test(`${text} ${id}`)) && leadId && leadId !== 'example') {
        if (!lead || lead.version == null) { Toast('Lead details are still loading. Please try again.'); return }
        if (!canUseAction(user, 'leads', 'delete')) { Toast('Your role does not allow deleting leads.'); return }
        Dialog({ kind: 'confirm', title: 'Move lead to trash?', message: `Move ${lead.companyName || 'this lead'} to Trash?`, onConfirm: async () => { await support.lead.remove(leadId, lead.version); Toast('Lead moved to Trash'); navigate('/lead') } })
        return
      }
      if (key !== 'lead-detail-1007' && /log contact|record a call|record contact/i.test(text) && leadId && leadId !== 'example') {
        Dialog({ kind: 'form', title: 'Log contact', fields: [
          { name: 'Channel', type: 'select', required: true, options: ['Call', 'WhatsApp', 'Email', 'Meeting'].map((label) => ({ value: label, label })) },
          { name: 'Outcome', type: 'text' },
          { name: 'Contacted at', key: 'contactedAt', type: 'datetime-local' },
          { name: 'Duration seconds', key: 'durationSeconds', type: 'number' },
          { name: 'Notes', type: 'textarea' },
        ], onSave: async (input) => { await support.lead.logContact(leadId, { channel: input.Channel, outcome: input.Outcome || undefined, contactedAt: input.contactedAt || undefined, durationSeconds: input.durationSeconds ? Number(input.durationSeconds) : undefined, notes: input.Notes || undefined }); Toast('Contact logged') } })
        return
      }
      if (key === 'lead-detail-168' && leadId && leadId !== 'example') {
        if (!canUseAction(user, moduleForScreen(screen), 'write')) { Toast('Your role does not allow this action.'); return }
        Dialog({ kind: 'form', title: 'Change lead stage', fields: [{ name: 'Stage', key: 'stageId', type: 'select', required: true, options: (support.lead.options?.['lead-stages'] || []).filter((stage) => stage.active !== false).map((stage) => ({ value: stage.id, label: stage.name })) }], onSave: async (input) => { await support.lead.changeStage(leadId, input.stageId, lead?.version); Toast('Lead stage updated') } })
        return
      }
      if (key === 'lead-detail-888' && leadId && leadId !== 'example') {
        const note = String(value('lead-detail-879', '')).trim()
        if (!note) { Toast('Write a note before adding it.'); return }
        support.lead.addNote(leadId, note)
          .then(() => { field(screen, 'lead-detail-879', ''); Toast('Note added') })
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not add the note.'))
        return
      }
      if (key === 'lead-detail-811' && leadId && leadId !== 'example') {
        const comment = String(value('lead-detail-804', '')).trim()
        if (!comment) { Toast('Write a comment before posting it.'); return }
        support.lead.addComment(leadId, comment)
          .then(() => { field(screen, 'lead-detail-804', ''); Toast('Comment posted') })
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not post the comment.'))
        return
      }
      if (key === 'lead-detail-1007' && leadId && leadId !== 'example') {
        submitContactLog()
        return
      }
      if (/log follow-up done|save follow-up|complete follow-up/i.test(text) && leadId && leadId !== 'example') {
        const outcomeOptions = (support.lead.options?.['visit-outcomes'] || []).filter((r) => r.active !== false)
        const nextOptions = (support.lead.options?.['next-step-types'] || []).filter((r) => r.active !== false)
        if (key === 'lead-detail-712') {
          Dialog({
            kind: 'form',
            title: 'Log follow-up done',
            initialValues: { ...(outcomeOptions[0]?.id ? { outcomeId: outcomeOptions[0].id } : {}) },
            fields: [
              ...(outcomeOptions.length ? [{ name: 'Outcome', key: 'outcomeId', type: 'select', required: true, options: outcomeOptions.map((r) => ({ value: r.id, label: r.name })) }] : []),
              ...(nextOptions.length ? [{ name: 'Next step', key: 'nextStepTypeId', type: 'select', options: nextOptions.map((r) => ({ value: r.id, label: r.name })) }] : []),
              { name: 'Next follow-up date (optional)', key: 'followUpDate', type: 'date' },
              { name: 'Notes', key: 'notes', type: 'textarea' },
            ],
            onSave: async (input) => {
              const chosenOutcome = input.outcomeId || outcomeOptions[0]?.id
              await support.lead.logFollowUp(leadId, {
                ...(chosenOutcome ? { outcomeId: chosenOutcome } : {}),
                ...(input.nextStepTypeId ? { nextStepTypeId: input.nextStepTypeId } : {}),
                ...(input.notes ? { notes: input.notes } : {}),
                ...(input.followUpDate ? { followUpDate: input.followUpDate } : {}),
                attachmentIds: [],
              })
              field('lead-detail', 'lead-detail-709', undefined)
              Toast('Follow-up logged and linked task completed')
            },
          })
          return
        }
        const outcomeText = value('lead-detail-556', '')
        const nextText = value('lead-detail-586', '')
        const outcome = outcomeOptions.find((row) => row.id === outcomeText || row.name === outcomeText || row.code === outcomeText) || outcomeOptions[0]
        const next = nextOptions.find((row) => row.id === nextText || row.name === nextText || row.code === nextText)
        if (!outcome) { Toast('Choose a valid visit outcome before logging this follow-up.'); return }
        support.lead.logFollowUp(leadId, { outcomeId: outcome.id, ...(next ? { nextStepTypeId: next.id } : {}), notes: value('lead-detail-623', '') || undefined, followUpDate: value('lead-detail-612', '') || undefined, attachmentIds: [] }).then(() => { field('lead-detail', 'lead-detail-709', undefined); Toast('Follow-up logged') }).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not log follow-up.'))
        return
      }
      if (/assign owner|change owner|reassign/i.test(text) && leadId && leadId !== 'example') {
        Dialog({ kind: 'form', title: 'Assign lead owner', fields: [{ name: 'Owner', type: 'select', required: true, options: support.lead.employees.filter((employee) => employee.active !== false).map((employee) => ({ value: employee.id, label: employee.fullName })) }], onSave: async (input) => { await support.lead.changeOwner(leadId, input.Owner || null, lead?.version); Toast('Lead owner updated') } })
        return
      }
      const stageMatch = lead && (support.lead.options?.['lead-stages'] || []).find((stage) => text.toLowerCase().includes(String(stage.name || stage.code).toLowerCase()))
      if (stageMatch && /stage|move|mark|won|lost|qualif|negotiat|proposal/i.test(text) && leadId && leadId !== 'example') {
        support.lead.changeStage(leadId, stageMatch.id, lead.version).then(() => Toast('Lead stage updated')).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not update the lead stage.'))
        return
      }
      if (/export/i.test(text)) {
        support.lead.exportLeads({ format: 'csv', filters: { search: filters.search }, sortBy: state.sort.leads?.column, sortOrder: state.sort.leads?.order === -1 ? 'desc' : 'asc' }).then((result) => {
          const fileId = result?.resultFileId || result?.file?.id
          if (fileId) Dialog({ kind: 'download', title: 'Download leads', url: apiUrl(`/files/${encodeURIComponent(fileId)}/download`), filename: 'leads.csv' })
          else Toast(result?.message || 'Lead export submitted.')
        }).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not export leads.'))
        return
      }
      if (/^import\b/i.test(text.trim())) {
        Dialog({ kind: 'form', title: 'Import leads', fields: [
          { name: 'Download CSV template', type: 'link', href: apiUrl(`/leads/import/template?format=csv&leadTypeId=${encodeURIComponent((support.lead.options?.['lead-types'] || []).find((row) => { const code = String(row.code || row.name || '').toLowerCase(); return screen === 'leads' ? code === 'ind' || code.includes('industrial') : screen === 'leads-retail' ? code.includes('retail') : code.includes('teaas') || code.includes('saas') })?.id || '')}`) },
          { name: 'CSV or XLSX file', key: 'file', type: 'file', required: true },
          { name: 'Default lead type', key: 'defaultLeadTypeId', type: 'select', required: true, options: (support.lead.options?.['lead-types'] || []).map((row) => ({ value: row.id, label: row.name })) },
          { name: 'Duplicate handling', key: 'duplicateStrategy', type: 'select', required: true, options: [{ value: 'skip', label: 'Skip existing companies' }, { value: 'error', label: 'Stop on first duplicate' }] },
        ], onSave: async (input) => {
          if (!(input.file instanceof File)) throw new Error('Choose a CSV or XLSX file.')
          const uploaded = await support.lead.uploadImportFile(input.file)
          const preview = await support.lead.importPreview({ fileId: uploaded.id, defaultLeadTypeId: input.defaultLeadTypeId })
          const errors = preview.errors || []
          if (errors.length) throw new Error(`${errors.length} row${errors.length === 1 ? '' : 's'} need correction. First issue: ${errors[0].error}`)
          const committed = await support.lead.importCommit({ previewId: preview.id, duplicateStrategy: input.duplicateStrategy })
          await support.lead.refresh()
          Toast(committed?.message || `Imported ${preview.rows?.length ?? 0} lead rows.`)
        } })
        return
      }
    }
    const route = d.v4 || d.v4tab || d.v101go || d.pfopen || d.go
    if (route) {
      if (!canAccessModule(user, moduleForRoute(route), 'read')) {
        Toast('Your role does not allow access to that page.')
        return
      }
      navigate(route)
      return
    }
    if (module === 'reports' && /^\d{2}/.test(text)) {
      View('report-' + Number(text.slice(0, 2)))
      return
    }
    if (d.st) {
      View(null)
      const target = d.st === 'general' ? '/admin/settings' : `/admin/reporting-timings/${d.st}`
      router.push(target, undefined, { scroll:false })
      return
    }

    if (d.back || d.lv || /cancel|back to|discard/i.test(text) || /cancel$/.test(id)) {
      dispatch({ type: 'reset', screen })
      View(null)
      Dialog(null)
      if (screen === 'settings-roles' && support.discard) support.discard()
      else {
        const back = resolveBackTarget(screen, module, router.query, support.task?.detail?.id || support.lead?.detail?.id)
        if (back?.route) router.push(back.route)
      }
      return
    }
    if (id === 'v4save' && support.save) {
      if (!canUseAction(user, moduleForScreen(screen), 'write')) {
        Toast('Your role does not allow changes here.')
        return
      }
      support.save()
      return
    }
    if (id === 'v8radd') {
      support.newRole?.()
      return
    }
    if (d.v && ['board', 'list', 'cal', 'tl'].includes(d.v)) {
      View(null)
      const query = { ...router.query }; delete query.tab; delete query.taskId
      if (d.v === 'board') delete query.view; else query.view = d.v
      router.push({ pathname:'/task',query },undefined,{shallow:true,scroll:false})
      return
    }

    if (module === 'people' && /^people(?:-cards|-att|-leave|-org)?-(186|191|196|201|206|211)$/.test(key)) {
      const selected = kpiKeys[['186','191','196','201','206','211'].indexOf(key.split('-').at(-1))]
      setPeopleFilter('kpiFilter', peopleFilters.kpiFilter === selected ? '' : selected)
      if (!['people', 'people-cards'].includes(screen)) goPeopleView(peopleFilters.view || 'people')
      return
    }
    if (module === 'people' && ['ppprev', 'ppnext'].includes(id)) {
      const date = new Date(`${support.people.attendanceDate}T12:00:00Z`)
      date.setUTCDate(date.getUTCDate() + (id === 'ppprev' ? -1 : 1))
      const next = date.toISOString().slice(0, 10)
      if (next <= support.people.todayDate) support.people.loadAttendanceDate(next).catch((error) => Toast(error.message))
      return
    }
    if (module === 'people' && ['ppcsv', 'ppattcsv'].includes(id)) {
      const records = peopleRows.map((entry) => [entry.fullName, entry.designation, entry.role.name, entry.office.name, entry.baseLocation, entry.managerName, support.people.attendanceDate, entry.attendance.label, entry.attendance.subLabel, entry.contact.phone, entry.contact.email])
      const headers = ['Name','Designation','Role','Office','Base','Reports to','Date','Attendance','Check in','Phone','Email']
      const csv = structuredExport.csv(headers.map((label,index) => ({label,value:(row) => row[index]})), records)
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
      const link = document.createElement('a'); link.href = url; link.download = 'people.csv'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
      return
    }
    if (d.ppview) {
      setPeopleFilter('view', d.ppview === 'cards' ? 'people-cards' : 'people')
      goPeopleView(d.ppview === 'cards' ? 'people-cards' : 'people')
      return
    }
    if (d.v101tab) {
      View(d.v101tab === 'stock' ? 'inventory' : 'inventory-' + d.v101tab)
      return
    }
    if (d.view && ['live', 'checkins', 'report', 'perf'].includes(d.view)) {
      View(d.view === 'live' ? 'field-activity' : 'field-activity-' + d.view)
      return
    }
    if (screen === 'settings-general') {
      if (key === 'settings-general-407') {
        const name = String(value('settings-general-220', 'Clear Energy')).trim()
        apiRequest('/settings/organisation', { method: 'PATCH', body: { name, version: orgVersion } })
          .then((res) => {
            const saved = res?.data ?? res ?? {}
            if (saved.version) setOrgVersion(Number(saved.version))
            Toast('Organisation settings saved.')
          })
          .catch((err) => Toast(err?.payload?.error?.message || err?.message || 'Could not save organisation settings.'))
        return
      }
      return
    }
    if (screen === 'settings-channels') {
      if (key === 'settings-channels-281') {
        ChannelsState((prev) => ({ ...prev, whatsappEnabled: !prev.whatsappEnabled }))
        return
      }
      if (key === 'settings-channels-380') {
        ChannelsState((prev) => ({ ...prev, showNewTemplate: !prev.showNewTemplate }))
        return
      }
      if (key === 'settings-channels-405') {
        dispatch({ type: 'reset', screen: 'settings-channels' })
        Toast('Discarded unsaved channel changes.')
        return
      }
      if (key === 'settings-channels-407') {
        const body = {
          senderName: String(value('settings-channels-230', 'Clear Energy Grid')).trim(),
          fromEmail: String(value('settings-channels-234', 'grid@clearenergy.ai')).trim(),
          replyToEmail: String(value('settings-channels-238', 'support@clearenergy.ai')).trim(),
          footer: String(value('settings-channels-242', 'Clear Energy · LB Nagar, Hyderabad')).trim(),
          whatsappEnabled: channelsState.whatsappEnabled !== false,
          sendingWindow: String(value('settings-channels-285', '08:00 am – 09:00 pm')).trim(),
          version: Number(channelsState.version || 1),
        }
        apiRequest('/settings/channels', { method: 'PATCH', body })
          .then((res) => {
            const saved = res?.data || res || {}
            ChannelsState((prev) => ({ ...prev, version: Number(saved.version || (prev.version + 1)) }))
            Toast('Email & WhatsApp settings saved.')
          })
          .catch((err) => Toast(err?.payload?.error?.message || err?.message || 'Could not save channel settings.'))
        return
      }
      if (key === 'settings-channels-243' || key === 'settings-channels-292') {
        const channel = key === 'settings-channels-243' ? 'email' : 'whatsapp'
        const recipient = String(user?.email || user?.workEmail || '').trim()
        apiRequest(`/settings/channels/${channel}/test`, { method: 'POST', body: { recipient } })
          .then(() => Toast(`Test ${channel} sent to ${recipient || 'your account'}.`))
          .catch((err) => Toast(err?.payload?.error?.message || err?.message || `Live ${channel} test requires provider configuration.`))
        return
      }
      return
    }
    if (screen === 'settings-leave') {
      if (key === 'settings-leave-572') {
        dispatch({ type: 'reset', screen: 'settings-leave' })
        Toast('Discarded unsaved leave policy changes.')
        return
      }
      if (key === 'settings-leave-574') {
        apiRequest('/settings/leave-policy')
          .then(() => Toast('Leave policy is up to date.'))
          .catch((err) => Toast(err?.payload?.error?.message || err?.message || 'Could not verify leave policy.'))
        return
      }
    }
    if (screen === 'system-activity') {
      if (key === 'system-activity-219') { SysActivityTab('log'); return }
      if (key === 'system-activity-224') { SysActivityTab('all'); return }
      if (key === 'system-activity-230') { SysActivityTab('notif'); return }
      if (key === 'system-activity-926') { activate('system-activity-195', event); return }
      if (key === 'system-activity-402') {
        field('system-activity', 'system-activity-188', '')
        field('system-activity', 'system-activity-289', '')
        field('system-activity', 'system-activity-role', 'All')
        field('system-activity', 'system-activity-time', 'all')
        field('system-activity', 'system-activity-kpi', '')
        field('system-activity', 'system-activity-308', 'All')
        field('system-activity', 'system-activity-331', 'All')
        field('system-activity', 'system-activity-358', 'All')
        field('system-activity', 'system-activity-office', 'All')
        SysActivityPageSize(25)
        return
      }
      if (key === 'system-activity-716') {
        SysActivityPageSize((n) => n + 25)
        return
      }
    }
    if (screen === 'field-activity-perf') {
      const preset = d.pre || d.p
      if (preset && ['today', 'yday', 'date', 'week', '7d', 'range'].includes(preset)) {
        FieldPerfPreset(preset)
        const next = resolvePerfDateRange(preset, fieldToday, { date: fieldDate, fromDate: fv('1737'), toDate: fv('1740') })
        field('field-activity-perf', 'field-activity-perf-1737', next.fromDate)
        field('field-activity-perf', 'field-activity-perf-1740', next.toDate)
        if (preset === 'today' || preset === 'yday') {
          field('field-activity-perf', 'field-activity-perf-1732', next.fromDate)
        }
        return
      }
      const stripMap = {
        'field-activity-perf-1803': 'present',
        'field-activity-perf-1812': 'late',
        'field-activity-perf-1819': 'away',
        'field-activity-perf-1826': 'leave',
        'field-activity-perf-1833': 'all',
        'field-activity-perf-1842': 'all',
        'field-activity-perf-1849': 'flag',
        'field-activity-perf-1856': 'gps',
      }
      if (stripMap[key] || d.pfs) {
        const targetFilter = stripMap[key] || d.pfs
        FieldPerfStripFilter((prev) => (targetFilter === 'all' || prev === targetFilter ? 'all' : targetFilter))
        return
      }
    }
    if (screen === 'field-activity-checkins' && key === 'field-activity-checkins-886') {
      const missing = fieldCheckinsModel.notCheckedInRows || []
      if (!missing.length) {
        Toast('Everyone scheduled has already checked in.')
        return
      }
      Promise.all(missing.map((emp) => sendCheckinReminder(emp)))
        .then(() => Toast(`Sent check-in reminder to ${missing.length} ${missing.length === 1 ? 'person' : 'people'}.`))
      return
    }
    if (screen === 'reports') {
      const cardId = mapReportCardKeyToId(key)
      if (cardId) {
        void openReportViewer(cardId)
        return
      }
      if (key === 'reports-430') {
        void triggerReportDownload('1', 'xlsx', rptRange, rptFrom, rptTo).catch((err) => Toast(err?.payload?.error?.message || err?.message || 'Excel export failed.'))
        return
      }
      if (key === 'reports-434') {
        void triggerReportDownload('1', 'pdf', rptRange, rptFrom, rptTo).catch((err) => Toast(err?.payload?.error?.message || err?.message || 'PDF export failed.'))
        return
      }
      if (key === 'reports-381') {
        setRptEpoch((n) => n + 1)
        return
      }
      if (key === 'reports-1374') {
        void openReportViewer('13', 'Price basis history')
        return
      }
      return
    }
    if (screen === 'field-activity') {
      if (d.kpi) {
        if (d.kpi === 'checkins') { View('field-activity-checkins'); return }
        if (d.kpi === 'report') { View('field-activity-report'); return }
        if (['visit', 'travel', 'flag'].includes(d.kpi)) {
          FieldChipFilter((prev) => (prev === d.kpi ? 'all' : d.kpi))
          return
        }
      }
      if (key === 'field-activity-828' || key === 'field-activity-830') {
        const sel = (fieldActivity?.summaries || []).find((s) => s.employeeId === selectedFieldEmployeeId)
        const digits = String(sel?.phone || '').replace(/[^\d+]/g, '')
        if (!digits) {
          Toast(`No phone number saved for ${sel?.name || 'this employee'}.`)
          return
        }
        if (typeof window !== 'undefined') {
          if (key === 'field-activity-828') window.location.href = `tel:${digits}`
          else window.dispatchEvent(new CustomEvent('grid:whatsapp-send', { detail: { recipientName: selectedFieldEmployee?.name || '', recipientPhone: digits, sourceModule: 'field', relatedEntityId: selectedFieldEmployee?.employeeId || null, relatedEntityType: 'employee' } }))
        }
        return
      }
      if (key === 'field-activity-293' && fieldAttentionItems[0]?.employeeId) {
        SelectedFieldEmployeeId(fieldAttentionItems[0].employeeId)
        return
      }
      if (key === 'field-activity-296' && fieldAttentionItems[1]?.employeeId) {
        SelectedFieldEmployeeId(fieldAttentionItems[1].employeeId)
        return
      }
      if (d.filter && ['all', 'visit', 'travel', 'flag'].includes(d.filter)) {
        FieldChipFilter(d.filter)
        return
      }
      if (key === 'field-activity-629') { FieldMapZoom((z) => z + 1); return }
      if (key === 'field-activity-631') { FieldMapZoom((z) => z - 1); return }
      if (key === 'field-activity-648') {
        const pts = fieldRouteData?.points || []
        if (!pts.length) {
          Toast('No route points recorded for this employee yet.')
          return
        }
        if (fieldReplayPlaying) {
          FieldReplayPlaying(false)
        } else {
          if (Number(values['field-activity-646'] ?? 1000) >= 1000) {
            field('field-activity', 'field-activity-646', '0')
          }
          FieldReplayPlaying(true)
        }
        return
      }
      if (d.id && (fieldActivity?.summaries || []).some((s) => s.employeeId === d.id)) {
        SelectedFieldEmployeeId(d.id)
        return
      }
    }
    if (d.tab && module === 'proposal') {
      View(d.tab === 'new' ? 'proposal' : 'proposal-' + d.tab)
      return
    }
    if (d.pprole && module === 'people') { setPeopleFilter('role', d.pprole); return }
    if (d.pprole || d.srf) {
      Filters((v) => ({ ...v, role: d.pprole || d.srf }))
      Active((v) => ({ ...v, [key]: true }))
      return
    }
    if (d.pri) {
      const next = taskPriorityFilter === d.pri ? '' : d.pri
      Filters((v) => ({ ...v, priority: next }))
      field('task-filters-shared', 'priority', next)
      return
    }
    if (d.seg) {
      View(null)
      router.push(d.seg === 'ind' ? '/lead' : `/lead?segment=${d.seg}`, undefined, {scroll:false})
      return
    }

    if (screen === 'lead-form' && d.m) {
      field(screen, 'lead-form-type', d.m)
      Active((old) => ({ ...old, leadType: d.m }))
      Estimate(null)
      EstimateMessage('')
      ;['lead-form-657', 'lead-form-555', 'lead-form-786', 'lead-form-801', 'lead-form-815', 'lead-form-824', 'lead-form-829', 'lead-form-617', 'lead-form-628', 'lead-form-632', 'lead-form-636', 'lead-form-507', 'lead-form-737'].forEach((k) => field(screen, k, ''))
      field(screen, 'lead-thermal-equipment', [])
      field(screen, 'lead-cylinder-lines', [])
      field(screen, 'lead-equipment', [])
      if (/\/lead\/new(?:\?|$)/.test(router.asPath || '')) {
        router.replace(`/lead/new?type=${encodeURIComponent(d.m)}`, undefined, { shallow: true })
      }
      return
    }
    if (d.cf || d.act === 'filt') {
      Filters((v) => ({ ...v, scope: d.cf || d.f }))
      return
    }
    if (d.ord || e.tag === 'th') {
      dispatch({ type: 'sort', key: module, column: text })
      return
    }
    if (d.t && /^TSK-/.test(d.t)) {
      navigate('/task/' + encodeURIComponent(d.t))
      return
    }
    if (d.pp || d.person || d.pname) {
      navigate('/people/' + encodeURIComponent(d.pp || d.person || d.pname))
      return
    }
    if (d.v6task || d.task || d.tid) {
      navigate('/task/' + encodeURIComponent(d.v6task || d.task || d.tid))
      return
    }
    if ((d.lid || d.id) && e.tag === 'tr') {
      navigate('/lead/' + encodeURIComponent(d.lid || d.id))
      return
    }
    if (e.tag === 'tr' && module === 'leads') {
      navigate('/lead/' + encodeURIComponent(e.record || key))
      return
    }
    if (e.tag === 'tr' && module === 'vendors') {
      navigate('/vendor/' + encodeURIComponent(e.record || key))
      return
    }
    if (/new retail/i.test(text)) {
      navigate('/lead/new?type=retail')
      return
    }
    if (/new teaa/i.test(text)) {
      navigate('/lead/new?type=teaas')
      return
    }
    if (/new lead|add lead/i.test(text) || (d.a === 'new' && module === 'leads')) {
      navigate('/lead/new?type=' + (screen === 'leads-retail' ? 'retail' : screen === 'leads-teaas' ? 'teaas' : 'ind'))
      return
    }
    if (/add vendor|new vendor/i.test(text)) {
      navigate('/vendor/new')
      return
    }
    if (id === 'tnew' || /new task/i.test(text)) {
      View('tasks-new')
      return
    }
    if (screen !== 'people-new' && (id === 'ppadd' || /add member/i.test(text))) {
      View('people-new')
      return
    }
    if (screen === 'people-new' && (id === 'nesave' || /add member/i.test(text))) {
      const people = support.people
      if (!people) { Toast('People service is unavailable.'); return }
      if (memberSavingRef.current) return
      const fullName = String(value('people-new-193', '')).trim()
      const workEmail = String(value('people-new-201', '')).trim().toLowerCase()
      const phone = String(value('people-new-197', '')).trim()
      const roleId = value('people-new-218', people.roles.find((row) => row.active !== false && String(row.code || row.name).toLowerCase() === 'member')?.id || people.roles.find((row) => row.active !== false)?.id || '')
      const officeId = value('people-new-228', people.offices.find((row) => row.active !== false)?.id || '')
      const joiningDate = value('people-new-205', people.todayDate)
      const designationId = value('people-new-214', '')
      const reportingManagerId = value('people-new-242', '')
      const startTime = value('people-new-260', '09:30'), endTime = value('people-new-264', '18:30')
      const graceMinutes = Number(value('people-new-268', '15'))
      const errors = {}
      if (!fullName || fullName.length > 2000) errors['people-new-193'] = 'Enter a full name (up to 2000 characters).'
      if (!/^[^\s@]+@clearenergy\.ai$/i.test(workEmail)) errors['people-new-201'] = 'Use a valid @clearenergy.ai Zoho email address.'
      if (phone.length > 2000) errors['people-new-197'] = 'Mobile must be at most 2000 characters.'
      if (!/^\d{4}-\d{2}-\d{2}$/.test(joiningDate) || !Number.isFinite(Date.parse(joiningDate)) || new Date(joiningDate).toISOString().slice(0,10) !== joiningDate) errors['people-new-205'] = 'Select a valid joining date.'
      if (!people.roles.some((row) => row.id === roleId && row.active !== false)) errors['people-new-218'] = 'Select an active role.'
      if (!people.offices.some((row) => row.id === officeId && row.active !== false)) errors['people-new-228'] = 'Select an active office.'
      if (designationId && !people.designations.some((row) => row.id === designationId && row.active !== false)) errors['people-new-214'] = 'Select a configured designation.'
      if (reportingManagerId && !peopleManagerOptions().some((row) => row.value === reportingManagerId)) errors['people-new-242'] = 'Select an eligible active reporting manager.'
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)) errors['people-new-260'] = 'Select a reporting time.'
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(endTime) || startTime === endTime) errors['people-new-264'] = 'End time must differ from reporting time.'
      if (!Number.isInteger(graceMinutes) || graceMinutes < 0 || graceMinutes > 180 || value('people-new-268', '15') === '') errors['people-new-268'] = 'Enter a whole number from 0 to 180.'
      if (Object.keys(errors).length) { MemberErrors(errors); return }
      const body = { fullName, workEmail, roleId, officeId, joiningDate,
        phone: phone || undefined, designationId: designationId || undefined,
        baseLocation: String(value('people-new-238', '')).trim() || undefined,
        reportingManagerId: reportingManagerId || undefined,
        canSignIn: true,
      }
      const memberSecret = String(value('people-new-password', ''))
      if (people.passwordLoginEnabled && memberSecret) {
        if (memberSecret.length < 8) {
          MemberErrors({ 'people-new-password': 'Password must be at least 8 characters.' })
          return
        }
        body['password'] = memberSecret
      }
      memberSavingRef.current = true; MemberSaving(true); MemberErrors({})
      people.create(body, { startTime, endTime, graceMinutes, effectiveFrom: people.todayDate }).then(() => {
        memberCreatedRef.current = false
        Toast(`${fullName} added. Grid access is enabled for Zoho sign-in. No invitation email was sent.`)
        dispatch({ type: 'reset', screen: 'people-new' })
        View(null); navigate('/people')
      }).catch((cause) => {
        memberCreatedRef.current = !!cause.employeeCreated
        const apiError = cause?.payload?.error
        const fieldKeys = { fullName: '193', workEmail: '201', phone: '197', joiningDate: '205', designationId: '214', roleId: '218', officeId: '228', baseLocation: '238', reportingManagerId: '242', startTime: '260', endTime: '264', graceMinutes: '268' }
        const next = {}
        for (const [name, messages] of Object.entries(apiError?.fields?.fieldErrors || {})) next[`people-new-${fieldKeys[name] || '285'}`] = Array.isArray(messages) ? messages.join(' ') : String(messages)
        next.form = cause.employeeCreated ? `Employee was created, but reporting timing was not saved: ${apiError?.message || cause.message}. Click Add member to retry timing only; employee details are locked.` : apiError?.fields?.formErrors?.join(' ') || apiError?.message || cause.message || 'Could not add employee.'
        if (/email/i.test(next.form)) next['people-new-201'] = next.form
        MemberErrors(next)
      }).finally(() => { memberSavingRef.current = false; MemberSaving(false) })
      return
    }
    if (screen === 'people-detail' && key === 'people-detail-209') {
      const people = support.people
      const employee = people?.detail
      if (!employee?.id) { Toast('Wait for the employee profile to load.'); return }
      if (employee.isUserOnly) { Toast('Link an employee record before editing employment details.'); return }
      if (!canUseAction(user, 'people', 'write')) { Toast('Your role does not allow employee changes.'); return }
      const createsCycle = (candidateId) => {
        let cursor = (people.employees || []).find((row) => row.id === candidateId)
        const visited = new Set([employee.id])
        while (cursor?.reportingManagerId) {
          if (visited.has(cursor.reportingManagerId)) return true
          visited.add(cursor.reportingManagerId)
          cursor = (people.employees || []).find((row) => row.id === cursor.reportingManagerId)
        }
        return false
      }
      Dialog({
        kind: 'form',
        title: 'Edit member details',
        initialValues: {
          fullName: employee.fullName || '',
          workEmail: employee.workEmail || '',
          phone: employee.phone || '',
          departmentId: employee.departmentId || '',
          designationId: employee.designationId || '',
          employmentTypeId: employee.employmentTypeId || '',
          baseLocation: employee.baseLocation || '',
          roleId: employee.roleId || '',
          officeId: employee.officeId || '',
          reportingManagerId: employee.reportingManagerId || '',
        },
        fields: [
          { name: 'Full name', key: 'fullName', required: true },
          { name: 'Work email', key: 'workEmail', type: 'email', required: true, autoComplete: 'off' },
          { name: 'Phone', key: 'phone', type: 'tel' },
          { name: 'Department', key: 'departmentId', type: 'select', resets: ['designationId'], options: [{ value: '', label: (people.departments || []).filter((r) => r.active !== false).length ? 'No department' : 'No department (configure in Masters)' }, ...(people.departments || []).filter((row) => row.active !== false || row.id === employee.departmentId).map((row) => ({ value: row.id, label: row.name }))] },
          { name: 'Designation', key: 'designationId', type: 'select', options: (values) => [{ value: '', label: (people.designations || []).filter((r) => r.active !== false).length ? 'No designation' : 'No designation (configure in Masters)' }, ...(people.designations || []).filter((row) => (row.active !== false || row.id === employee.designationId) && (!values.departmentId || !row.departmentId || row.departmentId === values.departmentId)).map((row) => ({ value: row.id, label: row.name }))] },
          { name: 'Employment type', key: 'employmentTypeId', type: 'select', options: [{ value: '', label: (people.employmentTypes || []).filter((r) => r.active !== false).length ? 'Not specified' : 'Not specified (configure in Masters)' }, ...(people.employmentTypes || []).filter((row) => row.active !== false || row.id === employee.employmentTypeId).map((row) => ({ value: row.id, label: row.name }))] },
          { name: 'Base location', key: 'baseLocation' },
          { name: 'Role', key: 'roleId', type: 'select', required: true, options: (people.roles || []).filter((row) => row.active !== false).map((row) => ({ value: row.id, label: row.name || row.code })) },
          { name: 'Office', key: 'officeId', type: 'select', required: true, options: (people.offices || []).filter((row) => row.active !== false).map((row) => ({ value: row.id, label: row.name })) },
          { name: 'Reports to', key: 'reportingManagerId', type: 'select', options: [{ value: '', label: 'No manager' }, ...(people.employees || []).filter((row) => {
            return crmRecords.reportingManagers(people.employees || [], employee.id).some((person) => person.id === row.id)
          }).map((row) => ({ value: row.id, label: row.fullName }))] },
        ],
        onSave: async (input) => {
          const email = String(input.workEmail || '').trim().toLowerCase()
          if (!/^[^\s@]+@clearenergy\.ai$/.test(email)) throw new Error('Use a valid @clearenergy.ai Zoho email address.')
          await people.update(employee.id, {
            ...input,
            workEmail: email,
            reportingManagerId: input.reportingManagerId || null,
            departmentId: input.departmentId || null,
            designationId: input.designationId || null,
            employmentTypeId: input.employmentTypeId || null,
          })
          Toast('Employee details updated.')
        },
      })
      return
    }
    if (id === 'annnew' || /new announcement/i.test(text)) {
      View('announcements-new')
      return
    }
    if (/apply leave|request leave/i.test(text)) {
      View('leave-new')
      return
    }
    if (id === 'ttrash' || (/trash/.test(text.toLowerCase()) && module === 'tasks')) {
      View(null)
      router.push('/task?tab=trash' + (router.query?.from === 'today' ? '&from=today' : ''))
      return
    }
    if (['vendors', 'vendor-form', 'vendor-page', 'items', 'compare'].includes(screen) && support.vendor) {
      const vSup = support.vendor
      const masters = vSup.masters || {}
      // Prevent bubbling from form controls or generic table rows from triggering vendor-detail navigation
      const rawTag = String(event?.target?.tagName || '').toLowerCase()
      const currTag = String(event?.currentTarget?.tagName || '').toLowerCase()
      if (['input', 'select', 'textarea', 'option'].includes(rawTag) && currTag !== 'button') {
        return
      }
      if (screen === 'vendors' && (key === 'vendors-2424' || key === 'vendors-2625' || /vendors?\s*—\s*compare/i.test(text))) {
        event?.stopPropagation?.()
        const isG2 = key === 'vendors-2625' || /2 vendors/i.test(text)
        const gKey = isG2 ? 'vendors-group-g2' : 'vendors-group-g1'
        const defaultOpen = !isG2
        const isCurrentlyOpen = state.forms.vendors?.[gKey] !== undefined ? Boolean(state.forms.vendors[gKey]) : defaultOpen
        const nextOpen = !isCurrentlyOpen
        dispatch({ type: 'field', screen: 'vendors', key: gKey, value: nextOpen })
        const childKeys = isG2
          ? ['vendors-2641', 'vendors-2701']
          : ['vendors-2440', 'vendors-2500', 'vendors-2558']
        for (const ck of childKeys) {
          dispatch({ type: nextOpen ? 'recover' : 'remove', key: ck })
        }
        return
      }
      if (screen === 'vendors' && currTag === 'tr') {
        return
      }
      const openAddItemDialog = () => {
        Dialog({
          kind: 'form',
          title: 'Add Item to Master',
          submitLabel: 'Save item',
          fields: [
            { name: 'Item name', key: 'name', type: 'text', required: true },
            { name: 'SKU', key: 'sku', type: 'text' },
            { name: 'HSN (4, 6 or 8 digits)', key: 'hsnCode', type: 'text' },
            {
              name: 'Category',
              key: 'categoryId',
              type: 'select',
              required: true,
              options: (masters.itemCategories || []).map((c) => ({ value: c.id, label: c.name })),
            },
            {
              name: 'Sub-category',
              key: 'subcategoryId',
              type: 'select',
              options: (masters.itemSubcategories || []).map((s) => ({ value: s.id, label: s.name })),
            },
            {
              name: 'Unit',
              key: 'unitId',
              type: 'select',
              required: true,
              options: (masters.units || []).map((u) => ({ value: u.id, label: u.name || u.code })),
            },
            { name: 'Reference purchase cost (₹)', key: 'purchaseCost', type: 'number', value: '1', required: true },
          ],
          onSave: async (input) => {
            const catId = input.categoryId || masters.itemCategories?.[0]?.id
            const matchingSub =
              (masters.itemSubcategories || []).find((s) => s.id === input.subcategoryId && s.categoryId === catId) ||
              (masters.itemSubcategories || []).find((s) => s.categoryId === catId)
            await apiRequest('/items', {
              method: 'POST',
              body: {
                name: input.name,
                categoryId: catId,
                subcategoryId: matchingSub?.id || input.subcategoryId,
                unitId: input.unitId || masters.units?.[0]?.id,
                purchaseCost: String(Math.max(0.01, Number(input.purchaseCost || 1))),
                ...(input.sku ? { sku: input.sku } : {}),
                ...(input.hsnCode ? { hsnCode: input.hsnCode } : {}),
              },
            })
            vSup.refresh()
            Toast(`Item "${input.name}" added to master.`)
          },
        })
      }
      const openAddCategoryDialog = () => {
        Dialog({
          kind: 'form',
          title: 'New category',
          subtitle: 'Add a top-level category to the item master',
          saveLabel: 'Create category',
          fields: [
            { name: 'Category name', key: 'name', type: 'text', required: true, fullWidth: true, placeholder: 'e.g. Valves & Actuators' },
          ],
          onSave: async (input) => {
            const name = String(input.name || '').trim()
            if (!name) throw new Error('Enter a category name.')
            await apiRequest('/masters/item-categories', { method: 'POST', body: { name, active: true } })
            vSup.refresh()
            Toast(`Category "${name}" created.`)
          },
        })
      }
      const openAddSubcategoryDialog = () => {
        Dialog({
          kind: 'form',
          title: 'New sub-category',
          subtitle: 'Add a sub-category under an existing item category',
          saveLabel: 'Create sub-category',
          fields: [
            {
              name: 'Parent category',
              key: 'categoryId',
              type: 'select',
              required: true,
              fullWidth: true,
              options: (masters.itemCategories || []).map((c) => ({ value: c.id, label: c.name })),
            },
            { name: 'Sub-category name', key: 'name', type: 'text', required: true, fullWidth: true, placeholder: 'e.g. Solenoid valves' },
          ],
          onSave: async (input) => {
            const name = String(input.name || '').trim()
            if (!input.categoryId) throw new Error('Select a parent category.')
            if (!name) throw new Error('Enter a sub-category name.')
            await apiRequest('/masters/item-subcategories', { method: 'POST', body: { name, categoryId: input.categoryId, active: true } })
            vSup.refresh()
            Toast(`Sub-category "${name}" created.`)
          },
        })
      }
      const openAddQuoteDialog = (presetVendorId = '', presetItemId = '') => {
        openAddQuoteForItem(presetVendorId, presetItemId)
      }
      // Top-level openRaisePoDialog handles purchase-order modal
      const openUploadVendorDocDialog = (vid) => {
        if (!vid) return
        Dialog({
          kind: 'form',
          title: 'Upload Vendor Document',
          subtitle: 'Attach the vendor certificate or approval file (PDF or image, max 10 MB)',
          saveLabel: 'Upload document',
          fields: [
            {
              name: 'Document file (PDF or image)',
              key: 'file',
              type: 'file',
              accept: '.pdf,image/*,.png,.jpg,.jpeg,.webp',
              required: true,
              fullWidth: true,
            },
            {
              name: 'Document type',
              key: 'documentTypeId',
              type: 'select',
              required: true,
              fullWidth: true,
              options: (masters.documentTypes || []).map((dt) => ({ value: dt.id, label: `${dt.name}${dt.mandatory ? ' (Mandatory)' : ''}` })),
            },
            { name: 'Issued on', key: 'issuedOn', type: 'date' },
            { name: 'Expires on (optional · auto-reminds 30 days prior)', key: 'expiresOn', type: 'date' },
          ],
          onSave: async (input) => {
            const picked = input.file
            if (!picked) throw new Error('Select a PDF or image file to upload.')
            if (picked.size > 10 * 1024 * 1024) throw new Error('Document file must be 10 MB or smaller.')
            const fd = new FormData()
            fd.append('file', picked)
            fd.append('purpose', 'vendor-document')
            const up = await apiRequest('/files', { method: 'POST', body: fd })
            const fileId = up?.data?.id || up?.id
            if (!fileId) throw new Error('File upload did not return a file ID.')
            await apiRequest(`/vendors/${encodeURIComponent(vid)}/documents`, {
              method: 'POST',
              body: {
                fileId,
                documentTypeId: input.documentTypeId,
                ...(input.issuedOn ? { issuedOn: input.issuedOn } : {}),
                ...(input.expiresOn ? { expiresOn: input.expiresOn } : {}),
              },
            })
            vSup.refresh()
            Toast(`Uploaded "${picked.name}".`)
          },
        })
      }
      const openHoldVendorDialog = (vendorObj) => {
        const vid = vendorObj?.id || ''
        if (!vid) return
        const currentVersion = Number(vendorObj?.version) || 1
        const isAlreadyOnHold = String(vendorObj?.status || '').toLowerCase() === 'on hold'
        if (isAlreadyOnHold) {
          Dialog({
            kind: 'form',
            title: `Resume ${vendorObj?.name || 'vendor'}`,
            subtitle: 'This vendor will be marked Active and can be picked for new POs again.',
            saveLabel: 'Resume vendor',
            fields: [
              {
                name: 'Action',
                key: 'statusId',
                type: 'select',
                required: true,
                fullWidth: true,
                options: [
                  { value: 'Active', label: 'Active (resume for POs)' },
                  { value: 'Blacklisted', label: 'Blacklisted (Admin only · reason required)' },
                ],
              },
              { name: 'Note for the team', key: 'note', type: 'text', fullWidth: true, placeholder: 'Optional context for procurement & site teams…' },
              { name: 'Reason (required if Blacklisting)', key: 'reason', type: 'text', fullWidth: true },
            ],
            initialValues: { statusId: 'Active' },
            onSave: async (input) => {
              const next = input.statusId || 'Active'
              if (next === 'Blacklisted' && !String(input.reason || '').trim()) throw new Error('A reason is required to blacklist a vendor.')
              await apiRequest(`/vendors/${encodeURIComponent(vid)}/status`, {
                method: 'PATCH',
                body: { statusId: next, ...(input.reason ? { reason: input.reason } : {}), ...(input.note ? { note: input.note } : {}), version: currentVersion },
              })
              vSup.refresh()
              Toast(next === 'Active' ? `${vendorObj?.name || 'Vendor'} resumed.` : `${vendorObj?.name || 'Vendor'} status updated to ${next}.`)
            },
          })
          return
        }
        Dialog({
          kind: 'form',
          title: `Put ${vendorObj?.name || 'vendor'} on hold`,
          saveLabel: 'Put on hold',
          renderSummary: () => (
            <div style={{ background: '#FBF3DC', border: '1px solid #E8D6A6', color: '#7A5208', borderRadius: 8, padding: '10px 12px', marginBottom: 14, fontSize: 12.5 }}>
              On hold vendors stay visible but cannot be picked for a PO until resumed.
            </div>
          ),
          fields: [
            {
              name: 'REASON',
              key: 'reason',
              type: 'select',
              required: true,
              fullWidth: true,
              options: [
                { value: 'Pending document renewal', label: 'Pending document renewal' },
                { value: 'Quality issue under review', label: 'Quality issue under review' },
                { value: 'Repeated delivery delays', label: 'Repeated delivery delays' },
                { value: 'Pricing / commercial renegotiation', label: 'Pricing / commercial renegotiation' },
                { value: 'Dispute or claim open', label: 'Dispute or claim open' },
                { value: 'Management instruction', label: 'Management instruction' },
                { value: 'Other', label: 'Other' },
              ],
            },
            {
              name: 'NOTE FOR THE TEAM (reason)',
              key: 'note',
              type: 'text',
              fullWidth: true,
              placeholder: 'Explain what must be resolved before resuming POs…',
            },
          ],
          onSave: async (input) => {
            await apiRequest(`/vendors/${encodeURIComponent(vid)}/status`, {
              method: 'PATCH',
              body: {
                statusId: 'On Hold',
                reason: input.reason || 'On Hold',
                ...(input.note ? { note: input.note } : {}),
                version: currentVersion,
              },
            })
            vSup.refresh()
            Toast(`${vendorObj?.name || 'Vendor'} put on hold.`)
          },
        })
      }

      if (screen === 'vendors' && key === 'vendors-174') {
        field(screen, 'vendors-214', '')
        field(screen, 'vendors-216', 'All categories (BOQ heads)')
        field(screen, 'vendors-250', 'All statuses')
        dispatch({ type: 'field', screen: 'vendors', key: 'vendors-multi-only', value: false })
        dispatch({ type: 'field', screen: 'vendors', key: 'vendors-po-only', value: false })
        Toast('Showing all vendors & quotations.')
        return
      }
      if (screen === 'vendors' && key === 'vendors-182') {
        field(screen, 'vendors-250', 'Active')
        dispatch({ type: 'field', screen: 'vendors', key: 'vendors-multi-only', value: false })
        dispatch({ type: 'field', screen: 'vendors', key: 'vendors-po-only', value: false })
        Toast('Filtered to Active vendors.')
        return
      }
      if (screen === 'vendors' && key === 'vendors-202') {
        const nextPo = !Boolean(state.forms.vendors?.['vendors-po-only'])
        dispatch({ type: 'field', screen: 'vendors', key: 'vendors-po-only', value: nextPo })
        if (nextPo) dispatch({ type: 'field', screen: 'vendors', key: 'vendors-multi-only', value: false })
        Toast(nextPo ? 'Filtered to vendors with purchase orders.' : 'Showing all vendors & quotations.')
        return
      }
      if (screen === 'vendors' && (key === 'vendors-192' || key === 'vendors-260' || /items with 2\+ quotes/i.test(text))) {
        const nextMulti = !Boolean(state.forms.vendors?.['vendors-multi-only'])
        dispatch({ type: 'field', screen: 'vendors', key: 'vendors-multi-only', value: nextMulti })
        if (nextMulti) dispatch({ type: 'field', screen: 'vendors', key: 'vendors-po-only', value: false })
        const singleRowKeys = ['vendors-2759', 'vendors-2815', 'vendors-2871', 'vendors-2925', 'vendors-2981', 'vendors-3035']
        for (const rk of singleRowKeys) {
          dispatch({ type: nextMulti ? 'remove' : 'recover', key: rk })
        }
        Toast(nextMulti ? 'Showing items with 2+ vendor quotes only.' : 'Showing all vendor quotations.')
        return
      }
      if (/upload quotation/i.test(text)) {
        if (typeof document !== 'undefined') {
          const picker = document.createElement('input')
          picker.type = 'file'
          picker.accept = '.pdf,.png,.jpg,.jpeg,.webp'
          picker.onchange = async () => {
            const picked = picker.files?.[0]
            if (!picked) return
            if (picked.size > 10 * 1024 * 1024) {
              Toast('Quotation file must be 10 MB or smaller.')
              return
            }
            try {
              const fd = new FormData()
              fd.append('file', picked)
              fd.append('purpose', 'quotation')
              const upRes = await apiRequest('/files', { method: 'POST', body: fd })
              const uploaded = upRes?.data ?? upRes
              if (uploaded?.id) {
                dispatch({ type: 'field', screen: 'vendors', key: 'vendors-inline-quote-file-id', value: uploaded.id })
                dispatch({ type: 'field', screen: 'vendors', key: 'vendors-inline-quote-file-name', value: picked.name })
                Toast(`Uploaded quotation "${picked.name}".`)
              }
            } catch (cause) {
              Toast(cause?.payload?.error?.message || cause?.message || 'Could not upload quotation file.')
            }
          }
          picker.click()
        }
        return
      }
      if (/\.pdf$|whatsapp quote/i.test(text.trim())) {
        const fname = text.trim()
        const matchedQ = (vSup.allQuotes || []).find(
          (q) => q.quotationFile && fname.toLowerCase().includes(String(q.quotationFile).toLowerCase()),
        )
        const triggerUpload = () => {
          if (typeof document === 'undefined') return
          const picker = document.createElement('input')
          picker.type = 'file'
          picker.accept = '.pdf,.png,.jpg,.jpeg,.webp'
          picker.onchange = async () => {
            const picked = picker.files?.[0]
            if (!picked) return
            try {
              const fd = new FormData()
              fd.append('file', picked)
              fd.append('purpose', 'quotation')
              const upRes = await apiRequest('/files', { method: 'POST', body: fd })
              const uploaded = upRes?.data ?? upRes
              if (uploaded?.id) {
                Toast(`Uploaded attachment "${picked.name}".`)
                vSup.refresh()
                Dialog(null)
              }
            } catch (cause) {
              Toast(cause?.payload?.error?.message || cause?.message || 'Upload failed.')
            }
          }
          picker.click()
        }
        Dialog({
          kind: 'quotation-preview',
          quote: {
            file: fname,
            vendor: matchedQ?.vendor?.name || 'Supplier',
            item: matchedQ?.itemName || 'Item',
            price: matchedQ?.unitPrice ?? '',
            gst: 18,
            unit: 'No.',
            terms: matchedQ?.paymentTerms || matchedQ?.vendor?.paymentTerms || 'Against PI',
            lead: matchedQ?.leadTimeDays ? `${matchedQ.leadTimeDays} days` : 'ex-stock',
            valid: matchedQ?.validLabel || matchedQ?.validUntil || '30 days',
            note: matchedQ?.productNote || '',
            gstin: matchedQ?.vendor?.gstin || '',
            fileId: matchedQ?.fileId || '',
          },
          onUpload: triggerUpload,
        })
        return
      }
      if (screen === 'vendors' && (key === 'vendors-2412' || key === 'vendors-2411' || (/^save$/i.test(text.trim()) && event?.currentTarget?.closest?.('tr.addrow')))) {
        const f = state.forms.vendors || {}
        const vendorName = String(f['vendors-2366'] || '').trim()
        const itemLabel = String(f['vendors-346'] || '').trim()
        const catLabel = String(f['vendors-2334'] || '').trim()
        const city = String(f['vendors-2368'] || '').trim()
        const contact = String(f['vendors-2370'] || '').trim()
        const email = String(f['vendors-2372'] || '').trim()
        const leadTimeRaw = String(f['vendors-2374'] || '5').trim()
        const leadDays = Number(leadTimeRaw.match(/\d+/)?.[0] || 5)
        const payTerms = String(f['vendors-2376'] || 'Against PI').trim()
        const priceRaw = String(f['vendors-2390'] || '').trim()
        const note = String(f['vendors-2398'] || '').trim()
        const validRaw = String(f['vendors-2400'] || '').trim()
        const statusVal = String(f['vendors-2402'] || 'Active').trim()
        const gstin = String(f['vendors-2410'] || '').trim().toUpperCase()
        const fileId = String(f['vendors-inline-quote-file-id'] || '').trim()
        const fileName = String(f['vendors-inline-quote-file-name'] || '').trim()

        if (!vendorName) {
          Toast('Enter a vendor name in the inline row before saving.')
          return
        }
        if (priceRaw && (!Number.isFinite(Number(priceRaw)) || Number(priceRaw) <= 0)) {
          Toast('Enter a valid positive item price.')
          return
        }
        const normalizeDate = (raw) => {
          if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw
          const dmy = raw.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/)
          return dmy ? `${dmy[3]}-${dmy[2]}-${dmy[1]}` : ''
        }
        const validUntilIso = normalizeDate(validRaw)
        const phoneMatch = contact.match(/(\+?\d[\d\s-]{7,15})/)
        const contactPhone = phoneMatch ? phoneMatch[1].trim() : ''
        const contactName = contact.replace(contactPhone, '').replace(/[·,|/]+$/g, '').replace(/^[·,|/]+/g, '').trim()
        const catRow = (masters.vendorCategories || []).find((c) => c.name === catLabel) || masters.vendorCategories?.[0]
        const matchedItem = (vSup.items || []).find((i) => i.name.toLowerCase() === itemLabel.toLowerCase()) || vSup.items?.[0]
        const existingVendor = (vSup.vendors || []).find(
          (v) =>
            String(v.name || '').trim().toLowerCase() === vendorName.toLowerCase() ||
            (gstin && String(v.gstin || '').trim().toUpperCase() === gstin),
        )
        const saveFlow = existingVendor && matchedItem?.id && priceRaw
          ? Promise.resolve(existingVendor)
          : vSup.createVendor({
              name: vendorName,
              city,
              ...(contactName ? { contactName } : {}),
              ...(contactPhone ? { phone: contactPhone } : {}),
              ...(email ? { email } : {}),
              ...(gstin ? { gstin } : {}),
              ...(payTerms ? { paymentTerms: payTerms } : {}),
              leadTimeDays: leadDays,
              status: statusVal || 'Active',
              vendorTypeId: masters.vendorTypes?.[0]?.id,
              categoryIds: catRow ? [catRow.id] : [],
              stateId: masters.states?.[0]?.id,
            })
        saveFlow
          .then(async (savedVendor) => {
            if (savedVendor?.id && matchedItem?.id && priceRaw) {
              await vSup.addQuote(savedVendor.id, {
                itemId: matchedItem.id,
                unitId: matchedItem.unitId || masters.units?.[0]?.id,
                unitPrice: String(Number(priceRaw)),
                leadTimeDays: String(leadDays),
                ...(payTerms ? { paymentTerms: payTerms } : {}),
                ...(note ? { productNote: note, notes: note } : {}),
                ...(fileId ? { fileId, attachmentIds: [fileId], quotationFile: fileName || 'quotation.pdf' } : {}),
                ...(validUntilIso ? { validUntil: validUntilIso } : {}),
              })
            }
            for (const clearKey of ['vendors-2366', 'vendors-2368', 'vendors-2370', 'vendors-2372', 'vendors-2374', 'vendors-2390', 'vendors-2398', 'vendors-2400', 'vendors-2410', 'vendors-inline-quote-file-id', 'vendors-inline-quote-file-name']) {
              dispatch({ type: 'field', screen: 'vendors', key: clearKey, value: '' })
            }
            Toast(existingVendor ? `Quotation added for "${savedVendor.name}".` : `Vendor "${vendorName}" saved.`)
          })
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not save inline vendor.'))
        return
      }
      if (key === 'vendors-289' || /^add vendor$/i.test(text.trim())) {
        router.push('/vendor/new')
        return
      }
      if (key === 'vendors-278' || /items & quotes/i.test(text)) {
        router.push('/item')
        return
      }
      if (/open full comparison/i.test(text)) {
        router.push('/vendor/compare')
        return
      }
      if (/back to vendors/i.test(text)) {
        router.push('/vendor')
        return
      }
      if (key === 'vendors-273' || /download csv/i.test(text)) {
        vSup.exportVendors('csv')
          .then(() => Toast('Vendors CSV downloaded.'))
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not export vendors CSV.'))
        return
      }
      if (key === 'vendors-cat-new') {
        openAddCategoryDialog()
        return
      }
      if (key === 'vendors-subcat-new') {
        openAddSubcategoryDialog()
        return
      }
      if (key === 'vendors-item-new' || key === 'vendors-287' || /category \/ item/i.test(text)) {
        openAddItemDialog()
        return
      }
      if (/add vendor quote|add quote/i.test(text)) {
        openAddQuoteDialog(screen === 'vendor-page' ? String(vSup.detail?.id || router.query.vendorId || '') : '')
        return
      }
      if (/raise po/i.test(text)) {
        const pvId = screen === 'vendor-page' ? String(vSup.detail?.id || router.query.vendorId || '') : ''
        const pvQuotes = screen === 'vendor-page' && String(vSup.detail?.id || '') === pvId ? (vSup.detailQuotes || []) : []
        openRaisePoDialog(pvId, '', '', pvQuotes)
        return
      }
      if (/download comparative/i.test(text)) {
        const ids = [...new Set((vSup.allQuotes || []).map((q) => q.itemId).filter(Boolean))]
        if (!ids.length) {
          Toast('No quoted items available for comparison.')
          return
        }
        vSup.exportComparison(ids, 'xlsx')
          .then(() => Toast('Comparative statement Excel downloaded.'))
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not export comparison.'))
        return
      }
      if (key === 'vendors-268' || /import vendor list/i.test(text)) {
        Dialog({
          kind: 'vendor-import',
          onImported: (job) => {
            vSup.refresh()
            const count = Array.isArray(job?.results) ? job.results.filter((r) => !r.skipped).length : 0
            Toast(`Vendor import completed (${count} added).`)
          },
        })
        return
      }
      if (screen === 'items' && /sync from zoho/i.test(text)) {
        apiRequest('/settings/channels/zoho_books/test', { method: 'POST', body: { recipient: 'zoho_books_sync' } })
          .then((res) => {
            const out = res?.data ?? res ?? {}
            vSup.refresh()
            support.itemApprovals?.refresh?.()
            Toast(`Synced ${out.totalFetched ?? 0} Zoho Books items (${out.created ?? 0} created, ${out.updated ?? 0} updated).`)
          })
          .catch((err) => {
            Dialog({
              kind: 'notice',
              title: 'Zoho Books Sync',
              message: err?.payload?.error?.message || err?.message || 'Configure Zoho Books credentials in Settings → General → Zoho Books sync first.',
            })
          })
        return
      }
      if (screen === 'items' && key === 'items-372') {
        const nextMulti = !Boolean(state.forms.items?.['items-only-multi'])
        dispatch({ type: 'field', screen: 'items', key: 'items-only-multi', value: nextMulti })
        dispatch({ type: 'field', screen: 'items', key: 'items-page', value: 0 })
        Toast(nextMulti ? 'Showing items with 2+ vendor quotes.' : 'Showing all items.')
        return
      }
      if (screen === 'items' && key === 'items-374') {
        const currentActive = state.forms.items?.['items-only-active'] !== false
        dispatch({ type: 'field', screen: 'items', key: 'items-only-active', value: !currentActive })
        dispatch({ type: 'field', screen: 'items', key: 'items-page', value: 0 })
        Toast(!currentActive ? 'Showing active items only.' : 'Showing active and inactive items.')
        return
      }
      if (screen === 'items' && /^new item$/i.test(text.trim())) {
        openAddItemDialog()
        return
      }
      if (screen === 'items' && /category\s*\/\s*sub-?category/i.test(text)) {
        Dialog({
          kind: 'form',
          title: 'Add Item Category / Sub-category',
          submitLabel: 'Save',
          fields: [
            {
              name: 'Parent category (leave blank to create a top-level category)',
              key: 'categoryId',
              type: 'select',
              options: [{ value: '', label: '— Create new top-level category —' }, ...(masters.itemCategories || []).map((c) => ({ value: c.id, label: c.name }))],
            },
            { name: 'Category or sub-category name', key: 'name', type: 'text', required: true },
          ],
          onSave: async (input) => {
            if (input.categoryId) {
              await apiRequest('/masters/item-subcategories', { method: 'POST', body: { name: input.name, categoryId: input.categoryId, active: true } })
              Toast(`Sub-category "${input.name}" added.`)
            } else {
              await apiRequest('/masters/item-categories', { method: 'POST', body: { name: input.name, active: true } })
              Toast(`Category "${input.name}" added.`)
            }
            vSup.refresh()
          },
        })
        return
      }
      if (screen === 'items' && /^download$/i.test(text.trim())) {
        const catMap = new Map((masters.itemCategories || []).map((c) => [c.id, c.name]))
        const subMap = new Map((masters.itemSubcategories || []).map((s) => [s.id, s.name]))
        const unitMap = new Map((masters.units || []).map((u) => [u.id, u.name || u.code]))
        const header = ['Item Name', 'SKU', 'HSN', 'Category', 'Sub-category', 'Unit', 'Purchase Rate', 'Sales Rate']
        const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
        const lines = [
          header.map(esc).join(','),
          ...(vSup.items || []).map((it) =>
            [it.name, it.sku || '', it.hsn || '', catMap.get(it.categoryId) || '', subMap.get(it.subcategoryId) || '', unitMap.get(it.unitId) || '', it.purchaseRate ?? '', it.salesRate ?? ''].map(esc).join(','),
          ),
        ]
        const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'Grid_Items_Master.csv'
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(url), 4000)
        Toast(`Downloaded ${vSup.items?.length || 0} items.`)
        return
      }
      if (screen === 'vendor-form' && /^cancel$/i.test(text.trim())) {
        router.push(router.query.vendorId ? `/vendor/${encodeURIComponent(String(router.query.vendorId))}` : '/vendor')
        return
      }
      if (screen === 'vendor-form' && key === 'vendor-form-518') {
        const newName = String(value('vendor-form-517', '') || '').trim()
        if (newName.length < 2) {
          Toast('Enter the new item name (at least 2 characters).')
          return
        }
        const selectedCatLabel = String(value('vendor-form-361', '') || '')
        const catObj = (masters.itemCategories || []).find((c) => c.id === selectedCatLabel || c.name === selectedCatLabel || selectedCatLabel.startsWith(`${c.name} (`)) || masters.itemCategories?.[0]
        const selectedSubLabel = String(value('vendor-form-400', '') || '')
        const catSubs = (masters.itemSubcategories || []).filter((s) => !catObj || s.categoryId === catObj.id)
        const subObj = catSubs.find((s) => s.id === selectedSubLabel || s.name === selectedSubLabel || selectedSubLabel.startsWith(`${s.name} (`)) || catSubs[0]
        const unitObj = (masters.units || [])[0]
        const endpoint = user?.roleCode === 'Admin' ? '/items' : '/item-requests'
        apiRequest(endpoint, {
          method: 'POST',
          body: {
            name: newName,
            categoryId: catObj?.id,
            subcategoryId: subObj?.id,
            unitId: unitObj?.id,
            purchaseCost: '1',
            ...(endpoint === '/item-requests' ? { origin: 'vendor-form' } : {}),
          },
        })
          .then((res) => {
            const created = res?.data ?? res
            const curPicks = Array.isArray(state.forms['vendor-form']?.['vendor-form-selected-items']) ? state.forms['vendor-form']['vendor-form-selected-items'] : []
            if (created?.id) {
              dispatch({
                type: 'field',
                screen: 'vendor-form',
                key: 'vendor-form-selected-items',
                value: [...curPicks, { id: created.itemId || created.id, name: newName, cat: catObj?.name || '', sub: subObj?.name || '' }],
              })
            }
            field('vendor-form', 'vendor-form-517', '')
            vSup.refresh()
            Toast(endpoint === '/items' ? `Item "${newName}" created and selected.` : `Item request for "${newName}" submitted for Admin approval.`)
          })
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not create item.'))
        return
      }
      if (screen === 'vendor-form' && /save vendor/i.test(text)) {
        const readF = (k, def = '') => String(value(k, def) ?? '').trim()
        const name = readF('vendor-form-192', '')
        if (!name) {
          Toast('Enter a vendor name before saving.')
          return
        }
        const gstin = readF('vendor-form-261', '').toUpperCase()
        if (gstin && !/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstin)) {
          Toast('Invalid GSTIN format (expected 15 characters like 36AAAAA0000A1Z5).')
          return
        }
        const catLabel = readF('vendor-form-199', '')
        const typeLabel = readF('vendor-form-245', '')
        const stateLabel = readF('vendor-form-305', '')
        const catRow = (masters.vendorCategories || []).find((c) => c.id === catLabel || String(c.name || '').toLowerCase() === catLabel.toLowerCase()) || masters.vendorCategories?.[0]
        const typeRow = (masters.vendorTypes || []).find((t) => t.id === typeLabel || String(t.name || '').toLowerCase() === typeLabel.toLowerCase()) || masters.vendorTypes?.[0]
        const stateRow = (masters.states || []).find((s) => s.id === stateLabel || String(s.name || '').toLowerCase() === stateLabel.toLowerCase()) || masters.states?.[0]
        const leadRaw = readF('vendor-form-588', '')
        const leadDaysMatch = leadRaw.match(/\d+/)
        const leadTimeDays = leadDaysMatch ? (leadRaw.toLowerCase().includes('week') || leadRaw.toLowerCase().includes('wk') ? Number(leadDaysMatch[0]) * 7 : Number(leadDaysMatch[0])) : undefined
        const creditRaw = readF('vendor-form-563', '')
        const creditNum = creditRaw && Number.isFinite(Number(creditRaw)) ? Number(creditRaw) : undefined
        const brands = readF('vendor-form-286', '').split(/[,·;]/).map((s) => s.trim()).filter(Boolean)
        const deliveryAreas = readF('vendor-form-291', '').split(/[,·;]/).map((s) => s.trim()).filter(Boolean)
        const statusVal = readF('vendor-form-608', 'Active') || 'Active'
        const bankRaw = readF('vendor-form-623', '')
        let bankDetails
        if (user?.roleCode === 'Admin' && bankRaw) {
          const parts = bankRaw.split(/[·,|/]/).map((s) => s.trim()).filter(Boolean)
          bankDetails = { bankName: parts[0] || bankRaw, accountNumber: parts[1] || '', ifsc: parts[2] || '' }
        }
        const pickedEntries = Array.isArray(state.forms['vendor-form']?.['vendor-form-selected-items']) ? state.forms['vendor-form']['vendor-form-selected-items'] : []
        const selectedItemIds = [...new Set(pickedEntries.filter((p) => !p.isSubcategory && p.id).map((p) => p.id))]
        const selectedSubcategoryIds = [...new Set(pickedEntries.filter((p) => p.isSubcategory && p.id).map((p) => p.id))]
        const payload = {
          name,
          vendorTypeId: typeRow?.id,
          categoryIds: catRow ? [catRow.id] : [],
          ...(stateRow?.id ? { stateId: stateRow.id } : {}),
          ...(gstin ? { gstin } : {}),
          ...(readF('vendor-form-266') ? { pan: readF('vendor-form-266').toUpperCase() } : {}),
          ...(readF('vendor-form-271') ? { udyam: readF('vendor-form-271') } : {}),
          ...(readF('vendor-form-276') ? { approvalNotes: readF('vendor-form-276') } : {}),
          ...(readF('vendor-form-281') ? { establishedYear: readF('vendor-form-281') } : {}),
          ...(brands.length ? { brands } : {}),
          ...(deliveryAreas.length ? { deliveryAreas } : {}),
          ...(readF('vendor-form-296') ? { address: readF('vendor-form-296') } : {}),
          ...(readF('vendor-form-301') ? { city: readF('vendor-form-301') } : {}),
          ...(readF('vendor-form-317') ? { contactName: readF('vendor-form-317') } : {}),
          ...(readF('vendor-form-321') ? { designation: readF('vendor-form-321') } : {}),
          ...(readF('vendor-form-325') ? { phone: readF('vendor-form-325') } : {}),
          ...(readF('vendor-form-330') ? { email: readF('vendor-form-330') } : {}),
          ...(readF('vendor-form-334') ? { alternatePhone: readF('vendor-form-334') } : {}),
          ...(readF('vendor-form-338') ? { website: readF('vendor-form-338') } : {}),
          ...(creditNum != null ? { creditLimit: creditNum } : {}),
          ...(readF('vendor-form-568') ? { priceValidity: readF('vendor-form-568') } : {}),
          ...(readF('vendor-form-573') ? { freightTerms: readF('vendor-form-573') } : {}),
          ...(readF('vendor-form-578') ? { warrantyTerms: readF('vendor-form-578') } : {}),
          ...(readF('vendor-form-583') ? { returnTerms: readF('vendor-form-583') } : {}),
          ...(leadTimeDays != null ? { leadTimeDays } : {}),
          ...(readF('vendor-form-593') ? { paymentTerms: readF('vendor-form-593') } : {}),
          status: statusVal,
          ...(bankDetails ? { bankDetails } : {}),
          ...(readF('vendor-form-635') ? { notes: readF('vendor-form-635') } : {}),
          ...(selectedItemIds.length ? { selectedItemIds } : {}),
          ...(selectedSubcategoryIds.length ? { selectedSubcategoryIds } : {}),
        }
        const editId = String(router.query.vendorId || (router.asPath || '').match(/\/vendor\/([^/?#]+)\/edit/i)?.[1] || '')
        if (editId && String(vSup.detail?.id || '') !== editId) {
          Toast('Still loading this vendor — please wait a moment and try again.')
          return
        }
        const saveOp = editId
          ? vSup.updateVendor(editId, { ...payload, version: Number(vSup.detail.version) || 1 })
          : vSup.createVendor(payload)
        saveOp
          .then(async (saved) => {
            const priceVal = Number(readF('vendor-form-552', ''))
            const productNote = readF('vendor-form-558', '')
            const quoteFileId = String(state.forms['vendor-form']?.['vendor-form-quote-file-id'] || '')
            const quoteFileName = String(state.forms['vendor-form']?.['vendor-form-quote-file-name'] || '')
            const targetVendorId = saved?.id || editId
            if (targetVendorId && Number.isFinite(priceVal) && priceVal > 0) {
              const targetItemIds = selectedItemIds.length ? selectedItemIds : (vSup.items?.[0]?.id ? [vSup.items[0].id] : [])
              for (const itemId of targetItemIds) {
                const it = (vSup.items || []).find((x) => x.id === itemId)
                await vSup.addQuote(targetVendorId, {
                  itemId,
                  unitId: it?.unitId || masters.units?.[0]?.id,
                  unitPrice: String(priceVal),
                  ...(leadTimeDays != null ? { leadTimeDays: String(leadTimeDays) } : {}),
                  ...(readF('vendor-form-593') ? { paymentTerms: readF('vendor-form-593') } : {}),
                  ...(productNote ? { productNote, notes: productNote } : {}),
                  ...(quoteFileId ? { fileId: quoteFileId, attachmentIds: [quoteFileId], quotationFile: quoteFileName || 'quotation.pdf' } : {}),
                })
              }
            }
            Toast(editId ? `Vendor "${name}" updated.` : `Vendor "${name}" saved.`)
            router.push(targetVendorId ? `/vendor/${encodeURIComponent(targetVendorId)}` : '/vendor')
          })
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not save vendor.'))
        return
      }
      if (screen === 'vendor-page' && key === 'vendor-page-184') {
        event?.preventDefault?.()
        const phone = String(vSup.detail?.phone || '').replace(/[^\d+]/g, '')
        if (!phone) { Toast('No phone number saved for this vendor.'); return }
        if (typeof window !== 'undefined') window.location.href = `tel:${phone}`
        return
      }
      if (screen === 'vendor-page' && key === 'vendor-page-188') {
        event?.preventDefault?.()
        const digits = String(vSup.detail?.phone || '').replace(/\D/g, '')
        if (!digits) { Toast('No WhatsApp number saved for this vendor.'); return }
        const intl = digits.length === 10 ? `91${digits}` : digits
        const msg = `Hello ${vSup.detail?.contactName || vSup.detail?.name || ''}, this is ${user?.fullName || 'Clear Energy'} from Clear Energy (Grid) regarding your quotation.`
        if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('grid:whatsapp-send', { detail: { recipientName: vSup.detail?.contactName || vSup.detail?.name || '', recipientPhone: intl, sourceModule: 'vendors', relatedEntityId: vSup.detail?.id || null, relatedEntityType: 'vendor', defaultText: msg } }))
        return
      }
      if (screen === 'vendor-page' && key === 'vendor-page-192') {
        event?.preventDefault?.()
        const email = String(vSup.detail?.email || '').trim()
        if (!email) { Toast('No email saved for this vendor.'); return }
        if (typeof window !== 'undefined') window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Clear Energy · Enquiry (${vSup.detail?.name || 'Vendor'})`)}`
        return
      }
      if (screen === 'vendor-page' && key === 'vendor-page-772') {
        const v = vSup.detail
        if (!v?.id) return
        const noteText = String(value('vendor-page-768', '') || '').trim()
        vSup.updateVendor(v.id, { notes: noteText, version: Number(v.version) || 1 })
          .then(() => Toast('Vendor note saved.'))
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not save note.'))
        return
      }
      if (screen === 'vendor-page' && (key === 'vendor-page-207' || /upload document/i.test(text))) {
        openUploadVendorDocDialog(String(router.query.vendorId || vSup.detail?.id || ''))
        return
      }
      if (screen === 'vendor-page' && (key === 'vendor-page-217' || /put on hold|resume vendor|blacklist|status/i.test(text))) {
        const targetVendor = vSup.detail || { id: String(router.query.vendorId || ''), name: 'vendor', status: 'Active', version: 1 }
        openHoldVendorDialog(targetVendor)
        return
      }
      if (screen === 'vendor-page' && /^edit$/i.test(text.trim()) && router.query.vendorId) {
        router.push(`/vendor/${encodeURIComponent(String(router.query.vendorId))}/edit`)
        return
      }
      if (screen === 'vendors' && text) {
        const matchedVendor = (vSup.vendors || []).find((v) => v.name && text.trim() === v.name.trim())
        if (matchedVendor) {
          router.push(`/vendor/${encodeURIComponent(matchedVendor.id)}`)
          return
        }
      }
    }
    if (screen === 'proposal' && support.proposalActions) {
      const pa = support.proposalActions
      if (id === 'logoRemove' || key === 'proposal-149') {
        pa.removeLogo()
        Toast('Customer logo removed.')
        return
      }
      if (id === 'clearForm' || key === 'proposal-89') {
        pa.startBlank()
        Toast('Proposal form cleared.')
        return
      }
      if (id === 'szUse' || key === 'proposal-592') {
        const applied = pa.applySizing()
        Toast(applied ? 'Applied calculated sizing numbers.' : 'Enter consumption first to calculate sizing.')
        return
      }
      if (id === 'boqAdd' || key === 'proposal-920') {
        pa.addBoqLine?.()
        Toast('Added BOQ line.')
        return
      }
      if (id === 'boqReset' || key === 'proposal-924') {
        pa.resetBoqStandard?.()
        Toast('Equipment list reset to the standard list for this plant.')
        return
      }
      if (id === 'boqPick' || key === 'proposal-922') {
        pa.openPicker?.()
        return
      }
      if (key === 'proposal-61' || d.tab === 'new') {
        pa.setActiveTab?.('new')
        return
      }
      if (key === 'proposal-64' || d.tab === 'saved') {
        pa.setActiveTab?.('saved')
        return
      }
      if (key === 'proposal-69' || d.tab === 'prices') {
        pa.setActiveTab?.('prices')
        return
      }
      if (id === 'eqAdd' || key === 'proposal-401') {
        pa.addEquipmentRow?.()
        Toast('Equipment row added.')
        return
      }
      if (id === 'saveProposal' || key === 'proposal-966') {
        pa.saveProposal()
          .then(() => Toast('Proposal saved.'))
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not save proposal.'))
        return
      }
      if (['genPdf', 'genDocx', 'genXlsx', 'genZip'].includes(id) || ['proposal-1079', 'proposal-1076', 'proposal-1082', 'proposal-1073'].includes(key)) {
        const format = (id === 'genDocx' || key === 'proposal-1076') ? 'docx'
          : (id === 'genXlsx' || key === 'proposal-1082') ? 'xlsx'
          : (id === 'genZip' || key === 'proposal-1073') ? 'zip'
          : 'pdf'
        pa.downloadProposalDoc(format)
          .then((job) => {
            if (job?.resultFileId || job?.fileId) Toast(`Generated ${format.toUpperCase()} document.`)
            else Toast(`Document job queued (${format.toUpperCase()}).`)
          })
          .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || `Could not generate ${format.toUpperCase()} document.`))
        return
      }
    }
    if (screen.startsWith('field-activity') && (d.act === 'pdf' || d.pfdl === 'pdf' || /download pdf/i.test(text))) {
      if (typeof window !== 'undefined' && typeof window.print === 'function') {
        window.print()
      } else {
        download({ text, id, key, format: 'pdf' })
      }
      return
    }
    if (screen.startsWith('field-activity') && (d.act === 'csv' || d.pfdl === 'xls' || /^(download|export)/i.test(text))) {
      download({ text, id, key, format: d.pfdl === 'xls' ? 'xlsx' : undefined })
      return
    }
    if (id === 'genZip' || (/\.zip|word|pdf|excel/i.test(text) && !/csv/i.test(text))) {
      Dialog({
        kind: 'unported',
        title: 'Document export',
        message: 'This advanced document export has not been migrated yet. No file has been generated.',
      })
      return
    }
    if (/^(download|export)/i.test(text) || d.act === 'csv') {
      download({ text, id, key })
      return
    }
    if (/print/i.test(text)) {
      Dialog({ kind: 'print', title: 'Print this view' })
      return
    }
    if (
      /save|create task|send for approval|send now|publish/i.test(text) ||
      ['ntsave', 'nesave', 'nlsend', 'adsend', 'addraft'].includes(id)
    ) {
      save(text.replace(/\s+/g, ' ').trim() || 'Record')
      return
    }
    if (/complete|mark.*done/i.test(text) || d.v6 === 'done') {
      const task = support.task?.detail || support.task?.tasks?.find((row) => row.id === router.query.taskId || row.code === router.query.taskId)
      if (module === 'tasks' && task?.id) {
        support.task.complete(task.id).then(() => Toast('Task marked complete')).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not complete the task.'))
        return
      }
      Toast('Task marked complete')
      dispatch({
        type: 'record',
        module: 'tasks',
        record: { id: router.query.taskId || key, name: text, status: 'Done', values: { Status: 'Done' } },
      })
      return
    }
    if (/delete|remove|reject|cancel request/i.test(text) || d.del || d.rm || d.rmeq) {
      const confirmTitle =
        d.offdel !== undefined || /office/i.test(text)
          ? 'Remove office?'
          : text.length > 60
            ? 'Confirm action'
            : text || 'Remove record'
      openGeneric(confirmTitle, 'confirm', {
        ...(d.offdel !== undefined || /office/i.test(text) ? { message: text } : {}),
        onConfirm: () => {
          dispatch({ type: 'remove', key: e.record || key })
          Toast('Record removed')
        },
      })
      return
    }
    if (/restore/i.test(text)) {
      dispatch({ type: 'recover', key: e.record || key })
      Toast('Record restored')
      return
    }
    if (/edit/i.test(text)) {
      if (module === 'leads') {
        navigate('/lead/' + (router.query.leadId || 'example') + '/edit')
        return
      }
      if (module === 'vendors') {
        navigate('/vendor/' + (router.query.vendorId || 'example') + '/edit')
        return
      }
      openGeneric('Edit ' + (d.ted || module))
      return
    }
    if (e.tag === 'a' && e.href) {
      if (/^(tel:|mailto:)/i.test(e.href) || /^https?:\/\/(wa\.me|api\.whatsapp\.com)/i.test(e.href)) {
        if (typeof window !== 'undefined') {
          if (/^https?:/i.test(e.href)) window.open(e.href, '_blank', 'noopener,noreferrer')
          else window.location.href = e.href
        }
        return
      }
      if (/^https?:/.test(e.href)) {
        Dialog({ kind: 'external', title: 'Open link', url: e.href })
        return
      }
      const target = e.href.replace(/^#/, '')
      if (target) {
        navigate(target)
        return
      }
    }
    if (/add note|log contact|send$|reply/i.test(text) || d.act === 'send') {
      openGeneric(/contact/i.test(text) ? 'Log contact' : 'Add comment', 'note')
      return
    }
    if (d.v101new) {
      openGeneric(
        { issue: 'Request material', grn: 'Receive goods', xfer: 'Transfer stock', adj: 'Adjust stock' }[
          d.v101new
        ] || 'Inventory movement',
        'inventory',
      )
      return
    }
    if (/new custom role/i.test(text)) {
      support.newRole?.()
      return
    }
    if (!inSidebar && /new|add|attach|invite|remind|check.in|check.out|approve|assign|schedule/i.test(text)) {
      openGeneric(text.replace(/^[+＋]\s*/, ''))
      return
    }
    if (d.pptab && ['att', 'org', 'leave', 'cal'].includes(d.pptab)) {
      goPeopleView('people-' + d.pptab)
      return
    }
    if (d.pptab === 'dir') {
      goPeopleView(peopleFilters.view || 'people')
      return
    }
    if (d.pptab || d.ppgo || d.pft) {
      Active((v) => ({ ...v, [module + 'Tab']: d.pptab || d.ppgo || d.pft }))
      Toast(text + ' selected')
      return
    }
    if (d.sw) {
      Active((v) => ({ ...v, [key]: !v[key] }))
      return
    }
    if (d.open || d.id || d.kpi || d.filter) {
      Active((v) => ({ ...v, [key]: !v[key] }))
      if (d.filter) Filters((v) => ({ ...v, scope: d.filter }))
      else if (d.id) openGeneric(text.slice(0, 90) || 'Details', 'details', { entry: e })
      return
    }
    if (e.tag === 'button' && !text) {
      openGeneric('Record actions', 'menu', { entry: e })
      return
    }
    Active((v) => ({ ...v, [key]: !v[key] }))
  }
  function visible(key) {
    if (state.deleted[key]) return false
    if (screen === 'priority' && support.priority?.matchesRow) {
      return support.priority.matchesRow(key)
    }
    const e = entries[key]
    if (!e || !e.text) return true
    if (filters.search && !e.text.toLowerCase().includes(filters.search.toLowerCase())) return false
    if (filters.role !== 'All' && module === 'people' && !e.text.includes(filters.role)) return false
    if (filters.priority && !e.text.includes(filters.priority) && module === 'tasks') return false
    if (
      Object.values(filters.facets).some(
        (value) => value && !e.text.toLowerCase().includes(value.toLowerCase()),
      )
    )
      return false
    return true
  }
  function rows(key, fragment) {
    if (screen === 'vendor-form' && ['vendor-form-361', 'vendor-form-400', 'vendor-form-432', 'vendor-form-521'].includes(key) && support.vendor) {
      const vSup = support.vendor
      const cats = vSup.masters?.itemCategories || []
      const subs = vSup.masters?.itemSubcategories || []
      const allItems = (vSup.items || []).filter((it) => it.active !== false && it.status !== 'merged')
      const countByCat = allItems.reduce((acc, it) => { if (it.categoryId) acc[it.categoryId] = (acc[it.categoryId] || 0) + 1; return acc }, {})
      const countBySub = allItems.reduce((acc, it) => { if (it.subcategoryId) acc[it.subcategoryId] = (acc[it.subcategoryId] || 0) + 1; return acc }, {})
      const catById = new Map(cats.map((c) => [c.id, c]))
      const subById = new Map(subs.map((s) => [s.id, s]))
      const selectedCatRaw = String(value('vendor-form-361', '') || '')
      const activeCat = cats.find((c) => c.id === selectedCatRaw || c.name === selectedCatRaw || selectedCatRaw.startsWith(`${c.name} (`)) || cats[0]
      const catSubs = subs.filter((s) => !activeCat || s.categoryId === activeCat.id)
      const selectedSubRaw = String(value('vendor-form-400', '') || '')
      const activeSub = catSubs.find((s) => s.id === selectedSubRaw || s.name === selectedSubRaw || selectedSubRaw.startsWith(`${s.name} (`)) || catSubs[0]
      const searchQ = String(value('vendor-form-423', '') || '').trim().toLowerCase()
      const storedPicks = Array.isArray(state.forms['vendor-form']?.['vendor-form-selected-items'])
        ? state.forms['vendor-form']['vendor-form-selected-items']
        : (router.query.vendorId && vSup.detail?.id
            ? [
                ...(vSup.detail.selectedItemIds || []).map((id) => {
                  const it = allItems.find((x) => x.id === id)
                  return it ? { id: it.id, name: it.name, cat: catById.get(it.categoryId)?.name || '', sub: subById.get(it.subcategoryId)?.name || '' } : null
                }).filter(Boolean),
                ...(vSup.detail.selectedSubcategoryIds || []).map((id) => {
                  const s = subById.get(id)
                  return s ? { id: s.id, isSubcategory: true, name: `All items in ${s.name}`, cat: catById.get(s.categoryId)?.name || '', sub: s.name } : null
                }).filter(Boolean),
              ]
            : [])
      const setPicks = (next) => dispatch({ type: 'field', screen: 'vendor-form', key: 'vendor-form-selected-items', value: next })
      if (key === 'vendor-form-361') {
        if (!cats.length) return fragment
        return cats.map((c) => <option key={c.id} value={c.id}>{c.name} ({countByCat[c.id] || 0})</option>)
      }
      if (key === 'vendor-form-400') {
        if (!catSubs.length) return <option value="">No sub-categories</option>
        return catSubs.map((s) => <option key={s.id} value={s.id}>{s.name} ({countBySub[s.id] || 0})</option>)
      }
      if (key === 'vendor-form-432') {
        const list = searchQ
          ? allItems.filter((it) => `${it.name} ${it.sku || ''} ${catById.get(it.categoryId)?.name || ''} ${subById.get(it.subcategoryId)?.name || ''}`.toLowerCase().includes(searchQ)).slice(0, 80)
          : allItems.filter((it) => (!activeCat || it.categoryId === activeCat.id) && (!activeSub || it.subcategoryId === activeSub.id))
        const subPicked = activeSub && storedPicks.some((p) => p.isSubcategory && p.id === activeSub.id)
        const toggleSubAll = () => {
          if (!activeSub) return
          if (subPicked) setPicks(storedPicks.filter((p) => !(p.isSubcategory && p.id === activeSub.id)))
          else setPicks([...storedPicks, { id: activeSub.id, isSubcategory: true, name: `All ${list.length} items in ${activeSub.name}`, cat: activeCat?.name || '', sub: activeSub.name }])
        }
        const toggleItem = (it) => {
          const exists = storedPicks.some((p) => !p.isSubcategory && p.id === it.id)
          if (exists) setPicks(storedPicks.filter((p) => !(!p.isSubcategory && p.id === it.id)))
          else setPicks([...storedPicks, { id: it.id, name: it.name, cat: catById.get(it.categoryId)?.name || '', sub: subById.get(it.subcategoryId)?.name || '' }])
        }
        return (
          <>
            {!searchQ && activeSub ? (
              <li className={subPicked ? 'all it on' : 'all it'} onClick={toggleSubAll}>
                <i>{subPicked ? '✓' : ''}</i>
                <span>All {list.length} items in this sub-category</span>
              </li>
            ) : null}
            {list.length ? list.map((it) => {
              const on = storedPicks.some((p) => !p.isSubcategory && p.id === it.id)
              return (
                <li key={it.id} className={on ? 'it on' : 'it'} onClick={() => toggleItem(it)}>
                  <i>{on ? '✓' : ''}</i>
                  <span>{it.name}{searchQ ? <small className="muted"> · {catById.get(it.categoryId)?.name || ''} › {subById.get(it.subcategoryId)?.name || ''}</small> : null}</span>
                </li>
              )
            }) : <li className="muted" style={{ padding: '8px' }}>No items match this selection.</li>}
          </>
        )
      }
      if (key === 'vendor-form-521') {
        if (!storedPicks.length) return <span className="muted" style={{ fontSize: '12px' }}>No items picked yet — tick items above to add chips.</span>
        return storedPicks.map((p) => (
          <span
            key={`${p.isSubcategory ? 'sub' : 'it'}-${p.id}`}
            className="chip on"
            onClick={() => setPicks(storedPicks.filter((x) => !(x.id === p.id && Boolean(x.isSubcategory) === Boolean(p.isSubcategory))))}
          >
            ✓ {p.name} <small>{[p.cat, p.sub].filter(Boolean).join(' › ')}</small>{' '}
            <span className="x" title="Remove">✕</span>
          </span>
        ))
      }
    }
    if (screen === 'vendor-page' && key === 'vendor-page-378' && support.vendor) {
      const v = support.vendor.detail || {}
      const contacts = Array.isArray(v.contacts) && v.contacts.length
        ? v.contacts
        : (v.contactName || v.phone || v.email ? [{ id: 'primary', name: v.contactName || v.name, role: v.designation || 'Primary contact', phone: v.phone || '', email: v.email || '—', purpose: 'Quotations & POs' }] : [])
      if (support.vendor.loading && !v.id) {
        return <tr><td colSpan={6} className="muted" style={{ padding: '14px', textAlign: 'center' }}>Loading contacts…</td></tr>
      }
      if (!contacts.length) {
        return <tr><td colSpan={6} className="muted" style={{ padding: '14px', textAlign: 'center' }}>No contacts recorded for this vendor.</td></tr>
      }
      return contacts.map((c, idx) => {
        const digits = String(c.phone || '').replace(/[^\d+]/g, '')
        const waDigits = digits.replace(/^\+/, '')
        return (
          <tr key={c.id || idx}>
            <td><b>{c.name || '—'}</b></td>
            <td>{c.role || c.designation || '—'}</td>
            <td className="mono">{c.phone || '—'}</td>
            <td>{c.email || '—'}</td>
            <td>{c.purpose || c.notes || '—'}</td>
            <td>
              {digits ? (
                <>
                  <a className="ico" href={`tel:${digits}`} title={`Call ${c.phone}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z" /></svg>
                  </a>
                  <a className="ico wa" href={`https://wa.me/${waDigits.length === 10 ? `91${waDigits}` : waDigits}`} target="_blank" rel="noopener noreferrer" title={`WhatsApp ${c.phone}`}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" /></svg>
                  </a>
                </>
              ) : null}
            </td>
          </tr>
        )
      })
    }
    if (screen === 'vendor-page' && key === 'vendor-page-519' && support.vendor) {
      const quotes = Array.isArray(support.vendor.detailQuotes) ? support.vendor.detailQuotes : []
      const itemById = new Map((support.vendor.items || []).map((it) => [it.id, it]))
      if (support.vendor.loading && !support.vendor.detail?.id) {
        return <tr><td colSpan={5} className="muted" style={{ padding: '14px', textAlign: 'center' }}>Loading quoted items…</td></tr>
      }
      if (!quotes.length) {
        return <tr><td colSpan={5} className="muted" style={{ padding: '14px', textAlign: 'center' }}>No quotations recorded for this vendor yet.</td></tr>
      }
      return quotes.map((q, idx) => {
        const item = itemById.get(q.itemId)
        const fileId = q.fileId || q.attachmentIds?.[0]
        return (
          <tr key={q.id || idx} style={q.superseded ? { opacity: 0.55 } : undefined}>
            <td>
              <b>{q.itemName || item?.name || 'Quoted item'}</b>
              {q.productNote ? <span className="sub">{q.productNote}</span> : null}
            </td>
            <td className="r mono">{q.unitPrice != null ? `₹${Number(q.unitPrice).toLocaleString('en-IN', { maximumFractionDigits: 2 })}` : '—'}</td>
            <td className="mono">{q.validUntil ? String(q.validUntil).slice(0, 10) : '—'}</td>
            <td>
              <span className={q.superseded ? 'pill' : q.isL1 ? 'pill active' : 'pill'}>
                {q.superseded ? 'Superseded' : q.isL1 ? 'L1' : (q.referenceNumber || 'Quoted')}
              </span>
              {fileId ? <> <a href={apiUrl(`/files/${encodeURIComponent(fileId)}/download`)} target="_blank" rel="noopener noreferrer" style={{ fontSize: '11px' }}>PDF</a></> : null}
            </td>
            <td className="mono">{q.updatedAt ? String(q.updatedAt).slice(0, 10) : '—'}</td>
          </tr>
        )
      })
    }
    if (screen === 'vendor-page' && key === 'vendor-page-598' && support.vendor) {
      const docTypes = support.vendor.masters?.documentTypes || []
      const docs = Array.isArray(support.vendor.detailDocuments) ? support.vendor.detailDocuments : []
      const todayIso = new Date().toISOString().slice(0, 10)
      if (!docTypes.length && !docs.length) {
        return <div className="muted">No documents uploaded yet.</div>
      }
      const rowsToShow = docTypes.length
        ? docTypes.map((dt) => {
            const match = docs.find((d) => d.documentTypeId === dt.id)
            const exp = match?.expiresOn ? String(match.expiresOn).slice(0, 10) : ''
            const expired = Boolean(exp && exp < todayIso)
            const expiringSoon = Boolean(exp && !expired && Date.parse(exp) - Date.now() <= 30 * 86400000)
            const meta = !match
              ? (dt.mandatory ? '· missing (mandatory)' : '· not provided')
              : expired
                ? `· EXPIRED ${exp} ⚠ (blocks new POs)`
                : expiringSoon
                  ? `· expires ${exp} ⚠`
                  : exp
                    ? `· valid till ${exp}`
                    : match.issuedOn
                      ? `· verified ${String(match.issuedOn).slice(0, 10)}`
                      : '· uploaded'
            return { id: dt.id, on: Boolean(match) && !expired, label: dt.name, meta, fileId: match?.fileId || '' }
          })
        : docs.map((d) => ({ id: d.id, on: true, label: d.documentTypeName || d.name || 'Document', meta: d.expiresOn ? `· expires ${String(d.expiresOn).slice(0, 10)}` : '· uploaded', fileId: d.fileId || '' }))
      return rowsToShow.map((row) => (
        <div key={row.id}>
          <span className={row.on ? 'cb on' : 'cb'}>{row.on ? '✓' : ' '}</span>
          {row.label}{' '}
          <span className="muted" style={{ fontSize: '11px' }}>{row.meta}</span>
          {row.fileId ? <> <a href={apiUrl(`/files/${encodeURIComponent(row.fileId)}/download`)} target="_blank" rel="noopener noreferrer" style={{ fontSize: '11px' }}>Download</a></> : null}
        </div>
      ))
    }
    if (screen === 'vendor-page' && key === 'vendor-page-725' && support.vendor) {
      const v = support.vendor.detail || {}
      const pos = (support.vendor.purchaseOrders || []).filter((po) => po.vendorId === v.id)
      const ratings = support.vendor.detailPerformance?.ratings || []
      if (!pos.length) {
        return <div className="muted" style={{ fontSize: '12px' }}>No purchase orders recorded for this vendor yet.</div>
      }
      const openRatePo = (po) => {
        Dialog({
          kind: 'form',
          title: `Rate PO close-out · ${po.code || po.id}`,
          submitLabel: 'Save rating',
          fields: [
            { name: 'Rating (1–5)', key: 'rating', type: 'number', value: '5', required: true },
            { name: 'Delivered on time?', key: 'onTime', type: 'select', value: 'yes', options: [{ value: 'yes', label: 'Yes — on time' }, { value: 'no', label: 'No — delayed' }] },
            { name: 'Quality rejection?', key: 'qualityRejected', type: 'select', value: 'no', options: [{ value: 'no', label: 'No rejections' }, { value: 'yes', label: 'Yes — quality issue' }] },
            { name: 'Quote response time (days)', key: 'responseDays', type: 'number', value: '1' },
            { name: 'Dispute / claim?', key: 'dispute', type: 'select', value: 'no', options: [{ value: 'no', label: 'No dispute' }, { value: 'yes', label: 'Yes — dispute raised' }] },
            { name: 'Close-out notes', key: 'notes', type: 'text' },
          ],
          onSave: async (input) => {
            await support.vendor.ratePurchaseOrder(po.id, {
              rating: Number(input.rating),
              onTime: input.onTime !== 'no',
              qualityRejected: input.qualityRejected === 'yes',
              responseDays: Number(input.responseDays || 0),
              dispute: input.dispute === 'yes',
              ...(input.notes ? { notes: input.notes } : {}),
            })
            Toast(`Saved ${input.rating}★ close-out rating for ${po.code || 'PO'}.`)
          },
        })
      }
      return pos.map((po) => {
        const poRating = ratings.find((r) => r.parentId === po.id)
        const total = Number(po.grandTotal ?? po.totalAmount ?? po.subTotal ?? 0)
        const isClosed = ['received', 'closed', 'completed'].includes(String(po.status || '').toLowerCase())
        return (
          <div className="tl" key={po.id}>
            <div className={isClosed ? 'dot done' : 'dot task'}></div>
            <div>
              <div className="t">
                <b>{po.code || po.id}</b> · {(po.lines || []).length} line{(po.lines || []).length === 1 ? '' : 's'} · ₹{Math.round(total).toLocaleString('en-IN')}{' '}
                <span className={isClosed ? 'pill active' : 'pill hold'}>{po.status || 'draft'}</span>
              </div>
              <div className="m">
                {po.expectedDeliveryDate ? `due ${String(po.expectedDeliveryDate).slice(0, 10)}` : (po.poDate || '')}
                {poRating ? ` · rated ${poRating.rating}★` : (
                  <>
                    {' · '}
                    <a href="#rate-po" onClick={(e) => { e.preventDefault(); openRatePo(po) }}>Rate PO</a>
                  </>
                )}
              </div>
            </div>
          </div>
        )
      })
    }
    if (screen === 'vendors' && key === 'vendors-342' && support.vendor) {
      const vSup = support.vendor
      const children = Children.toArray(fragment?.props?.children)
      const addRow = children.find((c) => c?.props?.['data-native-key'] === 'vendors-344') || null
      if (vSup.loading && !vSup.vendors.length && !vSup.allQuotes.length) {
        return <>{addRow}<tr><td colSpan={16} className="muted" style={{ padding: '18px', textAlign: 'center' }}>Loading vendors &amp; quotations…</td></tr></>
      }
      const qSearch = String(value('vendors-214', '') || '').trim().toLowerCase()
      const qCat = String(value('vendors-216', 'All categories (BOQ heads)') || '')
      const qStatus = String(value('vendors-250', 'All statuses') || '')
      const onlyMulti = Boolean(state.forms.vendors?.['vendors-multi-only'])
      const onlyPo = Boolean(state.forms.vendors?.['vendors-po-only'])
      const vendorById = new Map((vSup.vendors || []).map((v) => [v.id, v]))
      const itemById = new Map((vSup.items || []).map((it) => [it.id, it]))
      const vCatById = new Map((vSup.masters?.vendorCategories || []).map((c) => [c.id, c.name || c.code]))
      const iCatById = new Map((vSup.masters?.itemCategories || []).map((c) => [c.id, c.name || c.code]))
      const unitById = new Map((vSup.masters?.units || []).map((u) => [u.id, u.code || u.name]))
      const resolveCat = (q, itemObj, v) =>
        q?.categoryName ||
        iCatById.get(itemObj?.categoryId) ||
        v?.categoryName ||
        (Array.isArray(v?.categoryIds) ? vCatById.get(v.categoryIds[0]) || iCatById.get(v.categoryIds[0]) : '') ||
        'General'
      const todayIso = new Date().toISOString().slice(0, 10)
      const activeQuotes = (vSup.activeQuotes || (vSup.allQuotes || []).filter((q) => !q.superseded))
      const quotedVendorIds = new Set()
      const quoteRows = activeQuotes.map((q) => {
        const v = vendorById.get(q.vendorId) || q.vendor || {}
        if (v.id) quotedVendorIds.add(v.id)
        const itemObj = itemById.get(q.itemId) || q.item || {}
        const status = q.status || v.status || (v.active === false ? 'Blacklisted' : 'Active')
        const validUntil = q.validUntil ? String(q.validUntil).slice(0, 10) : ''
        const expired = Boolean(validUntil && validUntil < todayIso)
        const blacklisted = String(status).toLowerCase() === 'blacklisted'
        const priceNum = Number(q.unitPrice ?? q.price ?? 0)
        return {
          id: q.id,
          vendorId: v.id || q.vendorId,
          itemId: q.itemId || itemObj.id || '',
          itemName: q.itemName || itemObj.name || v.service || 'Quotation item',
          unitLabel: unitById.get(q.unitId || itemObj.unitId) || 'No.',
          categoryName: resolveCat(q, itemObj, v),
          vendorName: v.name || q.vendorName || '—',
          city: v.city || '—',
          contactName: v.contactName || '',
          phone: v.phone || '',
          email: v.email || '—',
          leadTime: q.leadTime || (q.leadTimeDays != null ? `${q.leadTimeDays} days` : (v.leadTime || (v.leadTimeDays != null ? `${v.leadTimeDays} days` : '—'))),
          leadTimeNum: Number(q.leadTimeDays ?? v.leadTimeDays ?? 999),
          paymentTerm: q.paymentTerms || q.paymentTerm || v.paymentTerms || '—',
          price: Number.isFinite(priceNum) && priceNum > 0 ? priceNum : null,
          quoteRef: q.quotationFile || q.referenceNumber || q.quoteNumber || (q.fileId ? 'Quotation PDF' : '—'),
          fileId: q.fileId || q.attachmentIds?.[0] || '',
          notes: q.productNote || q.notes || q.remarks || '—',
          validUntil: validUntil || '—',
          expired,
          blacklisted,
          eligible: !expired && !blacklisted && Number.isFinite(priceNum) && priceNum > 0,
          status,
          lastPo: (vSup.purchaseOrders || []).find((po) => po.vendorId === (v.id || q.vendorId))?.code || '—',
          gstin: v.gstin || '—',
        }
      })
      const unquotedVendors = (vSup.vendors || [])
        .filter((v) => !quotedVendorIds.has(v.id))
        .map((v) => ({
          id: `v-${v.id}`,
          vendorId: v.id,
          itemId: '',
          itemName: v.service || resolveCat(null, null, v) || 'Vendor profile',
          unitLabel: 'No.',
          categoryName: resolveCat(null, null, v),
          vendorName: v.name || '—',
          city: v.city || '—',
          contactName: v.contactName || '',
          phone: v.phone || '',
          email: v.email || '—',
          leadTime: v.leadTimeDays != null ? `${v.leadTimeDays} days` : '—',
          leadTimeNum: Number(v.leadTimeDays ?? 999),
          paymentTerm: v.paymentTerms || '—',
          price: null,
          quoteRef: '—',
          fileId: '',
          notes: v.notes || '—',
          validUntil: '—',
          expired: false,
          blacklisted: String(v.status || 'Active').toLowerCase() === 'blacklisted',
          eligible: false,
          status: v.status || (v.active === false ? 'Blacklisted' : 'Active'),
          lastPo: (vSup.purchaseOrders || []).find((po) => po.vendorId === v.id)?.code || '—',
          gstin: v.gstin || '—',
        }))
      const matchesFilter = (r) => {
        if (qCat && qCat !== 'All categories (BOQ heads)' && r.categoryName.toLowerCase() !== qCat.toLowerCase()) return false
        if (qStatus && qStatus !== 'All statuses' && String(r.status).toLowerCase() !== qStatus.toLowerCase()) return false
        if (onlyPo && (!r.lastPo || r.lastPo === '—')) return false
        if (qSearch) {
          const hay = `${r.itemName} ${r.categoryName} ${r.vendorName} ${r.city} ${r.contactName} ${r.phone} ${r.email} ${r.gstin} ${r.notes}`.toLowerCase()
          if (!hay.includes(qSearch)) return false
        }
        return true
      }
      const filteredQuotes = quoteRows.filter(matchesFilter)
      const filteredUnquoted = onlyMulti ? [] : unquotedVendors.filter(matchesFilter)
      const groupsByKey = new Map()
      for (const r of filteredQuotes) {
        const gKey = r.itemId || `name:${r.itemName.toLowerCase()}`
        if (!groupsByKey.has(gKey)) groupsByKey.set(gKey, [])
        groupsByKey.get(gKey).push(r)
      }
      const sortSpec = state.sort?.vendors
      const sortCol = String(sortSpec?.column || '').toLowerCase()
      const sortDir = sortSpec?.order === -1 ? -1 : 1
      const entriesList = []
      for (const [gKey, rowsInGroup] of groupsByKey.entries()) {
        if (onlyMulti && new Set(rowsInGroup.map((r) => r.vendorId || r.vendorName).filter(Boolean)).size < 2) continue
        const sortedQuotes = [...rowsInGroup].sort((a, b) =>
          a.eligible === b.eligible ? (a.price ?? Infinity) - (b.price ?? Infinity) : a.eligible ? -1 : 1,
        )
        const leadRow = sortedQuotes[0]
        entriesList.push({ gKey, rows: sortedQuotes, rep: leadRow })
      }
      for (const u of filteredUnquoted) {
        entriesList.push({ gKey: u.id, rows: [u], rep: u })
      }
      if (sortCol) {
        const valFor = (r) => {
          if (sortCol.includes('item / service')) return r.itemName
          if (sortCol.includes('category')) return r.categoryName
          if (sortCol.includes('vendor')) return r.vendorName
          if (sortCol.includes('city')) return r.city
          if (sortCol.includes('contact')) return r.contactName || r.phone
          if (sortCol.includes('email')) return r.email
          if (sortCol.includes('lead time')) return r.leadTimeNum
          if (sortCol.includes('payment')) return r.paymentTerm
          if (sortCol.includes('price')) return r.price ?? Infinity
          if (sortCol.includes('quotation')) return r.quoteRef
          if (sortCol.includes('note')) return r.notes
          if (sortCol.includes('valid')) return r.validUntil
          if (sortCol.includes('status')) return r.status
          if (sortCol.includes('last po')) return r.lastPo
          if (sortCol.includes('gstin')) return r.gstin
          return r.itemName
        }
        entriesList.sort((a, b) => {
          const av = valFor(a.rep), bv = valFor(b.rep)
          if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * sortDir
          return String(av ?? '').localeCompare(String(bv ?? '')) * sortDir
        })
      }
      if (!entriesList.length) {
        return <>{addRow}<tr><td colSpan={16} className="muted" style={{ padding: '20px', textAlign: 'center' }}>No vendors or quotations match these filters.</td></tr></>
      }
      const cleanPhone = (p) => String(p || '').replace(/[^\d+]/g, '')
      const renderContactCell = (r) => {
        const digits = cleanPhone(r.phone)
        const waDigits = digits.replace(/^\+/, '')
        return (
          <td>
            {r.contactName || (digits ? '' : '—')}
            {digits ? (
              <>
                {' '}
                <a className="ico" href={`tel:${digits}`} title={`Call ${r.phone}`} onClick={(e) => e.stopPropagation()}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z" /></svg>
                </a>
                <a className="ico wa" href={`https://wa.me/${waDigits.length === 10 ? `91${waDigits}` : waDigits}`} target="_blank" rel="noopener noreferrer" title={`Send via Grid WhatsApp (${r.phone})`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.dispatchEvent(new CustomEvent('grid:whatsapp-send', { detail: { recipientName: r.contactName || r.name || '', recipientPhone: waDigits.length === 10 ? `91${waDigits}` : waDigits, sourceModule: 'vendors', relatedEntityId: r.id, relatedEntityType: 'vendor' } })) }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" /></svg>
                </a>
                <span className="sub mono">{r.phone}</span>
              </>
            ) : null}
          </td>
        )
      }
      const renderQuoteCell = (r) => (
        <td className="mono">
          {r.fileId ? (
            <a href={apiUrl(`/files/${encodeURIComponent(r.fileId)}/download`)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
              {r.quoteRef}
            </a>
          ) : r.quoteRef !== '—' ? (
            <a
              href="#quote"
              onClick={(e) => {
                e.preventDefault()
                Dialog({
                  kind: 'quotation-preview',
                  quote: { file: r.quoteRef, vendor: r.vendorName, item: r.itemName, price: r.price ?? '', gst: 18, unit: r.unitLabel, terms: r.paymentTerm, lead: r.leadTime, valid: r.validUntil, note: r.notes, gstin: r.gstin, fileId: r.fileId },
                })
              }}
            >
              {r.quoteRef}
            </a>
          ) : '—'}
        </td>
      )
      const renderVendorRow = (r, { isSub = false, idx = 0, l1Price = null, isL1 = false } = {}) => {
        const tone = String(r.status).toLowerCase() === 'active' ? 'v4st ok' : String(r.status).toLowerCase() === 'blacklisted' ? 'v4st' : 'v4st pend'
        const diff = !isL1 && l1Price != null && r.price != null ? r.price - l1Price : null
        const diffPct = diff != null && l1Price > 0 ? ((diff / l1Price) * 100).toFixed(1) : null
        return (
          <tr key={r.id} className={isSub ? (isL1 ? 'sub sel' : 'sub') : undefined}>
            <td>
              {isSub ? (
                <>
                  <span className="muted">↳ vendor {idx + 1}</span>
                  <span className="sub">{r.categoryName} · per {r.unitLabel}</span>
                </>
              ) : (
                <>
                  <b>{r.itemName}</b>
                  <span className="sub">{r.categoryName} · per {r.unitLabel}</span>
                </>
              )}
            </td>
            <td>{r.categoryName}</td>
            <td>
              {r.vendorId ? (
                <a className="co" style={{ textDecoration: 'none' }} href={`/vendor/${encodeURIComponent(r.vendorId)}`} onClick={(e) => { e.preventDefault(); navigate(`/vendor/${encodeURIComponent(r.vendorId)}`) }}>
                  <b>{r.vendorName}</b>
                </a>
              ) : (
                <b>{r.vendorName}</b>
              )}
            </td>
            <td>{r.city}</td>
            {renderContactCell(r)}
            <td className="mono" style={{ fontSize: '11.5px' }}>{r.email}</td>
            <td>{r.leadTime}</td>
            <td>{r.paymentTerm}</td>
            <td className="r mono">
              {r.price != null ? (
                <>
                  <b style={isL1 ? { color: 'var(--primary)' } : undefined}>₹{r.price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</b>
                  {isSub && isL1 ? <span className="sub" style={{ color: 'var(--primary)' }}>L1 lowest</span> : null}
                  {isSub && diff != null && diff > 0 ? <span className="sub muted">+₹{diff.toLocaleString('en-IN', { maximumFractionDigits: 2 })} (+{diffPct}%)</span> : null}
                  {r.expired ? <span className="sub muted">Expired</span> : null}
                </>
              ) : '—'}
            </td>
            {renderQuoteCell(r)}
            <td>{r.notes}</td>
            <td className="mono">{r.validUntil}</td>
            <td><span className={tone}>{r.status}</span></td>
            <td className="mono">{r.lastPo}</td>
            <td className="mono">{r.gstin}</td>
            <td>
              {r.vendorId && (
                <button type="button" className="btn sm" onClick={() => navigate(`/vendor/${encodeURIComponent(r.vendorId)}`)}>
                  Open
                </button>
              )}
            </td>
          </tr>
        )
      }
      return (
        <>
          {addRow}
          {entriesList.flatMap(({ gKey, rows: grp }) => {
            if (grp.length < 2) return [renderVendorRow(grp[0])]
            const openKey = `vendors-group-${gKey}`
            const isOpen = Boolean(state.forms.vendors?.[openKey])
            const eligible = grp.filter((r) => r.eligible)
            const l1Row = eligible[0] || grp[0]
            const maxRow = eligible.length > 1 ? eligible[eligible.length - 1] : grp[grp.length - 1]
            const uniqueVendorCount = new Set(grp.map((r) => r.vendorId || r.vendorName).filter(Boolean)).size
            const spread = l1Row?.price != null && maxRow?.price != null ? maxRow.price - l1Row.price : 0
            const spreadPct = l1Row?.price > 0 ? ((spread / l1Row.price) * 100).toFixed(1) : '0.0'
            const compareHref = l1Row.itemId ? `/vendor/compare?itemId=${encodeURIComponent(l1Row.itemId)}` : '/vendor/compare'
            const buttonLabel = uniqueVendorCount >= 2
              ? (grp.length > uniqueVendorCount ? `${uniqueVendorCount} vendors (${grp.length} quotes) — compare` : `${uniqueVendorCount} vendors — compare`)
              : `${grp.length} quote${grp.length === 1 ? '' : 's'} · 1 vendor`
            const groupNote = uniqueVendorCount >= 2
              ? `Same item quoted by ${uniqueVendorCount} vendors${grp.length > uniqueVendorCount ? ` (${grp.length} quotes)` : ''} · open the dropdown to compare each vendor's line${spread > 0 ? ` · spread ₹${spread.toLocaleString('en-IN', { maximumFractionDigits: 2 })} (${spreadPct}%)` : ''}`
              : `${grp.length} quote revision${grp.length === 1 ? '' : 's'} from 1 vendor (${l1Row.vendorName}) · add a 2nd vendor to compare`
            const groupHeader = (
              <tr key={`grp-${gKey}`} className="grouprow">
                <td>
                  <b>{l1Row.itemName}</b>
                  <span className="sub">{l1Row.categoryName} · per {l1Row.unitLabel}</span>
                </td>
                <td>{l1Row.categoryName}</td>
                <td>
                  <button
                    type="button"
                    className={isOpen ? 'btn sm ddbtn open' : 'btn sm ddbtn'}
                    onClick={(e) => {
                      e.stopPropagation()
                      dispatch({ type: 'field', screen: 'vendors', key: openKey, value: !isOpen })
                    }}
                  >
                    <span className="caret">{isOpen ? '▼' : '▶'}</span> {buttonLabel}
                  </button>
                </td>
                <td colSpan={5} className="muted" style={{ fontSize: '11.5px' }}>
                  {groupNote}
                </td>
                <td className="r mono l1cell">
                  <b style={{ color: 'var(--primary)' }}>
                    {l1Row.price != null ? `₹${l1Row.price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}` : '—'}
                  </b>
                  <span className="sub">L1 · {l1Row.vendorName}{l1Row.city && l1Row.city !== '—' ? ` (${l1Row.city})` : ''}</span>
                </td>
                <td colSpan={7}>
                  <a
                    href={compareHref}
                    style={{ fontSize: '12px' }}
                    onClick={(e) => {
                      e.preventDefault()
                      navigate(compareHref)
                    }}
                  >
                    Open full comparison ›
                  </a>
                </td>
              </tr>
            )
            if (!isOpen) return [groupHeader]
            return [
              groupHeader,
              ...grp.map((r, idx) => renderVendorRow(r, { isSub: true, idx, l1Price: l1Row.price, isL1: r.id === l1Row.id && r.eligible })),
            ]
          })}
        </>
      )
    }
    if (screen === 'people-org' && key === 'people-org-250') {
      if (orgChartLoading && !orgChart.length) return <li className="muted">Loading organisation chart…</li>
      if (orgChartError) return <li className="native-error">{orgChartError}</li>
      const tree = buildOrgTree(orgChart)
      if (!tree.length) return <li className="muted">No reporting hierarchy records available.</li>
      const renderNode = (node) => (
        <li key={node.id}>
          <a href={`/people/${encodeURIComponent(node.id)}`} className="v4on" onClick={(event) => { event.preventDefault(); navigate(`/people/${encodeURIComponent(node.id)}`) }}>
            <span className="avt" title={node.name} style={{ background: peopleData.avatarColorFor({ id: node.id, fullName: node.name }), width: '30px', height: '30px', fontSize: '11px' }}>{peopleData.initialsFor(node.name)}</span>
            <span>
              <b>{node.name}</b>
              <small>{[node.designation || node.roleCode, node.officeName].filter(Boolean).join(' · ') || 'Team member'}</small>
            </span>
          </a>
          {node.children?.length ? <ul>{node.children.map(renderNode)}</ul> : null}
        </li>
      )
      return tree.map(renderNode)
    }
    if (screen === 'people-att' && key === 'people-att-263' && support.people) {
      const people = support.people
      const children = Children.toArray(fragment?.props?.children)
      if (people.loading && !people.employees.length) return <>{children[0]}<tr><td colSpan="7" className="muted">Loading attendance…</td></tr></>
      const formatTime = (time) => formatTimeInTimezone(time, people.timezone) || '—'
      const employees = people.employees.filter((employee) => employee.active !== false)
      if (!employees.length) return <>{children[0]}<tr><td colSpan="7" className="muted">No employees are available.</td></tr></>
      return <>{children[0]}{employees.map((employee) => {
        const day = people.attendance.find((row) => row.employeeId === employee.id) || {}
        const timing = people.timings.find((row) => row.employeeId === employee.id)
        const office = people.offices.find((row) => row.id === employee.officeId)
        const status = String(day.status || 'No attendance').replace(/^./, (letter) => letter.toUpperCase())
        const tone = ['Late', 'Absent'].includes(status) ? 'a' : status === 'On leave' || status === 'Leave' ? 'b' : 'g'
        return <tr className="v4row" key={employee.id} onClick={() => navigate(`/people/${encodeURIComponent(employee.id)}`)}>
          <td><b>{employee.fullName}</b></td>
          <td><span className={`v4att ${tone}`}>{status}</span>{day.leaveTypeName && <small>{day.leaveTypeName}</small>}</td>
          <td>{formatTime(day.checkInAt)}</td>
          <td>{formatTime(day.checkOutAt)}</td>
          <td>{timing ? `${timing.startTime || '—'} · ${timing.graceMinutes ?? '—'} min` : '—'}</td>
          <td>{office?.name || employee.officeName || '—'}</td>
          <td></td>
        </tr>
      })}</>
    }
    if (['people', 'people-cards'].includes(screen) && ['people-282', 'people-cards-280'].includes(key)) {
      const cards = screen === 'people-cards'
      if (peopleFilters.kpiFilter === 'leave_requests') {
        const allowed = new Map(peopleRows.map((entry) => [String(entry.id).trim(), entry]))
        const requests = pendingPeopleLeaves(support.people || {}).filter((request) => allowed.has(String(request.employeeId).trim()))
        const content = requests.map((request, index) => {
          const entry = allowed.get(String(request.employeeId).trim())
          return <tr key={request.id || index}><td><b>{entry.fullName}</b><small>{entry.designation}</small></td><td>{request.leaveTypeName || 'Leave'}</td><td>{request.fromDate || '—'}</td><td>{request.toDate || '—'}</td><td>{request.status}</td><td>{peopleContacts(entry)}</td></tr>
        })
        const requestRows = <>{<tr>{['Person','Leave type','From','To','Status','Contact'].map((title) => <th key={title}>{title}</th>)}</tr>}{content.length ? content : <tr><td colSpan="6" className="muted">No pending leave requests match these filters.</td></tr>}</>
        return cards ? <div className="tw"><table className="at v4tbl"><tbody>{requestRows}</tbody></table></div> : requestRows
      }
      const header = cards ? null : Children.toArray(fragment?.props?.children)[0]
      const message = support.people?.loading && !peopleEntries.length ? 'Loading people…' : peopleEntries.length ? 'No people match these filters.' : 'No people have been added yet.'
      if (!peopleRows.length) return cards ? <div className="muted">{message}</div> : <>{header}<tr><td colSpan="6" className="muted">{message}</td></tr></>
      return <>{header}{peopleRows.map((entry) => {
        const subtitle = entry.designation || entry.contact.email || ''
        const identity = <><span className="avt" title={entry.fullName} style={{ background: entry.avatarColor, width: 30, height: 30, fontSize: 11 }}>{entry.initials}</span><span className="people-identity"><b>{entry.fullName}</b><small>{subtitle}</small></span></>
        const role = <span className={`role ${entry.role.badgeClass}`}>{entry.role.name}</span>
        const attendance = <><span className={`v4att ${entry.attendance.tone}`}>{entry.attendance.label}</span><small>{entry.attendance.subLabel}</small></>
        const open = () => navigate(`/people/${encodeURIComponent(entry.id)}`)
        const deleteBtn = peopleDeleteButton(entry.employee)
        return cards ? <div className="v4pc" key={entry.id} role="button" tabIndex={0} onClick={open} onKeyDown={(event) => { if (event.target === event.currentTarget && ['Enter', ' '].includes(event.key)) { event.preventDefault(); open() } }}>{identity}{role}<div className="people-card-office"><span>{entry.office.name}</span><small>{entry.baseLocation}</small></div><small>Reports to {entry.managerName}</small><div className="people-card-attendance">{attendance}</div><div className="people-card-contact">{peopleContacts(entry)}{deleteBtn}</div></div> : <tr className="v4row" key={entry.id} onClick={open}><td><span style={{display:'inline-flex',gap:9,alignItems:'center'}}>{identity}</span></td><td>{role}</td><td>{entry.office.name}<small>{entry.baseLocation}</small></td><td>{entry.managerName}</td><td>{attendance}</td><td><span style={{display:'inline-flex',alignItems:'center',gap:4,flexWrap:'nowrap'}}>{peopleContacts(entry)}{deleteBtn}</span></td></tr>
      })}</>
    }
    if (screen === 'masters' && key === 'masters-207') {
      const approval = support.itemApprovals
      if (approval?.loading && !approval.requests.length) return <tr><td colSpan="8" className="muted">Loading item approvals…</td></tr>
      const pending = (approval?.requests || []).filter((row) => requestStatus(row) === 'pending')
      if (!pending.length) return <tr><td colSpan="8" className="muted">No item requests are waiting for review.</td></tr>
      const byId = (rows, id) => (rows || []).find((row) => row.id === id)
      const money = (value) => value == null || value === '' ? '—' : `₹${Number(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      const dateLabel = (value) => value ? formatDateTime(value) : '—'
      return pending.map((request) => {
        const category = byId(approval?.categories, request.categoryId)?.name || '—'
        const subcategory = byId(approval?.subcategories, request.subcategoryId)?.name || '—'
        const unit = byId(approval?.units, request.unitId)?.code || byId(approval?.units, request.unitId)?.name || '—'
        const tax = byId(approval?.taxRates, request.gstRateId)
        const employee = byId(approval?.employees, request.ownerId)
        const quote = request.proposedQuote
        const quoteLabel = quote ? [quote.vendorName || quote.vendorNameSnapshot, quote.unitPrice ? money(quote.unitPrice) : ''].filter(Boolean).join(' · ') : '—'
        return <tr key={request.id} data-v10id={request.code || request.id}>
          <td><b>{request.name || 'Untitled item'}</b><span className="sub mono">{request.code || request.id}</span></td>
          <td>{category}<span className="sub">{subcategory}</span></td>
          <td className="r mono">{money(request.purchaseCost)}</td><td className="r mono">{money(request.sellingPrice)}</td>
          <td>HSN {request.hsnCode || '—'}<span className="sub">GST {tax?.percent ?? '—'} % · {unit}{request.packQuantity ? ` · ${request.packQuantity} per pack` : ''}</span></td>
          <td>{request.submittedByName || employee?.fullName || 'Team member'}<span className="sub">{dateLabel(request.submittedAt || request.createdAt)}{request.origin === 'quote' ? ' · from a quotation' : ''}</span></td>
          <td>{quoteLabel}</td><td className="nowrap">{user?.roleCode === 'Admin' ? <button type="button" className="btn sm primary" onClick={() => reviewItemRequest(request)}>Review</button> : <span className="sub">Admin only</span>}</td>
        </tr>
      })
    }
    if (screen === 'items' && ['items-236', 'items-313', 'items-350', 'items-418', 'items-29716'].includes(key)) {
      const approval = support.itemApprovals
      const d = getFilteredItemsData()
      const pageSize = 50
      const totalPages = Math.max(1, Math.ceil(d.filtered.length / pageSize))
      const rawPage = Number(state.forms.items?.['items-page'] || 0)
      const page = Math.min(Math.max(0, rawPage), totalPages - 1)
      if (key === 'items-236') {
        const countByCat = d.baseItems.reduce((acc, it) => { if (it.categoryId) acc[it.categoryId] = (acc[it.categoryId] || 0) + 1; return acc }, {})
        const selectedCatId = d.catObj?.id || ''
        return (
          <>
            <span
              className={!selectedCatId ? 'chip on' : 'chip'}
              role="button"
              tabIndex={0}
              onClick={() => { field('items', 'items-313', 'All categories'); field('items', 'items-350', 'All sub-categories'); dispatch({ type: 'field', screen: 'items', key: 'items-page', value: 0 }) }}
            >
              All <span className="cnt">{d.baseItems.length}</span>
            </span>
            {d.categories.map((c) => (
              <span
                key={c.id}
                className={selectedCatId === c.id ? 'chip on' : 'chip'}
                role="button"
                tabIndex={0}
                onClick={() => { field('items', 'items-313', c.id); field('items', 'items-350', 'All sub-categories'); dispatch({ type: 'field', screen: 'items', key: 'items-page', value: 0 }) }}
              >
                {c.name} <span className="cnt">{countByCat[c.id] || 0}</span>
              </span>
            ))}
          </>
        )
      }
      if (key === 'items-313') {
        return (
          <>
            <option value="All categories">All categories</option>
            {d.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </>
        )
      }
      if (key === 'items-350') {
        const subs = d.catObj ? d.subcategories.filter((s) => s.categoryId === d.catObj.id) : d.subcategories
        return (
          <>
            <option value="All sub-categories">All sub-categories</option>
            {subs.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </>
        )
      }
      if (key === 'items-29716') {
        const go = (p) => dispatch({ type: 'field', screen: 'items', key: 'items-page', value: Math.min(Math.max(0, p), totalPages - 1) })
        const pageNums = []
        const startP = Math.max(0, Math.min(page - 2, totalPages - 5))
        const endP = Math.min(totalPages, startP + 5)
        for (let i = startP; i < endP; i++) pageNums.push(i)
        return (
          <>
            <button type="button" disabled={page <= 0} onClick={() => go(page - 1)}>‹ Prev</button>
            {pageNums.map((p) => (
              <button key={p} type="button" className={p === page ? 'on' : undefined} onClick={() => go(p)}>{p + 1}</button>
            ))}
            <button type="button" disabled={page >= totalPages - 1} onClick={() => go(page + 1)}>Next ›</button>
          </>
        )
      }
      const money = (v) => v == null || v === '' ? '—' : `₹${Number(v).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      if (approval?.loading && !d.baseItems.length) return <tr><td colSpan="9" className="muted" style={{ textAlign: 'center', padding: 18 }}>Loading items…</td></tr>
      if (!d.filtered.length) return <tr><td colSpan="9" className="muted" style={{ textAlign: 'center', padding: 18 }}>No items match these filters.</td></tr>
      const pageItems = d.filtered.slice(page * pageSize, (page + 1) * pageSize)
      const isAdminUser = user?.roleCode === 'Admin'
      return pageItems.map((item) => {
        const category = d.catById.get(item.categoryId)?.name || '—'
        const subcategory = d.subById.get(item.subcategoryId)?.name || '—'
        const unit = d.unitById.get(item.unitId)?.code || d.unitById.get(item.unitId)?.name || '—'
        const itemQuotes = (d.quotesByItem.get(item.id) || []).map((q) => {
          const v = d.vendorById.get(q.vendorId || q.vendor?.id)
          const expired = Boolean(q.validUntil && String(q.validUntil).slice(0, 10) < d.todayIso)
          const blacklisted = String(q.status || v?.status || 'Active').toLowerCase() === 'blacklisted'
          return { ...q, eligible: !expired && !blacklisted && Number(q.unitPrice) > 0 }
        }).sort((a, b) => (a.eligible === b.eligible ? Number(a.unitPrice || 0) - Number(b.unitPrice || 0) : a.eligible ? -1 : 1))
        const l1 = itemQuotes.find((q) => q.eligible) || null
        const mergedCount = Array.isArray(item.mergedZohoIds) ? item.mergedZohoIds.length : 0
        return <tr key={`api-item-${item.id}`} className="v7pgh" data-item-id={item.id}>
          <td>
            <span className="co">{item.name}</span>
            <span className="sub mono">
              {item.sku || 'no SKU'} · HSN {item.hsnCode || item.hsn || '—'}
              {mergedCount ? ` · ${mergedCount} merged Zoho ID${mergedCount === 1 ? '' : 's'}` : ''}
            </span>
          </td>
          <td>{category}<span className="sub">{subcategory}</span></td><td className="mono">{unit}</td>
          <td className="r mono">{money(item.purchaseCost)}</td><td className="r mono">{money(item.sellingPrice)}</td>
          <td className="r">{itemQuotes.length ? `${itemQuotes.length} vendor${itemQuotes.length === 1 ? '' : 's'}` : '—'}</td>
          <td className="r mono">{l1?.unitPrice != null ? money(l1.unitPrice) : '—'}</td>
          <td><span className={item.active === false ? 'pill' : 'pill active'}>{item.active === false ? 'Inactive' : 'Active'}</span></td>
          <td>
            <div style={{ display: 'inline-flex', gap: 4 }}>
              <button type="button" className="btn sm" onClick={() => navigate(`/vendor/compare?itemId=${encodeURIComponent(item.id)}`)}>
                Compare
              </button>
              <button type="button" className="btn sm" onClick={() => openAddQuoteForItem('', item.id)}>
                + Quote
              </button>
              {l1?.vendorId && (
                <button type="button" className="btn pri sm" onClick={() => openRaisePoDialog(l1.vendorId, item.id, l1.unitPrice)}>
                  PO
                </button>
              )}
              {isAdminUser && (
                <button type="button" className="btn sm" title="Merge a duplicate item into this item" onClick={() => openMergeItemDialog(item)}>
                  Merge
                </button>
              )}
            </div>
          </td>
        </tr>
      })
    }
    if (screen === 'tasks-list' && key === 'tasks-list-285' && support.task) {
      if (support.task.loading && !support.task.tasks.length) return <tr><td colSpan={10}>Loading tasks…</td></tr>
      if (support.task.error && !support.task.tasks.length) return <tr><td colSpan={10} role="alert">{support.task.error}</td></tr>
      if (!taskRows.length) return <tr><td colSpan={10}>No tasks match these filters.</td></tr>
      const labelDate = (value) => { const date = taskLocalDate(value); return date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—' }
      return taskRows.map((task) => {
        const priority = taskPriority(task, support.task.priorities) || 'Medium'
        const priorityClass = ['Urgent', 'High', 'Medium', 'Low'].find((value) => value.toLowerCase() === priority.toLowerCase()) || 'Medium'
        const employee = (support.task.employees || []).find((row) => (task.assigneeIds || []).includes(row.id))
        const age = taskAgeDays(task, taskToday)
        const due = taskLocalDate(task.dueDate)
        const statusLabels = { todo: 'To-Do', week: 'This Week', prog: 'In Progress', progress: 'In Progress', done: 'Done' }
        const rawStatus = (support.task.statuses || []).find((row) => row.systemStateCode === task.status || row.code === task.status || row.name === task.status)?.name || task.status || '—'
        const status = statusLabels[String(rawStatus).toLowerCase()] || rawStatus
        const lead = (support.task.leads || []).find((row) => row.id === task.leadId)
        const displayCode = task.code || lead?.code || (task.followUpOf ? 'Follow-up' : 'Task')
        const comments = (support.task.comments || []).filter((row) => row.entityId === task.id && (!row.entityType || row.entityType === 'tasks')).length
        const reminders = (support.task.reminders || []).filter((row) => row.entityId === task.id && (!row.entityType || row.entityType === 'tasks') && row.status !== 'cancelled').length
        const overdue = due && due < taskToday && taskBoardColumn(task, support.task.statuses) !== 'done'
        return <tr key={task.id} className="rw" data-t={task.id} onClick={() => navigate(`/task/${encodeURIComponent(task.id)}`)}>
          <td><input type="checkbox" className="rs" checked={!!values[`task-select-${task.id}`]} onClick={(event) => event.stopPropagation()} onChange={(event) => field(screen, `task-select-${task.id}`, event.target.checked)} /></td>
          <td><b>{task.title || 'Untitled task'}</b><small>{[displayCode, lead?.companyName].filter(Boolean).join(' · ')}</small></td>
          <td><span className={`pr ${priorityClass}`}>{priority}</span></td>
          <td>{employee ? <span className="avs" title={employee.fullName}><span className="avt">{employee.fullName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</span></span> : null}{employee?.fullName || 'Unassigned'}</td>
          <td><span className={`age${age > 30 ? ' old' : ''}`}>{age} d</span></td>
          <td><span className={`due${overdue ? ' over' : ''}`}>{labelDate(due)}</span></td>
          <td>{status}</td><td>{comments || ''}</td><td>{reminders || ''}</td>
          <td><button className="btn sm" type="button" onClick={(event) => { event.stopPropagation(); if (!['admin', 'manager'].includes(String(user?.roleCode || '').toLowerCase())) { Toast('Only managers and admins can send reminders.'); return } setReminderModal({ open: true, entityType: 'tasks', items: [task] }) }}>Remind</button></td>
        </tr>
      })
    }
    if (screen.startsWith('field-activity')) {
      const suffix = key.slice(key.lastIndexOf('-') + 1)
      const summaries = fieldActivity?.summaries || []
      const visits = fieldActivity?.visits || []
      const locations = fieldActivity?.locations || []
        const employeeSelectionMatches = !!fieldManagerId && summaries.some((row) => row.managerId === fieldManagerId)
      const employeeById = new Map(summaries.map((row) => [row.employeeId, row]))
      const leads = fieldActivity?.leads?.length ? fieldActivity.leads : state.records.leads || []
      const leadName = (id) => leads.find((row) => row.id === id)?.companyName || id || '—'
      const employeeName = (visit) => visit.employeeName || employeeById.get(visit.employeeId)?.name || (visit.employeeId === user?.employeeId ? user?.fullName : '') || '—'
      const time = (value) => value ? new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'
      const duration = visitDurationLabel
      const emptyRows = (colSpan) => <tr key={`${key}-empty`}><td colSpan={colSpan}>{fieldActivityLoading ? 'Loading field activity…' : fieldActivityError ? fieldActivityError : 'No field activity recorded for this date.'}</td></tr>
      if (suffix === '1283') {
        if (fieldActivityLoading && !summaries.length) return emptyRows(9)
        const matching = filterFieldEmployees(summaries, { search: fieldSearch, status: fieldStatus, employeeSelection: fieldEmployeeSelection, employeeSelectionMatches })
        if (!matching.length) return emptyRows(9)
        const totalDist = matching.reduce((sum, r) => sum + Number(fieldRoutesByEmployee[r.employeeId]?.recordedDistanceKm ?? r.recordedDistanceKm ?? 0), 0)
        const totalTravel = matching.reduce((sum, r) => sum + Number(fieldRoutesByEmployee[r.employeeId]?.travelMinutes ?? r.travelMinutes ?? 0), 0)
        const totalCustomer = matching.reduce((sum, r) => sum + Number(r.minutesAtCustomers || 0), 0)
        const totalFlags = matching.reduce((sum, r) => sum + (fieldRoutesByEmployee[r.employeeId]?.stops?.length ?? r.unplannedStops?.length ?? 0) + (r.missingSignal ? 1 : 0), 0)
        const totalVisitsDone = matching.reduce((sum, r) => sum + Number(r.completedVisits || 0), 0)
        const totalVisitsPlanned = matching.reduce((sum, r) => sum + Math.max(Number(r.visits || 0), Number(r.plannedVisits || 0)), 0)
        const onDutyCount = matching.filter((r) => r.attendance?.checkInAt).length
        return [
          ...matching.map((row) => {
            const route = fieldRoutesByEmployee[row.employeeId]
            const point = locations.filter((location) => location.employeeId === row.employeeId).sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))[0] || route?.points?.at(-1) || row.points?.at(-1)
            const activeVisit = row.visitRecords?.find((visit) => !visit.checkOutAt)
            const attendance = row.attendance || {}
            const current = activeVisit ? 'At customer' : row.missingSignal ? 'No recent GPS' : attendance.status === 'off' ? 'Weekly off' : attendance.status || 'No check-in'
            const distKm = route?.recordedDistanceKm ?? row.recordedDistanceKm ?? 0
            const travelVal = route?.travelMinutes ?? row.travelMinutes
            const travelMins = travelVal != null && Number(travelVal) > 0 ? formatMinutesHM(travelVal) : '—'
            const stopsCount = route?.stops?.length ?? row.unplannedStops?.length ?? 0
            const planned = Math.max(Number(row.visits || 0), Number(row.plannedVisits || 0))
            return <tr key={row.employeeId}>
              <th scope="row" style={{ fontWeight: 600 }}>
                <a href="#" onClick={(e) => { e.preventDefault(); openFieldPersonOnMap(row.employeeId) }}>{row.name}</a>
                <span style={{ fontWeight: 400, color: 'var(--muted)' }}> · {row.roleName || 'Employee'}</span>
              </th>
              <td>{time(attendance.checkInAt)}</td><td>{time(attendance.checkOutAt)}</td>
              <td className="r">{Number(distKm).toFixed(1)} km</td><td className="r">{travelMins}</td>
              <td className="r">{formatMinutesHM(row.minutesAtCustomers || 0)}</td>
              <td className="r">{Number(stopsCount) ? `${Number(stopsCount)} stop${Number(stopsCount) === 1 ? '' : 's'}` : '—'}{row.missingSignal ? ' · no signal' : ''}</td>
              <td className="r">{row.completedVisits ?? row.visits} of {planned}</td><td>{point ? `${current} · ${time(point.timestamp)}` : current}</td>
            </tr>
          }),
          <tr key="field-report-total" className="total">
            <th scope="row">Team total</th>
            <td colSpan={2}>{onDutyCount} of {matching.length} on duty</td>
            <td className="r">{totalDist.toFixed(1)} km</td>
            <td className="r">{formatMinutesHM(totalTravel)}</td>
            <td className="r">{formatMinutesHM(totalCustomer)}</td>
            <td className="r">{totalFlags} flag{totalFlags === 1 ? '' : 's'}</td>
            <td className="r">{totalVisitsDone} of {totalVisitsPlanned}</td>
            <td>—</td>
          </tr>,
        ]
      }
      if (suffix === '1472') {
        if (fieldActivityLoading && !visits.length) return emptyRows(6)
        const radiusMetres = Number(fieldActivity?.fieldPolicy?.siteRadiusMetres || 200)
        const routeVisitById = new Map()
        for (const r of Object.values(fieldRoutesByEmployee || {})) {
          for (const rv of r?.visits || []) if (rv?.id) routeVisitById.set(rv.id, rv)
        }
        for (const s of summaries) {
          for (const sv of s?.visitRecords || []) if (sv?.id && !routeVisitById.has(sv.id)) routeVisitById.set(sv.id, sv)
        }
        const selectedVisits = visits
          .map((v) => ({ ...v, ...(routeVisitById.get(v.id) || {}) }))
          .filter((visit) => (!employeeSelectionMatches || employeeName(visit) === fieldEmployeeSelection || visit.employeeId === fieldEmployeeId) && (!fieldSearch || `${employeeName(visit)} ${leadName(visit.leadId)}`.toLowerCase().includes(fieldSearch.toLowerCase())))
          .sort((a, b) => Date.parse(a.checkInAt || '') - Date.parse(b.checkInAt || ''))
        return selectedVisits.length ? selectedVisits.map((visit) => {
          const isLive = !visit.checkOutAt && visit.status === 'active'
          const travelText = formatTravelToSiteLabel(visit, radiusMetres)
          const radiusText = formatWithinRadiusLabel(visit, radiusMetres)
          return <tr key={visit.id} className={isLive ? 'live' : ''}>
            <td style={{ fontWeight: 600 }}>{employeeName(visit)}</td><td>{visit.customerName || leadName(visit.leadId)}</td>
            <td>{time(visit.checkInAt)}</td><td>{isLive ? <span style={{ color: 'var(--primary)', fontWeight: 600 }}>on site</span> : time(visit.checkOutAt)}</td>
            <td className="r" style={{ fontWeight: 600, color: 'var(--primary)' }}>{duration(visit)}</td>
            <td className="r" style={{ color: 'var(--blue)' }}>
              {travelText}
              {travelText !== radiusText && radiusText !== '—' && <span style={{ display: 'block', fontSize: '10.5px', color: 'var(--muted)' }}>In {radiusMetres} m: {radiusText}</span>}
            </td>
          </tr>
        }) : emptyRows(6)
      }
      if (suffix === '1887') {
        if (fieldActivityLoading && !summaries.length) return emptyRows(9)
        const radiusMetres = Number(fieldActivity?.fieldPolicy?.siteRadiusMetres || 200)
        const perfRows = buildPerformanceRows({
          summaries,
          visits,
          leads,
          siteRadiusMetres: radiusMetres,
          search: fieldSearch,
          status: fieldStatus,
          stripFilter: fieldPerfStripFilter,
          employeeSelection: fieldEmployeeSelection,
          employeeSelectionMatches,
        })
        const isRangeMode = fieldFromDate !== fieldToDate
        return perfRows.length ? perfRows.flatMap((row) => {
          const attendance = row.attendance || {}
          const isExpanded = expandedPerfEmployeeId === row.employeeId
          const initials = String(row.name || 'E').split(/\s+/).filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
          const hours = attendance.checkInAt && attendance.checkOutAt
            ? Math.max(0, (Date.parse(attendance.checkOutAt) - Date.parse(attendance.checkInAt)) / 3600000)
            : attendance.checkInAt && fieldFromDate === fieldToday
              ? Math.max(0, (Date.now() - Date.parse(attendance.checkInAt)) / 3600000)
              : null
          const loc = locations.find((l) => l.employeeId === row.employeeId)
          const activeVisit = row.visitRecords?.find((v) => !v.checkOutAt && v.status === 'active')
          const liveStatus = activeVisit
            ? { cls: 'pill st-visit', label: 'At a site' }
            : loc?.status === 'live'
              ? { cls: 'pill st-travel', label: 'On the move' }
              : (row.unplannedStopsCount > 0)
                ? { cls: 'pill st-idle', label: `Stopped · ${Math.round(Number(row.unplannedStops[0]?.minutes || 0))} min` }
                : row.missingSignal
                  ? { cls: 'pill st-off', label: `Offline${row.signalAgeMinutes ? ` · ${formatMinutesHM(row.signalAgeMinutes)}` : ''}` }
                  : attendance.status === 'leave'
                    ? { cls: 'pill st-leave', label: 'On leave' }
                    : attendance.status === 'off'
                      ? { cls: 'pill st-off', label: 'Weekly off' }
                      : attendance.checkInAt
                        ? { cls: 'pill st-in', label: attendance.checkOutAt ? 'Checked out' : 'On duty' }
                        : { cls: 'pill st-miss', label: attendance.markedAbsent ? 'Absent' : 'Not checked in' }
          const dueTime = attendance.schedule?.startTime ? `due ${attendance.schedule.startTime}` : ''
          const detailTimeline = isExpanded && !isRangeMode
            ? buildPersonTimeline({ summary: row, routeData: expandedPerfRoute, visits: row.visitRecords || visits.filter((v) => v.employeeId === row.employeeId), leads })
            : []
          const mainRow = (
            <tr
              key={row.employeeId}
              className={`pfr${isExpanded ? ' open' : ''}${!attendance.checkInAt ? ' dim' : ''}`}
              tabIndex={0}
              onClick={() => ExpandedPerfEmployeeId((prev) => (prev === row.employeeId ? '' : row.employeeId))}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ExpandedPerfEmployeeId((prev) => (prev === row.employeeId ? '' : row.employeeId)) } }}
            >
              <th scope="row">
                <div className="pfp">
                  <span className="pfav" style={{ background: '#1B5E3F' }}>{initials}</span>
                  <div>
                    <b>{row.name}</b>
                    <small>{[row.roleName, row.officeName].filter(Boolean).join(' · ')}</small>
                  </div>
                </div>
              </th>
              <td>
                <b>{time(attendance.checkInAt)}</b>
                {attendance.checkInAt ? (
                  <span className={`pftag ${attendance.status === 'late' ? 'warn' : 'ok'}`}>
                    {attendance.status === 'late' ? `${attendance.lateMinutes || ''} min late`.trim() : 'on time'}
                  </span>
                ) : (
                  <span className="pftag bad">{attendance.status === 'off' ? 'off' : attendance.status === 'leave' ? 'leave' : 'not in'}</span>
                )}
                {dueTime && <small>{[attendance.officeName || row.officeName, dueTime].filter(Boolean).join(' · ')}</small>}
              </td>
              <td>
                <b>{attendance.checkOutAt ? time(attendance.checkOutAt) : attendance.checkInAt ? 'on duty' : '—'}</b>
                <small>{hours == null ? '—' : `${hours.toFixed(1)} h${!attendance.checkOutAt && attendance.checkInAt ? ' so far' : ''}`}</small>
              </td>
              <td>
                <div className="pfvh">
                  <b>{row.completedVisits} of {row.plannedVisits}</b>
                  <span className="pfmut">{row.onSiteRadiusLabel}</span>
                </div>
                {row.visitChips.length > 0 && (
                  <div className="pfv">
                    {row.visitChips.slice(0, 4).map((chip) => (
                      <span key={chip.id} className={`pfvc${chip.isLive ? ' live' : chip.outside ? ' out' : ''}`}>
                        <i>●</i>
                        <b>{chip.customerName}</b>
                        <span>{[chip.duration, chip.outside ? `outside ${radiusMetres} m` : null, chip.outcome].filter(Boolean).join(' · ')}</span>
                      </span>
                    ))}
                  </div>
                )}
              </td>
              <td>
                <span className="pfl"><b>{row.leadsNew}</b> new · <b>{row.leadsMoved}</b> moved{row.proposalsSent ? ` · ${row.proposalsSent} proposal${row.proposalsSent === 1 ? '' : 's'}` : ''}</span>
                <small>Follow-ups: {row.followUpsDone} done · {row.followUpsDue} due{row.followUpsMissed ? ` · ${row.followUpsMissed} missed` : ''}</small>
              </td>
              <td>
                <b>{row.tasksDone} done</b>
                <small style={row.tasksOverdue ? { color: 'var(--red)' } : undefined}>{row.tasksOverdue} overdue</small>
              </td>
              <td>
                <b>{row.distanceKm.toFixed(1)} km</b>
                <small>{row.travelMinutes ? `${formatMinutesHM(row.travelMinutes)} travel` : `${row.minutesAtCustomers} m on site`}</small>
              </td>
              <td>
                <b style={row.gpsGapMinutes > 0 ? { color: 'var(--amber)' } : undefined}>
                  {row.gpsGapMinutes > 0 ? `gap ${formatMinutesHM(row.gpsGapMinutes)}` : row.points?.length ? 'no gaps' : 'no GPS'}
                </b>
                <small>
                  {row.lastPingAt ? `last ${time(row.lastPingAt)}` : 'no ping'}
                  {row.lastBatteryPercent != null ? ` · 🔋 ${Math.round(Number(row.lastBatteryPercent))}%` : ''}
                </small>
              </td>
              <td>
                <span className={liveStatus.cls}>{liveStatus.label}</span>
                {row.flagCount > 0 && <small className="pfw">{row.flagCount} flag{row.flagCount === 1 ? '' : 's'}</small>}
              </td>
            </tr>
          )
          if (!isExpanded) return [mainRow]
          return [
            mainRow,
            <tr key={`${row.employeeId}-detail`} className="pfx">
              <td colSpan={9}>
                {isRangeMode && Array.isArray(row.dailyBreakdown) && row.dailyBreakdown.length ? (
                  <div className="pfmini">
                    <table>
                      <thead>
                        <tr>
                          <th>Date</th><th>Status</th><th>Check-in</th><th>Check-out</th><th className="r">Visits</th><th className="r">Distance</th><th className="r">Time at customers</th>
                        </tr>
                      </thead>
                      <tbody>
                        {row.dailyBreakdown.map((day) => (
                          <tr key={day.date} className={day.status === 'off' || day.status === 'holiday' ? 'dim' : ''}>
                            <td>{day.date}</td>
                            <td>{day.status === 'off' ? 'Weekly off' : day.status}</td>
                            <td>{time(day.checkInAt)}</td>
                            <td>{time(day.checkOutAt)}</td>
                            <td className="r">{day.completedVisits} / {day.visits}</td>
                            <td className="r">{Number(day.distanceKm || 0).toFixed(1)} km</td>
                            <td className="r">{formatMinutesHM(day.minutesAtCustomers || 0)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="pfd">
                    <div>
                      <div className="eyebrow">Day timeline · {row.name}</div>
                      {detailTimeline.length ? (
                        <ul className="pftl">
                          {detailTimeline.map((item) => (
                            <li key={item.id} className={`t-${item.kind === 'stop' ? 'idle' : item.kind}`}>
                              <span className="tm">{item.timeLabel}</span>
                              <b>{item.title}{item.chip ? ` · ${item.chip}` : ''}</b>
                              <small>{item.subtitle}</small>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="pfmut" style={{ marginTop: 8 }}>No timeline activity recorded for this day.</div>
                      )}
                    </div>
                    <div>
                      <div className="eyebrow">Flags &amp; quick actions</div>
                      <ul className="pffl">
                        {attendance.status === 'late' && <li>Checked in {attendance.lateMinutes || ''} min late</li>}
                        {row.unplannedStopsCount > 0 && <li>{row.unplannedStopsCount} unplanned stop{row.unplannedStopsCount === 1 ? '' : 's'}</li>}
                        {row.missingSignal && <li>GPS signal gap ({formatMinutesHM(row.gpsGapMinutes || row.signalAgeMinutes || 0)})</li>}
                        {row.followUpsMissed > 0 && <li>{row.followUpsMissed} overdue follow-up{row.followUpsMissed === 1 ? '' : 's'}</li>}
                        {row.flagCount === 0 && <li style={{ color: 'var(--primary)' }}>No flags for this day.</li>}
                      </ul>
                      <div style={{ marginTop: 10 }}>
                        <button type="button" className="btn sm" onClick={(e) => { e.stopPropagation(); openFieldPersonOnMap(row.employeeId) }}>
                          Open on live map →
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </td>
            </tr>,
          ]
        }) : emptyRows(9)
      }
    }
    if (screen === 'dashboard' && key === 'dashboard-356') {
      const people = dashboard?.team || []
      if (!dashboard) return [<tr key="dashboard-team-status"><td colSpan="7" className="muted">{dashboardLoading ? 'Loading team data…' : 'Team data unavailable.'}</td></tr>]
      return [
        <tr key="dashboard-team-heading">
          {['Sales engineer', 'State', 'Leads', 'Proposals', 'Won', 'Win rate', 'Visits'].map((label, index) => <th key={label} className={index > 1 ? 'r' : ''}>{label}</th>)}
        </tr>,
        ...(people.length ? people.map((person, index) => {
          const initials = String(person.name || '').split(/\s+/).filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
          const colors = ['#3B82F6', '#6B5BD6', '#B45309', '#0E7490', '#BE185D']
          return <tr className="v4row" key={person.id || person.name} onClick={() => navigate(person.id ? `/people/${encodeURIComponent(person.id)}` : '/people')}>
            <td><span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><span className="avt" style={{ background: colors[index % colors.length], width: 22, height: 22, fontSize: 8 }}>{initials}</span><b>{person.name}</b></span></td>
            <td>{person.state || '—'}</td><td className="r">{person.leads}</td><td className="r">{person.proposals}</td><td className="r">{person.won}</td><td className="r">{person.winRate} %</td><td className="r">{person.visits}</td>
          </tr>
        }) : [<tr key="dashboard-team-empty"><td colSpan="7" className="muted">No sales activity in this period.</td></tr>]),
      ]
    }
    if (screen === 'priority' && key === 'priority-333' && support.priority?.fuels?.length) {
      const q = String(support.priority?.values?.['priority-search'] || '').trim().toLowerCase()
      const filteredFuels = support.priority.fuels.filter((fuel) => !q || `${fuel.name || ''} ${fuel.code || ''}`.toLowerCase().includes(q))
      if (!filteredFuels.length) return <tr><td colSpan={6} className="muted">No priority parameters match &ldquo;{q}&rdquo;.</td></tr>
      const canWrite = canUseAction(user, 'priority-rules', 'write')
      return filteredFuels.map((fuel) => {
        const pKey = fuelInputKey(fuel.id, 'price')
        const aKey = fuelInputKey(fuel.id, 'adder')
        return <tr key={fuel.id}>
          <td><b>{fuel.name}</b><span className="sub mono">{fuel.code || ''}</span></td>
          <td className="r"><input className="input mono" disabled={!canWrite} value={support.priority.value(pKey, '')} onChange={(e) => support.priority.change(pKey, e.target.value)} /></td>
          <td className="r"><input className="input mono" disabled={!canWrite} value={support.priority.value(aKey, 0)} onChange={(e) => support.priority.change(aKey, e.target.value)} /></td>
          <td className="r mono">{fuel.lpgConversionFactor ?? '—'}</td>
          <td className="r mono">{fuel.density ?? '—'}</td>
          <td className="r mono">{fuel.co2Factor ?? '—'}</td>
        </tr>
      })
    }
    if (screen === 'priority' && key === 'priority-875' && support.priority?.cylinders?.length) {
      const canWrite = canUseAction(user, 'priority-rules', 'write')
      return support.priority.cylinders.map((cylinder) => {
        const pKey = cylinderInputKey(cylinder.id, 'price')
        const mKey = cylinderInputKey(cylinder.id, 'margin')
        return <tr key={cylinder.id}>
          <td><b>{cylinder.name || `${cylinder.capacityKg} kg`}</b></td>
          <td className="r"><input className="input mono" disabled={!canWrite} value={support.priority.value(pKey, '')} onChange={(e) => support.priority.change(pKey, e.target.value)} /></td>
          <td className="r"><input className="input mono" disabled={!canWrite} value={support.priority.value(mKey, '')} onChange={(e) => support.priority.change(mKey, e.target.value)} /></td>
          <td className="r mono">{cylinder.capacityKg != null ? `${cylinder.capacityKg} kg` : '—'}</td>
        </tr>
      })
    }
    if (screen === 'priority' && key === 'priority-964' && support.priority?.rules?.length) {
      const teaasRule = findPriorityRuleBySegment(support.priority.rules, support.priority.leadTypes, 'teaas') || findPriorityRuleBySegment(support.priority.rules, support.priority.leadTypes, 'ind') || support.priority.rules[0]
      const rubricRows = formatPriorityRubricRows(teaasRule)
      if (rubricRows.length) {
        return rubricRows.map((row) => <tr key={row.factorCode}><td>{row.factorLabel}</td><td className="r">{row.maxPoints}</td><td>{row.ruleSummary}</td></tr>)
      }
    }
    if (screen === 'priority' && key === 'priority-1048' && support.priority) {
      const history = support.priority.history || []
      const findFuel = (record, test) => {
        const fuel = support.priority.fuels?.find((row) => test(`${row.code || ''} ${row.name || ''}`))
        return record.fuelPrices?.find((price) => price.fuelId === fuel?.id)?.benchmarkPrice ?? '—'
      }
      const formatDate = (date) => date ? new Date(`${String(date).slice(0,10)}T00:00:00`).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) : 'until changed'
      const dayBefore = (date) => { if(!date)return null;const day=new Date(`${String(date).slice(0,10)}T00:00:00Z`);day.setUTCDate(day.getUTCDate()-1);return day.toISOString().slice(0,10) }
      return history.map((record,index) => {
        const data = record.data || record
        const current = record.id === support.priority.basis?.id
        const newer = index>0 ? (history[index-1].data||history[index-1]) : null
        const intervalEnd = data.effectiveUntil || (newer ? dayBefore(newer.effectiveFrom) : null)
        const code = record.code || record.id?.slice(0,8) || '—'
        return <tr key={record.id} className={current?'on':''}>
          <td className="sno">{index+1}</td>
          <td className="nowrap"><button type="button" className="btn sm" onClick={()=>support.priority.editRecord(record)}>Edit</button></td>
          <td className="nowrap"><b>{formatDate(data.effectiveFrom)}</b> → <span className="muted">{formatDate(intervalEnd)}</span>{current&&<span className="pill active">in force</span>}<small className="muted" style={{display:'block'}}>{code}</small></td>
          <td className="nowrap">{data.priceMonth||'—'}</td>
          <td className="r mono">{data.lpgPricePerKg??'—'}</td>
          <td className="r mono">{findFuel(data,(v)=>/light diesel oil|\bLDO\b/i.test(v))}</td>
          <td className="r mono">{findFuel(data,(v)=>/furnace oil|\bFO\b/i.test(v))}</td>
          <td className="r mono">{findFuel(data,(v)=>/HSD|diesel/i.test(v))}</td>
          <td className="r mono">{findFuel(data,(v)=>/tyre pyrolysis/i.test(v))}</td>
          <td className="r mono">{findFuel(data,(v)=>/Indian coal/i.test(v))}</td>
          <td className="r mono">{data.liquidTransportPerUnit??'—'}</td>
          <td className="v7pbwhy">{data.reason||'—'}</td>
          <td className="nowrap">{record.createdBy||'—'}<small className="muted" style={{display:'block'}}>{record.createdAt?formatDateTime(record.createdAt):''}</small></td>
        </tr>
      })
    }
    if (module === 'leads' && support.lead) {
      const leadOptions = support.lead.options || {}
      const isUuid = (v) => typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v.trim())
      const label = (kind, id, fallbackName = '') => {
        if (id) {
          const rows = kind === 'states' ? (support.lead.states || []) : kind === 'employees' ? (support.lead.employees || []) : (leadOptions[kind] || [])
          const hit = rows.find((row) => row.id === id)
          if (hit?.name || hit?.fullName) return hit.name || hit.fullName
        }
        if (fallbackName && !isUuid(fallbackName)) return fallbackName
        if (id && !isUuid(id)) return id
        return '—'
      }
      const stageFor = (lead) => label('lead-stages', lead.stageId, lead.stageName)
      const ownerFor = (lead) => lead.ownerId ? (lead.ownerName || support.lead.employees.find((row) => row.id === lead.ownerId || row.userId === lead.ownerId)?.fullName || 'Unassigned') : 'Unassigned'
      const dateFor = (value) => {
        if (!value) return '—'
        const iso = String(value).slice(0, 10)
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
        if (!m) return iso
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        return `${m[3]}-${months[Number(m[2]) - 1] || m[2]}-${m[1]}`
      }
      const fmtNum = (v, digits = 0) => v == null || v === '' || !Number.isFinite(Number(v)) ? '—' : Number(v).toLocaleString('en-IN', { maximumFractionDigits: digits })
      const fmtRs = (v) => v == null || v === '' || !Number.isFinite(Number(v)) ? '—' : `₹${Number(v).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
      const scoreFor = (lead) => lead.score ?? lead.calculation?.score ?? '—'
      const priorityFor = (lead) => lead.priorityBand || lead.calculation?.priorityBand || ''
      const contactActions = (lead) => {
        const phone = String(lead.phone || '').trim()
        const digits = phone.replace(/\D/g, '')
        if (!digits) return null
        const internationalPhone = digits.length === 10 ? `91${digits}` : digits
        const telPhone = `${phone.startsWith('+') ? '+' : digits.length === 10 ? '+91' : ''}${digits}`
        const message = `Hello ${lead.contactName || 'there'}, this is ${user?.fullName || ''} from Clear Energy about ${lead.companyName || 'your enquiry'}.`
        const recordOutreach = (channel) => {
          if (!lead?.id || !canUseAction(user, 'leads', 'write')) return
          support.lead?.logContact?.(lead.id, {
            channel,
            direction: 'Outgoing',
            notes: `${channel} initiated from leads list (${lead.phone})`,
          })?.catch?.(() => {})
        }
        return <div style={{ marginTop: 4, whiteSpace: 'nowrap' }}>
          <a className="ico" href={`tel:${telPhone}`} title={`Call ${lead.phone}`} aria-label={`Call ${lead.contactName || lead.companyName}`} onClick={(event) => { event.stopPropagation(); recordOutreach('Call') }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.7a2 2 0 0 1 1.7 2z" /></svg>
          </a>
          <a className="ico wa" href={`https://wa.me/${internationalPhone}?text=${encodeURIComponent(message)}`} title={`WhatsApp ${lead.phone}`} aria-label={`Message ${lead.contactName || lead.companyName} on WhatsApp`} target="_blank" rel="noopener noreferrer" onClick={(event) => { event.preventDefault(); event.stopPropagation(); recordOutreach('WhatsApp'); window.dispatchEvent(new CustomEvent('grid:whatsapp-send', { detail: { recipientName: lead.contactName || lead.companyName, recipientPhone: internationalPhone, sourceModule: 'leads', relatedEntityId: lead.id, relatedEntityType: 'lead', defaultText: message } })) }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-1.6-.8-2.9-2-3.9-3.7-.1-.3 0-.4.1-.6l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" /></svg>
          </a>
        </div>
      }
      if (screen === 'lead-form' && key === 'lead-form-487') {
        const lines = values['lead-cylinder-lines'] || support.lead.detail?.cylinderLines || []
        const brands = (leadOptions.brands || []).filter((row) => row.active !== false)
        const cylinderTypes = (leadOptions['cylinder-types'] || []).filter((row) => row.active !== false)
        if (!lines.length) return <tr><td colSpan="8">Add a cylinder line to record this lead’s monthly volume.</td></tr>
        return lines.map((line, index) => <tr key={line.id || index}>
          <td><select className="select" value={line.brandId || ''} onChange={(event) => change(`lead-cylinder-${index}-brandId`, event.target.value, event)}><option value="">Select brand</option>{brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></td>
          <td><select className="select" value={line.cylinderTypeId || ''} onChange={(event) => change(`lead-cylinder-${index}-cylinderTypeId`, event.target.value, event)}><option value="">Select type</option>{cylinderTypes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></td>
          <td><input className="input" type="number" min="0" value={line.quantityPerMonth ?? ''} onChange={(event) => change(`lead-cylinder-${index}-quantityPerMonth`, event.target.value, event)} /></td>
          <td><input className="input" type="number" min="0" step="0.01" aria-label="Their price including GST per cylinder" placeholder="₹" value={line.customerPrice ?? ''} onChange={(event) => change(`lead-cylinder-${index}-customerPrice`, event.target.value, event)} /></td>
          <td><input className="input" type="number" min="0" step="0.01" aria-label="Their discount per cylinder" placeholder="₹" value={line.customerDiscount ?? ''} onChange={(event) => change(`lead-cylinder-${index}-customerDiscount`, event.target.value, event)} /></td>
          <td><input className="input" type="number" min="0" step="0.01" value={line.ourPrice ?? ''} onChange={(event) => change(`lead-cylinder-${index}-ourPrice`, event.target.value, event)} /></td>
          <td><input className="input" type="number" min="0" step="0.01" aria-label="Discount we offer per cylinder" value={line.ourDiscount ?? ''} onChange={(event) => change(`lead-cylinder-${index}-ourDiscount`, event.target.value, event)} /></td>
          <td><button type="button" className="btn sm" onClick={() => removeCylinderLine(index)}>Remove</button></td>
        </tr>)
      }
      if (screen === 'lead-detail' && key === 'lead-detail-664') {
        const visits = support.lead.related?.visits || []
        if (support.lead.loading) return <tr><td colSpan="5">Loading visits…</td></tr>
        if (support.lead.visitError) return <tr><td colSpan="5">{support.lead.visitError} <button type="button" className="btn sm" onClick={() => support.lead.loadDetail(support.lead.detail?.id).catch(() => {})}>Retry</button></td></tr>
        if (!visits.length) return <tr><td colSpan="5">No site visits recorded.</td></tr>
        return visits.map((visit) => {
          const minutes = visit.checkOutAt ? Math.max(0, Math.round((Date.parse(visit.checkOutAt) - Date.parse(visit.checkInAt)) / 60000)) : null
          const checkInLatitude = visit.checkInLatitude ?? visit.latitude ?? visit.checkInLocation?.latitude
          const checkInLongitude = visit.checkInLongitude ?? visit.longitude ?? visit.checkInLocation?.longitude
          const checkOutLatitude = visit.checkOutLatitude ?? visit.checkOutLocation?.latitude
          const checkOutLongitude = visit.checkOutLongitude ?? visit.checkOutLocation?.longitude
          const checkInCoordinates = checkInLatitude == null || checkInLongitude == null ? '—' : `${Number(checkInLatitude).toFixed(5)}, ${Number(checkInLongitude).toFixed(5)}`
          const checkOutCoordinates = checkOutLatitude == null || checkOutLongitude == null ? '—' : `${Number(checkOutLatitude).toFixed(5)}, ${Number(checkOutLongitude).toFixed(5)}`
          const employeeName = visit.employeeName || support.lead.employees.find((employee) => employee.id === visit.employeeId || employee.employeeId === visit.employeeId)?.fullName || '—'
          const outcomeName = visit.outcomeName || label('visit-outcomes', visit.outcomeId) || visit.outcome || 'Not recorded'
          const isManualPin = Boolean(visit.manualPin || visit.locationSource === 'manual')
          return <tr key={visit.id}>
            <td className="nowrap">{dateFor(visit.checkInAt)}<span className="sub">{employeeName}{minutes == null ? ' · In progress' : ` · ${Math.floor(minutes / 60)} h ${minutes % 60} m`}{isManualPin ? ' · Manual pin' : ''}</span></td>
            <td style={{ minWidth: 160, maxWidth: 260, verticalAlign: 'top' }}>
              <span className="mono nowrap">{visit.checkInAt ? new Date(visit.checkInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}</span>
              <span className="sub" style={{ display: 'block', whiteSpace: 'normal', overflowWrap: 'anywhere', wordBreak: 'break-word', lineHeight: 1.35 }}>
                {checkInCoordinates !== '—' ? <a className="mono" href={`https://www.google.com/maps?q=${encodeURIComponent(checkInCoordinates)}`} target="_blank" rel="noopener noreferrer" onClick={(ev) => ev.stopPropagation()}>{checkInCoordinates} ↗</a> : '—'}
                {visit.checkInAddress ? <span style={{ display: 'block', marginTop: 2, color: 'var(--muted,#6e7470)' }}>{visit.checkInAddress}</span> : null}
              </span>
            </td>
            <td style={{ minWidth: 160, maxWidth: 260, verticalAlign: 'top' }}>
              <span className="mono nowrap">{visit.checkOutAt ? new Date(visit.checkOutAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}</span>
              <span className="sub" style={{ display: 'block', whiteSpace: 'normal', overflowWrap: 'anywhere', wordBreak: 'break-word', lineHeight: 1.35 }}>
                {checkOutCoordinates !== '—' ? <a className="mono" href={`https://www.google.com/maps?q=${encodeURIComponent(checkOutCoordinates)}`} target="_blank" rel="noopener noreferrer" onClick={(ev) => ev.stopPropagation()}>{checkOutCoordinates} ↗</a> : '—'}
                {visit.checkOutLocation?.address ? <span style={{ display: 'block', marginTop: 2, color: 'var(--muted,#6e7470)' }}>{visit.checkOutLocation.address}</span> : null}
              </span>
            </td>
            <td>{visit.distanceMetres == null ? visit.insideRadius ? 'On site' : '—' : `${Math.round(visit.distanceMetres)} m from pin${visit.insideRadius ? ' · inside radius' : ' · outside radius'}`}{isManualPin ? <span className="sub">Manual pin flagged</span> : null}</td>
            <td>{outcomeName}<span className="sub">{visit.objectiveResult || visit.outsideRadiusReason || '—'}</span></td>
          </tr>
        })
      }
      if (screen === 'lead-followups' && key === 'lead-followups-281') {
        const taskRows = followUpRows()
        if (support.lead.loading) return <tr><td colSpan="10">Loading follow-ups…</td></tr>
        if (!taskRows.length) return <tr><td colSpan="10">No follow-ups match these filters.</td></tr>
        return taskRows.map(({ task, lead, dueDate, owner, stage }, index) => {
          const dueStatus = dueDate < new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date()) ? 'overdue' : ''
          const rowKey = task.id || lead.id
          const isPersistedTask = Boolean(task?.id && !String(task.id).startsWith('scheduled-'))
          const counts = resolveFollowUpActivityCounts(task, lead, followUpRemindSent[rowKey] || 0)
          const busy = followUpRemindBusyId === rowKey
          const sendReminder = async (event) => {
            event.stopPropagation()
            if (busy || !rowKey) return
            FollowUpRemindBusyId(rowKey)
            try {
              const payload = buildFollowUpReminderPayload({ task, lead, dueDate })
              await apiRequest('/reminders', { method: 'POST', body: payload })
              FollowUpRemindSent((old) => ({ ...old, [rowKey]: (old[rowKey] || 0) + 1 }))
              Toast(`Reminder sent for ${lead.companyName || 'lead'}.`)
              await support.lead?.refresh?.()
            } catch (err) {
              Toast(err?.payload?.error?.message || err?.message || 'Could not send follow-up reminder.')
            } finally {
              FollowUpRemindBusyId('')
            }
          }
          const completeFollowUp = async (event) => {
            event.stopPropagation()
            if (busy || !isPersistedTask) return
            FollowUpRemindBusyId(rowKey)
            try {
              await support.lead.completeTask(task.id, task.version)
              Toast(`Completed follow-up for ${lead.companyName || 'lead'} — next follow-up scheduled by stage.`)
            } catch (err) {
              Toast(err?.payload?.error?.message || err?.message || 'Could not complete follow-up task.')
            } finally {
              FollowUpRemindBusyId('')
            }
          }
          return <tr key={task.id} className="rw" onClick={() => navigate(`/lead/${encodeURIComponent(lead.id)}`)}>
            <td className="sno">{index + 1}</td>
            <td style={{ minWidth: 160, maxWidth: 240 }}><b>{lead.companyName}</b><span className="sub">{lead.code || lead.id} · {lead.city || '—'}</span></td>
            <td style={{ whiteSpace: 'nowrap' }}>{owner}</td>
            <td style={{ whiteSpace: 'nowrap' }}>{stage}</td>
            <td style={{ minWidth: 130 }}>{label('fuels', lead.fuelId)} · {crmRecords.monthlyConsumption(lead) ?? '—'}</td>
            <td className={`fu-due${dueStatus ? ` ${dueStatus}` : ''}`}>{dateFor(dueDate)}</td>
            <td style={{ whiteSpace: 'nowrap' }}>{dateFor(task.updatedAt || task.createdAt)}</td>
            <td className="num">{counts.comments || '—'}</td>
            <td className="num">{counts.reminders || '—'}</td>
            <td>
              <div style={{ display: 'inline-flex', justifyContent: 'flex-end', gap: 4, flexWrap: 'nowrap' }} onClick={(e) => e.stopPropagation()}>
                <button type="button" className="btn sm" disabled={busy || !canUseAction(user, 'leads', 'write')} onClick={sendReminder}>{busy ? '…' : 'Remind'}</button>
                {isPersistedTask && (
                  <button type="button" className="btn pri sm" disabled={busy || !canUseAction(user, 'tasks', 'write')} onClick={completeFollowUp}>Done</button>
                )}
                <button type="button" className="btn sm" onClick={() => navigate(isPersistedTask ? `/reminders?taskId=${encodeURIComponent(task.id)}` : `/reminders?leadId=${encodeURIComponent(lead.id)}`)}>Thread</button>
              </div>
            </td>
          </tr>
        })
      }
      const records = leadListRecords()
      const tableKey = screen === 'leads' ? 'leads-621' : screen === 'leads-retail' ? 'leads-retail-2931' : 'leads-teaas-3861'
      if (key === tableKey) {
        if (support.lead.loading) return <tr><td colSpan={metadata?.tables?.[0]?.columns || 15}>Loading leads…</td></tr>
        if (!records.length) return <tr><td colSpan={metadata?.tables?.[0]?.columns || 15}>No leads match these filters.</td></tr>
        const todayIso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
        const stagesList = leadOptions['lead-stages'] || []
        const dueStateFor = (lead) => {
          const st = stagesList.find((row) => row.id === lead.stageId)
          const stCode = String(st?.code || st?.name || '').toLowerCase()
          const open = st?.closesLead === false ? true : st?.closesLead === true ? false : !['won', 'lost'].includes(stCode)
          const due = lead.followUpDate ? String(lead.followUpDate).slice(0, 10) : ''
          if (!open || !due) return ''
          if (due < todayIso) return 'over'
          if (due === todayIso) return 'today'
          return ''
        }
        const downloadRowEstimate = (lead) => {
          const est = lead.calculation || {}
          try {
            const estRows = structuredExport.estimateRows(lead, est)
            const keys = [...new Set(estRows.flatMap((r) => Object.keys(r)))]
            const cols = keys.length ? keys.map((k) => ({ key: k, label: k })) : [{ key: 'Field', label: 'Field' }]
            const csv = structuredExport.csv(cols, estRows)
            const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }))
            const a = document.createElement('a')
            a.href = url
            a.download = `Estimate-${lead.code || lead.id}.csv`
            document.body.appendChild(a)
            a.click()
            a.remove()
            setTimeout(() => URL.revokeObjectURL(url), 1000)
            Toast(`Downloaded estimate for ${lead.companyName || lead.code || 'lead'}`)
          } catch (err) {
            Toast(err?.message || 'Estimate is not ready for this lead yet.')
          }
        }
        const rowActionMenu = (lead, rowIndex = 0, totalRows = 0) => {
          const isOpen = openLeadMenuId === lead.id
          const openUp = totalRows >= 3 && rowIndex >= totalRows - 2
          const phoneRaw = String(lead.phone || '').trim()
          const digits = phoneRaw.replace(/\D/g, '')
          const intlPhone = digits.length === 10 ? `91${digits}` : digits
          const telPhone = digits ? `${phoneRaw.startsWith('+') ? '+' : digits.length === 10 ? '+91' : ''}${digits}` : ''
          const firstName = String(lead.contactName || '').trim().split(/\s+/)[0] || 'contact'
          const waMsg = `Hello ${lead.contactName || 'there'}, this is ${user?.fullName || ''} from Clear Energy about LPG for ${lead.companyName || 'your plant'}.`
          const logRowOutreach = (channel) => {
            if (!lead?.id || !canUseAction(user, 'leads', 'write')) return
            support.lead?.logContact?.(lead.id, {
              channel,
              direction: 'Outgoing',
              notes: `${channel} initiated from leads row menu (${lead.phone || ''})`,
            })?.catch?.(() => {})
          }
          return <td onClick={(event) => event.stopPropagation()}>
            <div className="menu">
              <span
                className="ico v4menu-b"
                role="button"
                tabIndex={0}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-label={`Actions for ${lead.companyName || lead.code || 'lead'}`}
                title="More actions"
                onClick={(event) => {
                  event.stopPropagation()
                  OpenLeadMenuId((cur) => cur === lead.id ? '' : lead.id)
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    event.stopPropagation()
                    OpenLeadMenuId((cur) => cur === lead.id ? '' : lead.id)
                  } else if (event.key === 'Escape' && isOpen) {
                    OpenLeadMenuId('')
                  }
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="5" cy="12" r="1.6" fill="currentColor" />
                  <circle cx="12" cy="12" r="1.6" fill="currentColor" />
                  <circle cx="19" cy="12" r="1.6" fill="currentColor" />
                </svg>
              </span>
              {isOpen && (
                <div className={openUp ? 'dropdown v4dd drop-up' : 'dropdown v4dd'} role="menu" onClick={(event) => event.stopPropagation()}>
                  <div role="menuitem" tabIndex={0} onClick={() => { OpenLeadMenuId(''); navigate(`/lead/${encodeURIComponent(lead.id)}`) }}>Open lead page</div>
                  <div role="menuitem" tabIndex={0} onClick={() => { OpenLeadMenuId(''); navigate(`/lead/${encodeURIComponent(lead.id)}/edit`) }}>Edit lead</div>
                  <div role="menuitem" tabIndex={0} onClick={() => { OpenLeadMenuId(''); navigate(`/task/new?leadId=${encodeURIComponent(lead.id)}`) }}>Create follow-up task</div>
                  <div role="menuitem" tabIndex={0} onClick={() => { OpenLeadMenuId(''); navigate(`/lead/${encodeURIComponent(lead.id)}/follow-ups`) }}>Open follow-up thread</div>
                  <div role="menuitem" tabIndex={0} onClick={() => { OpenLeadMenuId(''); navigate(`/lead/${encodeURIComponent(lead.id)}/proposal/new`) }}>Generate proposal</div>
                  <div role="menuitem" tabIndex={0} onClick={() => { OpenLeadMenuId(''); downloadRowEstimate(lead) }}>Download estimate</div>
                  {digits ? (
                    <>
                      <hr />
                      <a role="menuitem" href={`tel:${telPhone}`} onClick={() => { OpenLeadMenuId(''); logRowOutreach('Call') }}>Call {firstName}</a>
                      <div role="menuitem" tabIndex={0} onClick={() => { OpenLeadMenuId(''); window.dispatchEvent(new CustomEvent('grid:whatsapp-send', { detail: { recipientName: lead.contactName || lead.companyName, recipientPhone: intlPhone, sourceModule: 'leads', relatedEntityId: lead.id, relatedEntityType: 'lead', defaultText: waMsg } })) }}>Send via Grid WhatsApp</div>
                      <a role="menuitem" href={`https://wa.me/${intlPhone}?text=${encodeURIComponent(waMsg)}`} target="_blank" rel="noopener noreferrer" onClick={() => { OpenLeadMenuId(''); logRowOutreach('WhatsApp') }}>WhatsApp Web (external)</a>
                    </>
                  ) : null}
                  {canUseAction(user, 'leads', 'delete') && (
                    <>
                      <hr />
                      <div
                        role="menuitem"
                        tabIndex={0}
                        className="danger"
                        onClick={() => {
                          OpenLeadMenuId('')
                          Dialog({
                            kind: 'confirm',
                            title: 'Move lead to trash?',
                            message: `Move ${lead.companyName || 'this lead'} to Trash? Trash is retained for 30 days.`,
                            onConfirm: async () => {
                              await support.lead.remove(lead.id, lead.version)
                              Toast('Lead moved to Trash')
                            },
                          })
                        }}
                      >
                        Move to trash
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </td>
        }
        if (screen === 'leads-retail') return records.map((lead, index) => {
          const dueState = dueStateFor(lead)
          const score = scoreFor(lead)
          const scoreNumber = Number(score)
          const priority = priorityFor(lead)
          const priorityClass = String(priority).toLowerCase() === 'high' ? 'pill hot' : String(priority).toLowerCase() === 'medium' ? 'pill warm' : 'pill cold'
          return <tr key={lead.id} data-lid={lead.id} className={dueState || undefined} onClick={() => { OpenLeadMenuId(''); navigate(`/lead/${encodeURIComponent(lead.id)}`) }}>
            <td className="sno">{index + 1}</td>
            <td><b className="co">{lead.companyName}</b><span className="sub mono">{lead.code || lead.id}</span></td>
            <td>{lead.city || '—'}<span className="sub">{label('states', lead.stateId, lead.stateName)}</span></td>
            <td>{label('retail-business-types', lead.retailBusinessTypeId, lead.equipmentSummary || lead.equipment?.[0]?.otherName)}</td>
            <td>{(lead.cylinderLines || []).map((line) => `${line.quantityPerMonth ?? line.cylindersPerMonth ?? line.quantity ?? ''} ${label('cylinder-types', line.cylinderTypeId, line.cylinderType)}`).filter((s) => s.trim() && s.trim() !== '—').join(' · ') || '—'}</td>
            <td>{(lead.cylinderLines || []).map((line) => line.brandId ? label('brands', line.brandId, line.otherBrandName) : (line.otherBrandName || line.supplierName)).filter((s) => s && s !== '—').join(' · ') || '—'}</td>
            <td className="r num">{fmtRs(lead.calculation?.annualRevenue)}</td>
            <td className="r num"><b>{score}</b>{Number.isFinite(scoreNumber) ? <span className="scorebar" aria-label={`Score ${score} of 100`}><i style={{ width: `${Math.max(0, Math.min(100, scoreNumber))}%` }} /></span> : null}{priority ? <span className={priorityClass}>{priority}</span> : null}</td>
            <td className="nowrap"><span className="pill stage">{stageFor(lead)}</span></td>
            <td className={dueState === 'over' ? 'nowrap due-over' : dueState === 'today' ? 'nowrap due-today' : 'nowrap'}>{dateFor(lead.followUpDate)}{dueState ? <span className="sub">{dueState === 'over' ? 'overdue' : 'today'}</span> : null}</td>
            <td>{ownerFor(lead)}<span className="sub">{label('states', lead.stateId, lead.stateName)}</span></td>
            {rowActionMenu(lead, index, records.length)}
          </tr>
        })
        if (screen === 'leads-teaas') return records.map((lead, index) => {
          const dueState = dueStateFor(lead)
          const score = scoreFor(lead)
          const scoreNumber = Number(score)
          const priority = priorityFor(lead)
          const priorityClass = String(priority).toLowerCase() === 'high' ? 'pill hot' : String(priority).toLowerCase() === 'medium' ? 'pill warm' : 'pill cold'
          const steamT = String(lead.steamTariff || '').trim()
          const heatT = String(lead.heatTariff || '').trim()
          const tariffTxt = [steamT ? `₹${fmtNum(steamT)}/t` : '', heatT ? `₹${heatT}/Mcal` : ''].filter(Boolean).join(' · ') || '—'
          return <tr key={lead.id} data-lid={lead.id} className={dueState || undefined} onClick={() => { OpenLeadMenuId(''); navigate(`/lead/${encodeURIComponent(lead.id)}`) }}>
            <td className="sno">{index + 1}</td>
            <td><b className="co">{lead.companyName}</b><span className="sub mono">{lead.code || lead.id}</span></td>
            <td>{lead.city || '—'}<span className="sub">{label('states', lead.stateId, lead.stateName)}</span></td>
            <td>{label('plant-types', lead.plantTypeId, lead.plantTypeName || lead.otherPlantType)}</td>
            <td>{(lead.thermalEquipment || []).map((item) => label('equipment-types', item.equipmentTypeId, item.otherName || item.name)).filter((s) => s && s !== '—').join(' · ') || '—'}</td>
            <td className="r num">{Number(lead.calculation?.heatKcalPerHour) > 0 ? fmtNum(lead.calculation.heatKcalPerHour) : '—'}</td>
            <td>{label('fuels', lead.fuelId, lead.fuelName)}</td>
            <td>{tariffTxt}</td>
            <td className="r num">{fmtRs(lead.calculation?.monthlySavings)}</td>
            <td className="r num"><b>{score}</b>{Number.isFinite(scoreNumber) ? <span className="scorebar" aria-label={`Score ${score} of 100`}><i style={{ width: `${Math.max(0, Math.min(100, scoreNumber))}%` }} /></span> : null}{priority ? <span className={priorityClass}>{priority}</span> : null}</td>
            <td className="nowrap"><span className="pill stage">{stageFor(lead)}</span></td>
            <td className={dueState === 'over' ? 'nowrap due-over' : dueState === 'today' ? 'nowrap due-today' : 'nowrap'}>{dateFor(lead.followUpDate)}{dueState ? <span className="sub">{dueState === 'over' ? 'overdue' : 'today'}</span> : null}</td>
            <td>{ownerFor(lead)}<span className="sub">{label('states', lead.stateId, lead.stateName)}</span></td>
            {rowActionMenu(lead, index, records.length)}
          </tr>
        })
        return records.map((lead, index) => {
          const dueState = dueStateFor(lead)
          const score = scoreFor(lead)
          const scoreNumber = Number(score)
          const priority = priorityFor(lead)
          const priorityClass = String(priority).toLowerCase() === 'high' ? 'pill hot' : String(priority).toLowerCase() === 'medium' ? 'pill warm' : 'pill cold'
          const monthlyL = crmRecords.monthlyConsumption(lead)
          const hours = Number(lead.operatingHoursPerDay || 0)
          const days = Number(lead.workingDaysPerMonth || 30)
          const lph = lead.calculation?.liquidFuelPerHour ?? (monthlyL != null && hours > 0 && days > 0 ? Number(monthlyL) / days / hours : null)
          const kgph = lead.calculation?.lpgKgPerHour
          const savingPct = lead.calculation?.savingPercent
          const savingHr = lead.calculation?.hourlySavings
          const fuelUnit = lead.calculation?.fuelUnitCode || 'L'
          return <tr key={lead.id} data-lid={lead.id} className={dueState || undefined} onClick={() => { OpenLeadMenuId(''); navigate(`/lead/${encodeURIComponent(lead.id)}`) }}>
            <td className="sno">{index + 1}</td>
            <td><b className="co">{lead.companyName}</b><span className="sub mono">{lead.code || lead.id}</span></td>
            <td>{lead.city || '—'}<span className="sub">{label('states', lead.stateId, lead.stateName)}</span></td>
            <td>{label('plant-types', lead.plantTypeId, lead.plantTypeName || lead.otherPlantType)}</td>
            <td>{lead.contactName || '—'}<span className="sub">{lead.designation || ''}</span>{contactActions(lead)}</td>
            <td className="nowrap">
              {label('fuels', lead.fuelId, lead.fuelName || lead.otherFuel)}
              {lead.customerFuelPrice != null && lead.customerFuelPrice !== '' && Number(lead.customerFuelPrice) > 0 ? (
                <span className="sub">₹{fmtNum(lead.customerFuelPrice)}/{fuelUnit} own price</span>
              ) : null}
            </td>
            <td className="r num">{fmtNum(monthlyL)}{lph != null && Number.isFinite(Number(lph)) ? <span className="sub">{fmtNum(lph, 0)} {fuelUnit}/hr</span> : null}</td>
            <td className="r num">{lead.operatingHoursPerDay || '—'}</td>
            <td className="r num">{fmtNum(lead.calculation?.lpgKgPerMonth)}{kgph != null && Number.isFinite(Number(kgph)) ? <span className="sub">{fmtNum(kgph, 0)} kg/hr</span> : null}</td>
            <td className="r num">{fmtRs(lead.calculation?.monthlySavings)}{savingPct != null && Number.isFinite(Number(savingPct)) ? <span className="sub">{savingHr != null ? `${fmtRs(savingHr)}/hr · ` : ''}{Number(savingPct).toFixed(1)}%</span> : null}</td>
            <td className="r num">
              <b title="Current lead score">{score}</b>
              {Number.isFinite(scoreNumber) ? <span className="scorebar" aria-label={`Score ${score} of 100`}><i style={{ width: `${Math.max(0, Math.min(100, scoreNumber))}%` }} /></span> : null}
              {priority ? <span className={priorityClass}>{priority}</span> : null}
            </td>
            <td className="nowrap"><span className="pill stage">{stageFor(lead)}</span></td>
            <td className={dueState === 'over' ? 'nowrap due-over' : dueState === 'today' ? 'nowrap due-today' : 'nowrap'}>{dateFor(lead.followUpDate)}{dueState ? <span className="sub">{dueState === 'over' ? 'overdue' : 'today'}</span> : null}</td>
            <td>{ownerFor(lead)}<span className="sub">{label('states', lead.stateId, lead.stateName)}</span></td>
            {rowActionMenu(lead, index, records.length)}
          </tr>
        })
      }
    }
    let children = Children.toArray(fragment.props.children)
    const sorting = state.sort[module]
    if (sorting) {
      const normalize = (text) =>
        String(text)
          .replace(/[▾▴↕↑↓]/g, '')
          .trim()
          .toLowerCase()
      const table = metadata?.tables.find((t) => t.bodyKey === key)
      const column = table?.headers.findIndex((h) => normalize(h) === normalize(sorting.column)) ?? -1
      const text = (node) =>
        node == null || typeof node === 'boolean'
          ? ''
          : typeof node === 'string' || typeof node === 'number'
            ? String(node)
            : Array.isArray(node)
              ? node.map(text).join(' ')
              : text(node.props?.children)
      if (column >= 0)
        children = children.slice().sort((a, b) => {
          const x = text(Children.toArray(a.props?.children)[column]),
            y = text(Children.toArray(b.props?.children)[column])
          const nx = Number(x.replace(/[₹,%\s]/g, '')),
            ny = Number(y.replace(/[₹,%\s]/g, ''))
          return (
            (Number.isFinite(nx) && Number.isFinite(ny)
              ? nx - ny
              : x.localeCompare(y, 'en', { numeric: true, sensitivity: 'base' })) * sorting.order
          )
        })
    }
    const table = metadata?.tables?.[0],
      added = state.records[module] || []
    if (!added.length || !table || table.bodyKey !== key) return children
    return [
      ...children,
      ...added.map((record) => (
        <tr className="native-custom-row" key={record.id}>
          <td>
            <button
              onClick={() =>
                navigate(
                  '/' +
                    ({ leads: 'lead', vendors: 'vendor', tasks: 'task', people: 'people' }[module] ||
                      module) +
                    '/' +
                    record.id,
                )
              }
            >
              {record.name}
            </button>
          </td>
          {Array.from({ length: Math.max(0, (table.columns || 4) - 1) }, (_, index) => (
            <td key={index}>
              {index === 0 ? record.status : Object.values(record.values || {})[index] || '—'}
            </td>
          ))}
        </tr>
      )),
    ]
  }
  function boardColumn(key, title, fragment) {
    if (screen === 'task-filters' && support.task) {
      const column = title.startsWith('This Week') ? 'week' : title.startsWith('In Progress') ? 'progress' : title.startsWith('Done') ? 'done' : 'todo'
      const children = Children.toArray(fragment?.props?.children)
      const headerKey = children[0]?.props?.['data-native-key']
      const rawHeader = children[0]
      const isCollapsed = Boolean(headerKey && state.folded[headerKey])
      const header = rawHeader ? (
        <h4
          key={headerKey || column}
          className={`colm-hdr${isCollapsed ? ' is-collapsed' : ''}`}
          data-native-key={headerKey}
          aria-expanded={!isCollapsed}
          onClick={(event) => headerKey && dispatch({ type: 'fold', key: headerKey })}
        >
          {rawHeader.props?.children}
          <button
            type="button"
            className="colm-chev"
            aria-label={isCollapsed ? `Expand ${column} column` : `Collapse ${column} column`}
            aria-expanded={!isCollapsed}
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              if (headerKey) dispatch({ type: 'fold', key: headerKey })
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={isCollapsed ? 'm9 6 6 6-6 6' : 'm6 9 6 6 6-6'} />
            </svg>
          </button>
        </h4>
      ) : null
      if (headerKey && state.folded[headerKey]) {
        return <>{header}</>
      }
      const columnTasks = taskRows.filter((task) => taskBoardColumn(task, support.task.statuses) === column)
      if (support.task.loading && !support.task.tasks.length) {
        return <>{header}{column === 'todo' ? <div className="muted">Loading tasks…</div> : null}</>
      }
      return <>{header}{support.task.error && !support.task.tasks.length ? <div className="muted" role="alert">{support.task.error}</div> : columnTasks.length ? columnTasks.map((task) => taskCard(task)) : <div className="muted">No tasks match these filters.</div>}</>
    }
    const added = state.records.tasks || []
    if (!title.startsWith('To-Do')) return fragment
    return (
      <>
        {fragment}
        {added.map((r) => (
          <div className="tc" key={r.id} role="button" tabIndex={0} onClick={() => navigate('/task/' + r.id)}>
            <div className="tt">{r.name}</div>
            <div className="mod">Modified: {formatDateTime(r.createdAt)}</div>
            <div className="mt">
              <span className="pr Medium">{r.values.Priority || 'Medium'}</span>
            </div>
            <div className="ft">{r.status}</div>
          </div>
        ))}
      </>
    )
  }
  function taskCard(task) {
    const priority = taskPriority(task, support.task?.priorities) || 'Medium'
    const priorityClass = ['Urgent', 'High', 'Medium', 'Low'].find((value) => value.toLowerCase() === priority.toLowerCase()) || 'Medium'
    const age = taskAgeDays(task, taskToday)
    const due = taskLocalDate(task.dueDate)
    const modified = taskLocalDate(task.updatedAt || task.createdAt)
    const employee = (support.task?.employees || []).find((row) => (task.assigneeIds || []).includes(row.id))
    const initials = (employee?.fullName || '').trim().split(/\s+/).filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    const comments = (support.task?.comments || []).filter((row) => row.entityId === task.id && (!row.entityType || row.entityType === 'tasks')).length
    const reminders = (support.task?.reminders || []).filter((row) => row.entityId === task.id && (!row.entityType || row.entityType === 'tasks') && row.status !== 'cancelled').length
    const overdue = due && due < taskToday && taskBoardColumn(task, support.task?.statuses) !== 'done'
    const avatarColors = ['#3B82F6', '#A855F7', '#0F766E', '#C2410C', '#6D5AE6', '#D9534F', '#087F8C', '#B01854']
    const avatarColor = avatarColors[[...(employee?.id || employee?.fullName || '')].reduce((sum, character) => sum + character.charCodeAt(0), 0) % avatarColors.length]
    const dateLabel = (value) => value ? new Date(`${value}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'No due date'
    return <div className="tc" key={task.id} role="button" tabIndex={0} data-t={task.id} onClick={() => navigate(`/task/${encodeURIComponent(task.id)}`)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') navigate(`/task/${encodeURIComponent(task.id)}`) }}>
      <button className="qb" type="button" title="Send reminder" aria-label={`Send reminder for ${task.title}`} onClick={(event) => { event.preventDefault(); event.stopPropagation(); if (!['admin', 'manager'].includes(String(user?.roleCode || '').toLowerCase())) { Toast('Only managers and admins can send reminders.'); return } navigate(`/task/${encodeURIComponent(task.id)}?remind=1`) }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" /></svg>
      </button>
      <div className="tt">{task.title || 'Untitled task'}</div>
      <div className="mod">Modified: {dateLabel(modified)}</div>
      <div className="mt"><span className={`pr ${priorityClass}`}>{priority}</span><span className={`age${age > 30 ? ' old' : ''}`} title={`Created ${dateLabel(taskLocalDate(task.createdAt))}`}>{age} d old</span></div>
      <div className="ft"><span className={`due${overdue ? ' over' : ''}`}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>{dateLabel(due)}</span><span className="sp" /><span className="icc" style={{ opacity: comments ? 1 : 0.45 }} title="Comments"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>{comments}</span><span className={`icc${reminders ? ' bl' : ''}`} style={{ opacity: reminders ? 1 : 0.45 }} title="Reminders sent"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"/></svg>{reminders}</span><span className="avs">{(task.assigneeIds || []).map((id) => { const person = support.task.employees.find((row) => row.id === id); return <span className="avt" key={id} title={person?.fullName || 'Unavailable assignee'} style={{ background: peopleData.avatarColorFor(person || {id}), width:'22px',height:'22px',fontSize:'8px' }}>{peopleData.initialsFor(person?.fullName)}</span> })}</span></div>
    </div>
  }
  const dashNumber = (value) => Number(value || 0).toLocaleString('en-IN')
  const dashMoney = (value) => {
    const amount = Number(value || 0)
    if (amount >= 10000000) return `₹${(amount / 10000000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Cr`
    if (amount >= 100000) return `₹${(amount / 100000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} L`
    return `₹${Math.round(amount).toLocaleString('en-IN')}`
  }
  const dashTrend = (metric, money = false) => {
    if (!metric) return dashboardLoading ? '…' : '—'
    const pct = metric.percent ?? metric.changePercent
    if (metric.previous === 0 || metric.previous == null || pct == null || !Number.isFinite(Number(pct))) return '—'
    const arrow = pct >= 0 ? '▲' : '▼'
    return `${arrow} ${Math.abs(Number(pct))} %`
  }
  const dashPeriodLabel = () => {
    if (!dashboard?.period?.from || !dashboard?.period?.to) return dashboardLoading ? 'Loading current period…' : 'Period unavailable'
    const format = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    return dashboard.period.from === dashboard.period.to ? format(dashboard.period.from) : `${format(dashboard.period.from)} – ${format(dashboard.period.to)}`
  }
  const dashDateLimits = () => {
    const max = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
    const min = new Date(`${max}T00:00:00Z`)
    min.setUTCMonth(min.getUTCMonth() - 12)
    return { min: min.toISOString().slice(0, 10), max }
  }
  const fieldActivityDateLimits = () => {
    const max = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
    const min = new Date(`${max}T00:00:00Z`)
    min.setUTCDate(min.getUTCDate() - 366)
    return { min: min.toISOString().slice(0, 10), max }
  }
  const fieldActivityMapPin = (index) => {
    const projected = projectFieldMapLocations(fieldActivity?.locations, 5)[index]
    const location = projected?.point
    if (!location) return null
    const summary = (fieldActivity?.summaries || []).find((row) => row.employeeId === location.employeeId)
    const employeeName = summary?.name || (location.employeeId === user?.employeeId ? user?.fullName : null) || 'Employee'
    const activeVisit = (summary?.visitRecords || fieldActivity?.visits || []).find((visit) => visit.employeeId === location.employeeId && !visit.checkOutAt)
    const lead = fieldActivity?.leads?.find((row) => row.id === activeVisit?.leadId)
    const ageMinutes = Math.max(0, (Date.now() - Date.parse(location.timestamp)) / 60000)
    const stateClass = activeVisit ? 'pin st-visit on' : ageMinutes > 30 ? 'pin st-off' : 'pin st-idle'
    const coordinates = `${Number(location.latitude).toFixed(5)}, ${Number(location.longitude).toFixed(5)}`
    return { id: location.employeeId, initials: employeeName.split(/\s+/).filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase(), className: stateClass, style: projected.style, ariaLabel: `${employeeName}, ${activeVisit ? `On a visit${lead?.companyName ? ` at ${lead.companyName}` : ''}` : ageMinutes > 30 ? 'No recent signal' : 'Latest GPS location'}, ${coordinates}${location.accuracyMetres == null ? '' : `, accuracy ${Math.round(Number(location.accuracyMetres))} m`}`, coordinates }
  }
  const formatMinutesHM = (mins) => {
    const total = Math.max(0, Math.round(Number(mins || 0)))
    if (total < 60) return `${total} min`
    return `${Math.floor(total / 60)} h ${total % 60} m`
  }
  const fieldAttentionItems = useMemo(() => {
    return (fieldActivity?.summaries || [])
      .filter((s) => (s.unplannedStops || []).length > 0 || s.missingSignal)
      .map((s) => {
        if ((s.unplannedStops || []).length > 0) {
          const stop = s.unplannedStops[0]
          return { employeeId: s.employeeId, label: `${s.name} · stopped ${Math.round(Number(stop?.minutes || 0))} min, no customer nearby` }
        }
        const mins = s.signalAgeMinutes != null ? ` for ${Math.round(Number(s.signalAgeMinutes))} min` : ''
        return { employeeId: s.employeeId, label: `${s.name} · no location${mins}` }
      })
  }, [fieldActivity?.summaries])
  const fieldActivityVisitForSlot = (slot) => (fieldActivity?.visits || [])
    .filter((v) => screen !== 'field-activity' || !selectedFieldEmployeeId || v.employeeId === selectedFieldEmployeeId)
    .slice()
    .sort((a, b) => String(a.checkInAt || '').localeCompare(String(b.checkInAt || '')))[slot]
  const filteredFieldLocations = useMemo(() => {
    const summaries = fieldActivity?.summaries || []
    const visits = fieldActivity?.visits || []
    const locations = fieldActivity?.locations || []
    const activeVisitSet = new Set(visits.filter((v) => !v.checkOutAt && v.status === 'active').map((v) => v.employeeId))
    const summaryById = new Map(summaries.map((s) => [s.employeeId, s]))
    const query = String(fieldSearch || '').trim().toLowerCase()
    const statusFilter = String(fieldStatus || '').trim().toLowerCase()
    return locations.filter((loc) => {
      const sum = summaryById.get(loc.employeeId)
      const name = loc.name || sum?.name || ''
      if (query && !`${name} ${sum?.roleName || ''}`.toLowerCase().includes(query)) return false
      if (statusFilter && (loc.status || 'offline').toLowerCase() !== statusFilter) return false
      if (fieldChipFilter === 'visit') return activeVisitSet.has(loc.employeeId)
      if (fieldChipFilter === 'travel') return loc.status === 'live' && !activeVisitSet.has(loc.employeeId)
      if (fieldChipFilter === 'flag') return (sum?.unplannedStops?.length || 0) > 0 || loc.status === 'stale' || loc.status === 'offline' || !!sum?.missingSignal
      return true
    })
  }, [fieldActivity, fieldSearch, fieldStatus, fieldChipFilter])
  const fieldActivityCards = useMemo(() => {
    const summaries = fieldActivity?.summaries || []
    const visits = fieldActivity?.visits || []
    const locations = fieldActivity?.locations || []
    const locById = new Map(locations.map((l) => [l.employeeId, l]))
    const activeVisitById = new Map(visits.filter((v) => !v.checkOutAt && v.status === 'active').map((v) => [v.employeeId, v]))
    const leadsById = new Map((fieldActivity?.leads || []).map((l) => [l.id, l]))
    const query = String(fieldSearch || '').trim().toLowerCase()
    const statusFilter = String(fieldStatus || '').trim().toLowerCase()
    return summaries
      .filter((row) => {
        const loc = locById.get(row.employeeId)
        const locStatus = (loc?.status || 'offline').toLowerCase()
        if (query && !`${row.name || ''} ${row.roleName || ''}`.toLowerCase().includes(query)) return false
        if (statusFilter && locStatus !== statusFilter) return false
        if (fieldChipFilter === 'visit') return activeVisitById.has(row.employeeId)
        if (fieldChipFilter === 'travel') return locStatus === 'live' && !activeVisitById.has(row.employeeId)
        if (fieldChipFilter === 'flag') return (row.unplannedStops?.length || 0) > 0 || locStatus === 'stale' || locStatus === 'offline' || !!row.missingSignal
        return true
      })
      .map((row) => {
        const loc = locById.get(row.employeeId)
        const activeVisit = activeVisitById.get(row.employeeId)
        const lead = activeVisit ? leadsById.get(activeVisit.leadId) : null
        const status = activeVisit ? 'On a visit' : loc?.status === 'live' ? 'Travelling' : loc?.status === 'stationary' ? 'Stationary' : loc?.status === 'stale' ? 'Stale signal' : 'Offline'
        const pillClass = activeVisit ? 'st-visit' : loc?.status === 'live' ? 'st-travel' : (loc?.status === 'stale' || loc?.status === 'offline') ? 'st-off' : 'st-idle'
        const initials = (row.name || 'E').split(/\s+/).filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
        const updated = loc?.capturedAt ? `Updated ${new Date(loc.capturedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : row.attendance?.checkInAt ? `Checked in ${new Date(row.attendance.checkInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'No GPS signal'
        return {
          employeeId: row.employeeId,
          name: row.name || 'Employee',
          role: row.roleName || 'Field member',
          initials,
          status,
          pillClass,
          where: lead?.companyName || (loc?.latitude != null ? `${Number(loc.latitude).toFixed(4)}, ${Number(loc.longitude).toFixed(4)}` : 'Location unavailable'),
          since: updated,
          distance: `${Number(row.recordedDistanceKm || 0).toFixed(1)} km`,
          visitsLabel: `Visits ${row.completedVisits || 0} of ${row.visits || 0}`,
          selected: row.employeeId === selectedFieldEmployeeId,
        }
      })
  }, [fieldActivity, fieldSearch, fieldStatus, fieldChipFilter, selectedFieldEmployeeId])
  const dashSixMonthsList = useMemo(() => {
    const all = dashboard?.leadSeries || []
    return [...all.slice(-6), ...Array.from({ length: Math.max(0, 6 - all.length) }, () => null)]
  }, [dashboard?.leadSeries])
  const dashSixMonths = () => dashSixMonthsList
  const dashCharts = useMemo(() => {
    const lineMax = Math.max(1, ...dashSixMonthsList.flatMap((month) => [Number(month?.created || 0), Number(month?.won || 0)]))
    const lineFor = (fieldName) => dashSixMonthsList.map((month, index) => `${24 + index * 104.8},${154 - Number(month?.[fieldName] || 0) / lineMax * 132}`).join(' ')
    const sparkFor = (fieldName) => {
      const values = dashSixMonthsList.map((month) => Number(month?.[fieldName] || 0))
      const max = Math.max(1, ...values)
      return values.map((value, index) => `${index * 17.6},${22 - value / max * 20}`).join(' ')
    }
  return {
      line: { created: lineFor('created'), won: lineFor('won') },
      spark: {
        leadsCreated: sparkFor('leadsCreated'),
        proposalsSent: sparkFor('proposalsSent'),
        won: sparkFor('won'),
        annualSaving: sparkFor('annualSaving'),
      },
    }
  }, [dashSixMonthsList])
  const dashLinePoints = (fieldName) => dashCharts.line[fieldName] || ''
  const dashSparkline = (fieldName) => dashCharts.spark[fieldName] || ''
  const dashPipelineRows = () => {
    if (!dashboard) return <div className="v4fr"><span>{dashboardLoading ? 'Loading…' : '—'}</span></div>
    const rows = dashboard.pipelineByStage || []
    const max = Math.max(1, ...rows.map((row) => Number(row.count || 0)))
    const colors = ['#86b59c', '#68a083', '#4a8a69', '#2f7051', '#1b5e3f', '#0f3d27', '#c9a14a', '#b5462b']
    return rows.length ? rows.map((row, index) => {
      const previous = index ? Number(rows[index - 1].count || 0) : null
      const percent = previous ? Math.round(Number(row.count || 0) * 100 / previous) : null
      return <div className="v4fr" key={row.id || row.name}>
        <span>{row.name}</span><div><i style={{ width: `${Math.max(0, Number(row.count || 0) / max * 100)}%`, background: colors[index % colors.length] }} /></div>
        <b>{dashNumber(row.count)}</b><small>{percent == null ? '' : `${percent} %`}</small>
      </div>
    }) : <div className="v4fr"><span>No leads</span><b>0</b></div>
  }
  const dashTaskBars = () => {
    const rows = dashboard?.taskStatuses || []
    if (!dashboard) return <div className="muted">{dashboardLoading ? 'Loading task data…' : 'Task data unavailable.'}</div>
    const max = Math.max(1, ...rows.map((row) => Number(row.count || 0)))
    const colors = ['#6E7470', '#C9A14A', '#0F4A3A', '#2E7D4F']
    return rows.map((row, index) => {
      const height = Number(row.count || 0) / max * 100
      const overdueHeight = row.count ? Number(row.overdue || 0) / Number(row.count) * height : 0
      return <a href="#" className="v4bc" key={row.key} title={`${row.label} · ${row.count}${row.overdue ? ` · ${row.overdue} overdue` : ''}`} onClick={(event) => { event.preventDefault(); navigate('task-filters') }}>
        <div className="v4bp"><i style={{ height: `${height}%`, background: colors[index % colors.length] }} />{row.overdue > 0 && <i className="ov" style={{ height: `${overdueHeight}%` }} />}</div>
        <b>{dashNumber(row.count)}</b><small>{row.label}</small>
      </a>
    })
  }
  const dashUpcomingLeaves = () => {
    const rows = dashboard?.upcomingLeaves || []
    return rows.length ? rows.map((leave) => {
      const date = new Date(`${leave.fromDate}T12:00:00`)
      const day = date.toLocaleDateString('en-GB', { day: 'numeric' })
      const month = date.toLocaleDateString('en-GB', { month: 'short' })
      const initials = String(leave.employee || '').split(/\s+/).filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
      const details = `${leave.leaveType} · ${leave.days} day${leave.days === 1 ? '' : 's'}`
      return <a href="#" className="v4wk" data-dblv={leave.id} key={leave.id} onClick={(event) => { event.preventDefault(); navigate('people:leave') }}>
        <span className="v4wd"><b>{day}</b>{month}</span>
        <span><span className="avt" style={{ background: '#6B5BD6', width: 20, height: 20, fontSize: 8 }}>{initials}</span> <b>{leave.employee}</b> · {details} {leave.outToday && <span className="v4att b">out today</span>}</span>
      </a>
    }) : <div className="muted" style={{ padding: '12px 0' }}>{dashboardLoading ? 'Loading leave schedule…' : 'No approved leave in the next two weeks.'}</div>
  }
  const taskTrashOpen = module === 'tasks' && router.query?.tab === 'trash'
  const taskTrashRows = useMemo(() => {
    const rows = support.task?.deletedTasks || []
    const q = String(taskFilterValue('208', filters.search) || '').trim().toLowerCase()
    return rows.filter((row) => {
      if (taskMemberIds.length > 0 && !taskMemberIds.some((id) => (row.assigneeIds || []).includes(id) || row.ownerId === id)) return false
      if (q) {
        const lead = (support.task?.leads || []).find((l) => l.id === row.leadId)
        const text = `${row.title || ''} ${row.code || ''} ${lead?.companyName || ''}`.toLowerCase()
        if (!text.includes(q)) return false
      }
      return true
    })
  }, [support.task?.deletedTasks, support.task?.leads, taskFilterValue, filters.search, taskMemberIds])
  function renderTaskTrash() {
    const rows = taskTrashRows
    const employees = support.task?.employees || []
    const leads = support.task?.leads || []
    const formatDate = (value) => value ? new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
    return (
      <div className="tbl" style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Task</th>
              <th>Assignee</th>
              <th>Deleted</th>
              <th style={{ textAlign: 'right' }}>Restore</th>
            </tr>
          </thead>
          <tbody>
            {support.task?.loading && !(support.task?.deletedTasks || []).length ? (
              <tr><td colSpan={4} className="muted">Loading deleted tasks…</td></tr>
            ) : !rows.length ? (
              <tr><td colSpan={4} className="muted">No deleted tasks in Trash.</td></tr>
            ) : rows.map((row) => {
              const emp = employees.find((e) => (row.assigneeIds || []).includes(e.id) || e.id === row.ownerId)
              const lead = leads.find((l) => l.id === row.leadId)
              const code = row.code || lead?.code || (row.followUpOf ? 'Follow-up' : 'Task')
              return (
                <tr key={row.id}>
                  <td><b>{row.title || 'Untitled task'}</b><small style={{ display: 'block', color: 'var(--muted)' }}>{[code, lead?.companyName].filter(Boolean).join(' · ')}</small></td>
                  <td>{emp?.fullName || 'Unassigned'}</td>
                  <td>{formatDate(row.deletedAt || row.updatedAt)}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      type="button"
                      className="btn sm"
                      onClick={() => support.task.restoreTask(row.id, row.version).then(() => Toast('Task restored')).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not restore task.'))}
                    >
                      Restore
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <div className="note" style={{ padding: '10px 14px', borderTop: '1px solid var(--border)', color: 'var(--muted)', fontSize: 12 }}>
          Deleted tasks stay in Trash for 30 days before permanent removal.
        </div>
      </div>
    )
  }
  const taskTimelineModel = useMemo(() => {
    const rows = taskRows.map((task) => {
      const created = taskLocalDate(task.createdAt)
      const due = taskLocalDate(task.dueDate)
      const startDate = created || due
      const endDate = due || created
      const lead = (support.task?.leads || []).find((row) => row.id === task.leadId)
      const assigneeNames = (task.assigneeIds || []).map((id) => support.task?.employees?.find((employee) => employee.id === id)?.fullName).filter(Boolean).join(', ')
      const status = taskStatus(task, support.task?.statuses || [])
      return { ...task, startDate, endDate, displayTitle: [task.title || task.code || 'Task', lead?.companyName].filter(Boolean).join(' · '), assigneeNames, priority: taskPriority(task, support.task?.priorities || []), done: ['done', 'complete', 'completed', 'closed'].includes(status) }
    }).filter((task) => task.startDate && task.endDate)
    const dateValue = (date) => Date.parse(`${date}T00:00:00Z`)
    const validDates = rows.flatMap((task) => [task.startDate, task.endDate]).filter(Boolean)
    const today = taskToday
    if (!validDates.length) validDates.push(today)
    const minDate = new Date(Math.min(...validDates.map(dateValue)))
    const maxDate = new Date(Math.max(...validDates.map(dateValue)))
    const start = Date.UTC(minDate.getUTCFullYear(), minDate.getUTCMonth(), 1)
    const end = Date.UTC(maxDate.getUTCFullYear(), maxDate.getUTCMonth() + 1, 0)
    const span = Math.max(1, end - start)
    const position = (date) => Math.max(0, Math.min(100, ((dateValue(date) - start) / span) * 100))
    const ticks = []
    for (let year = minDate.getUTCFullYear(), month = minDate.getUTCMonth(); Date.UTC(year, month, 1) <= end; month += 1) {
      const cursor = new Date(Date.UTC(year, month, 1))
      for (const day of [1, 15]) {
        cursor.setUTCDate(day)
        if (cursor.getTime() > end) continue
        const date = cursor.toISOString().slice(0, 10)
        ticks.push({ date, label: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(cursor), left: position(date) })
      }
      const next = new Date(Date.UTC(year, month + 1, 1))
      year = next.getUTCFullYear()
      month = next.getUTCMonth() - 1
    }
    const monthLabel = (date) => new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
    return {
      rows: rows.map((task) => {
        const left = position(task.startDate)
        const right = position(task.endDate)
        return { ...task, left, width: Math.max(0.6, right - left), overdue: !task.done && task.endDate < today }
      }),
      ticks,
      todayLeft: today >= new Date(start).toISOString().slice(0, 10) && today <= new Date(end).toISOString().slice(0, 10) ? position(today) : null,
      rangeLabel: `${monthLabel(new Date(start).toISOString().slice(0, 10))} – ${monthLabel(new Date(end).toISOString().slice(0, 10))}`,
      filteredCount: taskRows.length,
      totalCount: (support.task?.tasks || []).length,
      loading: Boolean(support.task?.loading),
    }
  }, [taskRows, support.task?.tasks, support.task?.employees, support.task?.priorities, support.task?.statuses, support.task?.leads, support.task?.loading, taskToday])

  const fieldCheckinsModel = useMemo(() => buildCheckinsModel({
    summaries: fieldActivity?.summaries || [],
    attendance: fieldActivity?.attendance || [],
    attendanceSummary: fieldActivity?.attendanceSummary || null,
    visits: fieldActivity?.visits || [],
    locations: fieldActivity?.locations || [],
    offices: fieldActivity?.offices || [],
    leads: fieldActivity?.leads || [],
    search: fieldSearch,
    officeId: fieldOfficeId,
    managerId: fieldManagerId,
    chipFilter: fieldCheckinsChip,
  }), [fieldActivity, fieldSearch, fieldOfficeId, fieldManagerId, fieldCheckinsChip])

  const fieldDayReportFlags = useMemo(() => buildDayReportFlags({
    summaries: fieldActivity?.summaries || [],
    routesByEmployee: fieldRoutesByEmployee,
    visits: fieldActivity?.visits || [],
    leads: fieldActivity?.leads || [],
    siteRadiusMetres: Number(fieldActivity?.fieldPolicy?.siteRadiusMetres || 200),
  }), [fieldActivity, fieldRoutesByEmployee])

  const fieldPersonTimeline = useMemo(() => {
    const selSummary = (fieldActivity?.summaries || []).find((s) => s.employeeId === selectedFieldEmployeeId)
    if (!selSummary) return []
    const pts = fieldRouteData?.points || selSummary.points || []
    const ratio = Math.max(0, Math.min(1, Number(values['field-activity-646'] ?? 1000) / 1000))
    let replayTimestampMs = null
    if ((fieldReplayPlaying || ratio < 1) && pts.length >= 2) {
      const firstMs = Date.parse(pts[0]?.timestamp || pts[0]?.capturedAt || '')
      const lastMs = Date.parse(pts[pts.length - 1]?.timestamp || pts[pts.length - 1]?.capturedAt || '')
      if (Number.isFinite(firstMs) && Number.isFinite(lastMs) && lastMs >= firstMs) {
        replayTimestampMs = firstMs + ratio * (lastMs - firstMs)
      }
    }
    const empVisits = (fieldActivity?.visits || []).filter((v) => v.employeeId === selectedFieldEmployeeId)
    return buildPersonTimeline({
      summary: selSummary,
      routeData: fieldRouteData,
      visits: empVisits,
      leads: fieldActivity?.leads || [],
      replayTimestampMs,
    })
  }, [fieldActivity, selectedFieldEmployeeId, fieldRouteData, fieldReplayPlaying, values['field-activity-646']])

  const fieldDayReportWeeklyOff = useMemo(() => {
    if (screen !== 'field-activity-report' || !fieldDate) return null
    const summaries = fieldActivity?.summaries || []
    const d = new Date(`${fieldDate}T12:00:00Z`)
    const isSunday = Number.isFinite(d.getTime()) && d.getUTCDay() === 0
    const allOff = summaries.length > 0 && summaries.every((s) => s.attendance?.status === 'off' || s.attendance?.status === 'holiday')
    if (!isSunday && !allOff) return null
    const label = Number.isFinite(d.getTime())
      ? d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
      : fieldDate
    return { label, isSunday }
  }, [screen, fieldDate, fieldActivity?.summaries])

  const openFieldPersonOnMap = (employeeId) => {
    if (employeeId) SelectedFieldEmployeeId(employeeId)
    View('field-activity')
  }

  const sendCheckinReminder = async (employee) => {
    if (!employee?.employeeId) return
    FieldRemindBusyId(employee.employeeId)
    FieldActionNotice('')
    const message = `Hi ${employee.name || ''}, please check in for today (${fieldDate}).`.trim()
    try {
      await apiRequest('/reminders', {
        method: 'POST',
        body: {
          entityType: 'employees',
          entityId: employee.employeeId,
          recipientIds: [employee.employeeId],
          channels: ['WhatsApp', 'App'],
          message,
          scheduleType: 'now',
        },
      })
      FieldActionNotice(`WhatsApp & app check-in reminder queued via Grid for ${employee.name}.`)
    } catch (err) {
      FieldActionNotice(err?.payload?.error?.message || err?.message || `Could not send reminder to ${employee.name}.`)
    } finally {
      FieldRemindBusyId('')
    }
  }

  const markCheckinAbsent = async (employee) => {
    if (!employee?.employeeId) return
    FieldAbsentBusyId(employee.employeeId)
    FieldActionNotice('')
    try {
      await apiRequest('/attendance/mark-absent', {
        method: 'POST',
        body: {
          employeeId: employee.employeeId,
          date: fieldDate,
          reason: 'Marked absent from Field Activity check-ins',
        },
      })
      FieldActionNotice(`Marked ${employee.name} absent for ${fieldDate}.`)
      FieldRefreshEpoch((n) => n + 1)
    } catch (err) {
      FieldActionNotice(err?.payload?.error?.message || err?.message || `Could not mark ${employee.name} absent.`)
    } finally {
      FieldAbsentBusyId('')
    }
  }

  const sysActivityModel = useMemo(() => {
    const allEvents = sysActivity?.events || []
    const filtered = filterActivityEvents(allEvents, {
      search: values['system-activity-188'] || '',
      date: values['system-activity-289'] || '',
      roleCode: values['system-activity-role'] || 'All',
      timeSlot: values['system-activity-time'] || 'all',
      kpiFilter: values['system-activity-kpi'] || '',
      actorId: values['system-activity-308'] || 'All',
      moduleCode: values['system-activity-331'] || 'All',
      actionCode: values['system-activity-358'] || 'All',
      officeId: values['system-activity-office'] || 'All',
      sortOrder: sysActivitySort,
    })
    const summary = buildActivitySummary(filtered)
    const visible = filtered.slice(0, sysActivityPageSize)
    const actors = [...new Map(allEvents.map((e) => [e.actorId, { id: e.actorId, name: e.actorName }])).values()].filter((a) => a.id).sort((a, b) => a.name.localeCompare(b.name))
    const modules = [...new Set(allEvents.map((e) => e.moduleCode).filter(Boolean))].sort()
    const actions = [...new Set(allEvents.map((e) => e.actionCode).filter(Boolean))].sort()
    const offices = (sysActivity?.offices || []).map((o) => ({ id: o.id, name: o.name || o.code || o.id }))
    return {
      allCount: allEvents.length,
      filtered,
      visible,
      remaining: Math.max(0, filtered.length - visible.length),
      summary,
      filterOptions: { actors, modules, actions, offices },
    }
  }, [sysActivity, values, sysActivitySort, sysActivityPageSize])

  return {
    taskTrashOpen,
    renderTaskTrash,
    dashboard,
    dashboardLoading,
    dashboardError,
    dashboardDateLimits: dashDateLimits,
    fieldActivityDateLimits,
    fieldActivityManagerValue: (index) => fieldActivity?.managers?.[index]?.id || '',
    fieldActivityMapPin,
    fieldActivityCards,
    fieldAttentionItems,
    fieldPersonTimeline,
    fieldDayReportWeeklyOff,
    fieldChipFilter,
    selectFieldEmployee: (id) => SelectedFieldEmployeeId(id),
    openFieldPersonOnMap,
    fieldActivityLiveMapProps: {
      locations: filteredFieldLocations,
      offices: fieldActivity?.offices || [],
      selectedEmployeeId: selectedFieldEmployeeId,
      routeData: fieldRouteData,
      siteRadiusMetres: Number(fieldActivity?.fieldPolicy?.siteRadiusMetres || 200),
      replayProgress: Number(values['field-activity-646'] ?? 1000),
      isReplaying: fieldReplayPlaying,
      loading: fieldActivityLoading,
      error: fieldActivityError,
      socketState: fieldSocketState,
      zoomSignal: fieldMapZoom,
      onSelectEmployee: (id) => SelectedFieldEmployeeId(id),
    },
    fieldActivityFilterOptions: {
      offices: fieldActivity?.offices || [],
      managers: fieldActivity?.managers || [],
      employees: fieldActivity?.summaries || [],
    },
    fieldCheckinsModel,
    fieldCheckinsChip,
    setFieldCheckinsChip: (chip) => FieldCheckinsChip(chip),
    sendCheckinReminder,
    markCheckinAbsent,
    fieldRemindBusyId,
    fieldAbsentBusyId,
    fieldActionNotice,
    fieldDayReportFlags,
    refreshFieldActivity: () => FieldRefreshEpoch((n) => n + 1),
    fieldActivityPolicy: fieldActivity?.fieldPolicy || null,
    fieldPerfPreset,
    fieldPerfStripFilter,
    download,
    sysActivityModel,
    sysActivityLoading,
    sysActivityError,
    sysActivitySort,
    sysActivityTab,
    sysNotifications,
    sysUnreadNotificationCount: sysNotifications.filter((n) => !n.readAt).length,
    markNotificationRead: async (id) => {
      if (!id) return
      try {
        await apiRequest(`/notifications/${encodeURIComponent(id)}/read`, { method: 'POST', body: {} })
        const nowIso = new Date().toISOString()
        SysNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, readAt: n.readAt || nowIso } : n)))
      } catch (err) {
        Toast(err?.payload?.error?.message || err?.message || 'Could not mark notification as read.')
      }
    },
    markAllNotificationsRead: async () => {
      const unread = sysNotifications.filter((n) => !n.readAt && n.id)
      if (!unread.length) return
      try {
        await Promise.all(unread.map((n) => apiRequest(`/notifications/${encodeURIComponent(n.id)}/read`, { method: 'POST', body: {} })))
        const nowIso = new Date().toISOString()
        SysNotifications((prev) => prev.map((n) => ({ ...n, readAt: n.readAt || nowIso })))
        Toast('All notifications marked as read.')
      } catch (err) {
        Toast(err?.payload?.error?.message || err?.message || 'Could not mark all notifications as read.')
      }
    },
    canViewSysActivity: canViewSystemActivity(user),
    toggleSysActivitySort: () => SysActivitySort((s) => (s === 'desc' ? 'asc' : 'desc')),
    refreshSysActivity: () => SysActivityRefresh((n) => n + 1),
    openActivityRecord: (route) => { if (route) navigate(route) },
    dashboardLinePoints: dashLinePoints,
    dashboardSparkline: dashSparkline,
    dashboardPipelineRows: dashPipelineRows,
    dashboardTaskBars: dashTaskBars,
    dashboardUpcomingLeaves: dashUpcomingLeaves,
    taskCalendar: taskCalendarModel,
    taskTimeline: taskTimelineModel,
    openTask: (id) => navigate(`/task/${encodeURIComponent(id)}`),
    boardColumn,
    followUpOwners: () => (support.lead?.employees || []).filter((employee) => employee.active !== false).map((employee) => employee.fullName).filter(Boolean),
    followUpStages: () => (support.lead?.options?.['lead-stages'] || []).filter((stage) => stage.active !== false).map((stage) => stage.name).filter(Boolean),
    heading: (key, text) => screen === 'today' && key === 'today-173'
      ? `${Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Kolkata' }).format(new Date())) < 12 ? 'Good morning' : Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Kolkata' }).format(new Date())) < 17 ? 'Good afternoon' : 'Good evening'}, `
      : screen === 'lead-form'
      ? (support.lead?.detail ? 'Edit lead' : 'New lead')
      : screen === 'vendor-form'
      ? ((router.query.vendorId || /\/vendor\/[^/?#]+\/edit/i.test(router.asPath || '')) ? 'Edit vendor' : 'New vendor')
      : screen === 'lead-detail'
        ? support.lead?.detail?.companyName || (support.lead?.loading ? 'Loading lead…' : 'Lead unavailable')
        : screen === 'tasks-detail'
          ? taskDetail?.title || (support.task?.loading ? 'Loading task…' : 'Task unavailable')
        : screen === 'people-detail'
          ? support.people?.detail?.fullName || (support.people?.loading ? 'Loading profile…' : 'Profile unavailable')
        : selected?.companyName || selected?.name || selected?.n || selected?.t || text,
    hidden: (key, original) => {
      if (screen === 'lead-form' && key === 'lead-form-642') return value('lead-form-type', router.query.type || 'ind') !== 'ind'
      if (screen === 'lead-form' && key === 'lead-form-441') return value('lead-form-type', router.query.type || 'ind') !== 'retail'
      if (screen === 'lead-form' && key === 'lead-form-493') return value('lead-form-type', router.query.type || 'ind') !== 'teaas'
      if (screen === 'dashboard' && key === 'dashboard-192') return dashboardRange !== 'custom'
      return original
    },
    hasLiveLead: screen === 'lead-detail',
    leadWriteAllowed: canUseAction(user, moduleForScreen(screen), 'write'),
    timeline: () => {
      const related = support.lead?.related || {}
      const employees = support.lead?.employees || []
      const actorName = (actorId, fallback) => fallback || employees.find((employee) => employee.id === actorId || employee.userId === actorId || employee.employeeId === actorId)?.fullName || (actorId === user?.id ? user?.fullName : '') || 'Team member'
      const events = []
      const push = (id, type, title, description, at, actorId, actor, extra = null) => {
        if (!at) return
        events.push({ id: id || `${type}-${at}`, type, title, description: String(description || '').trim(), at, actorName: actorName(actorId, actor), extra })
      }
      for (const event of related.timeline || []) {
        const action = String(event.actionCode || '').toLowerCase()
        if (action === 'create') push(event.id, 'lead', 'Lead created', '', event.createdAt, event.actorId, event.actorName)
        else if (action === 'proposal-saved' || action === 'proposal-document') {
          const ch = event.changes || {}
          const labelText = action === 'proposal-document' ? `Proposal ${String(ch.format || '').toUpperCase()} generated` : 'Proposal saved'
          const desc = [ch.referenceNumber, ch.fileName].filter(Boolean).join(' · ')
          push(event.id, 'proposal', labelText, desc, event.createdAt, event.actorId, event.actorName, ch.fileId ? { fileId: ch.fileId, fileName: ch.fileName || 'Download file' } : null)
        } else if (action === 'update') {
          const before = event.changes?.before || {}
          const after = event.changes?.after || {}
          const ignored = new Set(['id', 'kind', 'organizationId', 'version', 'updatedAt', 'updatedBy', 'calculation', 'score', 'priorityBand', 'stageHistory'])
          const changed = Object.keys(after).filter((key) => !ignored.has(key) && JSON.stringify(before[key]) !== JSON.stringify(after[key]))
          if (!changed.length) continue
          const labels = { stageId: 'stage', ownerId: 'owner', followUpDate: 'next follow-up', siteLatitude: 'site pin', siteLongitude: 'site pin', siteAddress: 'site address', companyName: 'company', contactName: 'contact', phone: 'phone', email: 'email', notes: 'lead notes' }
          const unique = [...new Set(changed.map((key) => labels[key] || key.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)))]
          const description = unique.slice(0, 3).join(', ')
          const fuDetail = changed.includes('followUpDate') && after.followUpDate ? `Next follow-up: ${String(after.followUpDate).slice(0, 10)}` : ''
          push(event.id, 'lead', `Lead updated${description ? ` · ${description}` : ''}`, fuDetail, event.createdAt, event.actorId, event.actorName)
        }
      }
      for (const task of related.tasks || []) {
        const isDone = task.status === 'done' || Boolean(task.completedAt)
        const assigneeName = (task.assigneeIds || []).map((id) => employees.find((e) => e.id === id)?.fullName).filter(Boolean).join(', ')
        const desc = [task.dueDate ? `due ${String(task.dueDate).slice(0, 10)}` : '', assigneeName ? `assigned ${assigneeName}` : '', task.code].filter(Boolean).join(' · ')
        push(`task-${task.id}`, 'task', `Task · ${task.title || 'Follow up'}`, desc, task.completedAt || task.updatedAt || task.createdAt, task.ownerId || task.createdBy, '', { task, isDone })
      }
      for (const prop of related.proposals || []) {
        const files = Array.isArray(prop.generatedFiles) ? prop.generatedFiles : []
        const desc = [prop.referenceNumber || prop.code, prop.model === 'epc' ? 'EPC' : 'Zero capex', files.length ? `${files.length} file${files.length === 1 ? '' : 's'}` : ''].filter(Boolean).join(' · ')
        push(`proposal-${prop.id}`, 'proposal', `Proposal · ${prop.companyName || 'Saved proposal'}`, desc, prop.lastGeneratedAt || prop.updatedAt || prop.createdAt, prop.ownerId || prop.createdBy, '', { proposal: prop, files })
      }
      for (const visit of related.visits || []) {
        const employee = employees.find((row) => row.id === visit.employeeId || row.employeeId === visit.employeeId)
        const distance = visit.distanceMetres == null ? '' : `${Math.round(Number(visit.distanceMetres))} m from site pin${visit.insideRadius ? ' · inside radius' : ' · outside radius'}`
        const inLat = visit.checkInLatitude ?? visit.latitude
        const inLon = visit.checkInLongitude ?? visit.longitude
        const inMapsUrl = hasCoordinate(inLat) && hasCoordinate(inLon) ? `https://www.google.com/maps?q=${encodeURIComponent(`${Number(inLat).toFixed(5)},${Number(inLon).toFixed(5)}`)}` : ''
        push(`${visit.id}-check-in`, 'visit', `Checked in at site${visit.manualPin ? ' (Manual pin)' : ''}`, [distance, visit.checkInAddress, visit.outsideRadiusReason].filter(Boolean).join(' · '), visit.checkInAt || visit.createdAt, visit.createdBy, visit.employeeName || employee?.fullName, inMapsUrl ? { mapsUrl: inMapsUrl } : null)
                if (visit.checkOutAt) {
          const outcome = visit.outcomeName || (support.lead?.options?.['visit-outcomes'] || []).find((row) => row.id === visit.outcomeId)?.name || visit.outcome || ''
          const attachmentCount = Array.isArray(visit.attachmentIds) ? visit.attachmentIds.length : 0
          push(`${visit.id}-check-out`, 'visit', 'Checked out from site', [outcome, visit.objectiveResult || visit.objective, visit.nextStepText, visit.notes, attachmentCount ? `${attachmentCount} attachment${attachmentCount === 1 ? '' : 's'}` : ''].filter(Boolean).join(' · '), visit.checkOutAt, visit.updatedBy || visit.createdBy, visit.employeeName || employee?.fullName)
        }
      }
      for (const log of related.contacts || []) {
        const channel = log.channel || 'Contact'
        push(log.id, 'contact', `${channel} logged${log.outcome ? ` · ${log.outcome}` : ''}`, log.notes, log.contactedAt || log.createdAt, log.createdBy, log.employeeName)
      }
      for (const note of related.notes || []) push(note.id, 'note', 'Note added', note.text, note.createdAt, note.createdBy || note.ownerId, note.ownerName)
      for (const comment of related.comments || []) push(comment.id, 'comment', 'Comment posted', comment.text, comment.createdAt, comment.createdBy || comment.ownerId, comment.ownerName)
      for (const followUp of related.followUps || []) {
        const outcome = followUp.outcomeName || (support.lead?.options?.['visit-outcomes'] || []).find((row) => row.id === followUp.outcomeId)?.name || ''
        const nextDateText = followUp.followUpDate ? `Next follow-up ${String(followUp.followUpDate).slice(0, 10)}` : ''
        push(followUp.id, 'follow-up', 'Follow-up logged', [outcome, followUp.notes, nextDateText].filter(Boolean).join(' · '), followUp.createdAt, followUp.createdBy || followUp.ownerId, followUp.createdByName || followUp.employeeName)
      }
      events.sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
      if (support.lead?.loading && !support.lead?.detail) return <div className="note">Loading lead activity…</div>
      if (!events.length) return <div className="note">No activity recorded for this lead.</div>
      return events.map((event) => <div className="tl" key={event.id}>
        <div className={`dot ${['visit', 'contact'].includes(event.type) ? 'task' : event.type === 'note' || event.type === 'comment' ? 'note' : ''}`} />
        <div><div className="t"><b>{event.title}</b>{event.description ? ` — ${event.description}` : ''}</div>
          <div className="m">{formatDateTime(event.at)} · {event.actorName}</div>
        </div>
      </div>)
    },
    value,
    checkLeadDuplicate,
    saveFollowUpDate,
    followUpDateDirty,
    followUpSaving,
    leadOptions: leadOptionRows,
    peopleDeleteDialog: renderPeopleDeleteDialog,
    peopleDetailPage: () => <PeopleProfilePage selectedTab={router.query.tab || 'over'} onTab={(tab) => router.push({ pathname: router.pathname, query: { ...router.query, tab } }, undefined, { shallow: true, scroll: false })} people={support.people} employeeId={router.query.personId} navigate={navigate} edit={() => activate('people-detail-209')} canEdit={canUseAction(user, 'people', 'write')} canProvisionZoho={user?.roleCode === 'Admin' && Boolean(support.people?.detail && !support.people.detail.isUserOnly && !support.people.detail.userId && support.people.detail.active !== false)} onProvisionZoho={async () => {
      const employee = support.people?.detail
      if (!employee?.id) return
      try {
        await apiRequest(`/employees/${encodeURIComponent(employee.id)}/provision-zoho`, { method: 'POST', body: {} })
        await support.people.loadDetail(employee.id)
        await support.people.refresh()
        Toast(`${employee.fullName} is now enabled for Zoho sign-in.`)
      } catch (cause) {
        Toast(cause?.payload?.error?.message || cause?.message || 'Could not enable Zoho sign-in.')
      }
    }} canDelete={canDeletePerson(user, support.people?.detail)} onDelete={() => support.people?.detail && setDeletePersonTarget(support.people.detail)} deleteDialog={renderPeopleDeleteDialog()} roleAction={() => {
      const employee = support.people?.detail
      if (!employee || !canUseAction(user, 'people', 'write')) return
      Dialog({ kind: 'form', title: `Role · ${employee.fullName}`, initialValues: { roleId: employee.roleId }, fields: [{ name: 'Role', key: 'roleId', type: 'select', required: true, options: (support.people.roles || []).filter((role) => role.active !== false).map((role) => ({ value: role.id, label: role.name })) }], onSave: async (input) => { await support.people.update(employee.id, { roleId: input.roleId }) } })
    }} timingAction={() => {
      const employee = support.people?.detail
      const schedule = support.people?.profileData?.timings?.find((row) => row.employeeId === employee?.id)
      if (!employee || !schedule || !canUseAction(user, 'people', 'write')) { Toast('Reporting timing is unavailable or you do not have permission.'); return }
      Dialog({ kind: 'form', title: `Reporting timing · ${employee.fullName}`, initialValues: { startTime: schedule.startTime, endTime: schedule.endTime, graceMinutes: schedule.graceMinutes }, fields: [{ name: 'Reporting time', key: 'startTime', type: 'time', required: true }, { name: 'End time', key: 'endTime', type: 'time', required: true }, { name: 'Grace minutes', key: 'graceMinutes', type: 'number', required: true }], onSave: async (input) => {
        await apiRequest('/reporting-timings', { method: 'PUT', body: { effectiveFrom: support.people.todayDate, updates: [{ employeeId: employee.id, version: schedule.sourceVersion ?? schedule.version ?? 0, changes: { startTime: input.startTime, endTime: input.endTime, graceMinutes: Number(input.graceMinutes) } }] } })
        await support.people.loadProfileData(employee.id); await support.people.refresh()
      } })
    }} />,
    isPeopleCalendar: screen === 'people-cal',
    peopleCalendar: () => <PeopleOfficeCalendar people={support.people} month={calendarMonth} officeId={calendarOffice} onMonth={(month) => setPeopleFilter('calendarMonth', month)} onOffice={(id) => setPeopleFilter('calendarOffice', id)} />,
    goLeadView: (name) => { View(null); router.push(name === 'lead-followups' ? '/lead/follow-ups' : name === 'leads' ? '/lead' : `/lead?segment=${name.replace('leads-', '')}`, undefined, {scroll:false}) },
    peopleOpenLeaveRequests: () => navigate('/leave'),
    peopleOpenEmployee: (id) => navigate(`/people/${encodeURIComponent(id)}`),
    peopleAttendanceUpdating: () => !!support.people?.attendanceLoading,
    peopleToday: () => support.people?.todayDate || '',
    peopleSearch: () => peopleFilters.search || '',
    peopleOfficeValue: () => peopleFilters.officeId || 'All',
    peopleActiveKpiChip: () => <>{screen === 'people-cards' && <select className="sel" aria-label="Sort people" value={state.sort.people?.column || ''} onChange={(event) => dispatch({ type: 'sort', key: 'people', column: event.target.value })}><option value="" disabled>Sort by</option>{['Person','Role','Office · base','Reports to','Today'].map((column) => <option key={column}>{column}</option>)}</select>}{screen === 'people-cards' && state.sort.people && <button type="button" className="chip" aria-label="Reverse sort order" onClick={() => dispatch({ type: 'sort', key: 'people', column: state.sort.people.column })}>{state.sort.people.order === -1 ? '↓' : '↑'}</button>}{peopleFilters.kpiFilter ? <button className="chip on" type="button" onClick={() => setPeopleFilter('kpiFilter', '')}>{kpiLabels[kpiKeys.indexOf(peopleFilters.kpiFilter)]} ×</button> : null}</>,
    peopleSortClass: () => 'sortable',
    peopleSortAria: (column) => state.sort.people?.column === column ? state.sort.people.order === -1 ? 'descending' : 'ascending' : 'none',
    peopleSortIndicator: (column) => state.sort.people?.column === column ? state.sort.people.order === -1 ? '↓' : '↑' : '↕',
    peopleSaving: () => memberSaving || support.people?.loading || !support.people,
    peopleInputsLocked: () => memberSaving || memberCreatedRef.current,
    peoplePasswordLoginEnabled: () => Boolean(support.people?.passwordLoginEnabled),
    peopleFormError: () => memberErrors.form || '',
    peopleFieldError: (key) => memberErrors[key] ? <small className="err" role="alert">{memberErrors[key]}</small> : null,
    peopleOptions: (kind) => {
      if (kind === 'managers') return peopleManagerOptions()
      const rows = support.people?.[kind] || []
      return rows.filter((row) => row.active !== false).map((row) => ({ value: row.id, label: row.name || row.fullName || row.code || '—' }))
    },
    peopleDefault: (kind) => {
      const rows = (support.people?.[kind] || []).filter((row) => row.active !== false)
      if (kind === 'roles') return rows.find((row) => String(row.code || row.name).toLowerCase() === 'member')?.id || rows[0]?.id || ''
      return rows[0]?.id || ''
    },
    peopleContact: (kind) => {
      const employee = support.people?.detail
      if (kind === 'phone') return employee?.phone || ''
      if (kind === 'email') return employee?.workEmail || ''
      return ''
    },
    leadStageSteps,
    leadClosedStages,
    stageOverflowOpen,
    toggleStageOverflow: () => StageOverflowOpen((open) => !open),
    closeStageOverflow: () => StageOverflowOpen(false),
    leadConsumptionNotesRow: () => {
      const notes = String(support.lead?.detail?.consumptionNotes || '').trim()
      if (!notes) return null
      return <><dt>Fuel notes</dt><dd>{notes}</dd></>
    },
    leadSegment: (() => {
      const lead = support.lead?.detail
      if (!lead) return ''
      const lt = (support.lead?.options?.['lead-types'] || []).find((r) => r.id === lead.leadTypeId)
      const code = String(lt?.code || lt?.name || lead.segment || '').toLowerCase()
      if (code.includes('teaas') || code.includes('saas')) return 'teaas'
      if (code.includes('retail')) return 'retail'
      return 'ind'
    })(),
    toast: Toast,
    navigate,
    changeLeadStage,
    toggleLeadScope,
    leadScopeActive,
    leadNotes,
    leadComments,
    leadSiteLocation,
    leadVisitPanel,
    leadFormSiteMap: leadFormSiteMapPanel,
    leadFormMapOpen,
    leadFormLocationBusy,
    contactHistory,
    selectContactFiles,
    removeContactFile,
    contactFiles,
    contactUploading,
    contactSaving,
    submitContactLog,
    contactOwnerStatus,
    taskAssignees: () => selectedTaskAssignees,
    taskRecord: () => taskDetail,
    submitTaskComment,
    taskTitleShort: () => taskDetail?.title ? `${taskDetail.title.slice(0, 56)}${taskDetail.title.length > 56 ? '…' : ''}` : support.task?.loading ? 'Loading task…' : 'Task unavailable',
    taskCommentRows: () => taskDetailComments,
    taskTopLevelCommentRows: () => taskDetailComments.filter((comment) => !comment.parentCommentId || !taskDetailComments.some((parent) => parent.id === comment.parentCommentId)),
    taskCommentReplies: (comment) => taskDetailComments.filter((reply) => reply.parentCommentId === comment.id),
    taskCommentPinned: (comment) => Boolean(comment.pinned),
    taskCommentReactionCount: (comment) => (comment.reactions || []).filter((reaction) => reaction.code === 'like').length,
    taskCommentReactedByMe: (comment) => (comment.reactions || []).some((reaction) => reaction.code === 'like' && (reaction.createdBy === user?.id || reaction.userId === user?.id)),
    replyToTaskComment,
    toggleTaskCommentPin,
    toggleTaskCommentReaction,
    taskReminderRows: () => taskDetailReminders,
    taskCommentAuthor,
    taskCommentInitials: (comment) => taskCommentAuthor(comment).split(/\s+/).filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
    taskCommentDate: formatTaskDateTime,
    taskLoading: () => Boolean(support.task?.loading && !taskDetail),
    taskCreatorName: () => taskDetail?.createdByName || taskCreator?.fullName || (taskDetail?.createdBy === user?.id ? user.fullName : '') || (support.task?.loading ? 'Loading…' : '—'),
    taskEmployeeName: (id) => (support.task?.employees || []).find((employee) => employee.id === id)?.fullName || '',
    openTaskLead: () => { if (taskDetailLead?.id) navigate(`/lead/${encodeURIComponent(taskDetailLead.id)}`) },
    taskReminderRecipients: (reminder) => {
      const ids = reminder.recipientIds || reminder.recipients || []
      return ids.map((entry) => typeof entry === 'string' ? (support.task?.employees || []).find((employee) => employee.id === entry)?.fullName || '' : entry.fullName || entry.name || '').filter(Boolean).join(', ') || 'assigned members'
    },
    taskReminderChannels: (reminder) => Array.isArray(reminder.channels) ? reminder.channels : reminder.channel ? [reminder.channel] : ['App'],
    taskReadReceiptsLabel: () => {
      const readers = [...new Set((Array.isArray(taskDetail?.readReceipts) ? taskDetail.readReceipts : []).map((receipt) => receipt.readerName || (support.task?.employees || []).find((employee) => employee.id === receipt.employeeId)?.fullName).filter(Boolean))]
      return readers.length ? `Seen by ${readers.join(', ')}` : support.task?.loading && !taskDetail ? 'Loading read receipts…' : 'No read receipts yet.'
    },
    taskStatusLabel: () => taskDisplayStatus,
    taskStatusValue: () => taskStatusSelectId,
    taskStatusOptions: () => (support.task?.statuses || []).filter((status) => status.active !== false && status.id && status.name),
    taskStatusOptionValue: (status) => status.systemStateCode || status.code || status.name,
    taskEditStatusValue: () => String(values['tasks-edit-status'] ?? taskStatusRow?.systemStateCode ?? taskStatusRow?.code ?? taskDetail?.status ?? ''),
    taskLeadName: () => taskDetailLead?.companyName || (taskDetail?.leadId ? 'Lead unavailable' : '—'),
    taskLeadId: () => taskDetailLead?.id || taskDetail?.leadId || '',
    taskDueLabel: () => taskDetail?.dueDate ? `Due ${formatTaskDate(taskDetail.dueDate)}${taskOverdueDays ? ` · ${taskOverdueDays} day${taskOverdueDays === 1 ? '' : 's'} late` : taskDueDate === taskToday ? ' · due today' : ''}` : 'No due date',
    taskIsOverdue: () => taskOverdueDays > 0,
    taskAgeLabel: () => taskDetail?.createdAt ? `${taskAgeDays(taskDetail, taskToday)} day${taskAgeDays(taskDetail, taskToday) === 1 ? '' : 's'} old` : 'Age unavailable',
    taskAgeDaysValue: () => taskDetail?.createdAt ? taskAgeDays(taskDetail, taskToday) : 0,
    taskPriorityLabel: () => taskPriority(taskDetail, support.task?.priorities || []) || '—',
    taskDescription: () => taskDetail?.description || '—',
    taskDateLabel: formatTaskDate,
    taskCommentCount: () => (support.task?.comments || []).filter((comment) => comment.entityId === taskDetail?.id && !comment.deletedAt).length + (support.task?.reminders || []).filter((reminder) => reminder.entityId === taskDetail?.id && !reminder.deletedAt && reminder.status !== 'cancelled').length,
    taskActivityFilter: () => taskActivityFilter,
    taskLastModified: () => taskDetail?.updatedAt ? `${formatTaskDateTime(taskDetail.updatedAt)} · comments, reminders and status changes are also recorded in System Activity.` : 'No modification date available.',
    taskAssigneeOptions: () => (support.task?.employees || []).filter((employee) => employee.active !== false && !taskAssigneeIds.includes(employee.id)),
    taskIsEditing: () => screen === 'tasks-edit',
    editTask: () => {
      const id = support.task?.detail?.id || router.query.taskId
      if (!canUseAction(user, 'tasks', 'write')) { Toast('Your role does not allow task changes.'); return }
      if (id) navigate(`/task/${encodeURIComponent(id)}/edit`)
    },
    taskLeadOptions: () => (support.task?.leads || []).filter((lead) => lead.active !== false && !lead.deletedAt && lead.companyName).slice().sort((a, b) => String(a.companyName).localeCompare(String(b.companyName))),
    removeTaskAssignee: (employeeId) => field(screen, 'task-assignee-ids', taskAssigneeIds.filter((id) => id !== employeeId)),
    taskDateMinimum: () => screen === 'tasks-new' ? taskToday : undefined,
    leadContactLink,
    leadFormScoreRows: () => {
      const seg = value('lead-form-type', router.query.type || 'ind')
      if (seg === 'retail') {
        const scoreVal = estimate?.score != null && Number.isFinite(Number(estimate.score)) ? Number(estimate.score) : null
        return [{ key: 'margin', label: 'Margin score', maximum: 100, value: scoreVal, width: `${scoreVal == null ? 0 : Math.max(0, Math.min(100, scoreVal))}%` }]
      }
      const parts = estimate?.parts || {}
      const defs = seg === 'teaas'
        ? [
            { key: 'heatLoad', label: 'Heat load', maximum: 30 },
            { key: 'savings', label: 'Savings', maximum: 20 },
            { key: 'fuelFit', label: 'Fuel fit', maximum: 15 },
            { key: 'contact', label: 'Contact', maximum: 15 },
            { key: 'stage', label: 'Stage', maximum: 20 },
          ]
        : [
            { key: 'volume', label: 'Volume', maximum: 30 },
            { key: 'savings', label: 'Savings', maximum: 20 },
            { key: 'fuelFit', label: 'Fuel fit', maximum: 15 },
            { key: 'contact', label: 'Contact', maximum: 15 },
            { key: 'stage', label: 'Stage', maximum: 20 },
          ]
      return defs.map((row) => {
        const v = parts[row.key] == null || !Number.isFinite(Number(parts[row.key])) ? null : Number(parts[row.key])
        return { ...row, value: v, width: `${v == null ? 0 : Math.max(0, Math.min(100, (v / row.maximum) * 100))}%` }
      })
    },
    scoreBreakdownRows,
    priorityPillClass,
    leadOptionValue,
    leadEquipmentChips,
    removeCylinderLine,
    thermalEquipmentRows,
    change,
    activate,
    visible,
    rows,
    disabled: (key, original) => {
      if (key === 'people-att-249') return support.people?.attendanceLoading || support.people?.attendanceDate >= support.people?.todayDate
      if (screen === 'priority' && Object.prototype.hasOwnProperty.call(FOLLOW_UP_CADENCE_KEYS, key)) {
        return user?.roleCode !== 'Admin' || !canUseAction(user, 'priority-rules', 'write')
      }
      if (screen === 'lead-form' && key === 'lead-form-527') {
        return !canUseAction(user, moduleForScreen(screen), 'write') || !leadFormChecked('lead-form-522', false)
      }
      if (screen === 'lead-form' && ['lead-form-372', 'lead-form-719', 'lead-form-759'].includes(key)) {
        const selected = key === 'lead-form-372' ? value('lead-form-244', '') : key === 'lead-form-719' ? value(value('lead-form-type', 'ind') === 'teaas' ? 'lead-form-555' : 'lead-form-657', '') : 'other'
        return !canUseAction(user, moduleForScreen(screen), 'write') || selected !== 'other'
      }
      const entry = entries[key]
      const text = `${entry?.text || ''} ${entry?.id || ''}`
      const action = /export|download/i.test(text)
        ? 'export'
        : /delete|remove|purge/i.test(text)
          ? 'delete'
          : /approve|reject/i.test(text)
            ? 'approve'
            : /save|send|create|add|edit|update|submit|invite|assign|publish|restore|import/i.test(text)
              ? 'write'
              : null
      if (action && !canUseAction(user, moduleForScreen(screen), action)) return true
      if (['v4save', 'v4disc'].includes(entry?.id) && support.save) return !support.dirty
      if (original && Object.keys(values).length && /save|send|create/i.test(entry?.text || '')) return false
      return original
    },
    checked: leadFormChecked,
    consumptionUnit: leadConsumptionUnit,
    consumptionUnitChoices: leadConsumptionUnitChoices,
    leadDerivedPlaceholders,
    hasActiveLeadFilters,
    clearLeadFilters,
    leadFuelBenchmark: () => {
      const fuelKey = value('lead-form-type', router.query.type || 'ind') === 'teaas' ? 'lead-form-555' : 'lead-form-657'
      const fuelId = leadOptionValue('fuels', value(fuelKey, ''))
      const row = support.lead?.priceBasis?.fuelPrices?.find((item) => item.fuelId === fuelId)
      return row ? `benchmark ₹${Number(row.benchmarkPrice).toLocaleString('en-IN')} · ${String(support.lead.priceBasis.priceMonth || 'effective price basis').replace(/\s*[·-]\s*DEMO-PRICE/gi, '').trim()}` : 'Benchmark from effective price basis'
    },
    chooseConsumptionUnit: chooseLeadConsumptionUnit,
    submit: (key, event) => {
      event.preventDefault()
      save('Record')
    },
    file: async (key, files) => {
      if (!files?.[0]) return
      const picked = files[0]
      field(screen, key, picked.name)
      if (screen === 'vendor-form' && key === 'vendor-form-557') {
        try {
          const fd = new FormData()
          fd.append('file', picked)
          fd.append('purpose', 'quotation')
          const up = await apiRequest('/files', { method: 'POST', body: fd })
          const uploaded = up?.data ?? up
          if (uploaded?.id) {
            dispatch({ type: 'field', screen: 'vendor-form', key: 'vendor-form-quote-file-id', value: uploaded.id })
            dispatch({ type: 'field', screen: 'vendor-form', key: 'vendor-form-quote-file-name', value: picked.name })
            Toast(`Uploaded quotation "${picked.name}".`)
            return
          }
        } catch (cause) {
          Toast(cause?.payload?.error?.message || cause?.message || 'Could not upload quotation file.')
          return
        }
      }
      Toast('Selected ' + picked.name)
    },
    fold: (key, event) => {
      event?.preventDefault?.(); event?.stopPropagation?.()
      if (event?.target?.closest('input,select,textarea')) return
      dispatch({ type: 'fold', key })
    },
    className: (key, name) => {
      const entry = entries[key]
      const data = entry?.data || {}
      if (module === 'tasks' && data.pri) {
        name = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        if (taskPriorityFilter === data.pri) name = `${name} on`.trim()
      }
      if (screen === 'reports') {
        const cardId = mapReportCardKeyToId(key)
        if (cardId) {
          if (cardId === '17' && user?.roleCode !== 'Admin') return `${name} v11hid`.trim()
          const q = String(rptSearch || '').trim().toLowerCase()
          if (q && !String(data.q || '').toLowerCase().includes(q)) return `${name} v11hid`.trim()
        }
      }
      if (screen.startsWith('field-activity')) {
        const suffix = key.slice(key.lastIndexOf('-') + 1)
        if (['185', '860', '1218', '1694'].includes(suffix)) return name.split(/\s+/).filter((part) => part !== 'sample').join(' ')
        if (screen === 'field-activity') {
          if (suffix === '293' && !fieldAttentionItems[0]) return `${name} v11hid`.trim()
          if (suffix === '296' && !fieldAttentionItems[1]) return `${name} v11hid`.trim()
          if (['720', '751', '782', '813'].includes(suffix)) return `${name} v11hid`.trim()
          if (['735', '766', '797'].includes(suffix)) {
            const selSummary = (fieldActivity?.summaries || []).find((s) => s.employeeId === selectedFieldEmployeeId)
            const hasCheckIn = Boolean(selSummary?.attendance?.checkInAt)
            const idx = ({ '735': 0, '766': 1, '797': 2 }[suffix]) + (hasCheckIn ? 0 : 1)
            if (!fieldActivityVisitForSlot(idx)) return `${name} v11hid`.trim()
          }
        }
        if (screen === 'field-activity-perf') {
          const stripKeyToFilter = { '1803': 'present', '1812': 'late', '1819': 'away', '1826': 'leave', '1849': 'flag', '1856': 'gps' }
          if (stripKeyToFilter[suffix] && fieldPerfStripFilter === stripKeyToFilter[suffix]) {
            return `${name} on`.trim()
          }
        }
      }
      if (screen === 'dashboard') {
        const trendKeys = { 'dashboard-215': 'leadsCreated', 'dashboard-229': 'proposalsSent', 'dashboard-243': 'won', 'dashboard-257': 'annualSaving' }
        const metricName = trendKeys[key]
        if (metricName) {
          const percent = dashboard?.sales?.[metricName]?.percent
          name = name.split(/\s+/).filter((part) => part !== 'up' && part !== 'dn').join(' ')
          if (percent != null) name = `${name} ${percent < 0 ? 'dn' : 'up'}`.trim()
        }
      }
      if (screen === 'lead-followups' && data.fu) {
        name = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        if (followUpRange === data.fu) name = `${name} on`.trim()
      }
      if (screen === 'lead-form' && key === 'lead-form-169') {
        const band = String(estimate?.priorityBand || support.lead?.detail?.priorityBand || '').toLowerCase()
        return band === 'high' ? 'pill hot' : band === 'medium' ? 'pill warm' : band === 'low' ? 'pill cold' : 'pill'
      }
      if (screen === 'lead-form' && data.m) {
        const selectedType = value('lead-form-type', router.query.type || 'ind')
        const isSelected = selectedType === data.m
        const withoutSelectedClass = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        name = isSelected ? `${withoutSelectedClass} on`.trim() : withoutSelectedClass
      }
      if (module === 'people' && /^people(?:-cards|-att|-leave|-org)?-(186|191|196|201|206|211)$/.test(key)) {
        const index = ['186','191','196','201','206','211'].indexOf(key.split('-').at(-1))
        name = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        if (peopleFilters.kpiFilter === kpiKeys[index]) name += ' on'
      }
      if (module === 'people' && data.pptab) {
        name = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        const selectedTab = ({ people: 'dir', 'people-cards': 'dir', 'people-att': 'att', 'people-leave': 'leave', 'people-org': 'org', 'people-cal': 'cal' })[screen]
        if (data.pptab === selectedTab) name += ' on'
      }
      if (data.st) {
        name = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        if (screen === 'settings-' + data.st) name += ' on'
      }
      if (module === 'tasks' && data.v) {
        name = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        if (data.v === ({ 'task-filters':'board', 'tasks-list':'list', 'tasks-cal':'cal', 'tasks-tl':'tl' })[screen]) name += ' on'
      }
      if (module === 'people' && data.ppview) {
        name = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        if (data.ppview === (screen === 'people-cards' ? 'cards' : 'table')) name += ' on'
      }
      if (module === 'people' && data.pprole) {
        const selected = (peopleFilters.role || 'All') === data.pprole
        name = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        if (selected) name = `${name} on`.trim()
      }
      if (screen === 'today') {
        const todayData = support.today?.data
        const dueTasks = (todayData?.dueTasks || []).filter((task) => task.dueDate < (todayData?.date || taskToday))
        const followups = (todayData?.dueFollowups || []).slice().sort((a, b) => String(a.followUpDate || '').localeCompare(String(b.followUpDate || '')))
        const slotGroups = {
          'today-243': (todayData?.pendingLeaves || []), 'today-264': (todayData?.appeals || []), 'today-280': (todayData?.lateAttendance || []),
          'today-297': (todayData?.lateAttendance || []).slice(1), 'today-314': (todayData?.absences || []),
          'today-338': (todayData?.pendingItemRequests || []), 'today-354': (todayData?.pendingItemRequests || []).slice(1),
          'today-370': (todayData?.inventoryApprovals || []), 'today-388': (todayData?.inventoryApprovals || []).slice(1),
          'today-420': dueTasks, 'today-431': dueTasks.slice(1), 'today-442': dueTasks.slice(2), 'today-453': dueTasks.slice(3), 'today-464': dueTasks.slice(4),
          'today-481': followups, 'today-493': followups.slice(1), 'today-502': followups.slice(2), 'today-514': followups.slice(3), 'today-523': followups.slice(4),
          'today-535': followups.slice(5), 'today-547': followups.slice(6), 'today-556': followups.slice(7), 'today-568': followups.slice(8), 'today-580': followups.slice(9), 'today-592': followups.slice(10),
          'today-729': [...(todayData?.upcomingLeaves || []), ...(todayData?.upcomingAnnouncements || []), ...(todayData?.upcomingHolidays || [])],
          'today-739': [...(todayData?.upcomingLeaves || []), ...(todayData?.upcomingAnnouncements || []), ...(todayData?.upcomingHolidays || [])].slice(1),
          'today-748': [...(todayData?.upcomingLeaves || []), ...(todayData?.upcomingAnnouncements || []), ...(todayData?.upcomingHolidays || [])].slice(2),
          'today-758': [...(todayData?.upcomingLeaves || []), ...(todayData?.upcomingAnnouncements || []), ...(todayData?.upcomingHolidays || [])].slice(3),
          'today-768': [...(todayData?.upcomingLeaves || []), ...(todayData?.upcomingAnnouncements || []), ...(todayData?.upcomingHolidays || [])].slice(4),
        }
        if (Object.prototype.hasOwnProperty.call(slotGroups, key) && !slotGroups[key]?.length) name = `${name} native-access-hidden`
        const slotCounts = {
          'today-615': (todayData?.lateAttendance || []), 'today-622': (todayData?.lateAttendance || []).slice(1),
          'today-636': (todayData?.absences || []), 'today-648': (todayData?.attendance || []).filter((row) => row.result?.status === 'leave'),
          'today-660': (todayData?.attendance || []).filter((row) => new Set((todayData?.activeVisits || []).map((visit) => visit.employeeId)).has(row.employee?.id)),
          'today-667': (todayData?.attendance || []).filter((row) => new Set((todayData?.activeVisits || []).map((visit) => visit.employeeId)).has(row.employee?.id)).slice(1),
          'today-674': (todayData?.attendance || []).filter((row) => new Set((todayData?.activeVisits || []).map((visit) => visit.employeeId)).has(row.employee?.id)).slice(2),
          'today-681': (todayData?.attendance || []).filter((row) => new Set((todayData?.activeVisits || []).map((visit) => visit.employeeId)).has(row.employee?.id)).slice(3),
          'today-688': (todayData?.attendance || []).filter((row) => new Set((todayData?.activeVisits || []).map((visit) => visit.employeeId)).has(row.employee?.id)).slice(4),
          'today-702': (todayData?.attendance || []).filter((row) => row.result?.checkInAt && !(todayData?.activeVisits || []).some((visit) => visit.employeeId === row.employee?.id)),
          'today-709': (todayData?.attendance || []).filter((row) => row.result?.checkInAt && !(todayData?.activeVisits || []).some((visit) => visit.employeeId === row.employee?.id)).slice(1),
          'today-716': (todayData?.attendance || []).filter((row) => row.result?.checkInAt && !(todayData?.activeVisits || []).some((visit) => visit.employeeId === row.employee?.id)).slice(2),
        }
        if (Object.prototype.hasOwnProperty.call(slotCounts, key) && !slotCounts[key]?.length) name = `${name} native-access-hidden`
        if ((key === 'today-350' || key === 'today-366') && user?.roleCode !== 'Admin') name = `${name} native-access-hidden`
      }
      if (['task-filters-169', 'tasks-list-169', 'tasks-cal-169', 'tasks-tl-169'].includes(key) && router.query?.from !== 'today') {
        name = `${name} native-access-hidden`
      }
      if (module === 'tasks' && ['task-filters-192', 'tasks-list-192', 'tasks-cal-192', 'tasks-tl-192'].includes(key)) {
        const clean = name.split(/\s+/).filter((p) => p !== 'on').join(' ')
        name = taskTrashOpen ? `${clean} on`.trim() : clean
      }
      if (module === 'tasks' && key === 'task-filters-176' && taskTrashOpen) {
        name = name.split(/\s+/).filter((p) => p !== 'on').join(' ')
      }
      const route = data.v4 || data.v4tab || data.v101go || data.pfopen || data.go
      const hidden = entry?.tag === 'a' && route && !canAccessModule(user, moduleForRoute(route), 'read')
      return (
        name +
        (state.folded[key] ? ' native-folded' : '') +
        (active[key] ? ' native-selected' : '') +
        (hidden ? ' native-access-hidden' : '')
      )
    },
    text: (key, text) => {
      if (screen === 'people-new') {
        if (key === 'people-new-182') return 'Add an employee with their role, office and reporting schedule.'
        if (key === 'people-new-270') {
          const [hour, minute] = String(value('people-new-260', '09:30')).split(':').map(Number)
          const total = (hour * 60 + minute + Number(value('people-new-268', '15'))) % 1440
          return Number.isFinite(total) ? `Marked late after ${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}.` : 'Select a reporting time and grace period.'
        }
        if (key === 'people-new-276') {
          const policies = support.people?.leavePolicies
          if (!policies) return 'Leave policy unavailable for your account.'
          const effective = new Map()
          for (const policy of policies) if (!policy.effectiveFrom || policy.effectiveFrom <= support.people.todayDate) {
            const old = effective.get(policy.leaveTypeId)
            if (!old || String(policy.effectiveFrom || '') > String(old.effectiveFrom || '')) effective.set(policy.leaveTypeId, policy)
          }
          return [...effective.values()].map((policy) => `${support.people.leaveTypes.find((type) => type.id === policy.leaveTypeId)?.name || policy.leaveTypeName || 'Leave'}: ${policy.annualEntitlement ?? '—'} days (${policy.accrualMethod || 'configured accrual'})`).join(' · ') || 'No leave policy is configured.'
        }
        if (key === 'people-new-283') {
          const roleId = value('people-new-218', support.people?.roles.find((role) => String(role.code || role.name).toLowerCase() === 'member')?.id || support.people?.roles[0]?.id || '')
          const permissions = support.people?.rolePermissions?.[roleId] ?? support.people?.roles.find((role) => role.id === roleId)?.permissions
          return Array.isArray(permissions) ? permissions.map((permission) => `${permission.moduleCode}: ${(permission.actions || []).join(', ')} (${permission.scope})`).join(' · ') || 'No permissions configured for this role.' : 'Role permissions unavailable for your account.'
        }
      }
      if (screen === 'today' && Object.prototype.hasOwnProperty.call(todayValues, key)) return todayValues[key]
      const svgBackKeys = new Set(['tasks-new-174', 'people-new-174', 'people-detail-174', 'leave-new-174', 'task-filters-170', 'tasks-list-170', 'tasks-cal-170', 'tasks-tl-170'])
      const textOnlyBackKeys = new Set(['announcements-new-171', 'tasks-detail-171', 'reminders-comments-171'])
      if (svgBackKeys.has(key) || textOnlyBackKeys.has(key)) {
        const target = resolveBackTarget(screen, module, router.query, support.task?.detail?.id || support.lead?.detail?.id)
        return formatBackLabel(target.label, svgBackKeys.has(key))
      }
      if (module === 'people' && support.people) {
        const { employees = [], offices = [], loading } = support.people
        const formattedToday = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: support.people.timezone }).format(new Date())
        if (/^people(?:-(?:cards|att|leave|org))?-175$/.test(key)) {
          if (loading && !employees.length) return 'Loading team…'
          const stateCount = new Set([
            ...employees.map((e) => e.stateId || e.state || e.stateName).filter(Boolean),
            ...offices.map((o) => o.stateId || o.state || o.stateName).filter(Boolean),
          ]).size
          return `${employees.length} ${employees.length === 1 ? 'person' : 'people'} · ${offices.length} ${offices.length === 1 ? 'office' : 'offices'}${stateCount ? ` in ${stateCount} ${stateCount === 1 ? 'state' : 'states'}` : ''} · ${formattedToday}`
        }
        if (key === 'people-att-252') {
          return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', timeZone: support.people.timezone }).format(new Date(`${support.people.attendanceDate}T12:00:00`))
        }
      }
      if (screen === 'people-org' && key === 'people-org-175') {
        const stats = summarizeOrgChart(orgChart)
        return `${stats.peopleCount} people · ${stats.officeCount} offices · ${stats.managerCount} managers`
      }
      if (['people', 'people-cards', 'people-att', 'people-leave', 'people-org', 'people-cal'].includes(screen)) {
        const suffix = Number(key.split('-').at(-1))
        const index = [190,195,200,205,210,215].indexOf(suffix)
        if (index >= 0) return support.people?.loading ? '…' : String(peopleKpis[kpiKeys[index]])
        const label = [188,193,198,203,208,213].indexOf(suffix)
        if (label >= 0) return kpiLabels[label]
      }
      if (screen === 'people-detail' && support.people?.detail) {
        const employee = support.people.detail
        const role = support.people.roles.find((row) => row.id === employee.roleId)
        const office = support.people.offices.find((row) => row.id === employee.officeId)
        const manager = support.people.employees.find((row) => row.id === employee.reportingManagerId)
        const initials = String(employee.fullName || '?').split(/\s+/).filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
        if (key === 'people-detail-178') return initials
        if (key === 'people-detail-183') return employee.designation || ''
        if (key === 'people-detail-185') return role?.name || role?.code || employee.roleCode || 'Unassigned'
        if (key === 'people-detail-186') return ` · ${office?.name || employee.officeName || '—'} · ${employee.baseLocation || employee.city || '—'}`
        if (key === 'people-detail-190') return manager?.fullName || '—'
        if (key === 'people-detail-193') return (support.people.attendance.find((row) => row.employeeId === employee.id)?.status || 'No attendance today').replace(/^./, (letter) => letter.toUpperCase())
      }
      if (screen === 'people-att' && support.people) {
        const statuses = support.people.attendance.map((row) => String(row.status || '').toLowerCase())
        if (key === 'people-att-252') return support.people.attendanceDate
        if (key === 'people-att-254') return 'Current attendance records'
        if (key === 'people-att-256') return `Present ${statuses.filter((status) => status === 'present').length} · Late ${statuses.filter((status) => status === 'late').length} · On leave ${statuses.filter((status) => status === 'leave').length} · Absent ${statuses.filter((status) => status === 'absent').length}`
      }
      if (screen === 'items' && key === 'items-220') {
        const actorIds = new Set([user?.id, user?.employeeId].filter(Boolean).map(String))
        const mine = (support.itemApprovals?.requests || []).filter((row) => actorIds.has(String(row.ownerId || '')) || actorIds.has(String(row.createdBy || '')))
        const waiting = mine.filter((row) => requestStatus(row) === 'pending').length
        return support.itemApprovals?.loading && !mine.length ? 'Loading…' : `${mine.length} · ${waiting} waiting for Admin`
      }
      if (screen === 'items' && support.itemApprovals) {
        const activeItems = (support.itemApprovals.items || []).filter((it) => it.active !== false && it.status !== 'inactive')
        const cats = (support.itemApprovals.categories || []).filter((c) => c.active !== false)
        const allQuotes = Array.isArray(support.vendor?.allQuotes) ? support.vendor.allQuotes : []
        const quotesByItem = allQuotes.reduce((acc, q) => {
          const k = q.itemId || q.itemName
          if (k) acc[k] = (acc[k] || 0) + 1
          return acc
        }, {})
        const quotedItems = activeItems.filter((it) => (quotesByItem[it.id] || quotesByItem[it.name] || 0) >= 1).length
        const multiQuoted = activeItems.filter((it) => (quotesByItem[it.id] || quotesByItem[it.name] || 0) >= 2).length
        const nameCounts = activeItems.reduce((acc, it) => {
          const n = String(it.name || '').trim().toLowerCase()
          if (n) acc[n] = (acc[n] || 0) + 1
          return acc
        }, {})
        const dupCount = Object.values(nameCounts).filter((c) => c > 1).length
        if (key === 'items-182') return String(activeItems.length)
        if (key === 'items-186') return `${activeItems.length} active item${activeItems.length === 1 ? '' : 's'}`
        if (key === 'items-192') return String(cats.length)
        if (key === 'items-200') return String(quotedItems)
        if (key === 'items-204') return `${multiQuoted} with 2 or more vendors`
        if (key === 'items-208') return String(dupCount)
      }
      if (screen === 'masters' && key === 'masters-181') {
        const pending = (support.itemApprovals?.requests || []).filter((row) => requestStatus(row) === 'pending').length
        return support.itemApprovals?.loading && !support.itemApprovals.requests.length ? 'Loading approvals…' : `${pending} waiting · reviewing as ${user?.fullName || 'Admin'} · ${user?.roleCode || 'Admin'}`
      }
      if (screen === 'masters' && key === 'masters-269') {
        const decided = (support.itemApprovals?.requests || []).filter((row) => requestStatus(row) !== 'pending').length
        return support.itemApprovals?.loading && !support.itemApprovals.requests.length ? 'Decided · loading…' : `Decided · ${decided}`
      }
      if (['task-filters-195', 'tasks-list-195', 'tasks-cal-195', 'tasks-tl-195'].includes(key) && support.task) {
        return `Trash · ${(support.task.deletedTasks || []).length}`
      }
      if ((screen === 'task-filters' || screen === 'tasks-list') && support.task) {
        if (screen === 'task-filters') {
          const countKeys = { '289': 'todo', '867': 'week', '1449': 'progress', '1535': 'done' }
          const column = countKeys[key.slice(key.lastIndexOf('-') + 1)]
          if (column) return String(taskRows.filter((task) => taskBoardColumn(task, support.task.statuses) === column).length)
        }
        if (key === 'task-filters-281' || key === 'tasks-list-281') {
          if (taskTrashOpen) return String(taskTrashRows.length)
          return support.task.loading && !support.task.tasks.length ? 'Loading tasks…' : String(taskRows.length)
        }
        if (key === 'task-filters-282' || key === 'tasks-list-282') {
          if (taskTrashOpen) return ` of ${(support.task.deletedTasks || []).length} deleted tasks`
          return support.task.loading && !support.task.tasks.length ? '' : ` of ${support.task.tasks.length} tasks`
        }
      }
      if (module === 'tasks' && key.endsWith('-257')) {
        if (!taskMemberIds.length) return 'All members'
        if (taskMemberIds.length === 1) return support.task?.employees?.find((row) => row.id === taskMemberIds[0])?.fullName || '1 member'
        return `${taskMemberIds.length} members`
      }
      if (screen === 'field-activity-checkins') {
        const suffix = key.slice(key.lastIndexOf('-') + 1)
        if (suffix === '861') return fieldActivityLoading ? 'Loading…' : 'Live data'
        if (suffix === '884') return fieldActivityLoading ? 'Refreshing…' : `Live · updated ${fieldUpdatedAt ? new Date(fieldUpdatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'just now'}`
        if (suffix === '887') return `Send reminder · ${fieldCheckinsModel.counts?.notCheckedIn ?? 0}`
        if (suffix === '989') {
          const officeNames = (fieldActivity?.offices || []).map((o) => o.name).filter(Boolean)
          return officeNames.length ? `Offices · ${officeNames.join(', ')}` : 'Office attendance'
        }
        if (suffix === '991') {
          const inside = fieldCheckinsModel.officeRows.filter((r) => r.checkedIn && r.insideRadius !== false).length
          return `${inside} inside · 120 m office radius`
        }
      }
      if (screen === 'field-activity-report') {
        const suffix = key.slice(key.lastIndexOf('-') + 1)
        const radius = Number(fieldActivity?.fieldPolicy?.siteRadiusMetres || 200)
        const stopMin = Number(fieldActivity?.fieldPolicy?.unplannedStopMinutes || 10)
        const sigMin = Number(fieldActivity?.fieldPolicy?.missingSignalMinutes || 15)
        const fmtShortDate = (iso) => {
          const d = new Date(`${iso}T12:00:00Z`)
          return Number.isFinite(d.getTime()) ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }) : iso
        }
        if (suffix === '1215') return fmtShortDate(fieldDate)
        if (suffix === '1219') return fieldActivityLoading ? 'Loading…' : 'Live data'
        if (suffix === '1453') return `${(fieldActivity?.visits || []).length} visits · sorted by arrival`
        if (suffix === '1608') return `Flags to check · ${fieldDayReportFlags.length}`
        if (suffix === '1658') return ` from entering a customer's ${radius} m radius (or tapping Check in) to leaving it (or tapping Check out).`
        if (suffix === '1668') return ` stayed in one place for ${stopMin} minutes or more with no customer within ${radius} m.`
        if (suffix === '1673') return ` no location from the phone for ${sigMin} minutes while on duty.`
      }
      if (screen === 'field-activity-perf') {
        const suffix = key.slice(key.lastIndexOf('-') + 1)
        const fmtShortDate = (iso) => {
          const d = new Date(`${iso}T12:00:00Z`)
          return Number.isFinite(d.getTime()) ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }) : iso
        }
        if (suffix === '1693') return fieldFromDate === fieldToDate ? fmtShortDate(fieldFromDate) : `${fmtShortDate(fieldFromDate)} – ${fmtShortDate(fieldToDate)}`
        if (suffix === '1695') return fieldActivityLoading ? 'Loading…' : 'Live data'
        if (suffix === '1748') {
          const role = user?.roleCode || 'Member'
          const scopeText = role === 'Admin' ? 'sees everyone' : role === 'Manager' ? 'sees team' : 'sees self'
          return `${role} · ${user?.fullName || 'Current user'} (${scopeText})`
        }
        const employeeSelectionMatches = !!fieldManagerId && (fieldActivity?.summaries || []).some((row) => row.managerId === fieldManagerId)
        const matchingCount = buildPerformanceRows({
          summaries: fieldActivity?.summaries || [],
          visits: fieldActivity?.visits || [],
          leads: fieldActivity?.leads || [],
          search: fieldSearch,
          status: fieldStatus,
          stripFilter: fieldPerfStripFilter,
          employeeSelection: fieldEmployeeSelection,
          employeeSelectionMatches,
        }).length
        const totalCount = (fieldActivity?.summaries || []).length
        if (suffix === '1797') {
          const role = user?.roleCode || 'Member'
          return role === 'Admin' ? 'Admin sees everyone' : role === 'Manager' ? 'Manager sees team' : 'Member sees self only'
        }
        if (suffix === '1799') return `${matchingCount} of ${totalCount} people`
      }
      if (screen === 'reports') {
        const dash = reportsLive?.dash
        const sales = dash?.sales || {}
        const rpt1 = reportsLive?.leadPipeline
        const rpt1Rows = Array.isArray(rpt1?.data) ? rpt1.data : []
        const rpt6Rows = Array.isArray(reportsLive?.siteCheckins?.data) ? reportsLive.siteCheckins.data : []
        const analytics = reportsLive?.analytics
        const savingOpen = rpt1Rows.filter((r) => r.status === 'Open').reduce((s, r) => s + Number(r.sav || 0), 0) * 12
        const fmtCr = (v) => (v >= 1e7 ? `₹${(v / 1e7).toFixed(1)} Cr` : `₹${Math.round(v).toLocaleString('en-IN')}`)
        if (key === 'reports-161') return reportsLoading ? 'Syncing…' : 'Live data'
        if (key === 'reports-179') return String(reportsCatalog.length || (user?.roleCode === 'Admin' ? 17 : 16))
        if (key === 'reports-427') {
          const rangeLabels = { today: 'Today', yesterday: 'Yesterday', lastweek: 'Last 7 days', '3': 'Last 3 months', '6': 'Last 6 months', '12': 'Last 12 months', all: 'All time' }
          const rk = String(rptRange || '6').toLowerCase()
          const rangeText = rk === 'custom' && rptFrom && rptTo ? `${rptFrom} – ${rptTo}` : (rangeLabels[rk] || 'Last 6 months')
          return `${rptOwner || 'All engineers'} · ${rptState || 'All states'} · ${rangeText}`
        }
        if (reportsLive) {
          const hasFilter = (rptState && rptState !== 'All states' && rptState !== 'all') || (rptOwner && rptOwner !== 'All engineers' && rptOwner !== 'all')
          const leadsCount = hasFilter ? rpt1Rows.length : (sales.leadsCreated?.value ?? rpt1Rows.length)
          const propCount = hasFilter ? rpt1Rows.filter((r) => r.hasp === 'Yes').length : (sales.proposalsSent?.value ?? rpt1Rows.filter((r) => r.hasp === 'Yes').length)
          const wonCount = hasFilter ? rpt1Rows.filter((r) => r.status === 'Won').length : (sales.won?.value ?? rpt1Rows.filter((r) => r.status === 'Won').length)
          if (key === 'reports-450') return String(leadsCount)
          if (key === 'reports-461') return String(propCount)
          if (key === 'reports-472') return String(wonCount)
          if (key === 'reports-483') return propCount > 0 ? `${Math.round((wonCount / propCount) * 100)} %` : '0 %'
          if (key === 'reports-494') return fmtCr(hasFilter ? savingOpen : (sales.annualSaving?.value ?? savingOpen))
          if (key === 'reports-505') return String(rpt6Rows.length)
          if (key === 'reports-516') return analytics?.avgDaysToProposal || '—'
        }
      }
      if (screen === 'field-activity') {
        const suffix = key.slice(key.lastIndexOf('-') + 1)
        const pinSlot = { '592': 0, '595': 1, '598': 2, '601': 3, '604': 4 }[suffix]
        if (pinSlot !== undefined) return fieldActivityMapPin(pinSlot)?.initials || ''
        const selSummary = (fieldActivity?.summaries || []).find((s) => s.employeeId === selectedFieldEmployeeId)
        const selLoc = (fieldActivity?.locations || []).find((l) => l.employeeId === selectedFieldEmployeeId)
        const selActiveVisit = (fieldActivity?.visits || []).find((v) => v.employeeId === selectedFieldEmployeeId && !v.checkOutAt && v.status === 'active')
        const fmtClock = (iso) => (iso ? new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—')
        if (suffix === '186') return fieldActivityLoading ? 'Syncing…' : 'Live data'
        if (suffix === '209') return fieldActivityLoading ? 'Refreshing…' : `Live · ${fieldSocketState}${fieldUpdatedAt ? ` · ${new Date(fieldUpdatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}`
        if (suffix === '212') return fieldDate
        if (suffix === '291') return `${fieldAttentionItems.length} need attention`
        if (suffix === '294') return fieldAttentionItems[0]?.label || ''
        if (suffix === '297') return fieldAttentionItems[1]?.label || ''
        if (suffix === '448') {
          const officeObj = (fieldActivity?.offices || []).find((o) => o.id === fieldOfficeId)
          return fieldOfficeId ? `· ${officeObj?.name || 'Selected office'}` : '· All offices'
        }
        if (suffix === '450') {
          return String((fieldActivity?.locations || []).filter((l) => l.latitude != null && l.longitude != null && Number.isFinite(Number(l.latitude)) && Number.isFinite(Number(l.longitude))).length)
        }
        if (suffix === '639') return selSummary ? `Route today · ${selSummary.name}` : 'Route today'
        if (suffix === '641') {
          if (!selSummary) return fieldActivityLoading ? 'Loading route…' : 'Select an employee to view recorded route'
          const km = Number(fieldRouteData?.recordedDistanceKm ?? selSummary.recordedDistanceKm ?? 0).toFixed(1)
          const mins = Math.round(Number(fieldRouteData?.totalDurationMinutes ?? 0))
          const vCount = (fieldRouteData?.visits || selSummary.visitRecords || []).length
          const sCount = (fieldRouteData?.stops || selSummary.unplannedStops || []).length
          return `${km} km · ${mins} min · ${vCount} visits · ${sCount} unplanned stops`
        }
        if (suffix === '645') {
          const pts = fieldRouteData?.points || selSummary?.points || []
          if (pts.length === 1) {
            return `1 point · ${fmtClock(pts[0]?.timestamp || pts[0]?.capturedAt)}`
          }
          if (pts.length >= 2) {
            const first = pts[0]?.timestamp || pts[0]?.capturedAt
            const ratio = Math.max(0, Math.min(1, Number(values['field-activity-646'] ?? 1000) / 1000))
            const idx = Math.min(pts.length - 1, Math.max(0, Math.round(ratio * (pts.length - 1))))
            const currentPt = pts[idx]
            const currentTs = currentPt?.timestamp || currentPt?.capturedAt
            return `Replay ${fmtClock(first)} → ${fmtClock(currentTs)}`
          }
          return 'No route points yet'
        }
        if (suffix === '652') return fieldReplayPlaying ? 'Pause replay' : 'Replay route'
        if (suffix === '664') return (selSummary?.name || 'E').split(/\s+/).filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
        if (suffix === '667') return selSummary?.name || (fieldActivityLoading ? 'Loading…' : 'No employee selected')
        if (suffix === '669') {
          if (!selSummary) return '—'
          const chk = selSummary.attendance?.checkInAt ? `checked in ${fmtClock(selSummary.attendance.checkInAt)}` : 'not checked in'
          return `${selSummary.roleName || 'Field member'} · ${chk}`
        }
        if (suffix === '671') return selActiveVisit ? 'On a visit' : selLoc?.status === 'live' ? 'Travelling' : selLoc?.status === 'stationary' ? 'Stationary' : selLoc?.status === 'stale' ? 'Stale signal' : 'Offline'
        if (suffix === '679') return `${Number(fieldRouteData?.recordedDistanceKm ?? selSummary?.recordedDistanceKm ?? 0).toFixed(1)} km`
        if (suffix === '684') return formatMinutesHM(fieldRouteData?.travelMinutes ?? selSummary?.travelMinutes ?? 0)
        if (suffix === '690') return formatMinutesHM(selSummary?.minutesAtCustomers ?? 0)
        if (suffix === '695') return `${selSummary?.completedVisits ?? 0} / ${Math.max(selSummary?.visits ?? 0, selSummary?.plannedVisits ?? 0)}`
        if (suffix === '700') {
          if (!selSummary) return 'none'
          const issues = []
          if ((selSummary.unplannedStops || []).length) issues.push(`${selSummary.unplannedStops.length} unplanned stop${selSummary.unplannedStops.length === 1 ? '' : 's'}`)
          if (selSummary.missingSignal) issues.push('no signal')
          return issues.join(' · ') || 'none'
        }
        const hasCheckIn = Boolean(selSummary?.attendance?.checkInAt)
        if (['709', '717', '719'].includes(suffix)) {
          if (hasCheckIn) {
            if (suffix === '709') return fmtClock(selSummary.attendance.checkInAt)
            if (suffix === '717') return 'Checked in'
            return selSummary.attendance.officeName ? `Office · ${selSummary.attendance.officeName}` : 'Checked in for duty'
          }
          const firstVisit = fieldActivityVisitForSlot(0)
          if (!firstVisit) return suffix === '709' ? '—' : suffix === '717' ? (fieldActivityLoading ? 'Loading visit history…' : 'No recorded visits') : (fieldActivityLoading ? '' : 'No visits recorded for this date')
          const lead = fieldActivity?.leads?.find((row) => row.id === firstVisit.leadId)
          if (suffix === '709') return fmtClock(firstVisit.checkInAt)
          if (suffix === '717') return lead?.companyName || firstVisit.leadId || 'Customer visit'
          return [visitDurationLabel(firstVisit), firstVisit.checkOutAt ? 'Checked out' : 'In progress', firstVisit.outcomeName || firstVisit.outcome || firstVisit.notes].filter(Boolean).join(' · ')
        }
        const visitCardMap = {
          '737': [0, 'time'], '740': [0, 'badge'], '746': [0, 'lead'], '748': [0, 'duration'], '750': [0, 'detail'],
          '768': [1, 'time'], '771': [1, 'badge'], '777': [1, 'lead'], '779': [1, 'duration'], '781': [1, 'detail'],
          '799': [2, 'time'], '802': [2, 'badge'], '808': [2, 'lead'], '810': [2, 'duration'], '812': [2, 'detail'],
        }[suffix]
        if (visitCardMap) {
          const [cardIdx, kind] = visitCardMap
          const visit = fieldActivityVisitForSlot(cardIdx + (hasCheckIn ? 0 : 1))
          if (!visit) return ''
          const lead = fieldActivity?.leads?.find((row) => row.id === visit.leadId)
          if (kind === 'time') return fmtClock(visit.checkInAt)
          if (kind === 'badge') return String(cardIdx + 1)
          if (kind === 'lead') return lead?.companyName || visit.leadId || 'Customer visit'
          if (kind === 'duration') return visitDurationLabel(visit)
          return [visit.checkOutAt ? 'Checked out' : 'In progress', visit.outcomeName || visit.outcome || visit.objective || visit.notes].filter(Boolean).join(' · ')
        }
      }
      if (screen.startsWith('field-activity') && ['1777', '1779', '1781'].includes(key.slice(key.lastIndexOf('-') + 1))) {
        const index = { '1777': 0, '1779': 1, '1781': 2 }[key.slice(key.lastIndexOf('-') + 1)]
        const managers = fieldActivity?.managers || []
        return managers[index]?.name || (fieldActivityLoading ? 'Loading…' : '—')
      }
      if (screen === 'dashboard') {
        const sales = dashboard?.sales || {}
        const operations = dashboard?.operations || {}
        const attendance = operations.attendance || {}
        const approvals = operations.approvals || {}
        const empty = dashboardLoading ? '…' : '—'
        const ownerList = (items) => items?.length ? items.join(', ') : 'No overdue items'
        const approvalLabels = [['leave', 'leave'], ['appeals', 'appeal'], ['compOff', 'comp-off'], ['items', 'item request'], ['inventory', 'inventory approval']]
          .filter(([keyName]) => Number(approvals[keyName] || 0) > 0)
          .map(([keyName, label]) => `${dashNumber(approvals[keyName])} ${label}${Number(approvals[keyName]) === 1 ? '' : 's'}`)
        const series = dashSixMonths()
        const maxCreated = Math.max(0, ...series.flatMap((month) => [Number(month?.created || 0), Number(month?.won || 0)]))
        const dashboardValues = {
          'dashboard-175': dashboard ? `Sales and operations at a glance · as of ${new Date(`${dashboard.date}T12:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} · sales tiles compare with the previous period` : dashboardError ? 'Dashboard data could not be loaded.' : 'Loading live sales and operations data…',
          'dashboard-206': `Sales · ${dashPeriodLabel()}`,
          'dashboard-213': dashboard ? dashNumber(sales.leadsCreated?.value) : empty,
          'dashboard-216': dashTrend(sales.leadsCreated),
          'dashboard-219': dashboard ? 'vs previous period' : empty,
          'dashboard-227': dashboard ? dashNumber(sales.proposalsSent?.value) : empty,
          'dashboard-230': dashTrend(sales.proposalsSent),
          'dashboard-233': dashboard ? 'vs previous period' : empty,
          'dashboard-241': dashboard ? dashNumber(sales.won?.value) : empty,
          'dashboard-244': dashTrend(sales.won),
          'dashboard-247': dashboard ? 'vs previous period' : empty,
          'dashboard-255': dashboard ? dashMoney(sales.annualSaving?.value) : empty,
          'dashboard-258': dashTrend(sales.annualSaving, true),
          'dashboard-261': dashboard ? 'vs previous period' : empty,
          'dashboard-274': dashboard ? dashNumber(operations.tasksOverdue?.count) : empty,
          'dashboard-276': dashboard ? ownerList(operations.tasksOverdue?.owners) : empty,
          'dashboard-285': dashboard ? dashNumber(operations.followUpsOverdue?.count) : empty,
          'dashboard-287': dashboard ? ownerList(operations.followUpsOverdue?.owners) : empty,
          'dashboard-295': dashboard ? `${dashNumber(attendance.checkedIn)} / ${dashNumber(attendance.total)}` : empty,
          'dashboard-297': dashboard ? `${dashNumber(attendance.late)} late · ${dashNumber(attendance.onLeave)} on leave · ${dashNumber(attendance.absent)} absent` : empty,
          'dashboard-305': dashboard ? dashNumber(approvals.total) : empty,
          'dashboard-307': dashboard ? (approvalLabels.join(' · ') || 'No approvals waiting') : empty,
          'dashboard-319': dashboard ? '0' : empty,
          'dashboard-322': dashboard ? dashNumber(Math.ceil(maxCreated / 2)) : empty,
          'dashboard-325': dashboard ? dashNumber(maxCreated) : empty,
          'dashboard-329': series[0]?.label || '', 'dashboard-331': series[1]?.label || '', 'dashboard-333': series[2]?.label || '',
          'dashboard-335': series[3]?.label || '', 'dashboard-337': series[4]?.label || '', 'dashboard-339': series[5]?.label || '',
        }
        if (Object.prototype.hasOwnProperty.call(dashboardValues, key)) return dashboardValues[key]
      }
      if (screen.startsWith('field-activity')) {
        const summaries = fieldActivity?.summaries || []
        const visits = fieldActivity?.visits || []
        const locations = fieldActivity?.locations || []
        const kpis = computeFieldKpis({ summaries, visits, locations })
        const empty = fieldActivityLoading ? '…' : '—'
        const metrics = {
          '227': fieldActivity ? `${kpis.checkedIn} / ${kpis.totalActive}` : empty,
          '229': fieldActivity ? `${kpis.checkedIn} ` : empty,
          '231': fieldActivity ? `/ ${kpis.totalActive}` : '',
          '235': fieldActivity ? `${kpis.notCheckedIn} not checked in yet` : empty,
          '237': fieldActivity ? String(kpis.onVisit) : empty,
          '239': fieldActivity ? String(kpis.onVisit) : empty,
          '246': fieldActivity ? String(kpis.travelling) : empty,
          '248': fieldActivity ? String(kpis.travelling) : empty,
          '255': fieldActivity ? String(kpis.unplannedStops) : empty,
          '257': fieldActivity ? String(kpis.unplannedStops) : empty,
          '264': fieldActivity ? String(kpis.noSignal) : empty,
          '266': fieldActivity ? String(kpis.noSignal) : empty,
          '273': fieldActivity ? `${kpis.totalDistanceKm.toFixed(1)} km` : empty,
          '275': fieldActivity ? `${kpis.totalDistanceKm.toFixed(1)} ` : empty,
          '281': fieldActivity ? `${kpis.completedVisits} visits done · ${kpis.plannedVisits} planned` : empty,
          '308': fieldActivity ? String(kpis.totalActive) : '0',
          '312': fieldActivity ? String(kpis.onVisit) : '0',
          '316': fieldActivity ? String(kpis.travelling) : '0',
          '319': fieldActivity ? String(kpis.needsAttentionCount) : '0',
          '320': fieldActivity ? String(kpis.needsAttentionCount) : '0',
          '1803': fieldActivity ? `${kpis.checkedIn} of ${summaries.length}` : empty,
          '1805': fieldActivity ? String(kpis.checkedIn) : empty,
          '1807': fieldActivity ? ` of ${summaries.length}` : '',
          '1812': fieldActivity ? String(kpis.late) : empty,
          '1814': fieldActivity ? String(kpis.late) : empty,
          '1817': fieldActivity ? (summaries.filter((r) => r.attendance?.status === 'late').map((r) => r.name.split(' ')[0]).slice(0, 2).join(', ') || 'none') : empty,
          '1819': fieldActivity ? String(Math.max(0, summaries.length - kpis.checkedIn - kpis.leaveCount)) : empty,
          '1821': fieldActivity ? String(Math.max(0, summaries.length - kpis.checkedIn - kpis.leaveCount)) : empty,
          '1824': fieldActivity ? (summaries.filter((r) => !r.attendance?.checkInAt && r.attendance?.status !== 'leave' && r.attendance?.status !== 'off').map((r) => r.name.split(' ')[0]).slice(0, 2).join(', ') || 'none') : empty,
          '1826': fieldActivity ? String(kpis.leaveCount) : empty,
          '1828': fieldActivity ? String(kpis.leaveCount) : empty,
          '1831': fieldActivity ? (summaries.filter((r) => r.attendance?.status === 'leave').map((r) => r.name.split(' ')[0]).slice(0, 2).join(', ') || 'none') : empty,
          '1833': fieldActivity ? `${kpis.completedVisits} of ${kpis.plannedVisits}` : empty,
          '1835': fieldActivity ? String(kpis.completedVisits) : empty,
          '1837': fieldActivity ? ` of ${kpis.plannedVisits}` : '',
          '1842': fieldActivity ? `${kpis.totalDistanceKm.toFixed(1)} km` : empty,
          '1844': fieldActivity ? kpis.totalDistanceKm.toFixed(1) : empty,
          '1849': fieldActivity ? String(kpis.followUpsMissed) : empty,
          '1851': fieldActivity ? String(kpis.followUpsMissed) : empty,
          '1856': fieldActivity ? String(kpis.gpsGaps) : empty,
          '1858': fieldActivity ? String(kpis.gpsGaps) : empty,
          '1861': fieldActivity ? (summaries.filter((r) => r.missingSignal || Number(r.gpsGapMinutes || 0) > 0).map((r) => r.name.split(' ')[0]).slice(0, 2).join(', ') || 'no gaps') : empty,
        }
        const metric = metrics[key.slice(key.lastIndexOf('-') + 1)]
        if (metric !== undefined) return metric
      }
      const textKeyMatch = key.match(/^(.*)-(\d+)$/)
      const parentEntry = textKeyMatch
        ? entries[`${textKeyMatch[1]}-${Number(textKeyMatch[2]) - 1}`]
        : null
      const navCountType = entries[key]?.data?.v6cnt || parentEntry?.data?.v6cnt
      if (navCountType === 'task-filters' || navCountType === 'tasks') {
        const count = support.navCounts?.tasks
        if (count != null && Number.isFinite(Number(count))) return Number(count).toLocaleString('en-IN')
        return support.navCounts?.loading ? '…' : '—'
      }
      if (navCountType === 'leads') {
        const liveCount = support.lead?.summary?.open ?? support.navCounts?.leads
        if (liveCount != null && Number.isFinite(Number(liveCount))) return Number(liveCount).toLocaleString('en-IN')
        return support.navCounts?.loading ? '…' : '—'
      }
      if (screen === 'lead-followups') {
        if (['lead-followups-185', 'lead-followups-192', 'lead-followups-199', 'lead-followups-206'].includes(key)) return leadFollowUpKpiText(key, text)
        if (key === 'lead-followups-187') return 'matching follow-ups'
        if (key === 'lead-followups-194') return 'need a reminder'
        if (key === 'lead-followups-201') return 'follow-ups'
        if (key === 'lead-followups-208') return 'upcoming follow-ups'
        if (key === 'lead-followups-204') return 'Upcoming follow-ups'
        const leadCardKey = key.match(/^leads-(190|195|201|205|209|213|219|223|227|231|235|239)$/)?.[1]
        if (leadCardKey) return leadListKpiText(`leads-${leadCardKey}`, text)
      }
      if (['leads', 'leads-retail', 'leads-teaas'].includes(screen)) {
        const leadCardKey = key.match(/^leads(?:-retail|-teaas)?-(190|195|201|205|209|213|219|223|227|231|235|239)$/)?.[1]
        if (leadCardKey) return leadListKpiText(`leads-${leadCardKey}`, text)
        const retailKpiMap = { '2777': 'leads-190', '2781': 'leads-195', '2784': 'leads-201', '2788': 'leads-205', '2791': 'leads-209', '2795': 'leads-213', '2798': 'leads-219', '2802': 'leads-223', '2805': 'leads-227', '2809': 'leads-231', '2812': 'leads-235', '2816': 'leads-239' }
        const teaasKpiMap = { '3704': 'leads-190', '3708': 'leads-195', '3711': 'leads-201', '3715': 'leads-205', '3718': 'leads-209', '3722': 'leads-213', '3725': 'leads-219', '3729': 'leads-223', '3732': 'leads-227', '3736': 'leads-231', '3739': 'leads-235', '3743': 'leads-239' }
        const retailKey = key.startsWith('leads-retail-') ? retailKpiMap[key.slice('leads-retail-'.length)] : ''
        if (retailKey) return leadListKpiText(retailKey, text)
        const teaasKey = key.startsWith('leads-teaas-') ? teaasKpiMap[key.slice('leads-teaas-'.length)] : ''
        if (teaasKey) return leadListKpiText(teaasKey, text)
        const leadToolbarKey = key.match(/^leads(?:-retail|-teaas)?-(512|525|2877|3799|550|551|2883|2884|3805|3806)$/)?.[1]
        if (leadToolbarKey === '512') return leadDueCountText()
        if (leadToolbarKey === '525' || leadToolbarKey === '2877' || leadToolbarKey === '3799') return leadListCountText()
        if (leadToolbarKey === '550' || leadToolbarKey === '2883' || leadToolbarKey === '3805') {
          return String(state.sort.leads?.column || 'Score').replace(/[▾▴↕↑↓]/g, '').trim() || 'Score'
        }
        if (leadToolbarKey === '551' || leadToolbarKey === '2884' || leadToolbarKey === '3806') {
          const dir = state.sort.leads?.order === 1 ? 'low to high / A to Z' : 'high to low / Z to A'
          return `, ${dir}. Click any column heading to sort; click again to reverse.`
        }
      }
      if (screen === 'priority' && support.priority) {
        if (key === 'priority-849') return support.priority.saving ? 'Saving parameters…' : support.priority.message || (support.priority.loading ? 'Loading saved parameters…' : support.priority.basis ? `Price basis: ${support.priority.basis.priceMonth || support.priority.basis.effectiveFrom} · version ${support.priority.basis.version}` : 'No saved price basis')
        if (key === 'priority-862') return support.priority.basis?.priceMonth || text
        const rule = support.priority.rules?.[0]
        const high = Number(rule?.highThreshold ?? 70), medium = Number(rule?.mediumThreshold ?? 45)
        if (key === 'priority-176') return `High · score ≥ ${high}`
        if (key === 'priority-183') return `Medium · ${medium}–${high - 1}`
        if (key === 'priority-188') return `Low · < ${medium}`
        const cadenceKeys = {'priority-816':'New','priority-820':'Contacted','priority-824':'Qualified','priority-828':'Site Survey','priority-832':'Proposal Sent','priority-836':'Negotiation','priority-840':'On Hold'}
        const stageName = cadenceKeys[key]
        if (stageName) {
          const stage = support.priority.stages?.find((row)=>String(row.name||row.code).toLowerCase()===stageName.toLowerCase())
          const ruleForStage = support.priority.followUps?.find((row)=>row.stageId===stage?.id)
          if (ruleForStage) return ` +${ruleForStage.intervalDays} d`
        }
      }
      if (screen === 'vendor-form' && key === 'vendor-form-163') {
        const editVendorId = String(router.query.vendorId || (router.asPath || '').match(/\/vendor\/([^/?#]+)\/edit/i)?.[1] || '')
        if (!editVendorId) return 'New'
        const v = support.vendor?.detail
        return v && String(v.id) === editVendorId && v.code && !/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(String(v.code)) ? v.code : 'Edit'
      }
      if (screen === 'vendor-form' && key === 'vendor-form-430' && support.vendor) {
        const cats = support.vendor.masters?.itemCategories || []
        const subs = support.vendor.masters?.itemSubcategories || []
        const allItems = (support.vendor.items || []).filter((it) => it.active !== false && it.status !== 'merged')
        const searchQ = String(value('vendor-form-423', '') || '').trim().toLowerCase()
        if (searchQ) {
          const count = allItems.filter((it) => `${it.name} ${it.sku || ''}`.toLowerCase().includes(searchQ)).length
          return `${count} match${count === 1 ? '' : 'es'} across ${allItems.length} items`
        }
        const selectedCatRaw = String(value('vendor-form-361', '') || '')
        const activeCat = cats.find((c) => c.id === selectedCatRaw || c.name === selectedCatRaw || selectedCatRaw.startsWith(`${c.name} (`)) || cats[0]
        const catSubs = subs.filter((s) => !activeCat || s.categoryId === activeCat.id)
        const selectedSubRaw = String(value('vendor-form-400', '') || '')
        const activeSub = catSubs.find((s) => s.id === selectedSubRaw || s.name === selectedSubRaw || selectedSubRaw.startsWith(`${s.name} (`)) || catSubs[0]
        const count = allItems.filter((it) => (!activeCat || it.categoryId === activeCat.id) && (!activeSub || it.subcategoryId === activeSub.id)).length
        return `${count} in ${activeSub?.name || activeCat?.name || 'selected category'}`
      }
      if (screen === 'vendor-page' && support.vendor) {
        const v = support.vendor.detail || {}
        const m = support.vendor.masters || {}
        const quotes = (Array.isArray(support.vendor.detailQuotes) ? support.vendor.detailQuotes : []).filter((q) => !q.superseded)
        const docs = Array.isArray(support.vendor.detailDocuments) ? support.vendor.detailDocuments : []
        const perf = support.vendor.detailPerformance || {}
        const isAdminUser = user?.roleCode === 'Admin'
        const bank = isAdminUser ? (support.vendor.detailBank || v.bankDetails || {}) : {}
        const pos = (support.vendor.purchaseOrders || []).filter((po) => po.vendorId === v.id)
        const totalPoVal = pos.reduce((s, po) => s + Number(po.grandTotal || po.totalAmount || po.amount || 0), 0)
        const openPos = pos.filter((po) => !['received', 'cancelled', 'closed'].includes(String(po.status || '').toLowerCase()))
        const expiringDocs = docs.filter((d) => d.expiresOn && Date.parse(d.expiresOn) - Date.now() <= 45 * 86400000)
        const resolvedCatName = v.categoryName || (Array.isArray(v.categoryIds) ? (m.vendorCategories || []).find((c) => c.id === v.categoryIds[0])?.name : '') || v.service || 'Vendor'
        const resolvedTypeName = v.vendorTypeName || (m.vendorTypes || []).find((t) => t.id === v.vendorTypeId)?.name || v.vendorType || '—'
        const avgRating = perf.averageRating != null ? Number(perf.averageRating) : null
        const stars = avgRating != null ? '★'.repeat(Math.round(avgRating)) + '☆'.repeat(Math.max(0, 5 - Math.round(avgRating))) : '☆☆☆☆☆'
        const historyEntries = Array.isArray(v.statusHistory) ? v.statusHistory : []
        const historySummary = historyEntries.length
          ? `Status changes: ${historyEntries.slice(-3).map((h) => `${h.status}${h.at ? ` (${String(h.at).slice(0, 10)})` : ''}${h.reason ? ` · ${h.reason}` : ''}`).join(' → ')}`
          : `Status: ${v.status || 'Active'}${v.createdAt ? ` since ${String(v.createdAt).slice(0, 10)}` : ''}`
        const readableCode = v.code && !/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(String(v.code)) ? String(v.code) : (v.id ? `V-${String(v.id).slice(0, 6).toUpperCase()}` : 'Vendor')
        if (key === 'vendor-page-163') return readableCode
        if (key === 'vendor-page-165') return v.name || (support.vendor.detailLoading || support.vendor.loading ? 'Loading vendor…' : 'Vendor')
        if (key === 'vendor-page-167') return v.status || (v.active === false ? 'Blacklisted' : 'Active')
        if (key === 'vendor-page-218') return String(v.status || '').toLowerCase() === 'on hold' ? 'Resume vendor' : 'Put on hold'
        if (key === 'vendor-page-169') return resolvedCatName
        if (key === 'vendor-page-225') return String(quotes.length)
        if (key === 'vendor-page-229') return quotes.length ? `${quotes.length} active quotation${quotes.length === 1 ? '' : 's'}` : 'No quotations yet'
        if (key === 'vendor-page-233') return totalPoVal ? `₹${Math.round(totalPoVal).toLocaleString('en-IN')}` : '₹0'
        if (key === 'vendor-page-237') return `${pos.length} PO${pos.length === 1 ? '' : 's'} · ${openPos.length} open`
        if (key === 'vendor-page-241') return perf.onTimeDeliveryRate != null ? `${Math.round(perf.onTimeDeliveryRate)} %` : '—'
        if (key === 'vendor-page-245') return perf.totalDeliveries ? `${perf.lateDeliveries || 0} late of ${perf.totalDeliveries} deliveries` : 'No deliveries recorded'
        if (key === 'vendor-page-251') return String(perf.qualityRejections ?? 0)
        if (key === 'vendor-page-259') return String(expiringDocs.length)
        if (key === 'vendor-page-263') return expiringDocs.length ? expiringDocs.map((d) => d.name || d.documentTypeName || 'Document').slice(0, 3).join(' · ') : `${docs.length} document${docs.length === 1 ? '' : 's'} on file`
        if (key === 'vendor-page-284') return v.legalName || v.name || '—'
        if (key === 'vendor-page-289') return resolvedTypeName
        if (key === 'vendor-page-293') return Array.isArray(v.brands) ? (v.brands.join(' · ') || '—') : (v.brands || '—')
        if (key === 'vendor-page-297') return v.establishedYear || v.yearEstablished ? String(v.establishedYear || v.yearEstablished) : '—'
        if (key === 'vendor-page-302') return v.gstin || '—'
        if (key === 'vendor-page-303') return v.gstin ? ' ✓ verified' : ''
        if (key === 'vendor-page-307') return v.pan || '—'
        if (key === 'vendor-page-312') return v.udyam || v.msmeNumber || '—'
        if (key === 'vendor-page-313') return v.msmeCategory ? ` · ${v.msmeCategory}` : ''
        if (key === 'vendor-page-318') return v.cin || '—'
        if (key === 'vendor-page-325') return [v.address, v.city].filter(Boolean).join(', ') || '—'
        if (key === 'vendor-page-329') return v.worksAddress || v.warehouseAddress || '—'
        if (key === 'vendor-page-333') return Array.isArray(v.deliveryAreas) ? (v.deliveryAreas.join(', ') || '—') : (v.deliveryAreas || '—')
        if (key === 'vendor-page-337') return v.website || '—'
        if (key === 'vendor-page-341') return v.natureOfSupply || v.supplyNature || '—'
        if (key === 'vendor-page-349') return v.createdAt ? String(v.createdAt).slice(0, 10) : '—'
        if (key === 'vendor-page-353') return v.gstin ? 'GSTIN unique ✓' : '—'
        if (key === 'vendor-page-449') return v.paymentTermName || v.paymentTerms || '—'
        if (key === 'vendor-page-453') return v.creditLimit != null && Number(v.creditLimit) > 0 ? `₹${Number(v.creditLimit).toLocaleString('en-IN')}` : '—'
        if (key === 'vendor-page-457') return v.leadTimeDays != null ? `${v.leadTimeDays} days` : '—'
        if (key === 'vendor-page-461') return v.minimumOrderQuantity || v.moq || '—'
        if (key === 'vendor-page-465') return v.priceValidity || '—'
        if (key === 'vendor-page-469') return v.freightTerms || '—'
        if (key === 'vendor-page-475') return v.warrantyTerms || v.warranty || '—'
        if (key === 'vendor-page-479') return v.afterSalesTerms || v.afterSales || '—'
        if (key === 'vendor-page-483') return v.returnTerms || v.returnsPolicy || '—'
        if (key === 'vendor-page-487') return v.rateContract || '—'
        if (key === 'vendor-page-491') return v.agreementNda || v.agreementDate || '—'
        if (key === 'vendor-page-495') return v.insuranceDetails || v.insurance || '—'
        if (key === 'vendor-page-666') return stars
        if (key === 'vendor-page-667') return avgRating != null ? ` ${avgRating.toFixed(1)} / 5` : ' Not rated yet'
        if (key === 'vendor-page-671') return perf.onTimeDeliveryRate != null ? `${Math.round(perf.onTimeDeliveryRate)} % (${(perf.totalDeliveries || 0) - (perf.lateDeliveries || 0)} of ${perf.totalDeliveries || 0})` : '—'
        if (key === 'vendor-page-675') return `${perf.qualityRejections ?? 0} in 12 months`
        if (key === 'vendor-page-679') return perf.avgResponseDays != null ? `avg ${perf.avgResponseDays} days` : '—'
        if (key === 'vendor-page-683') return perf.l1Count != null ? `L1 on ${perf.l1Count} item${perf.l1Count === 1 ? '' : 's'}` : '—'
        if (key === 'vendor-page-687') return perf.disputes ? `${perf.disputes} dispute${perf.disputes === 1 ? '' : 's'}` : 'None'
        if (key === 'vendor-page-702') return isAdminUser ? (bank.bankName || '—') : 'Admin only'
        if (key === 'vendor-page-707' || key === 'vendor-page-706') return isAdminUser ? (bank.accountNumberMasked || bank.accountNumber || '—') : 'Masked (Admin only)'
        if (key === 'vendor-page-712') return isAdminUser ? (bank.ifsc || '—') : 'Masked (Admin only)'
        if (key === 'vendor-page-716') return isAdminUser ? (bank.pennyDropVerified || bank.verifiedAt ? `penny-drop ✓ ${String(bank.verifiedAt || '').slice(0, 10)}` : 'Pending verification') : 'Admin only'
        if (key === 'vendor-page-722') return `${pos.length} PO${pos.length === 1 ? '' : 's'}`
        if (key === 'vendor-page-771') return historySummary
      }
      if (screen === 'items' && support.vendor) {
        const d = getFilteredItemsData()
        const pageSize = 50
        const totalPages = Math.max(1, Math.ceil(d.filtered.length / pageSize))
        const page = Math.min(Math.max(0, Number(state.forms.items?.['items-page'] || 0)), totalPages - 1)
        const start = d.filtered.length ? page * pageSize + 1 : 0
        const end = Math.min(d.filtered.length, (page + 1) * pageSize)
        if (key === 'items-182') return String(d.baseItems.length)
        if (key === 'items-186') return `${d.baseItems.length} active in item master`
        if (key === 'items-192') return String(d.categories.length)
        if (key === 'items-200') return String(d.quotedItemCount)
        if (key === 'items-204') return `${d.multiQuotedItemCount} with 2 or more vendors`
        if (key === 'items-208') return String(d.probableDuplicates)
        if (key === 'items-378') return d.filtered.length === d.baseItems.length ? `all ${d.baseItems.length} items` : `${d.filtered.length} of ${d.baseItems.length} items`
        if (key === 'items-29711') return d.filtered.length ? `${start}–${end}` : '0'
        if (key === 'items-29714') return String(d.filtered.length)
      }
      if (screen === 'vendors' && support.vendor?.kpis) {
        const k = support.vendor.kpis
        if (key === 'vendors-176') return String(k.totalVendors)
        if (key === 'vendors-180') return `${k.activeVendors} active · ${k.blacklistedVendors} blacklisted`
        if (key === 'vendors-184') return `${k.boqHeadsCovered} / ${k.totalBoqHeads || 13}`
        if (key === 'vendors-188') {
          const miss = Array.isArray(k.missingHeadNames) ? k.missingHeadNames : []
          if (!miss.length) return 'All BOQ heads have an active vendor'
          return `no vendor yet: ${miss.slice(0, 5).join(', ')}${miss.length > 5 ? ` (+${miss.length - 5} more)` : ''}`
        }
        if (key === 'vendors-194') return String(k.multiQuoteItems)
        if (key === 'vendors-204') return String(k.posThisMonth)
        if (key === 'vendors-208') return k.posThisMonth ? `${k.posThisMonth} purchase order${k.posThisMonth === 1 ? '' : 's'} recorded` : 'No POs recorded this month'
        if (key === 'vendors-263') return String(k.multiQuoteItems)
        if (key === 'vendors-266') return `${k.totalQuotes} quotation${k.totalQuotes === 1 ? '' : 's'} · ${k.totalVendors} vendor${k.totalVendors === 1 ? '' : 's'}`
        if (key === 'vendors-2426') return state.forms.vendors?.['vendors-group-g1'] === false ? '▶' : '▼'
        if (key === 'vendors-2627') return state.forms.vendors?.['vendors-group-g2'] === true ? '▼' : '▶'
      }
      if (screen === 'proposal') {
        const result = support.proposalCalculation
        const sizing = result?.sizing || support.proposalActions?.physicalSizing || null
        const boqSummary = support.proposalBoqSummary
        const lead = support.proposalLead
        const money = (value) => value == null || !Number.isFinite(Number(value)) ? '—' : `₹${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
        const money2 = (value) => value == null || !Number.isFinite(Number(value)) ? '₹0.00' : `₹${Number(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        const metric = (value, suffix = '') => value == null || !Number.isFinite(Number(value)) ? '—' : `${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 1 })}${suffix}`
        const savings = result?.savingsComparison
        const fuelLabel = result?.fuelName || support.proposalFuel?.name || 'selected fuel'
        if (key === 'proposal-998') {
          if (result && Number.isInteger(result.historicalPeriodsAvailable)) {
            const count = result.historicalPeriodsAvailable
            return `saved a month, average over ${count} historical period${count === 1 ? '' : 's'}`
          }
          return 'saved a month'
        }
        if (key === 'proposal-1003') {
          if (result && Number.isInteger(result.historicalPeriodsAvailable)) {
            const count = result.historicalPeriodsAvailable
            return `saved across ${count} historical period${count === 1 ? '' : 's'}`
          }
          return 'saved across available periods'
        }
        if (key === 'proposal-1013') {
          const pct = result?.co2ReductionPercent
          return result && pct != null && Number.isFinite(Number(pct))
            ? `CO₂ avoided a year (−${Math.abs(Number(pct)).toFixed(1)}%)`
            : 'CO₂ avoided a year'
        }
        if (key === 'proposal-1018') {
          if (result && Number.isInteger(result.historicalPeriodsAvailable)) {
            const count = result.historicalPeriodsAvailable
            return `vs ${fuelLabel.toLowerCase()} across ${count} historical period${count === 1 ? '' : 's'} (Annexure II)`
          }
          return 'vs selected fuel (Annexure II)'
        }
        if (key === 'proposal-67') return String(support.proposalActions?.savedProposals?.length || 0)
        if (key === 'proposal-82' && lead) {
          return `Filled from lead ${lead.code || lead.id} · ${lead.companyName || lead.customerName || ''}`
        }
        // Derived operation line — read the same effective conversion factor used by sizing & calculation
        const dailyNum = Number(value('proposal-445', ''))
        const monthlyNum = Number(value('proposal-450', ''))
        const hoursNum = Number(value('proposal-440', ''))
        const lph = Number.isFinite(dailyNum) && dailyNum > 0 && Number.isFinite(hoursNum) && hoursNum > 0 ? dailyNum / hoursNum : null
        const daysMo = Number.isFinite(dailyNum) && dailyNum > 0 && Number.isFinite(monthlyNum) && monthlyNum > 0 ? Math.round(monthlyNum / dailyNum) : null
        const effFactorRaw = result?.sizing?.factor ?? sizing?.factor ?? support.proposalFuel?.lpgConversionFactor
        const factor = effFactorRaw != null && Number.isFinite(Number(effFactorRaw)) ? Number(effFactorRaw) : null
        const kgph = lph != null && factor != null ? lph * factor : (sizing?.kgph ?? null)
        if (key === 'proposal-455') return lph != null ? metric(lph) : '—'
        if (key === 'proposal-458') return daysMo != null ? String(daysMo) : '—'
        if (key === 'proposal-461') return kgph != null ? metric(kgph) : '—'
        if (key === 'proposal-462') return factor != null ? ` kg/hr at ${factor} kg per litre` : ' kg/hr'
        // Installation sizing section
        if (key === 'proposal-583') {
          return sizing
            ? `Blank uses the sizing below: ${sizing.cylinders} cylinders in ${sizing.manifolds} manifolds and ${sizing.vaporisers} vaporisers.`
            : 'Enter consumption above to calculate installation sizing.'
        }
        if (key === 'proposal-591') {
          return sizing
            ? `From the consumption entered: ${metric(sizing.kgph)} kg/hr of LPG over ${sizing.hrs} hours a day (${metric(sizing.dailyKg)} kg/day).`
            : 'Enter operating hours and consumption to calculate sizing.'
        }
        if (key === 'proposal-599') return sizing ? (sizing.capTph ? `${sizing.capTph} TPH` : `${metric(sizing.dailyKg)} kg/day`) : '—'
        if (key === 'proposal-604') return sizing ? `${metric(sizing.kgph)} kg/hr` : '—'
        if (key === 'proposal-609') return sizing ? String(sizing.manifolds) : '—'
        if (key === 'proposal-614') return sizing ? String(sizing.cylinders) : '—'
        if (key === 'proposal-616') return sizing ? `cylinders · ${Number(sizing.storageKg).toLocaleString('en-IN')} kg storage` : 'cylinders'
        if (key === 'proposal-619') return sizing ? String(sizing.vaporisers) : '—'
        if (key === 'proposal-621') return sizing ? `vaporisers · ${sizing.vapCap} kg/hr capacity` : 'vaporisers'
        if (key === 'proposal-624') return sizing?.footprintText || '—'
        if (key === 'proposal-626') return sizing?.footprintSqm != null ? `gas bank footprint · ${sizing.footprintSqm} sqm` : 'gas bank footprint'
        if (key === 'proposal-629') return sizing?.areaText || '—'
        if (key === 'proposal-631') return sizing?.areaSqm != null ? `area to be provided · ${sizing.areaSqm} sqm` : 'area to be provided'
        if (key === 'proposal-634') return sizing ? `${metric(sizing.daysStorage)} days` : '—'
        // Dynamic BOQ totals
        const boqSub = result?.boq?.subTotal ?? boqSummary?.subTotal ?? 0
        const boqGst = result?.boq?.gst ?? boqSummary?.gstTotal ?? 0
        const boqGrand = result?.boq?.total ?? boqSummary?.total ?? 0
        if (key === 'proposal-929') return `Sub total ${money2(boqSub)} · GST ${money2(boqGst)} · `
        if (key === 'proposal-931') return `Total ${money2(boqGrand)}`
        if (key === 'proposal-932') return boqGrand > 0 ? ` (₹${(boqGrand / 100000).toFixed(2)} lakh)` : ''
        const valErrs = support.proposalActions?.validationErrors || []
        // Proposal summary panel
        if (key === 'proposal-987') return result ? 'Calculation ready' : (valErrs.length > 0 ? `${valErrs.length} ${valErrs.length === 1 ? 'thing' : 'things'} to fix` : (support.proposalActions?.error ? 'Action needed' : 'Enter proposal inputs'))
        if (key === 'proposal-991') return result ? `${support.proposalFuel?.name || 'Selected fuel'} → LPG · ${support.proposalModel === 'epc' ? 'EPC' : 'zero capex'} · ${savings?.start || ''} to ${savings?.end || ''}` : (valErrs.length > 0 ? 'Complete the form to see the savings.' : (support.proposalActions?.error || 'Enter a company, fuel and consumption to calculate this proposal.'))
        if (['proposal-996', 'proposal-1001', 'proposal-1006', 'proposal-1011', 'proposal-1016', 'proposal-1021', 'proposal-1026', 'proposal-1031', 'proposal-1036'].includes(key)) {
          if (key === 'proposal-1026') return sizing ? metric(sizing.kgph, ' kg/hr') : '—'
          if (key === 'proposal-1031') return sizing ? `${metric(sizing.manifolds)} × 2` : '—'
          if (key === 'proposal-1036') return sizing?.areaText || '—'
          if (!result) return '—'
          if (key === 'proposal-996') return money(savings?.avg)
          if (key === 'proposal-1001') return money(savings?.total)
          if (key === 'proposal-1006') return money(savings?.annual)
          if (key === 'proposal-1011') return metric(result.co2AvoidedTonnesPerYear, ' t')
          if (key === 'proposal-1016') return money(savings?.total)
          if (key === 'proposal-1021') return boqGrand > 0 ? money(boqGrand) : '—'
        }
        if (key === 'proposal-1033') return sizing ? `${metric(sizing.manifolds)} manifolds · ${metric(sizing.cylinders)} cylinders · ${metric(sizing.vaporisers)} vaporisers` : 'manifolds · cylinders · vaporisers'
        if (key === 'proposal-1023') {
          if (!result) return support.proposalModel === 'epc' ? 'EPC payback' : 'Clear Energy funded · zero capex model'
          if (support.proposalModel !== 'epc') return 'Clear Energy funded · zero capex model'
          return result.paybackMonths == null ? 'Payback unavailable until BOQ prices are entered' : `${metric(result.paybackMonths, ' months')} EPC payback (historical avg)`
        }
        if (key === 'proposal-1028') return sizing ? `LPG draw vs ${metric(sizing.vapCap, ' kg/hr')} vaporiser capacity` : 'LPG draw vs vaporiser capacity'
        if (key === 'proposal-1063') return result?.savingsComparison?.start || '—'
        if (key === 'proposal-1065') return result?.savingsComparison?.end || '—'
        if (key === 'proposal-1067') {
          if (!result) return support.proposalActions?.error || 'Complete the form and confirm effective prices to see monthly savings.'
          const cp = result.customerPriceComparison?.first
          if (cp && Number.isFinite(Number(cp.saveMonth))) {
            const sign = Number(cp.saveMonth) < 0 ? 'higher cost' : 'savings'
            return `Benchmark savings across historical periods. At customer fuel price: ${money(cp.saveMonth)}/month (${sign}).`
          }
          return 'Monthly benchmark savings across the available historical price periods.'
        }
        if (key === 'proposal-1089') {
          const latest = result?.savingsComparison?.end
          return latest
            ? `Using prices built into the Proposal Builder, latest month ${latest}. Update them under Monthly prices.`
            : 'Using prices built into the Proposal Builder. Update them under Monthly prices.'
        }
      }
      if (screen === 'lead-form' && key === 'lead-form-164') return support.lead?.detail?.companyName || value('lead-form-237', '').trim() || 'New lead'
      if (screen === 'lead-form' && key === 'lead-form-168') {
        const selectedStageId = leadOptionValue('lead-stages', value('lead-form-850', '') || support.lead?.detail?.stageId || '')
        const stageObj = (leadOptions?.['lead-stages'] || []).find((row) => row.id === selectedStageId)
        return stageObj?.name || 'New'
      }
      if (screen === 'lead-form' && key === 'lead-form-170') {
        const scoreVal = estimate?.score ?? support.lead?.detail?.score
        const bandVal = estimate?.priorityBand || support.lead?.detail?.priorityBand
        if (scoreVal != null && bandVal) return `${bandVal} · ${scoreVal}`
        if (scoreVal != null) return `Score · ${scoreVal}`
        return 'Score pending'
      }
      if (screen === 'lead-form' && key === 'lead-form-492') {
        const month = String(support.lead?.priceBasis?.priceMonth || '').replace(/\s*[·-]\s*DEMO-PRICE/gi, '').trim()
        return month
          ? `Our price fills from the Admin price list (${month}) — change it if you quoted something else.`
          : 'Our price fills from the Admin price list — change it if you quoted something else.'
      }
      if (screen === 'lead-form' && key === 'lead-form-859') {
        const selectedStageVal = value('lead-form-850', '') || support.lead?.detail?.stageId || ''
        const selectedStageId = leadOptionValue('lead-stages', selectedStageVal)
        const stageObj = (leadOptions?.['lead-stages'] || []).find((row) => row.id === selectedStageId)
        const days = leadStageFollowUpDays(selectedStageId || stageObj?.name || 'New')
        if (stageObj?.name && days != null) {
          return `Suggested: ${stageObj.name} +${days} d · linked follow-up task is created or updated on save`
        }
        return 'A linked follow-up task is created or updated on save'
      }
      if (screen === 'lead-form' && !estimate && ['lead-form-917', 'lead-form-927', 'lead-form-932', 'lead-form-937'].includes(key)) {
        const fuelId = leadOptionValue('fuels', value(value('lead-form-type', router.query.type || 'ind') === 'teaas' ? 'lead-form-555' : 'lead-form-657', ''))
        const fuel = (leadOptions?.fuels || []).find((row) => row.id === fuelId)
        const unitCode = (leadOptions?.units || []).find((row) => row.id === fuel?.unitId)?.code || 'L'
        if (key === 'lead-form-917') return fuel?.lpgConversionFactor ? `LPG at ${fuel.lpgConversionFactor} kg/${unitCode}` : `LPG equivalent`
        if (key === 'lead-form-927') return `${fuel?.name || 'Fuel'} all-in cost`
        if (key === 'lead-form-932') return `LPG per ${unitCode} displaced`
        if (key === 'lead-form-937') return `Saving per ${unitCode}`
      }
      if (screen === 'lead-form' && key === 'lead-form-767') return `(${selectedLeadEquipment().length} selected)`
      if (screen === 'lead-form' && key === 'lead-form-793') {
        const range = parseLeadConsumptionRange(value('lead-form-786', ''), value('lead-form-daily-max', support.lead?.detail?.dailyConsumptionMax || ''))
        const unit = leadConsumptionUnitChoices().find((row) => row.id === leadConsumptionUnit('daily'))?.code || ''
        if (!range) return 'Enter a daily amount or range'
        const mid = (range.minimum + range.maximum) / 2
        return range.minimum === range.maximum ? `Estimate uses ${mid.toLocaleString('en-IN')} ${unit}` : `Range kept as ${range.minimum.toLocaleString('en-IN')}–${range.maximum.toLocaleString('en-IN')} ${unit} · estimate uses ${mid.toLocaleString('en-IN')} ${unit}`
      }
      if (screen === 'lead-form' && key === 'lead-form-808') {
        if (value('lead-form-801', '')) return 'Entered monthly consumption is used'
        const range = parseLeadConsumptionRange(value('lead-form-786', ''), value('lead-form-daily-max', support.lead?.detail?.dailyConsumptionMax || ''))
        const days = Number(value('lead-form-829', '30'))
        const units = leadOptions?.units || []
        const dailyUnit = units.find((row) => row.id === leadConsumptionUnit('daily'))
        const monthlyUnit = units.find((row) => row.id === leadConsumptionUnit('monthly'))
        const conversion = dailyUnit && monthlyUnit && dailyUnit.dimension === monthlyUnit.dimension ? Number(dailyUnit.conversionMultiplier || 1) / Number(monthlyUnit.conversionMultiplier || 1) : 1
        const unit = monthlyUnit?.code || dailyUnit?.code || ''
        return range && Number.isFinite(days) && days > 0 ? `Blank → daily average × ${days} days = ${((((range.minimum + range.maximum) / 2) * days * conversion)).toLocaleString('en-IN')} ${unit}` : 'Blank → daily average × working days'
      }
      if (screen === 'lead-form' && key === 'lead-form-814') {
        const fuelKey = value('lead-form-type', router.query.type || 'ind') === 'teaas' ? 'lead-form-555' : 'lead-form-657'
        const fuelId = leadOptionValue('fuels', value(fuelKey, ''))
        const fuel = leadOptions?.fuels?.find((row) => row.id === fuelId)
        const unitCode = leadOptions?.units?.find((row) => row.id === fuel?.unitId)?.code || 'unit'
        return `Their fuel price (₹/${unitCode} before GST)`
      }
      if (screen === 'lead-form' && key === 'lead-form-817') {
        const fuelId = leadOptionValue('fuels', value(value('lead-form-type', 'ind') === 'teaas' ? 'lead-form-555' : 'lead-form-657', ''))
        const row = support.lead?.priceBasis?.fuelPrices?.find((item) => item.fuelId === fuelId)
        return row ? `Blank → ${support.lead.priceBasis.priceMonth || 'effective basis'} benchmark ₹${Number(row.benchmarkPrice).toLocaleString('en-IN')}` : 'Blank → benchmark from effective price basis'
      }
      if (screen === 'lead-form' && key === 'lead-form-948') return support.lead?.priceBasisError || estimateMessage
      if (screen === 'lead-form' && key === 'lead-form-877') {
        const basis = support.lead?.priceBasis
        return basis ? `${String(basis.priceMonth || basis.effectiveFrom || 'Effective').replace(/\s*[·-]\s*DEMO-PRICE/gi, '').trim()} prices` : (support.lead?.priceBasisError ? 'Prices unavailable' : 'Loading prices…')
      }
      if (screen === 'lead-form' && key === 'lead-form-879') return String(support.lead?.priceBasis?.fuelPrices?.length ?? '—')
      if (screen === 'lead-detail') {
        const liveKeys = ['lead-detail-164', 'lead-detail-169', 'lead-detail-171', 'lead-detail-173', 'lead-detail-246', 'lead-detail-273', 'lead-detail-275', 'lead-detail-278', 'lead-detail-280', 'lead-detail-283', 'lead-detail-285', 'lead-detail-288', 'lead-detail-290', 'lead-detail-303', 'lead-detail-304', 'lead-detail-308', 'lead-detail-318', 'lead-detail-322', 'lead-detail-326', 'lead-detail-330', 'lead-detail-334', 'lead-detail-344', 'lead-detail-348', 'lead-detail-350', 'lead-detail-352', 'lead-detail-354', 'lead-detail-356', 'lead-detail-358', 'lead-detail-360', 'lead-detail-362', 'lead-detail-364', 'lead-detail-366', 'lead-detail-368', 'lead-detail-370', 'lead-detail-372', 'lead-detail-379', 'lead-detail-383', 'lead-detail-393', 'lead-detail-451', 'lead-detail-700', 'lead-detail-711', 'lead-detail-715', 'lead-detail-797', 'lead-detail-801', 'lead-detail-824', 'lead-detail-826', 'lead-detail-830', 'lead-detail-834', 'lead-detail-840', 'lead-detail-846', 'lead-detail-852', 'lead-detail-858', 'lead-detail-861', 'lead-detail-870', 'lead-detail-883']
        if (liveKeys.includes(key)) return leadDetailText(key, text)
      }
      if (screen === 'lead-form') {
        if (key === 'lead-form-958') return estimate?.score == null ? '—' : String(estimate.score)
        if (key === 'lead-form-960') return estimate?.priorityBand ? `${estimate.priorityBand} priority` : 'Score unavailable'
        if (key === 'lead-form-962') return estimate?.thresholds ? `High ≥ ${estimate.thresholds.high} · Medium ≥ ${estimate.thresholds.medium} · Low below ${estimate.thresholds.medium}` : 'Configured thresholds apply'
        const breakdown = {970:estimate?.parts?.heatLoad != null ? 'heatLoad' : 'volume',976:'savings',982:'fuelFit',988:'contact',994:'stage'}
        const factor = breakdown[Number(key.split('-').at(-1))]
        if (factor) return estimate?.parts?.[factor] == null ? '—' : String(estimate.parts[factor])
      }
      if (screen === 'lead-form' && estimate) {
        const number = (value) => Number.isFinite(Number(value)) ? Number(value).toLocaleString('en-IN', { maximumFractionDigits: 0 }) : value
        const precise = (value) => value == null || value === '' ? '—' : Number.isFinite(Number(value)) ? Number(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—'
        const rupees = (value) => Number.isFinite(Number(value)) ? `₹${precise(value)}${estimate.fuelUnitCode ? ` /${estimate.fuelUnitCode}` : ''}` : '—'
        const teaasDisplay = buildTeaasEstimateDisplay(estimate, number)
        if (teaasDisplay && teaasDisplay[key] !== undefined) return teaasDisplay[key]
        if (estimate.monthlyMargin != null && estimate.monthlyRevenue != null) {
          const retailDisplay = {
            'lead-form-886': `₹${number(estimate.monthlyRevenue)}`,
            'lead-form-888': 'revenue / month',
            'lead-form-892': `₹${number(estimate.annualRevenue)}`,
            'lead-form-894': 'revenue / year',
            'lead-form-898': `₹${number(estimate.monthlyMargin)}`,
            'lead-form-900': 'margin / month',
            'lead-form-904': `${number(estimate.cylinderQuantity)} cyl`,
            'lead-form-906': 'cylinders / month',
          }
          if (retailDisplay[key] !== undefined) return retailDisplay[key]
        }
        if (key === 'lead-form-917' && estimate.lpgConversionFactor != null) return `LPG at ${precise(estimate.lpgConversionFactor)} kg/${estimate.fuelUnitCode}`
        if (key === 'lead-form-927') return `${estimate.fuelName || 'Fuel'} all-in cost`
        if (key === 'lead-form-932') return `LPG per ${estimate.fuelUnitCode || 'unit'} displaced`
        if (key === 'lead-form-937') return `Saving per ${estimate.fuelUnitCode || 'unit'}`
        if (key === 'lead-form-886' && estimate.monthlySavings != null) return `₹${number(estimate.monthlySavings)}`
        if (key === 'lead-form-892' && estimate.annualSavings != null) return `₹${number(estimate.annualSavings)}`
        if (key === 'lead-form-898' && estimate.hourlySavings != null) return `₹${number(estimate.hourlySavings)}`
        if (key === 'lead-form-904' && estimate.lpgKgPerMonth != null) return `${number(estimate.lpgKgPerMonth)} kg`
        if (key === 'lead-form-914' && estimate.liquidFuelPerDay != null) return `${precise(estimate.liquidFuelPerHour)} ${estimate.fuelUnitCode}/hr · ${precise(estimate.liquidFuelPerDay)} ${estimate.fuelUnitCode}/day`
        if ((key === 'lead-form-918' || key === 'lead-form-919') && estimate.lpgKgPerDay != null) return `${precise(estimate.lpgKgPerHour)} kg/hr · ${precise(estimate.lpgKgPerDay)} kg/day`
        if (key === 'lead-form-924' && estimate.cylindersPerDay != null) return precise(estimate.cylindersPerDay)
        if (key === 'lead-form-929' && estimate.fuelAllInCostPerUnit != null) return rupees(estimate.fuelAllInCostPerUnit)
        if (key === 'lead-form-934' && estimate.lpgEquivalentCostPerUnit != null) return rupees(estimate.lpgEquivalentCostPerUnit)
        if (key === 'lead-form-939' && estimate.savingPerUnit != null) return `${rupees(estimate.savingPerUnit)} · ${precise(estimate.savingPercent)}%`
        if (key === 'lead-form-944' && estimate.co2AvoidedKg != null) return `${number(estimate.co2AvoidedKg)} kg/mo · ${precise(Number(estimate.co2AvoidedKg) * 12 / 1000)} t/yr${estimate.co2ReductionPercent != null && Number.isFinite(Number(estimate.co2ReductionPercent)) ? ` (−${Math.abs(Number(estimate.co2ReductionPercent)).toFixed(1)}%)` : ''}`
        if (key === 'lead-form-958' && estimate.score != null) return String(estimate.score)
        if (key === 'lead-form-960' && estimate.priorityBand) return `${estimate.priorityBand} priority`
      }
      if (screen === 'lead-form' && ['lead-form-886', 'lead-form-892', 'lead-form-898', 'lead-form-904', 'lead-form-914', 'lead-form-918', 'lead-form-919', 'lead-form-924', 'lead-form-929', 'lead-form-934', 'lead-form-939', 'lead-form-944', 'lead-form-958', 'lead-form-960', 'lead-form-970', 'lead-form-976'].includes(key)) return '—'
      return text === 'All changes saved' && support.dirty ? 'Unsaved changes' : text
    },
    identity: (kind) =>
      kind === 'name'
        ? user?.fullName || ''
        : kind === 'role'
          ? user?.roleCode || ''
          : kind === 'meta'
            ? (user?.roleCode || '') + ' · Clear Energy'
            : initials,
    account: () => ctx.Account((v) => !v),
    newRolePanel: () => support.rolePanel || null,
    permissionsMatrix: () => support.matrix || null,
    usersTable: () => support.users || null,
    permissionHistory: () => support.history || <div className="note">No changes recorded yet.</div>,
    priorityNewRecord: support.priority?.newRecord || null,
    updatePriorityNewRecord: support.priority?.updateNewRecord,
    cancelPriorityNewRecord: support.priority?.cancelNewRecord,
    savePriority: support.priority?.save,
    dashboardFilterOptions: dashboard?.filterOptions || { offices: [], owners: [], states: [], leadTypes: [] },
    proposalCalculation: support.proposalCalculation || null,
    proposalLead: support.proposalLead || null,
    proposalLeadId: support.proposalLeadId || '',
    proposalLogo: support.proposalLogo || '',
    proposalActions: support.proposalActions || null,
    vendorSupport: support.vendor || null,
    openRaisePoForVendor: (vid, itemId = '', rate = '') => openRaisePoDialog(vid || '', itemId || '', rate || ''),
    proposalRows: () => support.proposalCalculation?.savingsComparison?.rows || [],
    itemApprovals: support.itemApprovals,
    itemApprovalQuoteItems: () => {
      const staticOptions = String(entries['vendors-346']?.text || '').toLocaleLowerCase()
      return quoteItems(support.itemApprovals?.items, support.itemApprovals?.requests, user)
        .filter((row) => row.pending || !staticOptions.includes(row.name.toLocaleLowerCase()))
    },
    itemApprovalOwnRows: () => {
      const approval = support.itemApprovals
      const actorIds = new Set([user?.id, user?.employeeId].filter(Boolean).map(String))
      const mine = (approval?.requests || []).filter((row) => actorIds.has(String(row.ownerId || '')) || actorIds.has(String(row.createdBy || '')))
      if (approval?.loading && !mine.length) return <div className="muted">Loading item requests…</div>
      if (!mine.length) return <p className="muted" style={{ margin: '6px 0 0' }}>Nothing submitted yet. Items you create go to Admin for approval, then join this list for everyone.</p>
      const statusLabel = { pending: 'Pending approval', approved: 'Approved', rejected: 'Rejected' }
      const statusClass = { pending: 'pill hold v10st', approved: 'pill active v10st', rejected: 'pill v10rej v10st' }
      const dateLabel = (value) => value ? formatDateTime(value) : '—'
      return mine.map((row) => {
        const status = requestStatus(row)
        const category = (approval?.categories || []).find((entry) => entry.id === row.categoryId)?.name || '—'
        const subcategory = (approval?.subcategories || []).find((entry) => entry.id === row.subcategoryId)?.name || '—'
        const decisionName = row.decisionByName || (approval?.employees || []).find((entry) => entry.id === row.decisionBy)?.fullName || (row.decisionBy === user?.id ? user?.fullName : '') || 'Admin'
        return <div className="v10row" key={row.id}><div><b>{row.name}</b><small>{row.code || row.id} · {category} › {subcategory} · submitted {dateLabel(row.submittedAt || row.createdAt)}</small>{status !== 'pending' && <small className={status === 'rejected' ? 'v10why' : ''}>{status === 'approved' ? 'Approved' : 'Rejected'} by {decisionName} · {dateLabel(row.decisionAt)}{row.reason ? ` · ${row.reason}` : ''}{row.changedFields?.length ? ` · Admin changed: ${row.changedFields.join('; ')}` : ''}</small>}</div><div><span className={statusClass[status]}>{statusLabel[status]}</span></div></div>
      })
    },
    itemApprovalHistoryRows: () => {
      const approval = support.itemApprovals
      const history = (approval?.requests || []).filter((row) => requestStatus(row) !== 'pending').sort((a, b) => String(b.decisionAt || b.updatedAt || '').localeCompare(String(a.decisionAt || a.updatedAt || '')))
      if (approval?.loading && !history.length) return <div className="v10row muted">Loading decided requests…</div>
      if (!history.length) return <div className="v10row muted">No decided requests yet.</div>
      return history.map((row) => {
        const status = requestStatus(row)
        const category = (approval?.categories || []).find((entry) => entry.id === row.categoryId)?.name || '—'
        const subcategory = (approval?.subcategories || []).find((entry) => entry.id === row.subcategoryId)?.name || '—'
        const decisionName = row.decisionByName || (approval?.employees || []).find((entry) => entry.id === row.decisionBy)?.fullName || (row.decisionBy === user?.id ? user?.fullName : '') || 'Admin'
        const dateLabel = (value) => value ? formatDateTime(value) : '—'
        return <div className="v10row" key={row.id}><div><b>{row.name}</b><small>{row.code || row.id} · by {row.submittedByName || 'Team member'} · {category} › {subcategory}</small><small className={status === 'rejected' ? 'v10why' : ''}>{status === 'approved' ? 'Approved' : 'Rejected'} by {decisionName} · {dateLabel(row.decisionAt)}{row.reason ? ` · ${row.reason}` : ''}{row.changedFields?.length ? ` · changed: ${row.changedFields.join('; ')}` : ''}</small></div><div><span className={status === 'approved' ? 'pill active v10st' : 'pill v10rej v10st'}>{status === 'approved' ? 'Approved' : 'Rejected'}</span></div></div>
      })
    },
    reportViewer,
    kpiDrawer,
    reportsLive,
    reportsMeta,
    reportsCatalog,
    openReportViewer,
    openKpiDrawer,
    closeKpiDrawer: () => setKpiDrawer((s) => ({ ...s, open: false })),
    exportKpiDrawer,
    openKpiInReport,
    changeReportViewerFilter,
    resetReportViewerFilters,
    clearReportCriterion,
    closeReportViewer: () => setReportViewer((s) => ({ ...s, open: false })),
    changeReportViewerPeriod,
    exportReportViewer,
    channelsState,
    setChannelsState: ChannelsState,
    userEmail: user?.email || user?.workEmail || '',
    notify: Toast,
    openItemRequestForm: (origin = 'items') => openItemForm(origin),
    currentUser: user,
    reminderModal,
    closeReminderModal: () => setReminderModal({ open: false, entityType: 'tasks', items: [] }),
    openLeadReminder: () => {
      if (!support.lead?.detail?.id) { Toast('Lead details are still loading.'); return }
      if (!['admin', 'manager'].includes(String(user?.roleCode || '').toLowerCase())) { Toast('Only managers and admins can send reminders.'); return }
      setReminderModal({ open: true, entityType: 'leads', items: [support.lead.detail] })
    },
    selectedTaskIds: (screen === 'tasks-list' ? taskRows.filter((task) => !!values['task-select-' + task.id]).map((task) => task.id) : []),
    clearSelectedTasks: () => {
      for (const task of taskRows) {
        if (values['task-select-' + task.id]) field(screen, 'task-select-' + task.id, false)
      }
    },
    openBulkTaskReminder: () => {
      const picked = taskRows.filter((task) => !!values['task-select-' + task.id])
      if (!picked.length) { Toast('Select at least one task first.'); return }
      if (!['admin', 'manager'].includes(String(user?.roleCode || '').toLowerCase())) { Toast('Only managers and admins can send reminders.'); return }
      setReminderModal({ open: true, entityType: 'tasks', items: picked })
    },
    taskEmployees: support.task?.employees || [],
    leadEmployees: support.lead?.employees || [],
    leadDetailObj: support.lead?.detail || null,
    refreshTasks: () => support.task?.refresh?.(),
    refreshTaskDetail: () => { if (taskDetail?.id) support.task?.loadDetail?.(taskDetail.id) },
    taskDateModeValue: normalizeDateMode(taskDateMode),
    taskDateRangeValue: normalizeDateRange(taskDateRange),
    taskAgeRangeValue: normalizeAgeRange(taskAgeRange),
    taskPriorityFilterValue: taskPriorityFilter || '',
    taskCustomFrom: sharedTaskFilters.customFrom || '',
    taskCustomTo: sharedTaskFilters.customTo || '',
    taskPriorityOptionsList: (support.task?.priorities || []).filter((p) => p && p.active !== false),
    taskMemberIds,
    taskMemberOptions,
    setTaskMemberIds: (nextIds) => {
      const clean = [...new Set((Array.isArray(nextIds) ? nextIds : []).filter(Boolean))]
      field('task-filters-shared', 'memberIds', clean)
      field('task-filters-shared', 'memberId', clean.length === 1 ? clean[0] : '')
    },
    taskFilterChips: buildTaskFilterChips({
      search: taskFilterValue('208', filters.search),
      dateMode: taskDateMode,
      dateRange: taskDateRange,
      age: taskAgeRange,
      memberIds: taskMemberIds,
      priority: taskPriorityFilter,
      customFrom: sharedTaskFilters.customFrom,
      customTo: sharedTaskFilters.customTo,
    }, { employees: support.task?.employees || [] }),
    setTaskFilterField: (keyName, val) => {
      field('task-filters-shared', keyName, val)
      if (['208', '213', '220', '238'].includes(keyName)) field(screen, `${screen}-${keyName}`, val)
      if (keyName === '220' && val !== 'custom') {
        field('task-filters-shared', 'customFrom', '')
        field('task-filters-shared', 'customTo', '')
      }
      if (keyName === 'priority') Filters((prev) => ({ ...prev, priority: val || '' }))
    },
    removeTaskFilterChip: (chipId) => {
      if (chipId === 'search') {
        field('task-filters-shared', '208', '')
        field('task-filters', 'task-filters-208', '')
        field('tasks-list', 'tasks-list-208', '')
        Filters((prev) => ({ ...prev, search: '' }))
      } else if (chipId === 'date') {
        field('task-filters-shared', '220', 'any')
        field('task-filters-shared', 'customFrom', '')
        field('task-filters-shared', 'customTo', '')
        field('task-filters', 'task-filters-220', 'any')
        field('tasks-list', 'tasks-list-220', 'any')
      } else if (chipId === 'age') {
        field('task-filters-shared', '238', 'any')
        field('task-filters', 'task-filters-238', 'any')
        field('tasks-list', 'tasks-list-238', 'any')
      } else if (chipId === 'member') {
        field('task-filters-shared', 'memberIds', [])
        field('task-filters-shared', 'memberId', '')
      } else if (String(chipId).startsWith('member:')) {
        const dropId = String(chipId).slice('member:'.length)
        const next = taskMemberIds.filter((id) => id !== dropId)
        field('task-filters-shared', 'memberIds', next)
        field('task-filters-shared', 'memberId', next.length === 1 ? next[0] : '')
      } else if (chipId === 'priority') {
        field('task-filters-shared', 'priority', '')
        Filters((prev) => ({ ...prev, priority: '' }))
      }
    },
    clearAllTaskFilters: () => {
      for (const [k, v] of [['208', ''], ['213', 'due'], ['220', 'any'], ['238', 'any'], ['memberId', ''], ['memberIds', []], ['priority', ''], ['customFrom', ''], ['customTo', '']]) {
        field('task-filters-shared', k, v)
      }
      for (const sc of ['task-filters', 'tasks-list']) {
        field(sc, `${sc}-208`, '')
        field(sc, `${sc}-213`, 'due')
        field(sc, `${sc}-220`, 'any')
        field(sc, `${sc}-238`, 'any')
      }
      Filters((prev) => ({ ...prev, search: '', priority: '' }))
    },
    todayData: support.today?.data || null,
    absentCardState: (() => {
      const absence = support.today?.data?.absences?.[0]
      const emp = absence?.employee
      const res = absence?.result || {}
      const markedAbsent = Boolean(res.markedAbsent)
      const busy = Boolean(emp?.id && absentMarkBusyId === emp.id)
      const actor = res.markedAbsentByName || user?.fullName || 'manager'
      const timeLabel = res.markedAbsentAt ? todayModuleData.localTime(res.markedAbsentAt) : ''
      return {
        markedAbsent,
        busy,
        title: markedAbsent ? `${emp?.fullName || 'Employee'} marked absent by ${actor}` : '',
        subtitle: markedAbsent ? `Marked today${timeLabel ? ` ${timeLabel}` : ''} · counts as absent in attendance and reports.` : '',
      }
    })(),
    absentRemindState: (() => {
      const absence = support.today?.data?.absences?.[0]
      const emp = absence?.employee
      const remindDate = support.today?.data?.date || taskToday
      const remindKey = emp?.id ? `${emp.id}|${remindDate}` : ''
      const entry = (remindKey && absentRemindedMap[remindKey]) || (absence?.reminded ? { status: absence.reminder?.status || 'queued', at: absence.remindedAt } : null)
      const busy = Boolean(emp?.id && absentRemindBusyId === emp.id)
      const reminded = Boolean(entry)
      return {
        reminded,
        busy,
        disabled: Boolean(!emp?.id || busy || reminded),
        label: busy ? 'Sending…' : reminded ? 'REMINDED' : 'Remind',
        status: entry?.status || '',
        title: reminded ? `Reminder ${entry?.status || 'queued'} for ${emp?.fullName || 'employee'}` : 'Send a check-in reminder',
      }
    })(),
    todayTaskRemindState: (btnKey) => {
      const slotMap = { 'today-427': 0, 'today-438': 1, 'today-449': 2, 'today-460': 3, 'today-471': 4 }
      const idx = slotMap[btnKey]
      if (idx == null) return null
      const remindDate = support.today?.data?.date || taskToday
      const tasks = (support.today?.data?.dueTasks || []).filter((t) => t.dueDate < remindDate).slice().sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))
      const task = tasks[idx]
      if (!task?.id) return null
      const remindKey = `${task.id}|${remindDate}`
      const entry = taskRemindedMap[remindKey] || (task.reminded ? { status: task.reminder?.status || 'queued', at: task.remindedAt } : null)
      const busy = Boolean(taskRemindBusyMap[task.id])
      const reminded = Boolean(entry)
      return {
        reminded,
        busy,
        disabled: busy || reminded,
        label: busy ? 'Sending…' : reminded ? 'REMINDED' : 'Remind',
        status: entry?.status || '',
        title: reminded ? `Reminder ${entry?.status || 'sent'} today` : 'Send a reminder for this overdue task',
      }
    },
    openPersonProfile: (id) => { if (id) navigate(`/people/${encodeURIComponent(id)}`) },
    openSearch: () => Dialog({ kind: 'search', title: 'Search CRM' }),
  }
}

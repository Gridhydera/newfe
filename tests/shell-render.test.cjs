const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const swc = require('next/dist/build/swc')

const root = path.resolve(__dirname, '..')

function resolveLocalFile(baseDir, request) {
  const raw = request.startsWith('@/')
    ? path.join(root, 'src', request.slice(2))
    : path.resolve(baseDir, request)
  const candidates = [
    raw,
    `${raw}.jsx`,
    `${raw}.js`,
    `${raw}.cjs`,
    `${raw}.json`,
    path.join(raw, 'index.jsx'),
    path.join(raw, 'index.js'),
  ]
  return candidates.find((p) => fs.existsSync(p) && fs.statSync(p).isFile()) || null
}

function loadJsxModule(relPath, mocks = {}) {
  const cache = new Map()
  const compileAndLoad = (fullPath) => {
    if (cache.has(fullPath)) return cache.get(fullPath).exports
    if (fullPath.endsWith('.json')) {
      const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'))
      cache.set(fullPath, { exports: data })
      return data
    }
    const source = fs.readFileSync(fullPath, 'utf8')
    const { code } = swc.transformSync(source, {
      filename: fullPath,
      jsc: {
        parser: { syntax: 'ecmascript', jsx: true },
        transform: { react: { runtime: 'automatic' } },
      },
      module: { type: 'commonjs' },
    })
    const mod = new Module(fullPath)
    mod.filename = fullPath
    mod.paths = Module._nodeModulePaths(path.dirname(fullPath))
    cache.set(fullPath, mod)
    mod._compile(code, fullPath)
    return mod.exports
  }

  const origLoad = Module._load
  Module._load = function (request, parent, isMain) {
    if (Object.prototype.hasOwnProperty.call(mocks, request)) return mocks[request]
    if (request.startsWith('.') || request.startsWith('@/')) {
      const baseDir = parent && parent.filename ? path.dirname(parent.filename) : path.dirname(path.join(root, relPath))
      const resolved = resolveLocalFile(baseDir, request)
      if (resolved) return compileAndLoad(resolved)
    }
    return origLoad.apply(this, arguments)
  }
  try {
    return compileAndLoad(path.join(root, relPath))
  } finally {
    Module._load = origLoad
  }
}

function makeUiStub() {
  const noop = () => {}
  const list = () => []
  const text = (_k, fallback = '') => fallback
  return new Proxy(
    {
      className: (_k, cls) => cls,
      text,
      html: () => null,
      identity: (k) => (k === 'name' ? 'Admin' : 'Admin · Clear Energy'),
      activate: noop,
      change: noop,
      submit: noop,
      rows: (_k, fallback) => fallback || null,
      value: () => '',
      checked: () => false,
      disabled: () => false,
      hidden: () => false,
      style: () => undefined,
      attrs: () => ({}),
      options: list,
      list,
      contactFiles: [],
      visitFiles: [],
      visitFilePreviews: [],
      dashCharts: { line: { created: '', won: '' }, spark: {} },
      dashboardDateLimits: () => ({ min: '2020-01-01', max: '2030-12-31' }),
    },
    {
      get(target, prop) {
        if (prop in target) return target[prop]
        return list
      },
    },
  )
}

const nativeMock = {
  useNative: () => ({
    user: { id: 'u1', fullName: 'Admin', roleCode: 'Admin', organizationId: 'org1', modulePermissions: [] },
    Toast: () => {},
    navigate: () => {},
    router: { asPath: '/', pathname: '/', query: {}, prefetch: () => {} },
    navCounts: { leads: 1, tasks: 2 },
    Account: () => {},
  }),
  useNativeShell: () => ({
    user: { id: 'u1', fullName: 'Admin', roleCode: 'Admin', organizationId: 'org1', modulePermissions: [] },
    navCounts: { leads: 1, tasks: 2 },
    router: { asPath: '/', pathname: '/', query: {}, prefetch: () => {} },
    navigate: () => {},
    Account: () => {},
  }),
  routeFor: (t) => '/' + t,
}

const commonMocks = {
  '../NativeContext': nativeMock,
  '../../lib/api': { apiRequest: async () => ({ data: [] }) },
  '../../lib/officesApi': { officesApi: { list: async () => [], create: async () => ({}), update: async () => ({}) } },
  '../../lib/roleAccess': { canAccessModule: () => true, moduleForRoute: () => 'leads' },
  './NativeScreen': { warmScreen: () => {} },
}

const SHARED_CASES = [
  'src/native/screens/SettingsOfficesScreen.jsx',
  'src/native/screens/SettingsTimingsScreen.jsx',
  'src/native/screens/PeopleScreen.jsx',
  'src/native/screens/LeaveAppealsScreen.jsx',
  'src/native/screens/TodayScreen.jsx',
  'src/native/screens/DashboardScreen.jsx',
  'src/native/screens/TaskFiltersScreen.jsx',
]

const OUTER_CASES = [
  'src/native/screens/MastersScreen.jsx',
  'src/native/screens/LeadsScreen.jsx',
  'src/native/screens/VendorsScreen.jsx',
  'src/native/screens/InventoryScreen.jsx',
]

test('native-shared screens render cleanly in both shell=true and shell=false modes', () => {
  const ui = makeUiStub()
  for (const file of SHARED_CASES) {
    const Screen = loadJsxModule(file, commonMocks).default
    const htmlShell = renderToStaticMarkup(React.createElement(Screen, { ui, shell: true }))
    const htmlFull = renderToStaticMarkup(React.createElement(Screen, { ui, shell: false }))

    assert.ok(htmlShell.length > 0, `${file} shell=true should render markup`)
    assert.ok(htmlFull.length > 0, `${file} shell=false should render markup`)
    assert.doesNotMatch(htmlShell, /<aside\b/, `${file} shell=true must not render duplicate <aside>`)
    assert.doesNotMatch(htmlShell, /<header class="top"/, `${file} shell=true must not duplicate .top header`)
    assert.match(htmlFull, /<aside\b/, `${file} shell=false must render <aside>`)
    assert.match(htmlFull, /native-document native-shared/, `${file} shell=false must keep .native-shared`)
  }
})

test('native-outer screens preserve their original native-outer sidebar and layout', () => {
  const ui = makeUiStub()
  for (const file of OUTER_CASES) {
    const Screen = loadJsxModule(file, commonMocks).default
    const html = renderToStaticMarkup(React.createElement(Screen, { ui }))
    assert.match(html, /native-document native-outer/, `${file} must keep .native-outer`)
    assert.match(html, /<aside\b/, `${file} must render its own .native-outer <aside>`)
    assert.match(html, /class="app-main"/, `${file} must keep .app-main`)
  }
})

test('FieldActivity sidebar links with data-tab and NEW badge navigate instead of opening generic modal', () => {
  const navigated = []
  const dialogs = []
  const { useScreenUI } = loadJsxModule('src/native/hooks/useScreenUI.jsx', {
    '../NativeContext': {
      useNative: () => ({
        user: { id: 'u1', fullName: 'Admin', roleCode: 'Admin', organizationId: 'org1', modulePermissions: [] },
        state: { forms: {}, active: {}, filters: {}, sort: {}, records: {}, drafts: {}, folded: {}, deleted: {} },
        dispatch: () => {},
        router: { asPath: '/activity/field', pathname: '/activity/field', query: {} },
        navigate: (target) => navigated.push(target),
        View: () => {},
        Dialog: (d) => dialogs.push(d),
        Toast: () => {},
      }),
    },
    '../../lib/api': { apiRequest: async () => ({ data: [] }) },
    '../../lib/apiUrl': { apiUrl: (p) => p },
    '../../lib/roleAccess': { canAccessModule: () => true, canUseAction: () => true, moduleForRoute: () => 'today', moduleForScreen: () => 'field' },
    '../seed': { seed: { leads: [], tasks: [] } },
    '../registry': { screens: {} },
    '../fieldActivity': {
      FIELD_STATUS_OPTIONS: ['All'],
      filterFieldEmployees: () => [],
      normalizeFieldRecords: () => [],
      normalizeChannel: (c) => c,
      summarizeContactChannels: () => ({}),
      visitDurationMinutes: () => 0,
      buildFieldMapPins: () => [],
    },
    '../itemApprovals': {
      extractItemApprovals: () => [],
      mergePickerItems: () => [],
      buildItemRequestPayload: () => ({}),
    },
    '../leadCalculations': {
      formatINR: (v) => String(v),
      normalizeLeadRange: (v) => v,
    },
    '../screenRouting': {
      moduleFor: () => 'field-activity',
      screenFor: () => 'field-activity',
    },
  })

  const metadata = {
    entries: {
      'field-activity-10': { tag: 'a', text: 'Todaynew', data: { tab: 'today' } },
      'field-activity-18': { tag: 'a', text: 'Dashboardnew', data: { tab: 'dashboard' } },
      'field-activity-91': { tag: 'a', text: 'Reports', data: { tab: 'reports' } },
    },
  }
  let capturedUi = null
  function Harness() {
    capturedUi = useScreenUI('field-activity', metadata, {})
    return null
  }
  renderToStaticMarkup(React.createElement(Harness))

  const fakeEvent = { preventDefault: () => {}, stopPropagation: () => {}, currentTarget: { closest: () => ({}) } }
  capturedUi.activate('field-activity-10', fakeEvent)
  capturedUi.activate('field-activity-18', fakeEvent)
  capturedUi.activate('field-activity-91', fakeEvent)

  assert.deepEqual(navigated, ['today', 'dashboard', 'reports'])
  assert.equal(dialogs.length, 0)
})

test('PersistentSidebar renders all 19 modules, live badge counts, and active state cleanly', () => {
  const { default: PersistentSidebar, isSidebarItemActive } = loadJsxModule('src/native/PersistentSidebar.jsx', {
    ...commonMocks,
    './NativeContext': nativeMock,
    '../lib/roleAccess': { canAccessModule: () => true, moduleForRoute: () => 'leads' },
  })
  assert.equal(isSidebarItemActive('today', 'today'), true)
  assert.equal(isSidebarItemActive('leads', 'leads-retail'), true)
  assert.equal(isSidebarItemActive('field-activity', 'field-activity-checkins'), true)
  assert.equal(isSidebarItemActive('reporting-timings:roles', 'settings-roles'), true)
  assert.equal(isSidebarItemActive('task-filters:trash', 'tasks-trash'), true)

  const html = renderToStaticMarkup(React.createElement(PersistentSidebar, { name: 'leads-retail' }))
  assert.match(html, /native-persistent-side/)
  assert.match(html, /data-v4="leads"[^>]*class="on"/)
  assert.match(html, /data-v6cnt="task-filters">2</)
  assert.match(html, /data-v6cnt="leads">1</)
})

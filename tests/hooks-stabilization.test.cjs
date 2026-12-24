const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { transformSync } = require('next/dist/build/swc')

const root = path.resolve(__dirname, '..')

function loadUseScreenUI() {
  const file = path.join(root, 'src/native/hooks/useScreenUI.jsx')
  const code = fs.readFileSync(file, 'utf8')
  const { code: compiled } = transformSync(code, {
    filename: file,
    jsc: {
      parser: { syntax: 'ecmascript', jsx: true },
      transform: { react: { runtime: 'automatic' } },
      target: 'es2022',
    },
    module: { type: 'commonjs' },
  })
  const mod = new Module(file)
  mod.filename = file
  mod.paths = Module._nodeModulePaths(path.dirname(file))
  const origLoad = Module._load
  Module._load = function (request, parent, isMain) {
    if (request === '../NativeContext') {
      return {
        useNative: () => ({
          state: { today: '2026-12-16', forms: {}, values: {}, records: {}, folded: {}, sort: {} },
          field: () => {},
          dispatch: () => {},
          user: { id: 'u1', fullName: 'Admin', roleCode: 'Admin', modulePermissions: [] },
          router: { pathname: '/task', asPath: '/task', query: {}, push: () => {}, replace: () => {} },
          navigate: () => {},
          View: () => {},
          Dialog: () => {},
          Toast: () => {},
        }),
        routeFor: (t) => `/${t}`,
      }
    }
    if (request === '../../lib/api') return { apiRequest: async () => ({}) }
    if (request === '../../lib/apiUrl') return { apiUrl: (p) => p, socketOrigin: () => 'http://localhost:4000' }
    if (request === '../../lib/mutationSync') return { useMutationEpoch: () => 0 }
    if (request === 'socket.io-client') return { io: () => ({ on: () => {}, disconnect: () => {} }) }
    if (request === '../screens/PeopleOfficeCalendar' || request === '../screens/PeopleProfilePage' || request === '../components/DeletePersonDialog') return { default: () => null }
    return origLoad.apply(this, arguments)
  }
  try {
    mod._compile(compiled, file)
  } finally {
    Module._load = origLoad
  }
  return mod.exports.useScreenUI
}

test('Hooks stabilization: useScreenUI executes consistent hooks across all priority screen transitions without warnings', () => {
  const useScreenUI = loadUseScreenUI()
  const warnings = []
  const origError = console.error
  console.error = (...args) => warnings.push(args.map(String).join(' '))

  try {
    const screens = [
      'today', 'dashboard', 'task-filters', 'tasks-list', 'tasks-cal', 'tasks-tl',
      'leads', 'leads-retail', 'leads-teaas', 'lead-detail', 'announcements-new', 'people-new',
    ]
    const Harness = ({ screen }) => {
      const ui = useScreenUI(screen, { entries: {}, tables: [], fields: [] }, { today: { data: null, loading: false, error: '' } })
      return React.createElement('div', null, ui.heading('k', screen))
    }
    for (const screen of screens) {
      const html = renderToStaticMarkup(React.createElement(Harness, { screen }))
      assert.match(html, /<div>/)
    }
  } finally {
    console.error = origError
  }

  const hookWarnings = warnings.filter((w) => /hook|Rules of Hooks|useMemo|useEffect|useRef/i.test(w))
  assert.deepEqual(hookWarnings, [], `Unexpected React hook warnings: ${hookWarnings.join('\n')}`)
})

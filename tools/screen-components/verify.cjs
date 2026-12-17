// Renders each screen (original vs transformed) with a mock `ui` and compares the element trees.
// Usage: node verify.cjs <origDir> <newDir>
const ts = require('typescript')
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const [origDir, newDir] = process.argv.slice(2)
const FRAG = Symbol('frag')
const mkEvt = () => ({ target: { value: 'VAL', checked: true, files: ['FILE'], dataset: {} }, currentTarget: { value: 'CV' }, key: 'Enter', preventDefault() {}, stopPropagation() {}, toString() { return 'EVT' }, toJSON() { return 'EVT' } })

const modCache = new Map()
function loadModule(file) {
  if (modCache.has(file)) return modCache.get(file).exports
  if (file.endsWith('.json')) { const m = { exports: JSON.parse(fs.readFileSync(file, 'utf8')) }; modCache.set(file, m); return m.exports }
  const src = fs.readFileSync(file, 'utf8')
  const out = ts.transpileModule(src, { compilerOptions: { jsx: ts.JsxEmit.React, jsxFactory: 'h', jsxFragmentFactory: 'Frag', module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true }, reportDiagnostics: true, fileName: file })
  const syntaxErrors = (out.diagnostics || []).filter((d) => d.category === ts.DiagnosticCategory.Error)
  if (syntaxErrors.length) throw new Error('syntax in ' + file + ': ' + ts.flattenDiagnosticMessageText(syntaxErrors[0].messageText, '\n'))
  const module = { exports: {} }
  modCache.set(file, module)
  const req = (spec) => {
    if (!spec.startsWith('.')) throw new Error('import ' + spec)
    let p = path.resolve(path.dirname(file), spec)
    for (const cand of [p, p + '.jsx', p + '.js']) if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return loadModule(cand)
    throw new Error('cannot resolve ' + spec + ' from ' + file)
  }
  new Function('module', 'exports', 'require', 'h', 'Frag', out.outputText)(module, module.exports, req, h, FRAG)
  return module.exports
}
function load(file) { return loadModule(file).default }
function h(type, props, ...children) { return { $el: true, type, props: props || {}, children } }
const isHidden = (v) => v === null || v === undefined || typeof v === 'boolean'
function flat(list, acc = []) { for (const c of list) Array.isArray(c) ? flat(c, acc) : isHidden(c) ? 0 : acc.push(c); return acc }
function ser(v) {
  if (v && v.__isMock === true) return 'UI'
  if (Array.isArray(v) && v.call) return 'M:' + v.call
  if (Array.isArray(v)) return '[' + flat(v).map(ser).join(',') + ']'
  if (v && v.$el && typeof v.type === 'function') {
    if (!v.type.name || v.type.name === 'h') return 'fn'
    return ser(v.type(v.props))
  }
  if (v && v.$el) {
    const t = v.type === FRAG ? '#frag' : typeof v.type === 'string' ? v.type : 'fn:' + (v.type.name || '?')
    const ps = Object.keys(v.props).filter((k) => k !== 'key').sort().map((k) => {
      const p = v.props[k]
      if (typeof p === 'function') { try { return k + '=F(' + ser(p(mkEvt())) + ')' } catch (e) { return k + '=Ferr(' + e.message + ')' } }
      return k + '=' + ser(p)
    })
    return '<' + t + ' ' + ps.join(' ') + '>' + flat(v.children).map(ser).join('') + '</>'
  }
  if (typeof v === 'function') return 'fn'
  if (v && typeof v === 'object') return JSON.stringify(v)
  return JSON.stringify(v)
}
function anyObj(tag) {
  return new Proxy({}, { get(_, k) { if (k === Symbol.toPrimitive || k === 'toJSON') return () => tag; if (typeof k === 'symbol' || k === '$el' || k === 'then' || k === '__isMock') return undefined; return tag + '.' + String(k) } })
}
function hasComponent(v) {
  if (Array.isArray(v)) return v.some(hasComponent)
  if (v && v.$el) return typeof v.type === 'function' || v.children.some(hasComponent)
  return false
}
function mockUi(mode) {
  const hash = (k) => crypto.createHash('md5').update(String(k)).digest()[0]
  return new Proxy({}, { get(_, name) {
    switch (name) {
      case '__isMock': return true
      case '$el': case 'children': case 'props': case 'type': case 'then': case 'toJSON': return undefined
      case 'contactFiles': return []
      case 'peopleContact': return (k) => 'PC:' + k
      case 'contactSaving': case 'contactUploading': case 'followUpSaving': case 'hasLiveLead': case 'leadWriteAllowed': return mode === 0
      case 'taskTimeline': return { filteredCount: 2, totalCount: 3, loading: false, rangeLabel: 'RANGE', todayLeft: 40, ticks: [{ date: 'd1', left: 10, label: 'T1' }], rows: [{ id: 't1', assigneeNames: 'A, B', displayTitle: 'Task', done: false, endDate: 'E', left: 5, overdue: true, priority: 'High', startDate: 'S', width: 20 }] }
      case 'taskCalendar': return { filteredCount: 2, totalCount: 3, monthLabel: 'MONTH', today: 'TODAY', cells: [{ date: 'D', day: 1, inMonth: true, tasks: [anyObj('ct')] }] }
      case 'className': return (k, n) => `C(${k},${n})`
      case 'text': return (k, s) => `T(${k},${JSON.stringify(s)})`
      case 'activate': return (k, e) => `A(${k},${e})`
      case 'visible': return (k) => mode === 0 ? true : (hash(k) & 1) === 1
      case 'rows': return (k, f) => { if (hasComponent(f)) throw new Error('component inside ui.rows ' + k); return h('ROWS:' + k, null, f) }
      case 'boardColumn': return (k, t, f) => { if (hasComponent(f)) throw new Error('component inside ui.boardColumn ' + k); const r = []; r.call = 'boardColumn(' + JSON.stringify(k) + ',' + JSON.stringify(t) + ',' + ser(f) + ')'; return r }
      default: if (/(Label|Name|Initials|Author|Contact|Date|Value|Id)$/.test(String(name))) return (...a) => `${String(name)}(${JSON.stringify(a)})`
        return (...a) => { const r = []; r.call = `${String(name)}(${a.map((x) => typeof x === 'function' ? 'fn:' + x.toString().replace(/\s+/g, ' ') : JSON.stringify(x)).join(',')})`; return r }
    }
  } })
}
function render(Comp) {
  const outs = []
  for (const mode of [0, 1]) for (const shell of [false, true]) {
    try { outs.push(ser(Comp({ ui: mockUi(mode), shell }))) } catch (e) { outs.push('ERR:' + e.message + (process.env.STACK ? e.stack : '')) }
  }
  return outs
}
let ok = 0, bad = 0
for (const f of fs.readdirSync(newDir).filter((x) => x.endsWith('.jsx')).sort()) {
  const a = fs.readFileSync(path.join(origDir, f), 'utf8'), b = fs.readFileSync(path.join(newDir, f), 'utf8')
  if (a === b) { ok++; continue }
  let ra, rb
  try { ra = render(load(path.join(origDir, f))) } catch (e) { console.log('ORIG FAIL', f, e.message); bad++; continue }
  try { rb = render(load(path.join(newDir, f))) } catch (e) { console.log('NEW FAIL', f, e.message); bad++; continue }
  const same = ra.every((x, i) => x === rb[i])
  const errs = ra.filter((x) => x.startsWith('ERR:'))
  if (same && !errs.length) ok++
  else {
    bad++
    if (!same) {
      const i = ra.findIndex((x, i) => x !== rb[i]); const x = ra[i], y = rb[i]
      let p = 0; while (p < x.length && x[p] === y[p]) p++
      console.log('DIFF', f, 'variant', i, '\n  orig:', x.slice(Math.max(0, p - 150), p + 150), '\n  new: ', y.slice(Math.max(0, p - 150), p + 150))
    } else console.log('RENDER ERROR (both)', f, errs[0].slice(0, 200))
  }
}
console.log(`identical: ${ok}  problems: ${bad}`)
process.exit(bad ? 1 : 0)

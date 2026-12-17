// Converts generated screens into component folders without changing rendered output.
// Usage: node convert.cjs <screensIn> <screensOut> <refkeys.txt> [onlyFile]
const fs = require('fs'), path = require('path')
const { ts, parse, applyEdits, template, setRefKeys } = require('./lib.cjs')
const [inDir, outDir, refFile, only] = process.argv.slice(2)
const refKeys = new Set(fs.readFileSync(refFile, 'utf8').split('\n').filter(Boolean))
setRefKeys(refKeys)
const KEEP = new Set(['MastersScreen.jsx', 'SettingsOfficesScreen.jsx', 'SettingsTimingsScreen.jsx', 'SettingsGeneralScreen.jsx', 'FieldActivityScreen.jsx'])
const MIN = Number(process.env.MIN_SIZE || 5000) // chars: subtrees larger than this become components
const ALLOWED = new Set(['ui', 'shell', 'data', 'undefined', 'Number', 'String', 'Math', 'JSON', 'Boolean', 'encodeURIComponent'])
const GENERIC = new Set(['card', 'row', 'col', 'grid', 'box', 'wrap', 'sec', 'hd', 'r', 'l', 'sub', 'body', 'inner', 'panel', 'section', 'mockup-section', 'active', 'on', 'muted'])

const pascal = (s) => s.split(/[^a-zA-Z0-9]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('')
const folderOf = (f) => f.replace(/Screen\.jsx$/, '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([a-z])([0-9])/g, '$1-$2').toLowerCase()

function convertFile(file, src) {
  const screenBase = file.replace(/\.jsx$/, '')
  const { code: templated, decls } = template(file, src)
  const renderNames = new Set(decls.map((d) => 'render' + d.name[0].toUpperCase() + d.name.slice(1)))
  const components = [] // {name, src(jsx), usesShell, usesRender:Set, usesData}
  const bySource = new Map()
  const usedNames = new Set([screenBase])
  const fnNames = new Set()

  function nameFor(sf, el, s) {
    const open = el.kind === ts.SyntaxKind.JsxElement ? el.openingElement : el
    let cls = '', id = ''
    for (const a of open.attributes.properties) {
      if (!ts.isJsxAttribute(a) || !a.initializer) continue
      const an = a.name.getText(sf)
      const init = a.initializer
      let val = ''
      if (ts.isStringLiteral(init)) val = init.text
      else if (ts.isJsxExpression(init) && init.expression) {
        const e = init.expression
        if (ts.isStringLiteral(e)) val = e.text
        else if (ts.isCallExpression(e) && e.arguments[1] && ts.isStringLiteral(e.arguments[1])) val = e.arguments[1].text
      }
      if (an === 'className') cls = val
      if (an === 'id') id = val
    }
    const tokens = cls.split(/\s+/).filter((t) => t && !GENERIC.has(t))
    let base = pascal(tokens.slice(0, 2).join(' ')) || pascal(id) || pascal(cls) || pascal(open.tagName.getText(sf)) + 'Block'
    if (/^[0-9]/.test(base)) base = 'Part' + base
    let name = base, i = 2
    while (usedNames.has(name)) name = base + i++
    usedNames.add(name)
    return name
  }

  // returns transformed jsx source for a JSX snippet (element) – extracting big children into components
  function process(snippet, isRoot, inUiCallRoot) {
    const wrapped = 'const __x = (\n' + snippet + '\n)'
    const sf = parse('x.jsx', wrapped)
    const off = 'const __x = (\n'.length
    const edits = []
    const info = (n) => {
      const used = new Set(), declared = new Set(), lits = []
      const w = (m) => {
        if (ts.isStringLiteral(m) || ts.isNoSubstitutionTemplateLiteral(m)) lits.push(m.text)
        if (ts.isIdentifier(m)) {
          const p = m.parent
          const isName = (ts.isPropertyAccessExpression(p) && p.name === m) || (ts.isJsxAttribute(p) && p.name === m) || (ts.isPropertyAssignment(p) && p.name === m) || ((ts.isJsxOpeningElement(p) || ts.isJsxSelfClosingElement(p) || ts.isJsxClosingElement(p)) && p.tagName === m)
          const isTag = (ts.isJsxOpeningElement(p) || ts.isJsxSelfClosingElement(p)) && p.tagName === m
          if (ts.isParameter(p) && p.name === m) declared.add(m.text)
          else if (!isName || (isTag && /^[A-Z]/.test(m.text))) used.add(m.text)
        }
        ts.forEachChild(m, w)
      }
      w(n)
      const free = [...used].filter((u) => !declared.has(u))
      return { free, lits }
    }
    const visit = (n, top, inUiCall) => {
      // inside arguments of ui.* calls (ui.rows / ui.boardColumn inspect their children) only plain render functions are used
      if (ts.isCallExpression(n) && /^ui\./.test(n.expression.getText(sf))) { n.arguments.forEach((a) => visit(a, false, true)); return }
      if (ts.isArrowFunction(n) || ts.isFunctionExpression(n)) return
      if ((ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n)) && !top) {
        const size = n.getEnd() - n.getStart(sf)
        if (size >= MIN) {
          const { free, lits } = info(n)
          const ok = free.every((u) => ALLOWED.has(u) || renderNames.has(u) || fnNames.has(u)) && !lits.some((l) => refKeys.has(l))
          if (ok) {
            const text = wrapped.slice(n.getStart(sf), n.getEnd())
            const kind = inUiCall ? 'fn' : 'comp'
            let comp = bySource.get(kind + text)
            if (!comp) {
              const name = nameFor(sf, n, wrapped)
              comp = { name: kind === 'fn' ? 'render' + name : name, kind }
              if (kind === 'fn') fnNames.add(comp.name)
              bySource.set(kind + text, comp)
              comp.src = process(text, true, inUiCall)
              comp.usesShell = free.includes('shell')
              components.push(comp)
            }
            const asChild = ts.isJsxElement(n.parent) || ts.isJsxFragment(n.parent)
            const call = `${comp.name}(ui${comp.usesShell ? ', shell' : ''})`
            const rep = kind === 'fn' ? (asChild ? `{${call}}` : call) : `<${comp.name} ui={ui}${comp.usesShell ? ' shell={shell}' : ''} />`
            edits.push({ start: n.getStart(sf), end: n.getEnd(), text: rep })
            return
          }
        }
      }
      ts.forEachChild(n, (c) => visit(c, false, inUiCall))
    }
    // find the snippet's root node
    const root = sf.statements[0].declarationList.declarations[0].initializer.expression
    visit(root, true, !!inUiCallRoot)
    return applyEdits(wrapped, edits).slice(off, -2)
  }

  // process each `return (...)` JSX of the default export function
  const sf = parse(file, templated)
  const fns = sf.statements.filter((st) => ts.isFunctionDeclaration(st) && st.body)
  if (!fns.length) throw new Error('no functions')
  const edits = []
  let fn
  const visitRet = (n) => {
    if (ts.isReturnStatement(n) && n.expression) {
      let e = n.expression
      while (ts.isParenthesizedExpression(e)) e = e.expression
      if (ts.isJsxElement(e) || ts.isJsxFragment(e)) {
        edits.push({ start: e.getStart(sf), end: e.getEnd(), text: process(templated.slice(e.getStart(sf), e.getEnd()), true) })
        return
      }
    }
    if (n !== fn && (ts.isFunctionDeclaration(n) || ts.isArrowFunction(n) || ts.isFunctionExpression(n))) return
    ts.forEachChild(n, visitRet)
  }
  for (fn of fns) ts.forEachChild(fn.body, visitRet)
  const mainCode = applyEdits(templated, edits)
  return { mainCode, components, decls }
}

function importsFor(code, components, decls, selfName) {
  const lines = []
  for (const c of components) if (c.kind !== 'fn' && c.name !== selfName && new RegExp('<' + c.name + '\\b').test(code)) lines.push(`import ${c.name} from './${c.name}'`)
  const blocks = components.filter((c) => c.kind === 'fn' && c.name !== selfName && new RegExp('\\b' + c.name + '\\(').test(code)).map((c) => c.name)
  if (blocks.length && selfName !== null) lines.push(`import { ${blocks.join(', ')} } from './blocks'`)
  const renders = decls.map((d) => 'render' + d.name[0].toUpperCase() + d.name.slice(1)).filter((r) => new RegExp('\\b' + r + '\\b').test(code))
  if (renders.length) lines.push(`import { ${renders.join(', ')} } from './rows'`)
  if (/\bdata\.\w+\.map\(/.test(code)) lines.push(`import data from './data.json'`)
  return lines
}

fs.mkdirSync(outDir, { recursive: true })
const report = []
for (const file of fs.readdirSync(inDir).filter((f) => f.endsWith('.jsx')).sort()) {
  if (only && file !== only) continue
  const src = fs.readFileSync(path.join(inDir, file), 'utf8')
  if (KEEP.has(file) || /^import /m.test(src)) { fs.writeFileSync(path.join(outDir, file), src); report.push([file, 'kept as is']); continue }
  const { mainCode, components, decls } = convertFile(file, src)
  const folder = folderOf(file)
  const dir = path.join(outDir, folder)
  fs.mkdirSync(dir, { recursive: true })
  // data + row renderers
  if (decls.length) {
    const dataObj = '{\n' + decls.map((d) => `  ${JSON.stringify(d.name)}: [\n` + d.data.map((r) => '    ' + JSON.stringify(r)).join(',\n') + '\n  ]').join(',\n') + '\n}\n'
    fs.writeFileSync(path.join(dir, 'data.json'), dataObj)
    const rowsCode = [
      '// Row renderers for this screen. Each entry in data.json is [variant, keyBase, ...values]:',
      '// `variant` picks the layout below, `keyBase` is the ui key of the row\'s first element and',
      '// the remaining values fill the cells. Keys are kept identical to the original design.',
      '// These are plain render functions (not components) on purpose: ui.rows() reads the rows\' children.',
    ].join('\n') + '\n\n' + decls.map((d) => `export const render${d.name[0].toUpperCase() + d.name.slice(1)} = [\n${d.fns.join(',\n')},\n]`).join('\n\n') + '\n'
    fs.writeFileSync(path.join(dir, 'rows.jsx'), rowsCode)
  }
  const fnComps = components.filter((c) => c.kind === 'fn')
  for (const c of components.filter((c) => c.kind !== 'fn')) {
    const body = `export default function ${c.name}({ ui${c.usesShell ? ', shell' : ''} }) {\n  return (\n${c.src}\n  )\n}\n`
    const imps = importsFor(body, components, decls, c.name)
    fs.writeFileSync(path.join(dir, c.name + '.jsx'), (imps.length ? imps.join('\n') + '\n\n' : '') + body)
  }
  if (fnComps.length) {
    const body = [
      '// Table bodies and other blocks that ui.rows() / ui.boardColumn() read element by element.',
      '// They are plain render functions (not components) so those helpers still see the real <tr>/<div> elements.',
    ].join('\n') + '\n\n' + [
      ...fnComps.map((c) => `export function ${c.name}(ui${c.usesShell ? ', shell' : ''}) {\n  return (\n${c.src}\n  )\n}`),
    ].join('\n\n') + '\n'
    const imps = importsFor(body, components.filter((c) => c.kind !== 'fn'), decls, null)
    fs.writeFileSync(path.join(dir, 'blocks.jsx'), (imps.length ? imps.join('\n') + '\n\n' : '') + body)
  }
  // main entry stays at the original path; it imports from its folder
  const imps = importsFor(mainCode, components, decls).map((l) => l.replace("from './", `from './${folder}/`))
  fs.writeFileSync(path.join(outDir, file), (imps.length ? imps.join('\n') + '\n' : '') + mainCode)
  report.push([file, `${components.length} components, ${decls.length} row groups`])
}
for (const r of report) console.log(r.join(': '))

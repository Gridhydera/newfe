// Shrinks generated screen JSX without changing what it renders.
// Usage: node codemod.cjs <inDir> <outDir> <refkeys.txt>
const ts = require('typescript')
const fs = require('fs'), path = require('path')
const [inDir, outDir, refFile] = process.argv.slice(2)
const refKeys = new Set(fs.readFileSync(refFile, 'utf8').split('\n').filter(Boolean))
const SKIP = new Set(['MastersScreen.jsx', 'SettingsOfficesScreen.jsx', 'SettingsTimingsScreen.jsx', 'FieldActivityScreen.jsx'])
const MIN_RUN = 4
const ALLOWED = new Set(['ui', 'undefined', 'Number', 'String', 'Math', 'JSON', 'Boolean', 'encodeURIComponent'])
const parse = (name, s) => ts.createSourceFile(name, s, ts.ScriptTarget.Latest, true, ts.ScriptKind.JSX)
const applyEdits = (s, edits) => {
  edits.sort((a, b) => a.start - b.start)
  const parts = []
  let pos = 0
  for (const e of edits) {
    if (e.start < pos) throw new Error('overlapping edits')
    parts.push(s.slice(pos, e.start), e.text)
    pos = e.end
  }
  parts.push(s.slice(pos))
  return parts.join('')
}

// Pass 1: drop data-native-key="literal" attributes that nothing reads.
function stripKeys(name, s) {
  const sf = parse(name, s), edits = []
  const visit = (n) => {
    if (ts.isJsxAttribute(n) && n.name.getText(sf) === 'data-native-key' && n.initializer && ts.isStringLiteral(n.initializer) && !refKeys.has(n.initializer.text)) {
      let start = n.getStart(sf)
      while (start > 0 && /[ \t\n]/.test(s[start - 1])) start--
      edits.push({ start, end: n.getEnd(), text: '' })
    }
    ts.forEachChild(n, visit)
  }
  visit(sf)
  return applyEdits(s, edits)
}

// Pass 2: turn runs of structurally identical sibling elements into data + .map().
function template(name, s) {
  const sf = parse(name, s)
  const prefixes = new Set()
  const scanKeys = (n) => {
    if ((ts.isStringLiteral(n)) && /^[a-z][a-z0-9-]*-\d+$/.test(n.text) && n.parent && ts.isCallExpression(n.parent) && /^ui\.(className|text|activate)$/.test(n.parent.expression.getText(sf)) && n.parent.arguments[0] === n)
      prefixes.add(n.text.replace(/-\d+$/, ''))
    ts.forEachChild(n, scanKeys)
  }
  scanKeys(sf)
  const keyOf = (t) => { const m = t.match(/^(.*)-(\d+)$/); return m && prefixes.has(m[1]) ? { p: m[1], n: Number(m[2]) } : null }

  function describe(el) {
    const start = el.getStart(sf), src = s.slice(start, el.getEnd())
    const lits = [], used = new Set(), declared = new Set()
    let bad = false
    const walk = (n) => {
      if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
        const attr = ts.isJsxAttribute(n.parent)
        const raw = s.slice(n.getStart(sf), n.getEnd())
        const k = keyOf(n.text)
        if (k && refKeys.has(n.text)) bad = true
        if (k && !attr) lits.push({ n, kind: 'key', k })
        else if (attr && /[&\\]/.test(raw)) lits.push({ n, kind: 'fixed', raw })
        else if (k && attr) lits.push({ n, kind: 'key', k, attr: true })
        else lits.push({ n, kind: 'val', attr, value: n.text, raw })
        return
      }
      if (ts.isIdentifier(n)) {
        const p = n.parent
        const isName = (ts.isPropertyAccessExpression(p) && p.name === n) || (ts.isJsxAttribute(p) && p.name === n) || (ts.isPropertyAssignment(p) && p.name === n) || ((ts.isJsxOpeningElement(p) || ts.isJsxSelfClosingElement(p) || ts.isJsxClosingElement(p)) && p.tagName === n)
        if (ts.isParameter(p) && p.name === n) declared.add(n.text)
        else if (!isName) used.add(n.text)
      }
      ts.forEachChild(n, walk)
    }
    walk(el)
    for (const u of used) if (!declared.has(u) && !ALLOWED.has(u)) bad = true
    const firstKey = lits.find((l) => l.kind === 'key')
    if (bad || !firstKey) return null
    const base = firstKey.k.n
    let sig = '', pos = start
    for (const l of lits) {
      sig += s.slice(pos, l.n.getStart(sf))
      if (l.kind === 'key') sig += `\u0001K${l.attr ? 'a' : ''}${l.k.p}|${l.k.n - base}\u0001`
      else if (l.kind === 'fixed') sig += l.raw
      else sig += `\u0001S${l.attr ? 'a' : ''}\u0001`
      pos = l.n.getEnd()
    }
    sig += s.slice(pos, el.getEnd())
    return { el, start, end: el.getEnd(), lits, base, sig, values: lits.filter((l) => l.kind === 'val').map((l) => l.value) }
  }

  const edits = [], decls = []
  let counter = 0
  const hasJsx = (n) => { let f = false; const w = (m) => { if (f) return; if (ts.isJsxElement(m) || ts.isJsxSelfClosingElement(m) || ts.isJsxFragment(m)) f = true; else ts.forEachChild(m, w) }; w(n); return f }
  const firstEl = (n) => { let f = null; const w = (m) => { if (f) return; if (ts.isJsxElement(m) || ts.isJsxSelfClosingElement(m)) f = m; else if (!ts.isJsxFragment(m)) ts.forEachChild(m, w) }; w(n); return f }
  const isIgnorableText = (c) => ts.isJsxText(c) && /^\s*$/.test(c.text) && c.text.includes('\n')

  function processChildren(children) {
    const items = []
    for (const c of children) {
      if (isIgnorableText(c)) continue
      const unit = ts.isJsxElement(c) || ts.isJsxSelfClosingElement(c) ? c : ts.isJsxExpression(c) && c.expression && !c.dotDotDotToken && hasJsx(c.expression) ? c.expression : null
      if (unit) {
        const src = s.slice(c.getStart(sf), c.getEnd())
        items.push({ c, unit, shape: src.replace(/"(?:[^"\\\n]|\\.)*"/g, '""'), d: null })
      } else items.push({ c, shape: null, d: null })
    }
    const shapeCount = new Map()
    for (const it of items) if (it.shape) shapeCount.set(it.shape, (shapeCount.get(it.shape) || 0) + 1)
    // only do the full (expensive) description where a neighbour has the same rough shape
    for (let k = 0; k < items.length; k++) {
      const sh = items[k].shape
      if (sh && (shapeCount.get(sh) || 0) >= 2) {
        const d = describe(items[k].unit)
        if (d) { d.outerStart = items[k].c.getStart(sf); d.outerEnd = items[k].c.getEnd() }
        items[k].d = d
      }
    }
    let i = 0
    while (i < items.length) {
      let j = i
      while (j < items.length && items[j].d) j++
      const run = items.slice(i, j).map((x) => x.d)
      if (run.length >= MIN_RUN && new Set(run.map((d) => d.sig)).size * 2 <= run.length) {
        emit(run)
        i = j
      } else {
        descend(items[i].c)
        i++
      }
    }
  }
  function descend(n) {
    if (ts.isJsxElement(n) || ts.isJsxFragment(n)) processChildren(n.children)
    else ts.forEachChild(n, descend)
  }
  function emit(run) {
    const groups = new Map()
    for (const d of run) { if (!groups.has(d.sig)) groups.set(d.sig, []); groups.get(d.sig).push(d) }
    const variants = [...groups.values()]
    const id = counter++
    const fns = [], vIndex = new Map(), varyingBySig = new Map()
    variants.forEach((members, vi) => {
      const first = members[0]
      vIndex.set(first.sig, vi)
      const varying = []
      for (let v = 0; v < first.values.length; v++) if (members.some((r) => r.values[v] !== first.values[v])) varying.push(v)
      varyingBySig.set(first.sig, varying)
      const col = new Map(varying.map((v, idx) => [v, idx + 2]))
      const el = firstEl(first.el)
      if (!el) throw new Error('no element in unit')
      const keyAt = (el.kind === ts.SyntaxKind.JsxElement ? el.openingElement.tagName : el.tagName).getEnd()
      let out = '', pos = first.start, valIdx = 0, keyDone = false
      const upTo = (end) => {
        if (!keyDone && keyAt >= pos && keyAt <= end) { out += s.slice(pos, keyAt) + ' key={__r[1]}'; pos = keyAt; keyDone = true }
        out += s.slice(pos, end); pos = end
      }
      for (const l of first.lits) {
        upTo(l.n.getStart(sf))
        if (l.kind === 'key') {
          const off = l.k.n - first.base
          const expr = `${JSON.stringify(l.k.p + '-')} + ${off ? `(__r[1] + ${off})` : '__r[1]'}`
          out += l.attr ? `{${expr}}` : expr
        } else if (l.kind === 'fixed') out += l.raw
        else {
          const c = col.get(valIdx)
          if (c === undefined) out += l.raw
          else out += l.attr ? `{__r[${c}]}` : `__r[${c}]`
          valIdx++
        }
        pos = l.n.getEnd()
      }
      upTo(first.end)
      if (!keyDone) throw new Error('key not inserted')
      fns.push(`(ui, __r) => (${out})`)
    })
    const data = run.map((d) => [vIndex.get(d.sig), d.base, ...varyingBySig.get(d.sig).map((v) => d.values[v])])
    decls.push(`const __tpl${id} = [\n${fns.join(',\n')}\n]\nconst __rows${id} = [\n${data.map((r) => JSON.stringify(r)).join(',\n')}\n]`)
    edits.push({ start: run[0].outerStart, end: run[run.length - 1].outerEnd, text: `{__rows${id}.map((__r) => __tpl${id}[__r[0]](ui, __r))}` })
  }
  descend(sf)
  if (!decls.length) return s
  let out = applyEdits(s, edits)
  // put data declarations after imports (before first non-import statement)
  const sf2 = parse(name, out)
  const firstStmt = sf2.statements.find((st) => !ts.isImportDeclaration(st))
  const at = firstStmt ? firstStmt.getFullStart() : 0
  out = out.slice(0, at) + '\n' + decls.join('\n') + '\n' + out.slice(at)
  return out
}

// Pass 3: indent with one tab per two spaces, except inside multi-line literals.
function dedent(name, s) {
  const sf = parse(name, s), protectedRanges = []
  const visit = (n) => {
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateExpression(n)) {
      const a = n.getStart(sf), b = n.getEnd()
      if (s.slice(a, b).includes('\n')) protectedRanges.push([a, b])
    }
    ts.forEachChild(n, visit)
  }
  visit(sf)
  const lines = s.split('\n')
  let off = 0, r = 0
  return lines.map((line) => {
    const start = off
    off += line.length + 1
    while (r < protectedRanges.length && protectedRanges[r][1] < start) r++
    if (r < protectedRanges.length && protectedRanges[r][0] < start && start <= protectedRanges[r][1]) return line
    const m = line.match(/^ +/)
    if (!m) return line
    const n = m[0].length
    return '\t'.repeat(n >> 1) + ' '.repeat(n & 1) + line.slice(n)
  }).join('\n')
}

fs.mkdirSync(outDir, { recursive: true })
let before = 0, after = 0
for (const f of fs.readdirSync(inDir).sort()) {
  let s = fs.readFileSync(path.join(inDir, f), 'utf8')
  before += s.length
  if (!SKIP.has(f) && !/^import /m.test(s)) {
    s = template(f, s)
    s = dedent(f, s)
  }
  after += s.length
  fs.writeFileSync(path.join(outDir, f), s)
}
console.log(`screens: ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`)

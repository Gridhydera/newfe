const prettier = require('prettier')
const fs = require('fs'), path = require('path')
const [dir, origDir] = process.argv.slice(2)
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])
;(async () => {
  let n = 0
  for (const f of walk(dir)) {
    if (!f.endsWith('.jsx')) continue
    const rel = path.relative(dir, f)
    const orig = path.join(origDir, rel)
    const src = fs.readFileSync(f, 'utf8')
    if (fs.existsSync(orig) && fs.readFileSync(orig, 'utf8') === src) continue // untouched screens stay byte-identical
    fs.writeFileSync(f, await prettier.format(src, { parser: 'babel', printWidth: 120, semi: false }))
    n++
  }
  console.log('formatted', n)
})()

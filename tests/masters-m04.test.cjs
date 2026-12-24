const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

async function loadMastersHelpers() {
  const filePath = path.join(__dirname, '..', 'src', 'native', 'lib', 'mastersHelpers.js')
  return import(pathToFileURL(filePath).href)
}

test('MASTER_TYPE_CATALOG covers all 37 backend master types', async () => {
  const { MASTER_TYPE_CATALOG } = await loadMastersHelpers()
  const catalog = require('../../backend/docs/Grid-Backend-API-Catalog.json')
  const backendTypes = Object.keys(catalog.masterTypes).sort()
  const frontendTypes = MASTER_TYPE_CATALOG.map((item) => item.type).sort()
  assert.equal(frontendTypes.length, 37)
  assert.deepEqual(frontendTypes, backendTypes)
})

test('parseMasterSchema and buildMasterSaveBody handle typed master fields and validation', async () => {
  const { parseMasterSchema, buildMasterSaveBody } = await loadMastersHelpers()
  const defs = parseMasterSchema('code*, name*, percent*, effectiveFrom*, active, allowedNextStageCodes[]')
  assert.equal(defs.find((d) => d.name === 'percent')?.kind, 'number')
  assert.equal(defs.find((d) => d.name === 'effectiveFrom')?.kind, 'date')
  assert.equal(defs.find((d) => d.name === 'active')?.kind, 'boolean')
  assert.equal(defs.find((d) => d.name === 'allowedNextStageCodes')?.kind, 'array')

  const body = buildMasterSaveBody({
    fields: ['code', 'name', 'percent', 'effectiveFrom', 'active', 'allowedNextStageCodes'],
    required: ['code', 'name', 'percent', 'effectiveFrom'],
    form: { code: ' GST18 ', name: 'GST 18%', percent: '18', effectiveFrom: '2026-01-01', active: true, allowedNextStageCodes: 'Contacted, Qualified' },
  })
  assert.equal(body.code, 'GST18')
  assert.equal(body.percent, 18)
  assert.deepEqual(body.allowedNextStageCodes, ['Contacted', 'Qualified'])

  assert.throws(() => buildMasterSaveBody({ fields: ['code'], required: ['code'], form: {} }), /code is required/)
})

test('resolveFuelBenchmarkColumns populates Benchmark, Adder and Basis from effective priceBasis', async () => {
  const { resolveFuelBenchmarkColumns } = await loadMastersHelpers()
  const cols = resolveFuelBenchmarkColumns(
    { id: 'fuel-fo' },
    { priceMonth: 'Dec-2026', fuelPrices: [{ fuelId: 'fuel-fo', benchmarkPrice: 73.3, adderPerUnit: 2.5 }] },
  )
  assert.deepEqual(cols, { benchmarkPrice: 73.3, adderPerUnit: 2.5, basisLabel: 'Dec-2026' })
})

test('MastersScreen wires price-bases/effective, usage/history inspector, and 37-type directory', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'MastersScreen.jsx'), 'utf8')
  assert.match(src, /\/price-bases\/effective/)
  assert.match(src, /resolveFuelBenchmarkColumns\(fuel, priceBasis\)/)
  assert.match(src, /\/usage/)
  assert.match(src, /\/history/)
  assert.match(src, /MASTER_TYPE_CATALOG/)
  assert.match(src, /Master Directory \(All 37 Types\)/)
})

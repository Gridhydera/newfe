const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')

test('Today sidebar target routes to /today and Dashboard routes to /dashboard', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/NativeContext.jsx'), 'utf8')
  assert.match(src, /today:\s*'\/today'/)
  assert.match(src, /dashboard:\s*'\/dashboard'/)
})

test('Leads tables do not render raw whitespace text nodes as direct children of <table>', () => {
  for (const file of ['LeadsScreen.jsx', 'LeadsRetailScreen.jsx', 'LeadsTeaasScreen.jsx']) {
    const src = fs.readFileSync(path.join(root, 'src/native/screens', file), 'utf8')
    assert.doesNotMatch(src, /<table[^>]*>\s*\{ui\.text\([^)]*"\\n\s*"\)\}/, `${file} has whitespace text node inside <table>`)
  }
})

test('useLeadManagement runs list + summary in parallel, tolerates form-options failure, skips duplicate follow-ups summary, and guards stale responses', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/hooks/useLeadManagement.js'), 'utf8')
  assert.match(src, /listReqSeq\s*=\s*useRef\(0\)/)
  assert.match(src, /Promise\.all\(\[\s*apiRequest\(`\/leads\?\$\{params\}`\)/)
  assert.match(src, /\/leads\/form-options[\s\S]*?\.catch\(\(\)\s*=>\s*null\)/)
  assert.match(src, /loadList\(\{\},\s*\{\s*skipSummary:\s*true\s*\}\)/)
  assert.match(src, /onMutate\?\.\(\['leads'(?:,\s*'tasks')?\]\)/)
})

test('useScreenUI does not block initial lead list on leadOptions and omits undefined facet IDs', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.doesNotMatch(src, /!\['leads', 'leads-retail', 'leads-teaas'\]\.includes\(screen\) \|\| !leadOptions/)
  assert.match(src, /if\s*\(stageId\)\s*params\.stageId\s*=\s*stageId/)
  assert.match(src, /row\.id\s*===\s*value\s*\|\|\s*row\.name\s*===\s*value/)
})

test('useTaskManagement refreshes sidebar task counts on task mutations', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/hooks/useTaskManagement.js'), 'utf8')
  const matches = src.match(/onMutate\?\.\(\['tasks'(?:,\s*'leads')?\]\)/g) || []
  assert.ok(matches.length >= 4, 'expected create, update, complete, and changeStatus to trigger onMutate([\'tasks\'])')
})

const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')

test('Phase 2: Cross-module mutations trigger leadsEpoch invalidation of Leads segmentCacheRef', () => {
  const ctx = fs.readFileSync(path.join(root, 'src/native/NativeContext.jsx'), 'utf8')
  assert.match(ctx, /const \[leadsEpoch, LeadsEpoch\] = useState\(0\)/)
  assert.match(ctx, /if \(wantLeads\) LeadsEpoch\(\(n\) => n \+ 1\)/)

  const screen = fs.readFileSync(path.join(root, 'src/native/NativeScreen.jsx'), 'utf8')
  assert.match(screen, /ctx\.leadsEpoch/)

  const leadHook = fs.readFileSync(path.join(root, 'src/native/hooks/useLeadManagement.js'), 'utf8')
  assert.match(leadHook, /if \(leadsEpoch <= 0\) return\s*segmentCacheRef\.current\.clear\(\)/)
})

test('Phase 2: Tasks Board column collapse hides column cards via state.folded[headerKey]', () => {
  const ui = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(ui, /const headerKey = children\[0\]\?\.props\?\.\['data-native-key'\]/)
  assert.match(ui, /if \(headerKey && state\.folded\[headerKey\]\)/)
})

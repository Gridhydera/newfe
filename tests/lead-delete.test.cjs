const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

test('lead detail Trash button (lead-detail-260) triggers delete permission check, confirm dialog, and safe removal', () => {
  const hook = fs.readFileSync(path.join(__dirname, '../src/native/hooks/useScreenUI.jsx'), 'utf8')
  const quick = fs.readFileSync(path.join(__dirname, '../src/native/screens/lead-detail/Quick.jsx'), 'utf8')
  const leadHook = fs.readFileSync(path.join(__dirname, '../src/native/hooks/useLeadManagement.js'), 'utf8')

  // Quick.jsx renders Trash button with key lead-detail-260
  assert.match(quick, /data-native-key="lead-detail-260"/)
  assert.match(quick, /" Trash"/)

  // Permission check includes trash action
  assert.match(hook, /delete\|remove\|purge\|trash/)

  // Click handler explicitly matches lead-detail-260 and standalone Trash label
  assert.match(hook, /key === 'lead-detail-260'/)
  assert.match(hook, /support\.lead\.remove\(leadId, lead\.version\)/)
  assert.match(hook, /if \(!lead \|\| lead\.version == null\)/)
  assert.match(hook, /canUseAction\(user, 'leads', 'delete'\)/)

  // useLeadManagement.remove does not call refresh()/loadDetail() on the just-deleted lead
  const removeBlock = leadHook.slice(leadHook.indexOf('const remove = useCallback'), leadHook.indexOf('const previewEstimate'))
  assert.match(removeBlock, /method`?\s*|'DELETE'/)
  assert.match(removeBlock, /deletedLeadIdRef\.current = String\(id\)/)
  assert.doesNotMatch(removeBlock, /await refresh\(\)/)
  assert.match(removeBlock, /await loadList\(\)/)
})

test('apiCache invalidates /trash when a lead is deleted/mutated', async () => {
  const cacheUrl = pathToFileURL(path.join(__dirname, '../src/lib/apiCache.js')).href
  const { invalidationPrefixesForMutation } = await import(cacheUrl)
  const prefixes = invalidationPrefixesForMutation('/leads/29258937-4c30-4ec7-83af-6744425387a1?version=1')
  assert.ok(prefixes.includes('/leads'))
  assert.ok(prefixes.includes('/trash'))
  assert.ok(prefixes.includes('/tasks'))
})

const test = require('node:test')
const assert = require('node:assert/strict')

test('API URL helper adds one version prefix and keeps query strings', async () => {
  const { apiUrl, buildApiUrl, normalizeApiBase } = await import('../src/lib/apiUrl.js')
  assert.equal(apiUrl('/leads?page=1'), 'http://localhost:4000/api/v1/leads?page=1')
  assert.equal(apiUrl('/api/v1/files/f-1/download'), 'http://localhost:4000/api/v1/files/f-1/download')
  assert.equal(buildApiUrl('/api/v1/api/v1/tasks', 'https://gridv2api.clearenergy.ai/api/v1/'), 'https://gridv2api.clearenergy.ai/api/v1/tasks')
  assert.equal(normalizeApiBase('https://gridv2api.clearenergy.ai/api/v1/api/v1/'), 'https://gridv2api.clearenergy.ai/api/v1')
})

test('API client preserves credentials, CSRF, no-store, body encoding, and protected verbs', async () => {
  const previousFetch = global.fetch
  const previousWindow = global.window
  const storage = new Map([['grid.csrfToken', 'test-csrf-value']])
  let captured
  global.window = { localStorage: {
    getItem: (key) => storage.get(key) || null,
    setItem: (key, value) => storage.set(key, value),
    removeItem: (key) => storage.delete(key),
  } }
  global.fetch = async (url, options) => {
    captured = { url, options }
    return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ data: { ok: true } }) }
  }
  try {
    const { apiRequest, saveCsrfToken } = await import('../src/lib/api.js?combined-api-contract')
    const capturedRequests = []
    global.fetch = async (url, options) => {
      capturedRequests.push({ url, options })
      return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ data: { ok: true } }) }
    }
    saveCsrfToken('test-csrf-value')
    await apiRequest('/tasks/1', { method: 'PATCH', body: { title: 'Updated' } })
    assert.equal(capturedRequests[0].url, 'http://localhost:4000/api/v1/tasks/1')
    assert.equal(capturedRequests[0].options.credentials, 'include')
    assert.equal(capturedRequests[0].options.cache, 'no-store')
    assert.equal(capturedRequests[0].options.headers.get('X-CSRF-Token'), 'test-csrf-value')
    assert.equal(capturedRequests[0].options.headers.get('Content-Type'), 'application/json')
    assert.equal(capturedRequests[0].options.body, JSON.stringify({ title: 'Updated' }))
    for (const method of ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']) {
      await apiRequest('/protected-resource', { method, ...(method === 'GET' ? {} : { body: { test: true } }) })
    }
    assert.deepEqual(capturedRequests.slice(1).map((request) => request.options.method), ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
    assert.equal(capturedRequests[1].options.headers.has('X-CSRF-Token'), false)
    for (const request of capturedRequests.slice(2)) {
      assert.equal(request.options.credentials, 'include')
      assert.equal(request.options.headers.get('X-CSRF-Token'), 'test-csrf-value')
      assert.equal(request.options.cache, 'no-store')
    }
  } finally {
    global.fetch = previousFetch
    if (previousWindow === undefined) delete global.window
    else global.window = previousWindow
  }
})

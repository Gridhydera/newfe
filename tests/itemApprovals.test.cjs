const test = require('node:test')
const assert = require('node:assert/strict')
const { responseRows, quoteItems, itemRequestBody, requestStatus } = require('../src/native/lib/itemApprovals.cjs')

test('item approval API payloads unwrap list and paginated response shapes', () => {
  assert.deepEqual(responseRows({ data: [{ id: 'a' }] }), [{ id: 'a' }])
  assert.deepEqual(responseRows({ data: { data: [{ id: 'b' }] } }), [{ id: 'b' }])
  assert.deepEqual(responseRows({ items: [{ id: 'c' }] }), [{ id: 'c' }])
})

test('quotation picker includes active items and only the current requester pending items', () => {
  const options = quoteItems(
    [{ id: 'approved', name: 'Approved valve', active: true }, { id: 'inactive', name: 'Old valve', active: false }],
    [
      { id: 'mine', name: 'My pending valve', status: 'pending', ownerId: 'employee-1' },
      { id: 'other', name: 'Other pending valve', status: 'pending', ownerId: 'employee-2' },
      { id: 'done', name: 'Rejected valve', status: 'rejected', ownerId: 'employee-1' },
    ],
    { id: 'user-1', employeeId: 'employee-1' },
  )
  assert.deepEqual(options.map(({ id }) => id), ['approved', 'request:mine'])
  assert.equal(options[1].pending, true)
  assert.equal(requestStatus({ status: 'approved' }), 'approved')
  assert.equal(requestStatus({ status: 'pending' }), 'pending')
})

test('item request form payload preserves origin, validated item fields and quote association', () => {
  const body = itemRequestBody({ name: ' Valve ', categoryId: 'cat', subcategoryId: 'sub', unitId: 'unit', purchaseCost: '12.50', sellingPrice: '15', hsnCode: '12345678', specifications: 'DN25', packQuantity: '1' }, 'quote', ['file-1'])
  assert.equal(body.name, 'Valve')
  assert.equal(body.purchaseCost, '12.5')
  assert.equal(body.origin, 'quote')
  assert.deepEqual(body.proposedQuote, { source: 'quotation' })
  assert.deepEqual(body.attachmentIds, ['file-1'])
  assert.deepEqual(body.specifications, { notes: 'DN25' })
})

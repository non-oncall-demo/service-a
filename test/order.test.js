const test = require('node:test');
const assert = require('node:assert');
const { parseOrder } = require('../src/order.js');

test('parses an order with its items', () => {
  const xml = '<order id="A-1"><item><sku>ab-1</sku><qty>2</qty></item><item><sku>cd-2</sku><qty>1</qty></item></order>';
  assert.deepStrictEqual(parseOrder(xml), {
    id: 'A-1',
    items: [
      { sku: 'AB-1', qty: 2 },
      { sku: 'CD-2', qty: 1 },
    ],
  });
});

test('rejects malformed XML', () => {
  assert.throws(() => parseOrder('<order id="A-2"><item></order>'), /invalid order XML/);
});

const parser = require('fast-xml-parser');

const ORDER_OPTIONS = {
  ignoreAttributes: false,
  attributeNamePrefix: '',
  attrNodeName: 'attrs',
  parseNodeValue: true,
  // SKUs are stored upper-case.
  tagValueProcessor: (value, tagName) => (tagName === 'sku' ? String(value).toUpperCase() : value),
};

// Parses an order document. The XML comes from the client.
function parseOrder(xml) {
  if (parser.validate(xml) !== true) throw new Error('invalid order XML');
  const { order } = parser.parse(xml, ORDER_OPTIONS);
  const items = [].concat(order.item ?? []);
  return {
    id: order.attrs.id,
    items: items.map((item) => ({ sku: item.sku, qty: item.qty })),
  };
}

module.exports = { parseOrder };

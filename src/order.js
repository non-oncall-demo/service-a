const { XMLParser, XMLValidator } = require('fast-xml-parser');

const orderParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  attributesGroupName: 'attrs',
  parseTagValue: true,
  // SKUs are stored upper-case.
  tagValueProcessor: (tagName, value) => (tagName === 'sku' ? String(value).toUpperCase() : value),
});

// Parses an order document. The XML comes from the client.
function parseOrder(xml) {
  if (XMLValidator.validate(xml) !== true) throw new Error('invalid order XML');
  const { order } = orderParser.parse(xml);
  const items = [].concat(order.item ?? []);
  return {
    id: order.attrs.id,
    items: items.map((item) => ({ sku: item.sku, qty: item.qty })),
  };
}

module.exports = { parseOrder };

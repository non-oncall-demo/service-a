const { parseOrder } = require('./order.js');

// POST /orders. The request body is the client's XML.
function handleCreateOrder(req, res) {
  try {
    res.status(201).json(parseOrder(req.body));
  } catch {
    res.status(400).json({ error: 'invalid order' });
  }
}

module.exports = { handleCreateOrder };

const fs = require('node:fs');
const parser = require('fast-xml-parser');

// Reads the service's own settings file at startup.
function loadSettings(file) {
  return parser.parse(fs.readFileSync(file, 'utf8'), { parseNodeValue: true }).settings;
}

module.exports = { loadSettings };

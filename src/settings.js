const fs = require('node:fs');
const { XMLParser } = require('fast-xml-parser');

const parser = new XMLParser({ parseTagValue: true });

// Reads the service's own settings file at startup.
function loadSettings(file) {
  return parser.parse(fs.readFileSync(file, 'utf8')).settings;
}

module.exports = { loadSettings };

const fs = require('node:fs');
const { XMLParser } = require('fast-xml-parser');

const settingsParser = new XMLParser({ parseTagValue: true });

// Reads the service's own settings file at startup.
function loadSettings(file) {
  return settingsParser.parse(fs.readFileSync(file, 'utf8')).settings;
}

module.exports = { loadSettings };

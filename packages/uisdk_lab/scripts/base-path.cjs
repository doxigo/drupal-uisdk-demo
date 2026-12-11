const { existsSync } = require('node:fs');
const { resolve } = require('node:path');

const candidates = process.env.UISDK_THEME
  ? [resolve(process.env.UISDK_THEME)]
  : [resolve(__dirname, '../../uisdk'), resolve(__dirname, '../../../contrib/uisdk')];
const base = candidates.find(path => existsSync(resolve(path, 'uisdk.info.yml')));
if (!base) throw new Error('Set UISDK_THEME to the UI SDK base theme directory.');
module.exports = base;

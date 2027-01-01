'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { DEFAULT_PORT } = require('./config');

test('legacy panel default port is separate from the hosting panel', () => {
  assert.equal(DEFAULT_PORT, 2082);
});

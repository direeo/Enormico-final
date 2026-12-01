const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeConnectionString } = require('../database');

test('connection string normalization removes matching outer quotes and whitespace', () => {
  const uri = 'postgresql://user:password@host.example/neondb?sslmode=require';
  assert.equal(normalizeConnectionString(` "${uri}" `), uri);
  assert.equal(normalizeConnectionString(`'${uri}'`), uri);
  assert.equal(normalizeConnectionString(uri), uri);
});

test('connection string normalization rejects missing values', () => {
  assert.throws(() => normalizeConnectionString('  '), /DATABASE_URL must be configured/);
});

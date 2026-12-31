const test = require('node:test');
const assert = require('node:assert/strict');
const {analyze} = require('./engine');
test('bridge cut isolates the far bank', () => {
  assert.deepEqual(analyze(['ABA'],[[0,0],[1,0]]).isolated,[[2,0]]);
  assert.deepEqual(analyze(['AAA'],[[0,0]]).distance,[[0,1,2]]);
});
test('diagonal contact does not supply or create a front', () => {
  const result = analyze(['A.','.A'],[[0,0]]);
  assert.deepEqual(result.isolated,[[1,1]]);
  assert.deepEqual(result.fronts,[]);
});
test('each front appears once', () => {
  assert.deepEqual(analyze(['AB','BB'],[]).fronts,[[1,0,1,1],[0,1,1,1]]);
});
test('nearest source wins and duplicates are harmless', () => {
  assert.deepEqual(analyze(['AAAAA'],[[4,0],[0,0],[0,0]]).distance,[[0,1,2,1,0]]);
});
test('rejects malformed maps and water sources', () => {
  for (const bad of [[],['A','BB'],['!']]) assert.throws(()=>analyze(bad,[]),TypeError);
  for (const p of [[0,0],[-1,0],[1.5,0]]) assert.throws(()=>analyze(['.A'],[p]),RangeError);
});

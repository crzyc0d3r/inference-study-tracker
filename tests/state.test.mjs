import test from 'node:test';
import assert from 'node:assert/strict';
import { weeks, sessionIds } from '../curriculum.js';
import { emptyState, validateState, parseState, serializeState, toggleSession, summarize } from '../state.js';

test('curriculum has ten ordered weeks and fifty unique sessions', () => {
  assert.equal(weeks.length, 10); assert.equal(sessionIds.length, 50);
  assert.equal(new Set(sessionIds).size, 50);
  weeks.forEach((week, w) => {
    assert.equal(week.sessions.length, 5);
    week.sessions.forEach((session, d) => {
      assert.equal(session.id, `w${w + 1}d${d + 1}`);
      assert.ok(session.title.length && session.detail.length);
    });
  });
});

test('selection changes do not mutate the old state and are idempotent', () => {
  const old = emptyState(); const selected = toggleSession(old, 'w2d4', true);
  assert.deepEqual(old.completed, []); assert.deepEqual(selected.completed, ['w2d4']);
  assert.deepEqual(toggleSession(selected, 'w2d4', true), selected);
  assert.deepEqual(toggleSession(selected, 'w2d4', false), old);
});

test('export/import preserves all sessions and canonical ordering', () => {
  const all = { version: 1, completed: [...sessionIds].reverse() };
  assert.deepEqual(parseState(serializeState(all)).completed, sessionIds);
  assert.deepEqual(summarize(all), { complete: 50, total: 50, percent: 100 });
  assert.equal(summarize({ version: 1, completed: ['w1d1'] }).percent, 2);
});

test('strict import rejects unknown, duplicate, or malformed session values', () => {
  for (const completed of [['w0d1'], ['w11d1'], ['w1d6'], ['w1d1', 'w1d1'], [true], [1], [null], {}, 'w1d1', Array(51).fill('w1d1')])
    assert.throws(() => validateState({ version: 1, completed }));
});

test('strict import rejects unsupported versions, keys, and object shapes', () => {
  for (const value of [null, [], true, 'state', {}, { version: 1 }, { version: '1', completed: [] },
    { version: 2, completed: [] }, { version: 1, completed: [], extra: true }, { completed: [] }])
    assert.throws(() => validateState(value));
  assert.throws(() => parseState('{"version":1,"completed":[],"__proto__":{}}'));
});

test('malformed and oversized files fail without modifying existing progress', () => {
  const existing = toggleSession(emptyState(), 'w10d5', true);
  for (const text of ['not json', '{', 'x'.repeat(20001), null]) assert.throws(() => parseState(text));
  assert.deepEqual(existing.completed, ['w10d5']);
  assert.throws(() => toggleSession(existing, 'unknown', true));
  assert.throws(() => toggleSession(existing, 'w1d1', 1));
});

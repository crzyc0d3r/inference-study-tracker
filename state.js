import { sessionIds } from './curriculum.js';

const allowed = new Set(sessionIds);
export const STORAGE_KEY = 'inference-study-tracker:v1';

export function validateState(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Progress must be a JSON object.');
  const keys = Object.keys(value).sort();
  if (keys.length !== 2 || keys[0] !== 'completed' || keys[1] !== 'version')
    throw new Error('Progress must contain only version and completed.');
  if (value.version !== 1) throw new Error('Unsupported progress version. Expected 1.');
  if (!Array.isArray(value.completed) || value.completed.length > sessionIds.length)
    throw new Error('Completed must be a list of up to 50 session IDs.');
  const selected = new Set();
  for (const id of value.completed) {
    if (typeof id !== 'string' || !allowed.has(id)) throw new Error('Progress contains an unknown session ID.');
    if (selected.has(id)) throw new Error('Progress contains a duplicate session ID.');
    selected.add(id);
  }
  return { version: 1, completed: sessionIds.filter(id => selected.has(id)) };
}

export function parseState(text) {
  if (typeof text !== 'string' || text.length > 20000) throw new Error('Progress file must be text smaller than 20 KB.');
  let data;
  try { data = JSON.parse(text); }
  catch { throw new Error('Progress file is not valid JSON.'); }
  return validateState(data);
}

export function toggleSession(state, id, checked) {
  const clean = validateState(state);
  if (!allowed.has(id) || typeof checked !== 'boolean') throw new Error('Invalid session change.');
  const completed = new Set(clean.completed);
  if (checked) completed.add(id); else completed.delete(id);
  return validateState({ version: 1, completed: [...completed] });
}

export function summarize(state) {
  const clean = validateState(state);
  return { complete: clean.completed.length, total: sessionIds.length,
    percent: Math.round(100 * clean.completed.length / sessionIds.length) };
}

export function serializeState(state) { return JSON.stringify(validateState(state), null, 2) + '\n'; }
export function emptyState() { return { version: 1, completed: [] }; }

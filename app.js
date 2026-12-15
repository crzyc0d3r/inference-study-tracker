import { weeks } from './curriculum.js';
import { STORAGE_KEY, emptyState, parseState, toggleSession, summarize, serializeState } from './state.js';

let state = emptyState();
let persistenceAvailable = true;
const notice = document.querySelector('#notice');
const storage = document.querySelector('#storage');

function message(text, error = false) {
  notice.textContent = text;
  notice.classList.toggle('error', error);
}

try {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored !== null) state = parseState(stored);
} catch {
  persistenceAvailable = false;
  message('Saved progress could not be read. Your current session starts empty; import an exported copy if available.', true);
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, serializeState(state));
    persistenceAvailable = true;
  } catch { persistenceAvailable = false; }
  paint();
}

function paint() {
  const selected = new Set(state.completed);
  const counts = summarize(state);
  document.querySelector('#total').textContent = `${counts.complete} / ${counts.total}`;
  document.querySelector('#percentage').textContent = `${counts.percent}%`;
  document.querySelector('#progress').value = counts.complete;
  document.querySelectorAll('input[data-session]').forEach(input => {
    input.checked = selected.has(input.dataset.session);
    input.closest('.session').classList.toggle('done', input.checked);
  });
  for (const week of weeks) {
    const count = week.sessions.filter(session => selected.has(session.id)).length;
    document.querySelector(`#count-${week.id}`).textContent = `${count} / 5 complete`;
  }
  storage.textContent = persistenceAvailable
    ? 'Progress stays in this browser. Export a copy to move it elsewhere.'
    : 'Browser storage is unavailable or unreadable. Export progress before closing this page.';
}

function node(tag, className, text) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (text !== undefined) result.textContent = text;
  return result;
}

for (const week of weeks) {
  const link = node('a', '', `Week ${week.number}`);
  link.href = `#${week.id}`;
  document.querySelector('#navigation').append(link);
  const article = node('section', 'week'); article.id = week.id;
  const heading = node('div', 'week-heading');
  heading.append(node('span', 'week-number', String(week.number).padStart(2, '0')));
  const titles = node('div'); titles.append(node('h2', '', week.title), node('p', '', week.goal));
  heading.append(titles);
  const count = node('span', 'week-count'); count.id = `count-${week.id}`; heading.append(count);
  article.append(heading);
  for (const session of week.sessions) {
    const label = node('label', 'session');
    const input = node('input'); input.type = 'checkbox'; input.dataset.session = session.id;
    const body = node('span'); const title = node('span', 'session-title', session.title);
    body.append(title, node('span', 'kind', session.kind), node('span', 'session-detail', session.detail));
    label.append(input, body); article.append(label);
    input.addEventListener('change', () => {
      state = toggleSession(state, session.id, input.checked); save(); message('Progress recorded.');
    });
  }
  document.querySelector('#weeks').append(article);
}

document.querySelector('#export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([serializeState(state)], { type: 'application/json' }));
  const link = node('a'); link.href = url; link.download = 'inference-study-progress.json';
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  message('Progress exported. Keep the JSON file as your backup.');
});

document.querySelector('#import').addEventListener('change', async event => {
  const input = event.target; const file = input.files?.[0];
  if (!file) return;
  try {
    if (file.size > 20000) throw new Error('Progress file must be smaller than 20 KB.');
    const imported = parseState(await file.text());
    state = imported; save(); message('Progress imported. It replaces the previous selection.');
  } catch (error) { message(error.message, true); }
  finally { input.value = ''; }
});

document.querySelector('#reset').addEventListener('click', () => {
  if (!confirm('Clear all 50 sessions? Export progress first if you want a backup.')) return;
  state = emptyState(); save(); message('Progress reset.');
});

paint();

# Inference Study Tracker

A browser-based checklist for a ten-week, fifty-session study path through LLM
inference. Mark sessions as you complete them, see weekly and overall progress,
and export your selection to carry it between browsers. It helps turn a broad
learning goal into concrete sessions while keeping progress on your device.

The study prompts are independently paraphrased from the open
[inference roadmap](https://github.com/patchy631/time-to-first-token), inspected
at revision `9e95ada8ad710372253880e6310ab1b9366ca624`. Follow that resource for
the full reading list, detailed exercises, and hardware guidance. This is a
small independent tracker, not a copy of its webpage. Completing a checkbox
does not run a model, benchmark, deploy infrastructure, or verify study work.

## Run

Python 3 and a modern browser are sufficient; no packages or API keys are needed.
From this directory:

```powershell
python -m http.server 8913 --bind 127.0.0.1
```

Open <http://127.0.0.1:8913/>. Serve over HTTP because browsers restrict module
imports from `file:` URLs. Keep the same host and port to use the same stored
progress. Storage belongs to the browser origin and profile, so another browser
or port starts with a separate selection.

Click a session to toggle it. Export downloads a JSON backup. Import validates
the whole file before replacing your selection; invalid files leave progress
unchanged. Reset asks for confirmation. If browser storage is blocked, the
tracker still works for that visit and displays an export reminder. Clearing
browser data removes the stored copy; keep exports for durable backups.

The JSON format is strictly `{ "version": 1, "completed": ["w1d1"] }`.
Only known session IDs are accepted, with no duplicates or extra keys. Imports
are limited to 20 KB. A valid imported selection replaces existing progress.

## Code map

| File | Responsibility |
| --- | --- |
| `index.html` | Accessible page shell, progress controls, import input, and module entry point. |
| `styles.css` | Responsive typography, session cards, focus states, and progress styling. |
| `curriculum.js` | Fifty independently worded study prompts with stable week/session IDs. |
| `state.js` | Pure progress validation, toggling, canonical serialization, and summary calculations. |
| `app.js` | Builds the checklist, updates counts, manages browser storage, and handles import/export/reset. |
| `tests/state.test.mjs` | Checks curriculum integrity, round trips, immutable updates, and hostile/malformed import rejection. |
| `package.json` | Declares JavaScript module syntax for Node tests; installs no dependencies. |
| `requirements.txt` | Declares the dependency-free static app and Python server requirement. |
| `.gitignore` | Excludes caches, environment files, and exported progress. |

```mermaid
flowchart LR
    C[Curriculum and stable session IDs] --> U[Browser checklist]
    U --> V[Validated progress state]
    V --> P[Weekly and total progress]
    V <--> L[Browser localStorage]
    V --> E[Download JSON backup]
    I[Selected JSON file] --> X[Strict validation]
    X -->|Valid only| V
```

## Verify

Node.js 18+ is needed only for tests and syntax checks:

```powershell
node --test tests/state.test.mjs
node --check app.js
node --check state.js
node --check curriculum.js
```

Tests exercise state and import rules. Browser checks are still needed for
checkbox rendering, storage persistence, file downloads, file selection, and the
reset confirmation dialog. Nothing contacts an external service during normal
tracker use; the optional upstream link opens only when clicked.

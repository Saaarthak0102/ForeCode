# Contributing to ForeCode

Thank you for your interest in contributing to **ForeCode**! We welcome contributions from the community, including **WoC 2027** participants.

## Prerequisites

- **Git**
- **Python 3.10+** (for `/backend`)
- **Node.js 18+** & **npm** (for building `/extension`)
- **Google Chrome** (or any Chromium-based browser)

## Getting Started

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/<your-username>/ForeCode.git
   cd ForeCode
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/Saaarthak0102/ForeCode.git
   ```

## Local Development

### 1. Backend (`/backend`)
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```
The API will be available at `http://localhost:8000` (interactive docs at `http://localhost:8000/docs`).

### 2. Chrome Extension (`/extension`)
1. Install dependencies and build the extension:
   ```bash
   cd extension
   npm install
   npm run build
   ```
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select `ForeCode/extension/dist`.
5. After making changes to `extension/src/`, re-run `npm run build` and click the **Reload** icon on the extension card.

### 3. Landing Page (`/web`)
Serve `/web` locally with any static file server:
```bash
cd web
python -m http.server 3000
```
Open `http://localhost:3000` in your browser.

## Branching & Commit Guidelines

- **Branch naming**:
  - `feat/<short-description>` for new features
  - `fix/<short-description>` for bug fixes
  - `docs/<short-description>` for documentation updates
- **Conventional Commits**:
  - `feat: add rating delta badge to profile page`
  - `fix: handle 202 pending state in popup`
  - `docs: update local setup instructions`

## Pull Request Rules

1. **Comment to get assigned** on an open issue before starting work. **No work without assignment.**
2. **7-day inactivity = unassign**: If there is no activity or PR within 7 days of assignment, the issue may be unassigned so others can pick it up.
3. **One issue per PR**: Keep PRs focused and scoped to a single issue.
4. **Link the issue** in your PR description (e.g., `Closes #12`).
5. **Screenshots required for UI changes**: Include before/after screenshots or screen recordings for any `/extension` popup/content UI or `/web` changes.
6. Ensure your code follows the existing style (clean, modular ES modules in `/extension`, typed FastAPI/Pydantic in `/backend`, semantic HTML/CSS/JS in `/web`).

## Labels

ForeCode uses automated and manual labels to organize issues and pull requests:

| Label | Meaning | Applied |
| :--- | :--- | :--- |
| `woc-2027` | Part of Winter of Code 2027 | Auto (issue forms & safety net) |
| `good first issue` | Beginner-friendly starter task | Manual (maintainers only) |
| `bug` | Something isn't working | Auto (Bug Report form) |
| `enhancement` | Improvement to an existing feature | Auto (Enhancement form) |
| `feature` | New capability or feature | Auto (Feature Request form) |
| `documentation` | Documentation updates or fixes | Auto (Docs form / PRs touching `*.md` or `docs/**`) |
| `extension` | Chrome extension (`/extension`) | Auto (Area field / PR paths) |
| `backend` | FastAPI backend (`/backend`) | Auto (Area field / PR paths) |
| `web` | Landing page (`/web`) | Auto (Area field / PR paths) |
| `needs-triage` | Awaiting maintainer review/assignment | Auto (added on open, removed on assign) |
| `ci` | GitHub Actions, templates, or workflows | Auto (PRs touching `.github/**`) |

- `good first issue` is applied **manually by maintainers**.
- **Pull requests** are labeled automatically based on changed file paths (`.github/labeler.yml`).

## Release Note

Merged changes are batched and published to the **Chrome Web Store** every **1–2 weeks** after maintainer testing. **Contributors must never upload builds** to the Chrome Web Store or attach `.zip`/`.crx` release packages to PRs.

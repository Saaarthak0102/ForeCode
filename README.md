# ForeCode — LeetCode Contest Rating Predictor

[![WoC 2027](https://img.shields.io/badge/WoC-2027-orange.svg)](https://github.com/Saaarthak0102/ForeCode)
[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install-blue?logo=googlechrome)](https://chromewebstore.google.com/detail/forecode-lc-contest-ratin/ghpdhmokgffhhcigdmhlpjboecfhfdfp)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

**ForeCode** is a Chrome extension + FastAPI backend that predicts your LeetCode contest rating before official results are published, and injects predicted/recent contest history directly into LeetCode's UI.

> **Selected for Winter of Code (ECWoC) 2027!** Check out the [Contributing Guide](./CONTRIBUTING.md) and open `woc-2027` issues to get started.

---

## Features

- **Pre-official Rating Predictions**: View predicted rating changes and new ratings right after a contest ends.
- **Profile & Contest Integration**: Injects prediction cards and recent contest history into LeetCode profile (`/u/*`) and contest (`/contest/*`) pages.
- **Stateless Backend**: Lightweight FastAPI service with 2 stateless endpoints (`/api/v1/user/{username}/history` and `/api/v1/user/{username}/predict`).
- **Local-First State**: Extension state and cached predictions are stored locally in `chrome.storage.local`.

---

## Architecture

```text
+-------------------+       HTTPS / JSON       +-------------------+       HTTPS / JSON       +-------------------+
|  Chrome Extension | <----------------------> |  FastAPI Backend  | <----------------------> |  EntrantHub API   |
|   (/extension)    |   /api/v1/user/*/predict |    (/backend)     |                          |  & LeetCode API   |
| chrome.storage    |   /api/v1/user/*/history |   (Stateless)     |                          +-------------------+
+-------------------+                          +-------------------+
```

---

## Folder Structure

```text
ForeCode/
├── extension/          # Chrome Extension (Manifest V3, esbuild)
│   ├── icons/
│   ├── src/
│   │   ├── popup/      # Extension popup UI
│   │   └── scripts/    # Background service worker & content scripts
│   ├── build.cjs
│   ├── manifest.json
│   └── package.json
├── backend/            # FastAPI backend (2 stateless endpoints)
│   ├── api/            # Route handlers
│   ├── clients/        # EntrantHub & LeetCode API clients
│   ├── schemas/        # Pydantic models
│   ├── services/       # Business logic
│   ├── utils/          # HTTP utilities
│   ├── .env.example
│   ├── main.py
│   └── requirements.txt
├── web/                # Landing page
│   ├── assets/
│   ├── css/
│   ├── js/
│   ├── google8e1494c03032f40f.html
│   └── index.html
├── .github/            # Issue forms, PR template & labeler workflows
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── SECURITY.md
└── README.md
```

---

## Quick Start

### 1. Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate   # Windows (or: source .venv/bin/activate on macOS/Linux)
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

### 2. Chrome Extension
```bash
cd extension
npm install
npm run build
```
Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select `ForeCode/extension/dist`.

### 3. Landing Page
```bash
cd web
python -m http.server 3000
```

---

## Contributing

We love contributions! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a PR.
- Comment on an issue to get assigned before starting work.
- Issues use YAML forms and are automatically labeled by area and `woc-2027`; PRs are auto-labeled by changed paths.
- Follow branch naming (`feat/`, `fix/`, `docs/`) and conventional commits.
- Merged changes are batched and published to the Chrome Web Store every 1–2 weeks by maintainers.

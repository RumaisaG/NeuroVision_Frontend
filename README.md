# NeuroVision — Frontend

Vue.js 3 single-page application for the NeuroVision Alzheimer's MRI Analysis Platform. Provides an interface for MRI scan upload, AI-powered classification results, Grad-CAM visualisation, clinical PDF reports, an AI chatbot, scan history, analytics dashboards, and user profile management.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Pages and Features](#pages-and-features)
- [State Management](#state-management)
- [API Integration](#api-integration)
- [Environment Variables](#environment-variables)
- [Getting Started](#getting-started)
- [Testing](#testing)
- [Deployment](#deployment)

---

## Overview

NeuroVision's frontend is a Vite-powered Vue 3 SPA with no client-side routing library — navigation is handled through `v-show` / `v-if` directives and Pinia state, keeping the bundle lean and avoiding the 404 issues that Vue Router's history mode causes on static hosts like GitHub Pages.

Authentication uses a **dual-token JWT strategy**: the access token lives only in Pinia memory, and the refresh token is stored in an `httpOnly` cookie managed entirely by the backend. An Axios interceptor silently refreshes expired tokens without the user noticing.

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Vue.js 3 (Composition API) |
| Build tool | Vite 5 |
| State management | Pinia |
| HTTP client | Axios (with request/response interceptors) |
| Charts | Chart.js 4 |
| CSS | Custom CSS (CSS variables, no component library) |
| E2E testing | Cypress 13 |
| Deployment | GitHub Pages (via GitHub Actions) |

---

## Project Structure

```
frontend/
├── cypress/
│   ├── e2e/
│   │   ├── 01_authentication.cy.js    # Register, login, logout flows
│   │   ├── 02_dashboard_scan.cy.js    # Upload, tab navigation, patient form
│   │   └── 03_profile_navigation.cy.js# Profile update, delete, navigation
│   ├── fixtures/
│   └── support/
│       └── commands.js                # cy.registerAndLogin(), cy.loginViaUI()
├── dist/                              # Built output (generated, not committed)
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── styles/
│   │       ├── dashboard.css          # Dashboard layout, sidebar, scan grid
│   │       ├── main.css               # Global reset, CSS variables, shared components
│   │       ├── profilePage.css        # Profile page layout and components
│   │       ├── scanDetail.css         # Scan detail page layout
│   │       └── toast.css              # Toast notification animations
│   ├── components/
│   │   └── ToastContainer.vue         # Global toast notification system
│   ├── composables/
│   │   └── useToast.js                # Toast composable (success, error, warning, info)
│   ├── router/
│   │   └── index.js                   # Lightweight in-app navigation state
│   ├── services/
│   │   ├── api.js                     # Axios instance + interceptors + auth service
│   │   ├── scan.js                    # scanService (upload, analyse, delete, chat)
│   │   └── user.js                    # userService (profile, stats, password)
│   ├── stores/
│   │   └── index.js                   # Pinia auth store (token, user, login/logout)
│   ├── utils/
│   │   └── downloadReport.js          # Authenticated PDF download helper
│   ├── views/
│   │   ├── Dashboard.vue              # Main workspace (Scanner, History, Analytics, Reports)
│   │   ├── LandingPage.vue            # Marketing page with feature carousel
│   │   ├── ProfilePage.vue            # User settings, preferences, danger zone
│   │   └── ScanDetailPage.vue         # Classification results, Grad-CAM, chatbot
│   ├── App.vue                        # Root component, modal, toast wiring
│   ├── firebase.js                   
│   └── main.js                        # App entry point, Pinia setup
├── .env
├── .gitignore
├── cypress.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Pages and Features

### Landing Page (`LandingPage.vue`)
- Hero section with animated brain visualisation
- Feature carousel (upload → classify → Grad-CAM → report → chat)
- Four Alzheimer's stage cards with clinical descriptions
- Login and registration modals with tab switching
- `v-show` (stays in DOM) for zero-flash navigation back to landing

### Dashboard (`Dashboard.vue`)
Four sidebar tabs, each a `v-show` panel:

**MRI Scanner tab**
- Drag-and-drop file dropzone (JPEG, PNG, DICOM, NIfTI)
- Client-side file type validation before any network request
- Collapsible patient information form with toggle switch
- Analysis options: Grad-CAM heatmap, auto-PDF report
- Real-time result panel: stage badge, confidence bar, probability breakdown, Grad-CAM overlay
- Recent scans table with re-scan capability for failed scans

**Scan History tab**
- Full paginated scan list with patient, date, file, status, and action columns
- Re-scan button for failed analyses

**Analytics tab**
- Stage distribution doughnut chart (Chart.js)
- Weekly activity line chart with week offset selector
- Monthly trend chart with metric and date range selectors
- Four stat cards: total scans, average confidence, this month, reports generated

**Reports tab**
- Table of all scans with generated PDF reports
- Authenticated PDF download (via `?token=` query param)

### Scan Detail Page (`ScanDetailPage.vue`)
- MRI image display with toggle between original and Grad-CAM overlay
- Full lightbox view
- Classification panel: stage, confidence percentage, probability bars
- Grad-CAM heatmap from Supabase Storage
- Clinical PDF report panel with download and regeneration
- AI chatbot with suggested questions, conversation history, and typing indicator
- Scan management: retry analysis, delete with confirmation popup

### Profile Page (`ProfilePage.vue`)
- User avatar with initials, name, role badge
- Scan statistics: total, completed, reports, average confidence
- Personal information form (name, role, institution)
- Password change with server-side validation
- Preferences: dark mode toggle, auto-PDF, Grad-CAM defaults
- Danger zone: account deletion with "DELETE" confirmation guard

---

## State Management

The Pinia auth store (`src/stores/index.js`) manages:

```javascript
// State
accessToken  // string | null — in memory only, never persisted
user         // object | null — display data only, from sessionStorage

// Getters
isLoggedIn   // computed: !!accessToken
currentUser  // computed: user

// Actions
login()            // POST /auth/login → setSession()
register()         // POST /auth/register → setSession()
logout()           // POST /auth/logout → clearSession()
refreshAccessToken()// POST /auth/refresh → update accessToken in memory
loadFromSession()  // on app mount: restore user from sessionStorage
```

**Security design**: The access token is never written to `localStorage` or `sessionStorage`. It lives only in JavaScript memory, meaning it cannot be stolen by XSS. When the browser tab closes, the user must log in again (the refresh token cookie persists for 7 days, making this seamless — the interceptor silently refreshes on next visit).

---

## API Integration

All API calls go through the central Axios instance in `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL:         import.meta.env.VITE_API_URL,
  withCredentials: true   // sends httpOnly refreshToken cookie automatically
})
```

**Request interceptor**: Attaches `Authorization: Bearer <accessToken>` to every request.

**Response interceptor**: On `401 TOKEN_EXPIRED`, automatically calls `POST /api/auth/refresh`, updates the in-memory token, and retries the original request — transparent to the user. If the refresh also fails (token expired), fires the `nv:session-expired` custom event, which `App.vue` catches to show a toast and redirect to the landing page.

---

## Environment Variables

| Variable | Development | Production |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3000/api` | `https://your-backend.onrender.com/api` |
| `VITE_BASE_PATH` | *(empty)* | `/neurovision` (only if deploying to sub-path) |

Create `.env.development` and `.env.production` from the examples provided. These files contain no secrets and are safe to commit.

---

## Getting Started

### Prerequisites

- Node.js 20+
- The backend API running (see [backend README](../backend/README.md))

### Installation

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
# → http://localhost:5173
```

---

## Testing

### End-to-End Testing (Cypress)

30 E2E test cases covering all critical user journeys. Requires both the frontend dev server and backend to be running.

```bash
# Start dev server first (separate terminal)
npm run dev

# Run Cypress interactively (opens the Cypress GUI)
npx cypress open

# Run all E2E tests headlessly
npx cypress run

# Run a specific spec file
npx cypress run --spec "cypress/e2e/01_authentication.cy.js"
```

**Test files and coverage:**

| File | Cases | User journeys covered |
|---|---|---|
| `01_authentication.cy.js` | 9 | Landing load, register, login, logout, modal behaviour, session guard |
| `02_dashboard_scan.cy.js` | 10 | Sidebar navigation, dropzone, file validation, patient form, tab states |
| `03_profile_navigation.cy.js` | 11 | Profile display, update, password error, delete confirmation, routing |

**Cypress environment variables** (`cypress.config.js`):

```javascript
env: {
  TEST_EMAIL:    'e2e.test@neurovision.test',
  TEST_PASSWORD: 'E2ETestPass123',
  API_URL:       'http://localhost:3000/api'
}
```

### Known test considerations

- Tests scope all sidebar interactions to `#page-dashboard .sidebar` because `LandingPage` uses `v-show` (stays in the DOM) — `cy.contains('Reports')` without scoping would match the landing page carousel text
- `upload-error` is inside a panel with `overflow: hidden` so Cypress reports it as clipped — tests check the toast notification instead (which teleports to `<body>`)
- The patient form open/close animation takes ~280ms — tests use `cy.wait(400)` after toggling

---

## Deployment

The frontend deploys automatically to **GitHub Pages** on every push to `main` via the GitHub Actions workflow in `.github/workflows/deploy-frontend.yml`.

### Manual deployment

```bash
# Build the production bundle
npm run build

# Preview locally before deploying
npm run preview
```

### GitHub Pages setup

1. Push the repository to GitHub
2. Go to **Settings → Pages → Source → GitHub Actions**
3. Add repository secrets:
   - `VITE_API_URL` → your Render backend URL
   - `VITE_BASE_PATH` → `/your-repo-name` (if not using custom domain)
4. Push to `main` — the workflow builds and deploys automatically

Your site will be live at: `https://yourusername.github.io/neurovision/`

### Important: cross-origin cookie configuration

Because the frontend (GitHub Pages) and backend (Render) are on different domains, the backend must set cookies with `sameSite: 'none'` and `secure: true`. This is already configured in `authController.js` based on `NODE_ENV === 'production'`.

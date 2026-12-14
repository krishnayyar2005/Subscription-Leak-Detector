# Subscription Leak Detector (ESSARA)

A full-stack personal finance web application designed to help individuals audit recurring subscriptions, uncover hidden "cost leaks," manage monthly budgets, and eliminate redundant spending across overlapping services.

**Live Demo:** https://subscription-leak-detector-iota.vercel.app

**Backend API (Render):** https://render-919w.onrender.com (API routes are under `/api`, for example `/api/subscriptions`; free tier: it sleeps when idle, so the first request can take up to about 90 seconds)

A **cost leak** occurs when a user pays for multiple subscriptions serving the same category (such as Spotify, Apple Music, and YouTube Music under `"Music"`). The backend converts weekly, monthly, and yearly billing cycles into normalized monthly and annual equivalents, flags pricier duplicates within each category, and calculates monthly and yearly savings.

---

## Repository Structure

This repository contains three top-level modules:

```text
Subscription-Leak-Detector/
├── .gitignore
├── README.md
├── CE1/                             # Legacy Vanilla HTML/CSS/JS frontend (archived milestone)
│   ├── _archive/                    # Pre-redesign assets preserved for reference
│   ├── budget/                      # Monthly budget planner (budget.html, js/budget.js)
│   ├── calendar/                    # Renewal calendar (calendar.html, js/calendar.js)
│   ├── css/                         # Shared stylesheet (style.css)
│   ├── dashboard/                   # Overview dashboard (dashboard.html, css/style.css)
│   ├── index/                       # Landing page (index.html)
│   ├── js/                          # Shared API client & UI scripts (api.js, script.js)
│   ├── login/                       # Login / signup page (login.html)
│   ├── overlaps/                    # Overlap analysis view (index.html)
│   ├── reports/                     # Category spend reports (reports.html)
│   ├── subscription/                # Subscription directory & add form (subscription.html, js/script.js)
│   └── vercel.json                  # Legacy static routing config
├── CE2/                             # Express 5 + Mongoose 9 MVC REST API backend
│   ├── config/                      # MongoDB Atlas connection setup (db.js)
│   ├── controllers/                 # authController.js, budgetController.js, subscriptionController.js
│   ├── middleware/                  # auth.js, cors.js, errorHandler.js, validate.js
│   ├── models/                      # User.js, Subscription.js
│   ├── postman/                     # Subscription-Leak-Detector.postman_collection.json
│   ├── routes/                      # authRoutes.js, budgetRoutes.js, subscriptionRoutes.js
│   ├── utils/                       # normalizeCost.js, overlapDetector.js
│   ├── .env.example                 # Environment variable template (PORT, MONGO_URI, JWT_SECRET)
│   ├── .gitignore
│   ├── package.json
│   ├── README.md                    # Detailed backend API & schema reference
│   ├── STYLE_GUIDE.md               # Backend coding standards
│   └── server.js                    # Express entry point
└── FE/                              # React 19 + Vite + React Router 7 + Tailwind 3 SPA frontend
    ├── src/
    │   ├── components/              # UI components by domain (auth, budget, calendar, dashboard, landing, layout, overlaps, reports, subscriptions, ui)
    │   ├── context/                 # AuthContext, BudgetContext, CurrencyContext, ThemeContext
    │   ├── hooks/                   # Custom React hooks
    │   ├── pages/                   # LandingPage, LoginPage, DashboardPage, SubscriptionsPage, OverlapsPage, ReportsPage, BudgetPage, CalendarPage
    │   ├── services/                # Axios client (api.js) & domain service modules
    │   ├── utils/                   # Currency conversion, cost normalization, overlaps, renewals, storage, validators
    │   ├── App.jsx                  # React Router 7 routes & providers
    │   ├── index.css                # Theme tokens (light/dark, --shadow-color) & utility rules
    │   └── main.jsx                 # App bootstrap
    ├── .env.example                 # Optional VITE_API_URL template
    ├── .gitignore
    ├── .oxlintrc.json               # Oxlint configuration
    ├── index.html                   # SPA HTML entry
    ├── package.json
    ├── postcss.config.js
    ├── README.md                    # Frontend quick-start guide
    ├── tailwind.config.js
    ├── vercel.json                  # SPA rewrite rules
    └── vite.config.js
```

---

## Key Features

- **Subscription Directory (`FE/`, `CE2/`):** Add, view, filter, search, and delete recurring subscriptions (`Weekly`, `Monthly`, `Yearly`) with billing dates, payment methods, and card digits.
- **Automated Overlap & Leak Detection:** Backend engine groups subscriptions by category, retains the lowest monthly-cost item as **Keep**, and flags pricier duplicates as **Redundant**.
- **Overview Dashboard:** Displays active subscription count, monthly spend, projected annual leak, monthly budget status with inline popover editor, upcoming renewals, and leak ratio visualization.
- **Spend Reports & Export:** Category spend table and allocation spectrum with `Monthly` (`x1`), `Quarterly` (`x3`), and `Yearly` (`x12`) scaling plus CSV export.
- **Budget Planner & Renewal Calendar:** Monthly spending cap saved on the backend (`GET`/`PUT /api/budget`) and monthly calendar mapping upcoming charges.
- **Multi-Currency & Theme Support:** Subscriptions and budgets are stored in **USD** on the backend; the `FE/` UI converts display and input values client-side across **USD ($)**, **EUR (€)**, **GBP (£)**, and **INR (₹)**, alongside light/dark neo-brutalist themes.

---

## How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (or local MongoDB instance)

### 1. Backend (`CE2/`)
1. Install dependencies and configure environment variables:
   ```bash
   cd CE2
   npm install
   cp .env.example .env
   ```
   Fill in `PORT=8080`, `MONGO_URI`, and `JWT_SECRET` in `CE2/.env`.
2. Start the backend server:
   ```bash
   cd CE2 && npm start
   ```
   The API listens at `http://localhost:8080/` (with `nodemon`).

### 2. React Frontend (`FE/`)
1. Install dependencies:
   ```bash
   cd FE
   npm install
   ```
2. Optional local API target: create `FE/.env` (see `FE/.env.example`) containing:
   ```env
   VITE_API_URL=http://localhost:8080/api
   ```
   *(If unset, `FE/src/services/api.js` falls back to `https://render-919w.onrender.com/api`.)*
3. Start the Vite dev server (or run lint/production build):
   ```bash
   cd FE && npm run dev
   ```
   Additional commands inside `FE/`:
   ```bash
   npm run lint
   npm run build
   ```

### 3. Legacy Vanilla Frontend (`CE1/`)
Open `CE1/index/index.html` (or `CE1/login/login.html`) directly in your browser or serve the `CE1/` folder with any static HTTP server (such as VS Code Live Server or `npx serve CE1`).

---

## Cost Normalization & Overlap Rule

1. **Billing-Cycle Normalization (`CE2/utils/normalizeCost.js`):**
   - **Weekly:** `cost * 4.345`
   - **Monthly:** `cost`
   - **Yearly:** `cost / 12`
   - **Annual Equivalent:** `monthlyCost * 12`
2. **Overlap Detection (`CE2/utils/overlapDetector.js`):**
   - Subscriptions are grouped case-insensitively by `category`.
   - The `"Other"` category and single-subscription categories are skipped.
   - Multi-item groups are sorted ascending by normalized monthly cost: the **cheapest** item is marked **`keep`**, and all pricier items are marked **`redundant`**.
   - `monthlyLeak` is the sum of redundant monthly equivalents; `annualLeak = monthlyLeak * 12`.

### Worked Example (`Music` Category)
- **Spotify:** `$9.99 / Monthly` → `$9.99 / mo`
- **Apple Music:** `$99.00 / Yearly` → `$99 / 12 = $8.25 / mo`
- **YouTube Music:** `$4.00 / Weekly` → `$4 * 4.345 = $17.38 / mo`

Sorted ascending (`$8.25`, `$9.99`, `$17.38`):
- **Keep:** Apple Music (`$8.25 / mo`)
- **Redundant (Leak):** Spotify (`$9.99 / mo`) + YouTube Music (`$17.38 / mo`)
- **Monthly Leak:** `$9.99 + $17.38 = $27.37 / month`
- **Annual Leak:** `$27.37 * 12 = $328.44 / year`

---

## REST API Summary

All API routes are implemented in `CE2/` under `/api` (see [CE2/README.md](CE2/README.md) and [CE2/postman/Subscription-Leak-Detector.postman_collection.json](CE2/postman/Subscription-Leak-Detector.postman_collection.json)):

| Method | Endpoint | Auth Required | Purpose |
|---|---|---|---|
| `GET` | `/` | No | Health check |
| `POST` | `/api/auth/register` | No | Register a user account (bcrypt password hash) |
| `POST` | `/api/auth/login` | No | Authenticate and return 7-day JWT Bearer token |
| `GET` | `/api/auth/me` | Yes | Retrieve current user profile |
| `GET` | `/api/subscriptions` | Yes | List user-scoped subscriptions |
| `POST` | `/api/subscriptions` | Yes | Create a subscription |
| `GET` | `/api/subscriptions/analysis` | Yes | Spend summary, category breakdown, and overlap leaks |
| `GET` | `/api/subscriptions/:id` | Yes | Fetch a subscription by ID |
| `PUT` | `/api/subscriptions/:id` | Yes | Update a subscription by ID |
| `DELETE` | `/api/subscriptions/:id` | Yes | Delete a subscription by ID |
| `GET` | `/api/budget` | Yes | Get monthly budget in USD (`null` if unset) |
| `PUT` | `/api/budget` | Yes | Save monthly budget in USD |

---

## Team & Credits

- **Developers:** Krish Nayyar, Kairav, Ramandeep
- **Course:** Backend Engineering (BEE) / College Capstone Project (2025–2026)

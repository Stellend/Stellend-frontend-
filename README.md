# Stellend Frontend

Lender and borrower dashboard for the **Stellend adaptive credit protocol** on the Stellar blockchain network.

---

## What is Stellend?

Stellend is a decentralized credit protocol built on Stellar. It enables lenders to offer credit lines and borrowers to access adaptive credit based on their on-chain risk profile. The frontend provides a clean, accessible UI that connects to:

- **Stellar wallets** — to identify the user's public key and sign transactions
- **stellend-backend** — a REST API that computes risk scores, manages credit lines, and returns account summaries
- **Soroban smart contracts** *(planned)* — for on-chain credit draws, repayments, and settlement via Stellar SDK

---

## Current State (30% complete)

The project scaffold, routing, wallet connection UI, and state management are in place. Backend integration and real wallet adapters are stubbed and pending implementation.

| Area | Status |
|------|--------|
| Project scaffold (Vite + React + TS) | ✅ Done |
| Routing (React Router) | ✅ Done |
| Wallet state management (Context API) | ✅ Done |
| Wallet connection modal UI | ✅ Done (stub adapters) |
| WalletButton (connect/disconnect) | ✅ Done |
| Dashboard page | 🔧 Placeholder |
| Credit Lines page | 🔧 Placeholder |
| Real wallet adapters (Freighter, Albedo, xBull, Rabet) | 🔧 TODO |
| Backend API integration | 🔧 TODO |
| Onboarding flow (3-step) | 🔧 TODO |
| Auto-reconnect on page load | 🔧 TODO |
| Soroban contract calls | 🔧 TODO |

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Dev server and production bundler |
| React Router v6 | Client-side routing |
| Context API + `useState` | Global wallet state |
| `@albedo-link/intent` | Albedo wallet integration (installed, pending wiring) |
| CSS custom properties | Theming and dark mode |

---

## How It Works

### 1. Application Entry

`index.html` loads `src/main.tsx`, which mounts the React app inside `<div id="root">`. The app is wrapped in `<React.StrictMode>` for development warnings.

### 2. App Shell (`src/App.tsx`)

`App` wraps everything in two providers:

```
<WalletProvider>          ← global wallet state
  <BrowserRouter>         ← client-side routing
    <AppShell />          ← header + page routes
  </BrowserRouter>
</WalletProvider>
```

`AppShell` renders:
- A sticky **header** with the Stellend logo, navigation links, and the wallet button
- A **`<Routes>`** block that maps `/dashboard` → `Dashboard` and `/credit-lines` → `CreditLines`
- The **`WalletConnectionModal`** (hidden by default, opened by the wallet button)

The root path `/` redirects to `/dashboard`.

### 3. Wallet State (`src/context/WalletContext.tsx`)

All wallet state lives in a single React context:

```ts
interface WalletState {
  status: 'disconnected' | 'connecting' | 'connected' | 'error'
  address: string | null      // Stellar public key (G...)
  walletType: WalletType | null
  error: string | null
}
```

The context exposes two actions:

- **`connect(walletType)`** — sets status to `connecting`, calls `connectWallet()`, then transitions to `connected` (with the public key) or `error`. On success, saves the wallet preference to `localStorage`.
- **`disconnect()`** — clears `localStorage` and resets state to `disconnected`.

Any component can access wallet state via the `useWallet()` hook:

```ts
const { status, address, connect, disconnect } = useWallet()
```

### 4. Wallet Utilities (`src/utils/wallet.ts`)

Thin helper functions used by the context:

| Function | Description |
|----------|-------------|
| `connectWallet(walletType)` | Calls the appropriate wallet adapter and returns the Stellar public key. Currently returns a mock address — real adapters are TODO. |
| `saveWalletPreference(wallet)` | Writes the chosen wallet type to `localStorage` under `stellend_wallet_pref`. |
| `loadWalletPreference()` | Reads the saved wallet type from `localStorage`. |
| `clearWalletPreference()` | Removes the saved preference on disconnect. |
| `shortenAddress(address, chars)` | Truncates a Stellar public key for display, e.g. `GABC...XYZ1`. |

### 5. Wallet Connection Modal (`src/components/WalletConnectionModal.tsx`)

A modal overlay that lists the four supported wallets. When the user clicks a wallet:

1. `connect(walletType)` is called on `WalletContext`
2. The button shows a disabled/loading state while `status === 'connecting'`
3. On success, `onConnected()` and `onClose()` are called
4. On error, the error message is shown inside the modal

**Planned improvements:** native `<dialog>` element for built-in focus trap and Escape key handling, wallet availability detection (e.g. check `window.freighter`), and wallet icons.

### 6. Wallet Button (`src/components/WalletButton.tsx`)

Renders differently based on wallet status:

- `disconnected` / `error` → "Connect Wallet" button (opens modal)
- `connecting` → "Connecting…" button (disabled)
- `connected` → shortened address + "Disconnect" button

### 7. Pages

#### Dashboard (`src/pages/Dashboard.tsx`)
Currently a placeholder. Will display:
- Credit limit
- Amount utilized (with progress bar)
- Available credit
- Risk score (Low / Medium / High)
- Number of active credit lines

Data will be fetched from `GET ${VITE_API_URL}/summary` using the connected wallet's public key.

#### Credit Lines (`src/pages/CreditLines.tsx`)
Currently a placeholder. Will display a table of credit lines with columns:
- Lender (shortened Stellar address)
- Credit limit
- Amount utilized
- Interest rate
- Due date
- Status (active / pending / closed)

Data will be fetched from `GET ${VITE_API_URL}/credit-lines`.

### 8. Types (`src/types/index.ts`)

Core TypeScript types shared across the app:

```ts
type WalletType = 'freighter' | 'albedo' | 'xbull' | 'rabet'
type WalletStatus = 'disconnected' | 'connecting' | 'connected' | 'error'

interface WalletState {
  status: WalletStatus
  address: string | null
  walletType: WalletType | null
  error: string | null
}
```

`CreditLine` and `DashboardSummary` types will be added when the backend API contract is finalized.

### 9. Styling (`src/styles/index.css`)

Plain CSS with custom properties. Dark theme by default (`#0d1117` background, matching GitHub's dark palette). Key design tokens:

```css
--color-bg: #0d1117
--color-surface: #161b22
--color-primary: #58a6ff
--color-text: #e6edf3
--color-muted: #8b949e
```

`prefers-reduced-motion` is respected — all transitions are disabled when the user has that preference set.

---

## Project Layout

```
Stellend-frontend-/
├── index.html                  Entry HTML
├── vite.config.ts              Vite config (@/ path alias → src/)
├── tsconfig.json               TypeScript config
├── package.json                Dependencies and scripts
├── .env.example                Environment variable template
│
└── src/
    ├── main.tsx                React root mount
    ├── App.tsx                 App shell, routing, providers
    ├── styles/
    │   └── index.css           Global dark-theme styles
    ├── types/
    │   └── index.ts            Shared TypeScript types
    ├── context/
    │   └── WalletContext.tsx   Global wallet state (connect/disconnect)
    ├── utils/
    │   └── wallet.ts           Wallet adapters, localStorage helpers
    ├── components/
    │   ├── WalletButton.tsx    Header connect/disconnect button
    │   └── WalletConnectionModal.tsx  Wallet picker modal
    └── pages/
        ├── Dashboard.tsx       Credit summary page (placeholder)
        └── CreditLines.tsx     Credit lines table page (placeholder)
```

---

## Setup

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
cd Stellend-frontend-
npm install
npm run dev
```

Open http://localhost:5173.

### Build for production

```bash
npm run build
npm run preview   # serve dist/ locally
```

### Environment

Create a `.env` file (see `.env.example`):

```
VITE_API_URL=http://localhost:3000
```

Use `import.meta.env.VITE_API_URL` anywhere in the app to reference the backend URL.

---

## Wallet Integration

### Supported Wallets

| Wallet | Type | Notes |
|--------|------|-------|
| Freighter | Browser extension | Checks `window.freighter` |
| Albedo | Web popup | No install needed; uses `@albedo-link/intent` |
| xBull | Browser extension | Checks `window.xBullSDK` |
| Rabet | Browser extension | Checks `window.rabet` |

### How wallet connection works (end-to-end)

1. User clicks **Connect Wallet** in the header → `WalletConnectionModal` opens
2. User selects a wallet → `WalletContext.connect(walletType)` is called
3. `connectWallet(walletType)` in `utils/wallet.ts` calls the wallet's browser API and returns the Stellar public key (G...)
4. The public key is stored in `WalletState.address`
5. The wallet type is saved to `localStorage` as `stellend_wallet_pref`
6. The header now shows the shortened address and a Disconnect button
7. On disconnect, `localStorage` is cleared and state resets

> **Note:** Real wallet adapter calls are currently stubbed. The `connectWallet()` function returns a mock address. Actual SDK calls will be wired in the next development phase.

---

## Planned Features (Roadmap)

- **Real wallet adapters** — wire Freighter (`window.freighter.getPublicKey()`), Albedo (`@albedo-link/intent`), xBull, and Rabet
- **Auto-reconnect** — on page load, read `stellend_wallet_pref` from `localStorage` and silently reconnect
- **Onboarding flow** — 3-step first-time user guide (Welcome → Connect Wallet → Dashboard)
- **Dashboard stats** — fetch and display credit limit, utilization, risk score from stellend-backend
- **Credit lines table** — fetch and display active/pending credit lines
- **Credit evaluation request** — form to request a new credit assessment
- **Draw and repay** — actions to draw from a credit line or make a repayment
- **Transaction history** — log of past draws and repayments
- **Soroban integration** — sign and submit transactions via `@stellar/stellar-sdk`
- **Tests** — Vitest + React Testing Library unit and integration tests

---

## Contributing

All UI changes must pass an accessibility review. Include this checklist in your Pull Request:

### ♿ Accessibility Checklist

- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Focus indicators are clearly visible
- [ ] Contrast ratios meet WCAG AA (4.5:1 for text)
- [ ] Semantic HTML and ARIA labels are used
- [ ] `prefers-reduced-motion` is respected

---

## Merging to remote

```bash
git remote add origin <your-stellend-frontend-repo-url>
git push -u origin main
```

---

## Documentation

| File | Description |
|------|-------------|
| `WALLET_SETUP.md` | Quick start guide for wallet connection |
| `WALLET_IMPLEMENTATION.md` | Technical details of the wallet architecture |
| `USER_FLOWS.md` | Step-by-step user flow diagrams |
| `COMPONENT_SPECS.md` | Component props and behavior specifications |
| `PROJECT_SUMMARY.md` | High-level project overview and decisions |

# Component Specifications

## WalletButton

**File:** `src/components/WalletButton.tsx`

| Prop | Type | Description |
|------|------|-------------|
| `onOpenModal` | `() => void` | Called when the user clicks "Connect Wallet" |

**States:**
- `disconnected` — shows "Connect Wallet" button
- `connecting` — shows "Connecting…" (disabled)
- `connected` — shows shortened address + "Disconnect" button

---

## WalletConnectionModal

**File:** `src/components/WalletConnectionModal.tsx`

| Prop | Type | Description |
|------|------|-------------|
| `open` | `boolean` | Controls visibility |
| `onClose` | `() => void` | Called on close (backdrop click, ✕, Escape) |
| `onConnected` | `() => void` (optional) | Called after successful connection |

Uses native `<dialog>` element for accessibility (focus trap, backdrop, Escape key).

---

## OnboardingFlow

**File:** `src/components/OnboardingFlow.tsx`

| Prop | Type | Description |
|------|------|-------------|
| `onComplete` | `() => void` | Called when onboarding finishes or is skipped |

3-step flow. Step 2 opens `WalletConnectionModal`. Completing step 3 or clicking Skip calls `onComplete`.

---

## Dashboard

**File:** `src/pages/Dashboard.tsx`

Displays 5 stat cards: Credit Limit, Utilized (with progress bar), Available, Risk Score, Active Credit Lines. Data sourced from mock — replace with `fetch(import.meta.env.VITE_API_URL + '/summary')`.

---

## CreditLines

**File:** `src/pages/CreditLines.tsx`

Responsive table of credit lines with columns: Lender, Limit, Utilized, Rate, Due Date, Status. Data sourced from mock — replace with `fetch(import.meta.env.VITE_API_URL + '/credit-lines')`.

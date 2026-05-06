# Wallet Implementation — Technical Documentation

## Architecture

```
WalletProvider (src/context/WalletContext.tsx)
  └── useReducer (WalletState)
        ├── connect(walletType) → connectWallet() → dispatch CONNECTED
        └── disconnect()        → clearWalletPreference() → dispatch DISCONNECT
```

## State Shape (`WalletState`)

```ts
interface WalletState {
  status: 'disconnected' | 'connecting' | 'connected' | 'error'
  address: string | null      // Stellar public key (G...)
  walletType: WalletType | null
  error: string | null
}
```

## Wallet Adapters (`src/utils/wallet.ts`)

Each wallet has a thin adapter inside `connectWallet()`:

- **Freighter** — calls `window.freighter.getPublicKey()`
- **Albedo** — dynamic import of `albedo-link`, calls `albedo.publicKey({})`
- **xBull** — instantiates `window.xBullSDK` and calls `.connect()`
- **Rabet** — calls `window.rabet.connect()`

## Auto-reconnect

On mount, `WalletProvider` reads `stellend_wallet_pref` from `localStorage` and calls `connect()` with the saved wallet type. If the wallet is locked or unavailable the error is surfaced via `WalletState.error`.

## Adding a New Wallet

1. Add the wallet id to `WalletType` in `src/types/index.ts`
2. Add an adapter case in `connectWallet()` in `src/utils/wallet.ts`
3. Add an entry to the `WALLETS` array in `WalletConnectionModal.tsx`

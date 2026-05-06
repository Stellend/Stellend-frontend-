# Wallet Setup — Quick Start

## Supported Wallets

| Wallet | Type | Install |
|--------|------|---------|
| Freighter | Browser extension | [freighter.app](https://www.freighter.app) |
| Albedo | Web popup (no install) | [albedo.link](https://albedo.link) |
| xBull | Browser extension | [xbull-wallet.io](https://xbull-wallet.io) |
| Rabet | Browser extension | [rabet.io](https://rabet.io) |

## Connecting

1. Open the app at http://localhost:5173
2. Click **Connect Wallet** in the header (or complete the onboarding flow)
3. Select your wallet from the modal
4. Approve the connection in your wallet extension

## Persistent Connection

Stellend saves your wallet preference in `localStorage`. On your next visit the app will attempt to reconnect automatically.

To disconnect, click **Disconnect** in the header.

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Not installed" badge | Install the browser extension and refresh |
| Connection fails | Unlock your wallet and try again |
| Wrong network | Switch your wallet to Stellar Mainnet or Testnet |

## Security

- Stellend **never** requests or stores your private key or seed phrase.
- All signing happens inside your wallet extension.
- The public key is only used to identify your account.

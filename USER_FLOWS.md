# User Flows

## First-Time User

```
App loads
  └── No onboarding flag in localStorage
        └── OnboardingFlow renders
              Step 1: Welcome → Next
              Step 2: Connect Wallet → opens WalletConnectionModal
                    User selects wallet → wallet connects
                    Modal closes → Step 3
              Step 3: All Set → "Go to Dashboard"
                    Sets stellend_onboarded in localStorage
                    Redirects to /dashboard
```

## Returning User

```
App loads
  └── stellend_onboarded flag found → skip onboarding
  └── stellend_wallet_pref found → auto-reconnect
        Success → header shows shortened address + Disconnect button
        Failure → header shows error dot, Connect Wallet button
```

## Connecting Wallet (manual)

```
Header → Connect Wallet button
  └── WalletConnectionModal opens
        User selects wallet
          Connecting… state shown
          Success → modal closes, address shown in header
          Error   → error alert shown in modal
```

## Disconnecting

```
Header → Disconnect button
  └── clearWalletPreference()
  └── WalletState reset to disconnected
  └── Connect Wallet button shown
```

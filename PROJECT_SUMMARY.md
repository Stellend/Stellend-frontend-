# Project Summary

## Stellend Frontend

A React 18 + TypeScript + Vite single-page application providing a lender/borrower dashboard for the Stellend adaptive credit protocol on Stellar.

## Goals

- Simple, accessible UI for Stellar wallet connection and credit management
- Extensible architecture ready to integrate with Soroban smart contracts
- WCAG AA accessibility compliance

## Key Decisions

| Decision | Rationale |
|----------|-----------|
| Vite over CRA | Faster dev server, native ESM, smaller bundle |
| Context API over Redux | Sufficient for wallet state; no extra dependency |
| Native `<dialog>` | Built-in focus trap and backdrop; no library needed |
| CSS custom properties | Easy theming without a CSS-in-JS runtime |
| Mock data in pages | Decouples UI from backend during development |

## Future Work

- Integrate stellend-backend REST API (replace mock data)
- Soroban contract calls via `@stellar/stellar-sdk`
- Credit evaluation request flow
- Draw and repay credit line actions
- Transaction history page
- Unit and integration tests (Vitest + Testing Library)

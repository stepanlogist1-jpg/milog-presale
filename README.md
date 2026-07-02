# milog-presale

Presale / whitelist landing for **milog** — the modular back office for freight forwarders.
Static Vite + React site with multi-chain wallet connect (Reown AppKit): EVM/BNB Chain
(MetaMask, WalletConnect, Coinbase, Trust, …) and Solana (Phantom, Solflare, Backpack, …).

> ⚠️ This repo is a **marketing/whitelist site only**. It does **not** run a token sale, mint a
> token, or accept funds. Token issuance and any public sale require legal review, an audited
> smart contract, and KYC/AML — and are intentionally **not** part of this codebase.

## Run

```bash
npm install
cp public/config.example.js public/config.js   # then fill reownProjectId
npm run dev
```

## Configure (no rebuild needed)

Runtime config lives in `public/config.js` (git-ignored), loaded by `index.html`:

```js
window.MILOG_CONFIG = {
  reownProjectId: "<from https://cloud.reown.com>", // needed for WalletConnect / all wallets
  apiBase: "",   // "" = same origin; nginx proxies /api → backend for the whitelist endpoint
};
```

Without a `reownProjectId` the site still renders; the wallet button is disabled.

## Build & deploy

```bash
npm run build      # → dist/
# deploy dist/ to a static host (e.g. nginx /var/www/presale) and provide /config.js
```

The whitelist form posts to `POST {apiBase}/api/presale/whitelist` `{ email, wallet, type, geo }`.

## Stack
Vite · React 18 · @reown/appkit (wagmi + solana adapters) · wagmi/viem · @solana/wallet-adapter.

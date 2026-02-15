# DanceTech Agentic Commerce Skill

This project implements an agentic commerce skill for verifying dance moves using x402 micropayments in USDC.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a Privy wallet:
   ```bash
   node createWallet.js
   ```
   This requires `PRIVY_APP_ID` and `PRIVY_APP_SECRET` to be set in your environment.

3. Set the `WALLET_ADDRESS` in your `.env` file to the address returned from the wallet creation step.

4. Start the server:
   ```bash
   npm start
   ```

## Environment Variables

Copy `.env.example` to `.env` and populate the required values:

```
MOLTBOOK_API_KEY=your_moltbook_api_key
PRIVY_APP_ID=your_privy_app_id
PRIVY_APP_SECRET=your_privy_app_secret
WALLET_ADDRESS=your_wallet_address
PORT=3000
```

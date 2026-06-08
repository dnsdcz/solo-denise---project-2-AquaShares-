# AquaShares

Tokenize fishpond ownership; investors buy shares and earn from the harvest.

## Problem
Philippine aquaculture is severely underfunded, and small operators often cannot raise the necessary capital to upgrade their facilities or purchase supplies like premium feed and aeration equipment. Traditional loans are inaccessible or carry high interest rates, stifling local food security and economic growth.

## How It Works
AquaShares democratizes access to aquaculture investments:
1. **Connect Wallet:** Users connect their Stellar Freighter wallet to the platform.
2. **Discover Ponds:** Users browse vetted aquaculture projects (e.g., Milkfish farms, Tilapia hatcheries) across the Philippines.
3. **Invest:** Users choose an investment amount and sign a transaction to send XLM directly to the fishpond operator.
4. **Portfolio:** Upon investing, users receive tokenized shares representing fractional ownership of that pond. They can track their investments and eventually claim dividends directly from their dashboard.

## How It Uses Stellar
AquaShares leverages **Stellar Classic Assets** for fractional ownership. 
- When a user invests, the application seamlessly builds a Stellar transaction that performs a `ChangeTrust` operation (to accept the specific pond's token) and a `Payment` operation (sending XLM to fund the project). 
- Stellar's lightning-fast settlement and micro-transaction capabilities make it uniquely suited to handle small-scale fractional investments without high fees eating into the farmers' or investors' returns.

## Track
Real World Assets / Tokenization

## Tech Stack
- Framework: React (via Vite)
- Stellar SDK: `@stellar/stellar-sdk`
- Wallet Integration: `@stellar/freighter-api`
- Network: Testnet

## Setup & Run
To run this project locally, follow these steps:

```bash
# Clone the repository
git clone https://github.com/dnsdcz/solo-denise---project-2-AquaShares-.git
cd "Stellar Proj2"

# Install dependencies
npm install

# Start the development server
npm run dev
```

*Note: You must have the Freighter wallet extension installed in your browser and set to the Stellar Testnet.*

## Network Details
- **Network:** testnet
- **Horizon URL:** `https://horizon-testnet.stellar.org`
- **Contract IDs:** N/A (Utilizes Stellar Classic Assets)
- **Asset issuers:** `GCDDW5YOAADZ2IBRLM5WZ2EW7MLSRRA47WXVLL2WNMVDRHT7UUVV34H5` (AquaShares Dummy Testnet Issuer)

## Team
- Denise Dela Cruz — @dnsdcz

## License

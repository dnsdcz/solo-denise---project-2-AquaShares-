## Project Name
AquaShares

## One-Line Description
Tokenize fishpond ownership to allow fractional investments and shared harvest returns.

## Track
Track 3 DeFi, Stablecoins & Real-World Assets

## Problem It Solves
Philippine aquaculture is severely underfunded, and small operators often cannot raise the necessary capital to upgrade facilities, buy quality feeds, or maintain aeration equipment. AquaShares solves this by democratizing access, allowing ordinary users to micro-invest in vetted local fishpond projects. This directly drives local food security, supports small farmers, and provides investors with a yield from the harvest.

## How It Uses Stellar
AquaShares leverages **Stellar Classic Assets** to represent fractional ownership of real-world assets (fishponds). The platform integrates with the `@stellar/freighter-api` and Horizon network to construct and sign seamless transactions on the Testnet. 

Specifically, when a user invests, the application builds a transaction containing two operations: a `ChangeTrust` operation (to open a trustline for the specific pond's token asset) and a `Payment` operation (to send XLM directly to the fishpond operator's address). We also utilize transaction `Memos` to permanently record the specific investment target on the public ledger, which powers a real-time, verifiable "Recent Investments" history in the dashboard.

## GitHub Repository
https://github.com/dnsdcz/solo-denise---project-2-AquaShares-

## Network & Deployment
- Network: testnet
- Live app URL: runs locally — see README
- Contract IDs / asset issuers: `GCDDW5YOAADZ2IBRLM5WZ2EW7MLSRRA47WXVLL2WNMVDRHT7UUVV34H5` (AquaShares Testnet Issuer)

## Team
- Denise Dela Cruz — @dnsdcz

## Novelty Note (optional, for bonus points)
AquaShares applies real-world asset (RWA) tokenization specifically to the Philippine aquaculture sector. Unlike generic crypto crowdfunding platforms, it specifically bridges the gap between decentralized finance and localized agricultural challenges, issuing trackable asset shares that correspond directly to physical fishpond harvests to solve a very specific funding bottleneck.

## Anything Else
**Known Limitations & Future Work:** The platform currently uses a mocked dividend distribution system ("Claim Harvest"). As a next step, we plan to implement a Soroban smart contract that automatically distributes XLM yields proportionally to all token holders the moment the physical harvest is sold at market.

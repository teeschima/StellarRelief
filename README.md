# StellarAid

Transparent, on-chain aid distribution for underserved communities.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Elevator Pitch
Traditional aid distribution often suffers from a lack of transparency, high administrative overhead, and "leakage." **StellarAid** leverages the Stellar network to provide a transparent, traceable, and efficient way to distribute micro-grants and social welfare directly to those in need.

## Flow Diagram
```text
Donor → [Stellar USDC] → Admin → [Aid Tokens / Wallet] → Beneficiary
```

## Features (Planned)
- **Transparent Disbursement**: Every transaction is recorded on the Stellar blockchain.
- **Batch Payouts**: Efficiently distribute funds to thousands of beneficiaries at once.
- **Identity-Lite Verification**: Low-friction identity verification for underserved populations.
- **Token-Based Aid System**: Issue custom tokens for specific aid programs (e.g., food, education).
- **Public Audit Dashboard**: Real-time visibility for donors and the public.
- **SDK for Integration**: Easy-to-use tools for NGOs to build their own aid flows.

## Project Structure
- `packages/sdk`: TypeScript SDK for interacting with StellarAid flows.
- `packages/dashboard`: Next.js admin and beneficiary dashboard.
- `packages/contracts`: Soroban smart contracts for on-chain logic.
- `docs`: Detailed documentation and architecture guides.

## Getting Started
### Prerequisites
- Node.js 20+
- pnpm 8+
- Rust & Cargo (for contracts)
- [Stellar CLI](https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup#install-the-stellar-cli)

### Installation
```bash
pnpm install
pnpm build
```

## Environment Variables
| Variable | Description |
|----------|-------------|
| `STELLAR_NETWORK` | testnet or public |
| `HORIZON_URL` | Horizon API endpoint |
| `ADMIN_SECRET_KEY` | Secret key for the admin account |

## Roadmap
- **Phase 1**: Core SDK and basic disbursement contracts.
- **Phase 2**: Admin dashboard and batch payout support.
- **Phase 3**: Identity registry and public audit portal.

## Contributing
Please see [CONTRIBUTING.md](docs/contributing.md) for details.

## Drips Wave
This project is part of the Drips Wave program. Contributors can earn bounty points for completing tasks labeled `wave-bounty`.

## License
MIT

## Acknowledgements
- Stellar Development Foundation
- Soroban Ecosystem

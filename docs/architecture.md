# Architecture Overview

StellarAid is a decentralized aid distribution platform.

## Components
1. **SDK**: Handles blockchain interactions.
2. **Dashboard**: User interface for admins and beneficiaries.
3. **Contracts**: On-chain logic for trustless distribution.

## Data Flow
1. Admin initiates disbursement via Dashboard.
2. SDK signs and submits transaction to Stellar.
3. Soroban contract validates rules and distributes funds.

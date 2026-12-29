# DeFi Staking DApp

A staking application with Solidity contracts and a React interface. Users connect a wallet, stake tokens, view balances and rewards, and claim rewards.

## Components

The contracts in `contracts/` define the staking token, reward token and staking logic. `scripts/deploy.js` deploys the three contracts and funds the reward pool. `test/StakingTest.js` exercises staking and reward claims. The `frontend/` directory contains the React and ethers.js interface.

## Setup

Install Node.js and npm, then run `npm install` in the repository root and in `frontend/`.

The Hardhat configuration reads `SEPOLIA_RPC_URL` and `DEPLOYER_PRIVATE_KEY` from a root `.env` file. Supply your own values locally and keep that file and the private key out of version control.

Run `npx hardhat test` from the root to run the contract tests. To deploy to Sepolia, run `npx hardhat run scripts/deploy.js --network sepolia` from the root.

After deployment, update the three addresses in `frontend/src/utils/contracts.js` to match the deployed contracts. Connect the wallet to the same network. From `frontend/`, run `npm start` to open the interface.

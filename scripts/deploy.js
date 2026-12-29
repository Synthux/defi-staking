const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with:", deployer.address);

  const StakingToken = await ethers.getContractFactory("StakingToken");
  const stakingToken = await StakingToken.deploy(deployer.address);
  await stakingToken.waitForDeployment();
  console.log("StakingToken deployed to:", stakingToken.target);

  const RewardToken = await ethers.getContractFactory("RewardToken");
  const rewardToken = await RewardToken.deploy(deployer.address);
  await rewardToken.waitForDeployment();
  console.log("RewardToken deployed to:", rewardToken.target);

  const StakingContract = await ethers.getContractFactory("StakingContract");
  const stakingContract = await StakingContract.deploy(stakingToken.target, rewardToken.target);
  await stakingContract.waitForDeployment();
  console.log("StakingContract deployed to:", stakingContract.target);

  // После деплоя даём контракту-стейкингу стартовый баланс MNA
  const initialReward = ethers.parseUnits("500000", 18);
  await rewardToken.mint(stakingContract.target, initialReward);
  console.log("Minted reward tokens to staking contract");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
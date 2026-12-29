const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Staking DApp", function () {
  let stakingToken, rewardToken, stakingContract;
  let owner, addr1;

  beforeEach(async () => {
    [owner, addr1] = await ethers.getSigners();

    const ST = await ethers.getContractFactory("StakingToken");
    stakingToken = await ST.deploy(owner.address);
    await stakingToken.waitForDeployment();

    const RT = await ethers.getContractFactory("RewardToken");
    rewardToken = await RT.deploy(owner.address);
    await rewardToken.waitForDeployment();

    const SC = await ethers.getContractFactory("StakingContract");
    stakingContract = await SC.deploy(stakingToken.target, rewardToken.target);
    await stakingContract.waitForDeployment();

    // Пополняем reward pool
    await rewardToken.mint(stakingContract.target, ethers.parseUnits("1000", 18));

    // Даем addr1 токены для стейка
    await stakingToken.transfer(addr1.address, ethers.parseUnits("100", 18));
  });

  it("Should allow staking and update balances/rewards", async function () {
    await stakingToken.connect(addr1).approve(stakingContract.target, ethers.parseUnits("10", 18));
    await stakingContract.connect(addr1).stake(ethers.parseUnits("10", 18));

    const bal = await stakingContract.balances(addr1.address);
    expect(bal).to.equal(ethers.parseUnits("10", 18));

    const reward = await stakingContract.rewards(addr1.address);
    // rewardRate = 100 -> (10*100)/1000 = 1
    expect(reward).to.equal(ethers.parseUnits("1", 18));
  });

  it("Should allow claimRewards and reset rewards to zero", async function () {
    await stakingToken.connect(addr1).approve(stakingContract.target, ethers.parseUnits("20", 18));
    await stakingContract.connect(addr1).stake(ethers.parseUnits("20", 18));

    const preBalance = await rewardToken.balanceOf(addr1.address);
    await stakingContract.connect(addr1).claimRewards();
    const postBalance = await rewardToken.balanceOf(addr1.address);

    expect(postBalance - preBalance).to.equal(ethers.parseUnits("2", 18));
    expect(await stakingContract.rewards(addr1.address)).to.equal(0n);
  });

  it("Should revert claimRewards when no pending rewards", async function () {
    await expect(stakingContract.connect(addr1).claimRewards()).to.be.revertedWith("No available rewards");
  });
});
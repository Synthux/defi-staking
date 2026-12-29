// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract RewardToken is ERC20, Ownable {
    constructor(address initialOwner) ERC20("RewardToken", "MNA") Ownable(initialOwner) {
        _mint(initialOwner, 100000 * 10 ** decimals()); // Выпускаем 100 000 токенов
    }

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}

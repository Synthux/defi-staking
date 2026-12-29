// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract StakingToken is ERC20, Ownable {
    constructor(address initialOwner) ERC20("StakingToken", "KTA") Ownable(initialOwner) {
        _mint(initialOwner, 1000000 * 10 ** decimals()); // Выпускаем 1 000 000 токенов
    }

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}

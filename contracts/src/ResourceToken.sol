// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ResourceToken is ERC20, Ownable {
    mapping(address => bool) public isMinter;

    constructor(string memory name, string memory symbol, address initialOwner) 
        ERC20(name, symbol) 
        Ownable(initialOwner) 
    {
        isMinter[initialOwner] = true;
    }

    function setMinter(address minter, bool status) external onlyOwner {
        isMinter[minter] = status;
    }

    function mint(address to, uint256 amount) external {
        require(isMinter[msg.sender], "Not authorized to mint");
        _mint(to, amount);
    }

    function burn(address from, uint256 amount) external {
        require(isMinter[msg.sender] || msg.sender == from, "Not authorized to burn");
        _burn(from, amount);
    }
}

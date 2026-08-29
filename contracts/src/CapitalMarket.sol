// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./CityRegistry.sol";

contract CapitalMarket is Ownable {
    CityRegistry public registry;

    // CompanyID => share price (in MON wei)
    mapping(uint256 => uint256) public sharePrices;
    
    // CompanyID => Owner => shares owned
    mapping(uint256 => mapping(address => uint256)) public ownership;

    event SharesTraded(uint256 indexed companyId, address indexed buyer, address indexed seller, uint256 amount, uint256 price);

    constructor(address initialOwner, address _registry) Ownable(initialOwner) {
        registry = CityRegistry(_registry);
    }

    // For the MVP virtual stock market, an oracle or the backend indexer sets the share price
    // based on the virtual valuation model.
    function updateSharePrice(uint256 companyId, uint256 newPrice) external onlyOwner {
        sharePrices[companyId] = newPrice;
    }

    // Simulate buying shares directly from the company treasury or open market pool.
    // For MVP, we treat the contract as holding all available shares.
    function buyShares(uint256 companyId, uint256 amount) external payable {
        uint256 pricePerShare = sharePrices[companyId];
        require(pricePerShare > 0, "Price not set");
        
        uint256 totalCost = pricePerShare * amount;
        require(msg.value >= totalCost, "Insufficient MON");

        ownership[companyId][msg.sender] += amount;

        // Refund excess
        if (msg.value > totalCost) {
            payable(msg.sender).transfer(msg.value - totalCost);
        }

        emit SharesTraded(companyId, msg.sender, address(this), amount, pricePerShare);
    }

    function sellShares(uint256 companyId, uint256 amount) external {
        uint256 pricePerShare = sharePrices[companyId];
        require(pricePerShare > 0, "Price not set");
        require(ownership[companyId][msg.sender] >= amount, "Insufficient shares");

        uint256 totalRefund = pricePerShare * amount;
        
        ownership[companyId][msg.sender] -= amount;
        payable(msg.sender).transfer(totalRefund);

        emit SharesTraded(companyId, address(this), msg.sender, amount, pricePerShare);
    }
    
    receive() external payable {}
}

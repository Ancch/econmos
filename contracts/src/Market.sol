// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./ResourceToken.sol";

contract Market is Ownable {
    // Basic AMM pricing: price = basePrice + (k * (totalDemand - totalSupply)) / scale
    // For MVP, we'll keep it simpler: flat pricing based on reserves.

    struct ResourceInfo {
        ResourceToken token;
        uint256 reserveMon; // How much MON is in this pool
        uint256 reserveResource; // How much resource is in this pool
    }

    mapping(string => ResourceInfo) public resources;
    
    event TradeExecuted(address indexed trader, string resource, string tradeType, uint256 amountResource, uint256 amountMon);

    constructor(address initialOwner) Ownable(initialOwner) {}

    function addResource(string memory name, address tokenAddress) external onlyOwner {
        resources[name] = ResourceInfo({
            token: ResourceToken(tokenAddress),
            reserveMon: 1000 ether, // Seed liquidity
            reserveResource: 1000 ether // Seed liquidity
        });
    }

    // Returns how much MON you must pay to get `amountResource`
    function getBuyPrice(string memory resource, uint256 amountResource) public view returns (uint256) {
        ResourceInfo storage res = resources[resource];
        require(res.reserveResource > amountResource, "Not enough resource liquidity");
        // xy = k curve
        // (reserveMon + x) * (reserveResource - amountResource) = reserveMon * reserveResource
        uint256 k = res.reserveMon * res.reserveResource;
        uint256 newReserveResource = res.reserveResource - amountResource;
        uint256 newReserveMon = k / newReserveResource;
        return newReserveMon - res.reserveMon;
    }

    // Returns how much MON you get for selling `amountResource`
    function getSellPrice(string memory resource, uint256 amountResource) public view returns (uint256) {
        ResourceInfo storage res = resources[resource];
        // (reserveMon - y) * (reserveResource + amountResource) = k
        uint256 k = res.reserveMon * res.reserveResource;
        uint256 newReserveResource = res.reserveResource + amountResource;
        uint256 newReserveMon = k / newReserveResource;
        return res.reserveMon - newReserveMon;
    }

    // Note: For a real testnet we'd use msg.value for MON since MON is native token.
    // For this MVP, assuming native MON is used.
    function buyResource(string memory resource, uint256 amountResource) external payable {
        uint256 cost = getBuyPrice(resource, amountResource);
        require(msg.value >= cost, "Insufficient MON");

        ResourceInfo storage res = resources[resource];
        res.reserveMon += cost;
        res.reserveResource -= amountResource;

        res.token.transfer(msg.sender, amountResource);

        // Refund excess MON
        if (msg.value > cost) {
            payable(msg.sender).transfer(msg.value - cost);
        }

        emit TradeExecuted(msg.sender, resource, "BUY", amountResource, cost);
    }

    function sellResource(string memory resource, uint256 amountResource) external {
        uint256 refund = getSellPrice(resource, amountResource);
        ResourceInfo storage res = resources[resource];

        // Must approve Market to spend user's resource tokens first
        res.token.transferFrom(msg.sender, address(this), amountResource);

        res.reserveResource += amountResource;
        res.reserveMon -= refund;

        payable(msg.sender).transfer(refund);

        emit TradeExecuted(msg.sender, resource, "SELL", amountResource, refund);
    }
    
    // Allow the market to receive MON for liquidity
    receive() external payable {}
}

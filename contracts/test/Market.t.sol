// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "../src/Market.sol";
import "../src/ResourceToken.sol";

contract MarketTest is Test {
    Market public market;
    ResourceToken public energyToken;

    address owner = address(1);
    address user = address(2);

    function setUp() public {
        vm.startPrank(owner);
        market = new Market(owner);
        energyToken = new ResourceToken("Energy", "ENG", owner);
        
        // Setup initial liquidity and permissions
        energyToken.setMinter(owner, true);
        energyToken.mint(address(market), 1000 ether); // Seed token liquidity
        
        market.addResource("ENERGY", address(energyToken));
        vm.stopPrank();

        // Give market some MON for seed liquidity (it expects MON reserve to start at 1000 ether)
        vm.deal(address(market), 1000 ether);
    }

    function testBuyResource() public {
        vm.deal(user, 100 ether);
        
        vm.startPrank(user);
        
        uint256 amountToBuy = 10 ether;
        uint256 cost = market.getBuyPrice("ENERGY", amountToBuy);
        
        // Expect roughly: k = 1000 * 1000 = 1000000. 
        // newRes = 990. newMon = 1000000 / 990 = 1010.10. cost = 10.10 MON
        
        market.buyResource{value: cost}("ENERGY", amountToBuy);
        
        assertEq(energyToken.balanceOf(user), amountToBuy);
        vm.stopPrank();
    }
}

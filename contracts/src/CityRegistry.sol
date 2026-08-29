// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract CityRegistry is Ownable {
    struct Agent {
        address wallet;
        address owner;
        uint256 companyId;
        string skillURI;
        bool active;
    }

    struct Company {
        uint256 id;
        string name;
        uint8 companyType;
        address owner;
        address agent;
        uint256 shares;
        bool active;
    }

    uint256 public nextCompanyId = 1;
    mapping(address => Agent) public agents;
    mapping(uint256 => Company) public companies;

    event AgentRegistered(address indexed wallet, address indexed owner, uint256 companyId, string skillURI);
    event CompanyRegistered(uint256 indexed id, string name, address indexed owner, address indexed agent);

    constructor(address initialOwner) Ownable(initialOwner) {}

    function registerCompany(
        string memory name,
        uint8 companyType,
        address agentWallet,
        string memory skillURI
    ) external returns (uint256) {
        uint256 companyId = nextCompanyId++;

        companies[companyId] = Company({
            id: companyId,
            name: name,
            companyType: companyType,
            owner: msg.sender,
            agent: agentWallet,
            shares: 10000,
            active: true
        });

        agents[agentWallet] = Agent({
            wallet: agentWallet,
            owner: msg.sender,
            companyId: companyId,
            skillURI: skillURI,
            active: true
        });

        emit CompanyRegistered(companyId, name, msg.sender, agentWallet);
        emit AgentRegistered(agentWallet, msg.sender, companyId, skillURI);

        return companyId;
    }

    function getCompany(uint256 companyId) external view returns (Company memory) {
        return companies[companyId];
    }
}

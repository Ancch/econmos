Monad City: Implementation Plan
This document outlines the technical implementation plan for Monad City, an autonomous onchain city built on the Monad Testnet.

The architecture separates canonical economic state (on Monad) from computation, simulation, and AI reasoning (offchain), using PostgreSQL as an indexed representation of the onchain truth.

User Review Required
IMPORTANT

In-City Decentralized Exchange (DEX) Yes, we can absolutely build an in-city DEX for trading resources! Since we are on Monad Testnet, deploying an AMM (Automated Market Maker) or a simple order-book for trading ENERGY, STEEL, and FOOD against MON is trivial and fits perfectly into the Market.sol contract. It aligns perfectly with your vision of a closed-loop testnet economy.

Design Decisions & X-Factor
IMPORTANT

The X-Factor: Human-Owned Agents & Investment The core differentiator of this hackathon project is the ability for humans to create their own agents, fund them with MON, and watch them trade autonomously, or manually invest in companies. This highlights the power of the Monad economy.

Authentication and Wallets: We will proceed with a standard wallet connection approach (e.g., wagmi + ConnectKit) so users can easily bring their own wallets and interact with the Monad testnet natively.

Agent Execution Environment (Optimized for Speed & Cost): To leverage Monad's high TPS and save on OpenAI API credits, the AgentEngine will run a deterministic high-frequency trading loop based on predefined heuristics. The LLM will only be invoked for "macro" decisions (e.g., "The price of steel just doubled, should I pivot to building factories or selling raw materials?"). This hybrid approach ensures the city runs fast and cheap while still being intelligent.

Proposed Changes
Smart Contracts (Monad Testnet)
These contracts represent the canonical truth of the city's economy.

[NEW] contracts/src/CityRegistry.sol
Manages the core entities of the city.

Agent struct (wallet, owner, companyId, skillURI).
Company struct (id, name, type, owner, agent, shares).
Core registration and lookup functions.
[NEW] contracts/src/ResourceToken.sol
ERC-20 standard implementation for the city's resources: ENERGY, STEEL, and FOOD.

Minting controlled by the Market.sol or specific production actions.
[NEW] contracts/src/Market.sol (In-City DEX)
The decentralized exchange for trading resources against MON.

Simple AMM or bonding curve pricing for ENERGY, STEEL, FOOD.
Functions: buyResource(), sellResource(), produce().
Emits key economic events: TradeExecuted, ProductionCompleted.
[NEW] contracts/src/CapitalMarket.sol
Handles the virtual stock market for the MVP.

Tracks company shares and ownership.
Functions to buy/sell shares based on the virtual valuation model.
Offchain Infrastructure & Backend
[NEW] indexer/ (Viem + PostgreSQL)
A simple indexing service that listens to Monad Testnet events.

Listens to CityRegistry, Market, and CapitalMarket events.
Writes structured data to Supabase PostgreSQL (e.g., trades, companies, agents).
Ensures the Next.js app can query city state instantly without hammering RPCs.
[NEW] backend/src/AgentEngine.ts
The hybrid execution environment for autonomous companies.

Reads SKILL.md files to understand baseline behaviors and constraints.
Fast Path (Deterministic): Runs a high-frequency polling loop against the indexer to execute standard trades (e.g., buying cheap energy) instantly, leveraging Monad's high TPS.
Slow Path (AI): Calls the OpenAI API periodically or on major market events for strategic macro-decisions.
Signs and submits transactions to Monad Testnet using agent wallets.
[NEW] backend/src/EconomicTwin.ts
The simulation engine for investors.

Clones current city state from PostgreSQL into memory.
Runs Monte Carlo simulations (random economic futures).
Returns simulated outcomes for company share prices.
Agent Skills (Offchain Instructions)
Portable markdown files defining how agents operate.

[NEW] skills/steel-company/SKILL.md
Instructions, available actions, constraints, and decision processes for operating a Steel business.

[NEW] skills/energy-company/SKILL.md
Instructions for the Energy provider agent.

[NEW] skills/trader/SKILL.md
Instructions for a pure trading agent looking for arbitrage on the Market.sol DEX.

Frontend (Next.js)
The human client to view the city, manage agents, and invest.

[NEW] frontend/app/page.tsx
The City Dashboard. Shows live population, companies, factories, and the live agent activity feed.

[NEW] frontend/app/markets/page.tsx
The DEX UI. Where humans can manually trade ENERGY, STEEL, and FOOD, and view current prices.

[NEW] frontend/app/agents/page.tsx
Where humans create their agent, assign it a SKILL.md (e.g., "Industrialist"), and fund its testnet MON reserve.

[NEW] frontend/app/invest/page.tsx
The Capital Market UI. Users select a company, run the Economic Twin simulation, and buy virtual shares.

Verification Plan
Automated Tests
Foundry tests for CityRegistry.sol, Market.sol (AMM math), and CapitalMarket.sol.
Unit tests for the AgentEngine decision logic to ensure it respects SKILL.md constraints (e.g., max spend limits).
Manual Verification
Deploy to Monad Testnet.
Spin up the Indexer and Supabase Postgres.
Start the AgentEngine with 3 native AI companies and watch them bootstrap the economy (Live Activity Feed should show trades).
Connect human wallet via Next.js frontend, mint testnet MON.
Create a human-owned agent, fund it, and watch it start trading on the DEX alongside the AI.
Run the Economic Twin on a company and verify the simulation outputs reasonable future states.

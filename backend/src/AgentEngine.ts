import { createPublicClient, createWalletClient, http, parseAbi } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import * as dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config({ path: "../.env" });

const rpcUrl = process.env.MONAD_RPC_URL || "https://testnet-rpc.monad.xyz";
const MARKET_ADDRESS = process.env.MARKET_ADDRESS as `0x${string}`;
const AGENT_PRIVATE_KEY = process.env.AGENT_PRIVATE_KEY as `0x${string}`;

const account = privateKeyToAccount(AGENT_PRIVATE_KEY || "0x0000000000000000000000000000000000000000000000000000000000000001");

const publicClient = createPublicClient({
  transport: http(rpcUrl),
});

const walletClient = createWalletClient({
  account,
  transport: http(rpcUrl),
});

const marketAbi = parseAbi([
  "function getBuyPrice(string resource, uint256 amountResource) view returns (uint256)",
  "function buyResource(string resource, uint256 amountResource) payable",
  "function sellResource(string resource, uint256 amountResource)"
]);

async function loadSkill(skillName: string) {
  const skillPath = path.join(__dirname, "../../skills", skillName, "SKILL.md");
  if (fs.existsSync(skillPath)) {
    return fs.readFileSync(skillPath, "utf-8");
  }
  return "";
}

export async function runDeterministicAgentLoop() {
  console.log(`Starting Agent Engine for ${account.address}...`);
  
  // Fast Path (Deterministic)
  setInterval(async () => {
    try {
      // 1. Check current market conditions
      // Let's check the price of Energy
      const amountToBuy = 1n * 10n ** 18n; // 1 Energy
      const cost = await publicClient.readContract({
        address: MARKET_ADDRESS,
        abi: marketAbi,
        functionName: "getBuyPrice",
        args: ["ENERGY", amountToBuy],
      });

      console.log(`Current ENERGY price for 1 unit: ${cost.toString()} wei`);

      // Simple heuristic: If energy is cheap (e.g. less than 5 MON), buy it.
      const threshold = 5n * 10n ** 18n;
      if (cost < threshold) {
        console.log(`Energy is cheap! Buying...`);
        const tx = await walletClient.writeContract({
          address: MARKET_ADDRESS,
          abi: marketAbi,
          functionName: "buyResource",
          args: ["ENERGY", amountToBuy],
          value: cost, // Send the exact MON required
        });
        console.log(`Trade executed: ${tx}`);
      }

    } catch (err) {
      console.error("Error in agent loop:", err);
    }
  }, 10000); // Run every 10 seconds
}

if (require.main === module) {
  runDeterministicAgentLoop().catch(console.error);
}

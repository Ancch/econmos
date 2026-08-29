import { createClient } from "@supabase/supabase-js";
import { createPublicClient, http, parseAbiItem } from "viem";
import { monadTestnet } from "viem/chains"; // fallback to custom if needed
import * as dotenv from "dotenv";

dotenv.config({ path: "../.env" });

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

const rpcUrl = process.env.MONAD_RPC_URL || "https://testnet-rpc.monad.xyz";
const client = createPublicClient({
  chain: {
    id: 10143,
    name: "Monad Testnet",
    nativeCurrency: { name: "MON", symbol: "MON", decimals: 18 },
    rpcUrls: { default: { http: [rpcUrl] } },
  },
  transport: http(),
});

// Assuming Market contract is deployed at a known address
const MARKET_ADDRESS = process.env.MARKET_ADDRESS as `0x${string}`;

export async function startIndexer() {
  console.log("Starting Monad City Indexer...");

  // Watch for TradeExecuted events
  client.watchEvent({
    address: MARKET_ADDRESS,
    event: parseAbiItem("event TradeExecuted(address indexed trader, string resource, string tradeType, uint256 amountResource, uint256 amountMon)"),
    onLogs: async (logs) => {
      for (const log of logs) {
        const { trader, resource, tradeType, amountResource, amountMon } = log.args;
        
        console.log(`Indexed Trade: ${trader} ${tradeType} ${amountResource} ${resource} for ${amountMon} MON`);

        // Insert into Supabase
        const { error } = await supabase.from("trades").insert({
          trader,
          resource,
          trade_type: tradeType,
          amount_resource: amountResource ? amountResource.toString() : "0",
          amount_mon: amountMon ? amountMon.toString() : "0",
          tx_hash: log.transactionHash,
          block_number: log.blockNumber ? Number(log.blockNumber) : 0,
        });

        if (error) console.error("Error inserting trade:", error);
      }
    },
  });
}

// if ran directly
if (require.main === module) {
  startIndexer().catch(console.error);
}

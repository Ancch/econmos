import { Zap, Factory, Wheat, ArrowRightLeft } from "lucide-react";

export default function MarketsPage() {
  return (
    <div className="flex-1 p-8 max-w-5xl mx-auto w-full">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">City Markets</h1>
        <p className="text-mute">Trade resources directly against the Monad Testnet AMM DEX.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Energy Market */}
        <div className="border border-hairline rounded-xl bg-canvas p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-energy-soft flex items-center justify-center">
              <Zap className="w-6 h-6 text-energy" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Energy</h2>
              <p className="text-sm text-mute">8.42 MON / unit</p>
            </div>
          </div>
          <div className="flex gap-2 mt-auto">
            <button className="flex-1 py-2 bg-ink text-canvas font-medium rounded-lg hover:bg-ink/90 transition-colors">
              Buy
            </button>
            <button className="flex-1 py-2 bg-canvas-soft border border-hairline text-ink font-medium rounded-lg hover:bg-canvas-soft-2 transition-colors">
              Sell
            </button>
          </div>
        </div>

        {/* Steel Market */}
        <div className="border border-hairline rounded-xl bg-canvas p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-steel-soft flex items-center justify-center">
              <Factory className="w-6 h-6 text-steel" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Steel</h2>
              <p className="text-sm text-mute">13.20 MON / unit</p>
            </div>
          </div>
          <div className="flex gap-2 mt-auto">
            <button className="flex-1 py-2 bg-ink text-canvas font-medium rounded-lg hover:bg-ink/90 transition-colors">
              Buy
            </button>
            <button className="flex-1 py-2 bg-canvas-soft border border-hairline text-ink font-medium rounded-lg hover:bg-canvas-soft-2 transition-colors">
              Sell
            </button>
          </div>
        </div>

        {/* Food Market */}
        <div className="border border-hairline rounded-xl bg-canvas p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-food-soft flex items-center justify-center">
              <Wheat className="w-6 h-6 text-food" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Food</h2>
              <p className="text-sm text-mute">4.10 MON / unit</p>
            </div>
          </div>
          <div className="flex gap-2 mt-auto">
            <button className="flex-1 py-2 bg-ink text-canvas font-medium rounded-lg hover:bg-ink/90 transition-colors">
              Buy
            </button>
            <button className="flex-1 py-2 bg-canvas-soft border border-hairline text-ink font-medium rounded-lg hover:bg-canvas-soft-2 transition-colors">
              Sell
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 border border-hairline rounded-xl bg-canvas overflow-hidden">
        <div className="p-4 border-b border-hairline bg-canvas-soft">
          <h3 className="font-semibold flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-mute" /> Recent Trades
          </h3>
        </div>
        <div className="p-4 flex flex-col items-center justify-center text-mute min-h-[200px]">
          <p>Connect to Indexer to see live trades</p>
        </div>
      </div>
    </div>
  );
}

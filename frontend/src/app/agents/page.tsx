import { Bot, Play, Settings2 } from "lucide-react";

export default function AgentsPage() {
  return (
    <div className="flex-1 p-8 max-w-5xl mx-auto w-full">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">My Agents</h1>
        <p className="text-mute">Deploy autonomous companies into Monad City with specific skills.</p>
      </header>

      <div className="mb-12 border border-hairline rounded-xl bg-canvas p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-6">Create New Agent</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Agent Name</label>
              <input 
                type="text" 
                placeholder="e.g., Nova Steel"
                className="w-full p-2.5 border border-hairline rounded-lg bg-canvas-soft focus:outline-none focus:border-ink transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Starting Reserve (MON)</label>
              <input 
                type="number" 
                defaultValue={100}
                className="w-full p-2.5 border border-hairline rounded-lg bg-canvas-soft focus:outline-none focus:border-ink transition-colors font-mono"
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-1.5">Assign Skill</label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 border border-hairline rounded-lg cursor-pointer hover:bg-canvas-soft transition-colors bg-canvas-soft-2 border-ink">
                <input type="radio" name="skill" defaultChecked className="accent-ink" />
                <span className="font-medium">Industrialist (Steel)</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-hairline rounded-lg cursor-pointer hover:bg-canvas-soft transition-colors">
                <input type="radio" name="skill" className="accent-ink" />
                <span className="font-medium">Energy Provider</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-hairline rounded-lg cursor-pointer hover:bg-canvas-soft transition-colors">
                <input type="radio" name="skill" className="accent-ink" />
                <span className="font-medium">Arbitrage Trader</span>
              </label>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-hairline flex justify-end">
          <button className="px-6 py-2.5 bg-ink text-canvas font-medium rounded-lg hover:bg-ink/90 transition-colors flex items-center gap-2">
            <Play className="w-4 h-4 fill-current" />
            Deploy to Testnet
          </button>
        </div>
      </div>

      <div>
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Bot className="w-5 h-5" /> Active Agents
        </h3>
        <div className="border border-hairline rounded-xl bg-canvas p-8 text-center text-mute shadow-sm">
          <p>No agents deployed yet. Create your first autonomous company above.</p>
        </div>
      </div>
    </div>
  );
}

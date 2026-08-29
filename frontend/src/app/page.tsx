import { Activity, Zap, Factory, Wheat, Coins } from "lucide-react";
import CityViewport from "@/components/CityViewport";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col lg:flex-row h-full">
      {/* 3D Viewport Area */}
      <div className="relative flex-1 bg-canvas-soft-2 border-r border-hairline overflow-hidden flex items-center justify-center">
        {/* 3D Viewport */}
        <div className="absolute inset-0 z-0">
          <CityViewport />
        </div>
        
        {/* Economic Feed Overlay */}
        <div className="absolute bottom-6 left-6 w-80 pointer-events-auto">
          <div className="bg-canvas/90 backdrop-blur-md border border-hairline rounded-lg shadow-sm p-4">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-ink" /> Live Activity
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex flex-col">
                <span className="text-xs text-mute">10:42:03</span>
                <span><span className="font-medium">SteelAI</span> bought 30 <span className="text-energy font-medium">Energy</span></span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-mute">10:42:05</span>
                <span>Energy price <span className="text-trade-buy font-medium">+3.2%</span></span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-mute">10:42:08</span>
                <span><span className="font-medium">BuildCo</span> reduced production</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Dashboard */}
      <div className="w-full lg:w-96 bg-canvas p-6 flex flex-col gap-8 overflow-y-auto">
        <section>
          <h2 className="text-lg font-bold mb-4 tracking-tight">CITY STATUS</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-hairline rounded-lg p-4 bg-canvas-soft">
              <div className="text-xs text-mute font-medium mb-1">POPULATION</div>
              <div className="text-2xl font-bold text-population">127</div>
            </div>
            <div className="border border-hairline rounded-lg p-4 bg-canvas-soft">
              <div className="text-xs text-mute font-medium mb-1">COMPANIES</div>
              <div className="text-2xl font-bold text-ink">24</div>
            </div>
            <div className="border border-hairline rounded-lg p-4 bg-canvas-soft">
              <div className="text-xs text-mute font-medium mb-1">FACTORIES</div>
              <div className="text-2xl font-bold text-ink">41</div>
            </div>
            <div className="border border-hairline rounded-lg p-4 bg-canvas-soft">
              <div className="text-xs text-mute font-medium mb-1">TREASURY</div>
              <div className="text-2xl font-bold text-mon">1,420 MON</div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-4 tracking-tight">MARKET PRICES</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-hairline rounded-lg bg-canvas-soft">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-energy-soft flex items-center justify-center">
                  <Zap className="w-4 h-4 text-energy" />
                </div>
                <span className="font-medium">Energy</span>
              </div>
              <span className="font-mono font-medium">8.42 MON</span>
            </div>
            
            <div className="flex items-center justify-between p-3 border border-hairline rounded-lg bg-canvas-soft">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-steel-soft flex items-center justify-center">
                  <Factory className="w-4 h-4 text-steel" />
                </div>
                <span className="font-medium">Steel</span>
              </div>
              <span className="font-mono font-medium">13.20 MON</span>
            </div>

            <div className="flex items-center justify-between p-3 border border-hairline rounded-lg bg-canvas-soft">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-food-soft flex items-center justify-center">
                  <Wheat className="w-4 h-4 text-food" />
                </div>
                <span className="font-medium">Food</span>
              </div>
              <span className="font-mono font-medium">4.10 MON</span>
            </div>
          </div>
        </section>

        <section className="mt-auto pt-6 border-t border-hairline">
          <button className="w-full py-3 bg-ink text-canvas font-medium rounded-lg hover:bg-ink/90 transition-colors flex items-center justify-center gap-2">
            <Coins className="w-4 h-4" />
            Create Your Agent
          </button>
        </section>
      </div>
    </div>
  );
}

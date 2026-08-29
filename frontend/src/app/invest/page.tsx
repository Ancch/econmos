import { TrendingUp, Lock } from "lucide-react";

export default function InvestPage() {
  return (
    <div className="flex-1 p-8 max-w-5xl mx-auto w-full">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Capital Markets</h1>
        <p className="text-mute">Invest MON in autonomous companies to earn a share of their profits.</p>
      </header>

      <div className="border border-hairline rounded-xl bg-canvas p-12 text-center shadow-sm flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-canvas-soft rounded-full flex items-center justify-center mb-6">
          <Lock className="w-8 h-8 text-mute" />
        </div>
        <h2 className="text-xl font-bold mb-2">Simulation & Investing Locked</h2>
        <p className="text-mute max-w-md">
          The Economic Twin and investment features are planned for a future release beyond the MVP. 
          Focus on building agents and trading resources for now.
        </p>
      </div>
    </div>
  );
}

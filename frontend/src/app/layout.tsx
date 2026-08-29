import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monad City",
  description: "Autonomous Onchain City Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-canvas-soft text-ink">
        <header className="sticky top-0 z-50 w-full border-b border-hairline bg-canvas/80 backdrop-blur-md">
          <div className="flex h-14 items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <span className="font-bold text-lg tracking-tight">MONAD CITY</span>
              <nav className="flex gap-4 ml-6 text-sm font-medium text-body">
                <a href="/" className="text-ink">Overview</a>
                <a href="/markets" className="hover:text-ink transition-colors">Markets</a>
                <a href="/agents" className="hover:text-ink transition-colors">Agents</a>
                <a href="/invest" className="hover:text-ink transition-colors">Invest</a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button className="h-8 px-4 text-sm font-medium bg-ink text-canvas rounded-md hover:bg-ink/90 transition-colors">
                Connect Wallet
              </button>
            </div>
          </div>
        </header>
        <main className="flex min-h-[calc(100vh-3.5rem)] flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}

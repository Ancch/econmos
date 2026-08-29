import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { ConnectWallet } from "@/components/ConnectWallet";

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
        <Providers>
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
                <ConnectWallet />
              </div>
            </div>
          </header>
          <main className="flex min-h-[calc(100vh-3.5rem)] flex-col">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}

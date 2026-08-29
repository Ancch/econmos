"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";

export function ConnectWallet() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono text-mute hidden sm:inline">
          {address.slice(0, 6)}…{address.slice(-4)}
        </span>
        <button
          onClick={() => disconnect()}
          className="h-8 px-4 text-sm font-medium bg-canvas-soft border border-hairline text-ink rounded-md hover:bg-canvas-soft-2 transition-colors"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => {
        const connector = connectors[0];
        if (connector) connect({ connector });
      }}
      className="h-8 px-4 text-sm font-medium bg-ink text-canvas rounded-md hover:bg-ink/90 transition-colors"
    >
      Connect Wallet
    </button>
  );
}

import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-surface border-b border-border px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <div>
            <h1 className="font-semibold text-lg">LoopVault</h1>
            <p className="text-text-muted text-xs">Automate Your Stablecoin Earnings</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-surface-hover rounded-lg transition-colors relative">
            <Bell className="w-5 h-5 text-text-muted" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-danger rounded-full"></span>
          </button>
          <div className="scale-75">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}
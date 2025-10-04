import React from 'react';
import { HealthFactorBadge } from './HealthFactorBadge';
import { APYDisplay } from './APYDisplay';
import { Settings, ExternalLink } from 'lucide-react';

interface Loop {
  id: string;
  collateralToken: string;
  supplyProtocol: string;
  leverageRatio: number;
  currentAPY: number;
  healthFactor: number;
  currentTVL: number;
  status: 'active' | 'deleveraging' | 'closed';
  deployedAt: Date;
}

interface LoopCardProps {
  loop: Loop;
  variant: 'default' | 'leaderboard' | 'compact';
  onFork?: () => void;
}

export function LoopCard({ loop, variant, onFork }: LoopCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDaysAgo = (date: Date) => {
    const days = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
    return `${days}d ago`;
  };

  if (variant === 'leaderboard') {
    return (
      <div className="card-compact hover:bg-surface-hover cursor-pointer group">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                {loop.collateralToken[0]}
              </span>
            </div>
            <div>
              <p className="font-medium">degen_0x{loop.id.substring(0, 4)}</p>
              <p className="text-text-muted text-sm">{formatDaysAgo(loop.deployedAt)}</p>
            </div>
          </div>
          <div className="text-right">
            <APYDisplay apy={loop.currentAPY} variant="live" />
            <p className="text-text-muted text-sm">{loop.leverageRatio}x leverage</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-text-muted text-sm">{formatCurrency(loop.currentTVL)} TVL</span>
            <span className="text-text-muted">•</span>
            <span className="text-text-muted text-sm">{loop.supplyProtocol}</span>
          </div>
          
          {onFork && (
            <button
              onClick={onFork}
              className="btn-primary text-sm py-2 px-4 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              Fork
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">{loop.collateralToken[0]}</span>
          </div>
          <div>
            <h4 className="font-semibold">{loop.collateralToken} Loop</h4>
            <p className="text-text-muted text-sm">{loop.supplyProtocol} • {loop.leverageRatio}x</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <HealthFactorBadge healthFactor={loop.healthFactor} />
          <button className="p-2 hover:bg-surface-hover rounded-lg transition-colors">
            <Settings className="w-4 h-4 text-text-muted" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <p className="text-text-muted text-sm mb-1">Current APY</p>
          <APYDisplay apy={loop.currentAPY} variant="live" />
        </div>
        <div>
          <p className="text-text-muted text-sm mb-1">TVL</p>
          <p className="font-semibold">{formatCurrency(loop.currentTVL)}</p>
        </div>
        <div>
          <p className="text-text-muted text-sm mb-1">Duration</p>
          <p className="font-semibold">{formatDaysAgo(loop.deployedAt)}</p>
        </div>
      </div>

      <div className="flex space-x-2">
        <button className="btn-secondary flex-1 text-sm">
          Adjust
        </button>
        <button className="btn-danger flex-1 text-sm">
          Close Position
        </button>
        <button className="p-3 hover:bg-surface-hover rounded-lg transition-colors">
          <ExternalLink className="w-4 h-4 text-text-muted" />
        </button>
      </div>
    </div>
  );
}
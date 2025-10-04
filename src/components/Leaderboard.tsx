import React, { useState } from 'react';
import { LoopCard } from './LoopCard';
import { Filter, Verified } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface LeaderboardProps {
  onNavigate: (page: 'dashboard' | 'leaderboard' | 'deploy') => void;
}

const mockStrategies = [
  {
    id: '4f2a',
    collateralToken: 'USDC',
    supplyProtocol: 'Aave',
    leverageRatio: 7.5,
    currentAPY: 18.2,
    healthFactor: 1.35,
    currentTVL: 127000,
    status: 'active' as const,
    deployedAt: new Date('2023-12-04'),
    avgAPY7d: 17.8,
    avgAPY30d: 16.5,
    forkCount: 156,
    riskTier: 'degen' as const,
  },
  {
    id: '8b91',
    collateralToken: 'USDT',
    supplyProtocol: 'Compound',
    leverageRatio: 4.2,
    currentAPY: 15.6,
    healthFactor: 1.68,
    currentTVL: 89000,
    status: 'active' as const,
    deployedAt: new Date('2023-11-28'),
    avgAPY7d: 15.2,
    avgAPY30d: 14.8,
    forkCount: 89,
    riskTier: 'moderate' as const,
  },
  {
    id: 'c3d7',
    collateralToken: 'USDC',
    supplyProtocol: 'Aave',
    leverageRatio: 2.8,
    currentAPY: 12.4,
    healthFactor: 2.15,
    currentTVL: 45000,
    status: 'active' as const,
    deployedAt: new Date('2023-12-10'),
    avgAPY7d: 12.1,
    avgAPY30d: 11.9,
    forkCount: 34,
    riskTier: 'conservative' as const,
  },
];

export function Leaderboard({ onNavigate }: LeaderboardProps) {
  const [filter, setFilter] = useState<'all' | 'conservative' | 'moderate' | 'degen'>('all');
  const [sortBy, setSortBy] = useState<'7d' | '30d'>('7d');
  const { createSession } = usePaymentContext();
  const [isForking, setIsForking] = useState<string | null>(null);

  const filteredStrategies = mockStrategies.filter(strategy => 
    filter === 'all' || strategy.riskTier === filter
  );

  const handleFork = async (strategyId: string) => {
    try {
      setIsForking(strategyId);
      await createSession(); // This will trigger the payment flow
      // After successful payment, show success message
      alert(`Successfully forked strategy degen_0x${strategyId}! Check your positions.`);
    } catch (error) {
      console.error('Fork failed:', error);
      alert('Fork failed. Please try again.');
    } finally {
      setIsForking(null);
    }
  };

  const getRiskTierColor = (tier: string) => {
    switch (tier) {
      case 'conservative': return 'text-success';
      case 'moderate': return 'text-warning';
      case 'degen': return 'text-danger';
      default: return 'text-text-muted';
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Strategy Leaderboard</h2>
        <p className="text-text-muted">Copy proven strategies from top performers</p>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-text-muted" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="bg-surface border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Strategies</option>
            <option value="conservative">Conservative</option>
            <option value="moderate">Moderate</option>
            <option value="degen">Degen</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setSortBy('7d')}
            className={`px-3 py-1 rounded-md text-sm transition-colors ${
              sortBy === '7d' ? 'bg-primary text-white' : 'text-text-muted hover:text-text'
            }`}
          >
            7d
          </button>
          <button
            onClick={() => setSortBy('30d')}
            className={`px-3 py-1 rounded-md text-sm transition-colors ${
              sortBy === '30d' ? 'bg-primary text-white' : 'text-text-muted hover:text-text'
            }`}
          >
            30d
          </button>
        </div>
      </div>

      {/* Strategy List */}
      <div className="space-y-3">
        {filteredStrategies.map((strategy, index) => (
          <div key={strategy.id} className="relative">
            <div className="card-compact hover:bg-surface-hover cursor-pointer group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-text-muted text-sm">#{index + 1}</span>
                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {strategy.collateralToken[0]}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium">degen_0x{strategy.id}</p>
                      <Verified className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-text-muted">
                      <span className={getRiskTierColor(strategy.riskTier)}>
                        {strategy.riskTier}
                      </span>
                      <span>•</span>
                      <span>{strategy.forkCount} forks</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-bold text-success">{strategy.currentAPY}%</p>
                  <p className="text-text-muted text-sm">{strategy.leverageRatio}x leverage</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-text-muted">
                  <span>${strategy.currentTVL.toLocaleString()} TVL</span>
                  <span>{strategy.supplyProtocol}</span>
                  <span>42d duration</span>
                </div>
                
                <button
                  onClick={() => handleFork(strategy.id)}
                  disabled={isForking === strategy.id}
                  className="btn-primary text-sm py-2 px-4 opacity-0 group-hover:opacity-100 transition-all disabled:opacity-50"
                >
                  {isForking === strategy.id ? 'Forking...' : 'Fork'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center text-text-muted text-sm">
        <p>Updates every 5 minutes • Verified on-chain</p>
      </div>
    </div>
  );
}
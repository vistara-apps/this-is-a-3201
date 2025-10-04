import React from 'react';
import { LoopCard } from './LoopCard';

const mockLoops = [
  {
    id: '1',
    collateralToken: 'USDC',
    supplyProtocol: 'Aave',
    leverageRatio: 5.2,
    currentAPY: 14.3,
    healthFactor: 1.45,
    currentTVL: 2500,
    status: 'active' as const,
    deployedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    collateralToken: 'USDT',
    supplyProtocol: 'Compound',
    leverageRatio: 3.8,
    currentAPY: 11.7,
    healthFactor: 1.82,
    currentTVL: 1800,
    status: 'active' as const,
    deployedAt: new Date('2024-01-12'),
  },
];

export function ActiveLoops() {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg">Active Loops</h3>
        <span className="text-text-muted text-sm">{mockLoops.length} positions</span>
      </div>
      
      <div className="space-y-3">
        {mockLoops.map((loop) => (
          <LoopCard key={loop.id} loop={loop} variant="default" />
        ))}
      </div>
    </div>
  );
}
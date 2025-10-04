import React from 'react';
import { TrendingUp } from 'lucide-react';

interface APYDisplayProps {
  apy: number;
  variant: 'live' | 'historical';
}

export function APYDisplay({ apy, variant }: APYDisplayProps) {
  if (variant === 'live') {
    return (
      <div className="flex items-center space-x-1">
        <TrendingUp className="w-4 h-4 text-success" />
        <span className="font-semibold text-success">{apy.toFixed(1)}%</span>
      </div>
    );
  }

  return (
    <div className="text-center">
      <p className="text-2xl font-bold text-success">{apy.toFixed(1)}%</p>
      <p className="text-text-muted text-xs">APY</p>
    </div>
  );
}
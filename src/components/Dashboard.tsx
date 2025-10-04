import React from 'react';
import { PortfolioOverview } from './PortfolioOverview';
import { ActiveLoops } from './ActiveLoops';
import { QuickActions } from './QuickActions';

interface DashboardProps {
  onNavigate: (page: 'dashboard' | 'leaderboard' | 'deploy') => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="p-4 space-y-6">
      <PortfolioOverview />
      <QuickActions onNavigate={onNavigate} />
      <ActiveLoops />
    </div>
  );
}
import React from 'react';
import { Plus, TrendingUp, Target, AlertTriangle } from 'lucide-react';

interface QuickActionsProps {
  onNavigate: (page: 'dashboard' | 'leaderboard' | 'deploy') => void;
}

export function QuickActions({ onNavigate }: QuickActionsProps) {
  const actions = [
    {
      icon: Plus,
      label: 'Deploy Loop',
      color: 'primary',
      onClick: () => onNavigate('deploy'),
    },
    {
      icon: TrendingUp,
      label: 'Top Strategies',
      color: 'accent',
      onClick: () => onNavigate('leaderboard'),
    },
    {
      icon: Target,
      label: 'Auto-Deleverage',
      color: 'warning',
      onClick: () => {},
    },
    {
      icon: AlertTriangle,
      label: 'Alerts',
      color: 'danger',
      onClick: () => {},
    },
  ];

  return (
    <div>
      <h3 className="font-semibold text-lg mb-3">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.onClick}
              className={`card-compact hover:bg-surface-hover flex flex-col items-center py-4 transition-all group`}
            >
              <div className={`w-12 h-12 bg-${action.color}/20 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}>
                <Icon className={`w-6 h-6 text-${action.color}`} />
              </div>
              <span className="text-sm font-medium text-center">{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
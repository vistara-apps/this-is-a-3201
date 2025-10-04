import React from 'react';
import { Shield, AlertTriangle, AlertCircle } from 'lucide-react';

interface HealthFactorBadgeProps {
  healthFactor: number;
}

export function HealthFactorBadge({ healthFactor }: HealthFactorBadgeProps) {
  const getVariant = () => {
    if (healthFactor > 1.5) return 'safe';
    if (healthFactor >= 1.2) return 'warning';
    return 'danger';
  };

  const variant = getVariant();
  
  const getIcon = () => {
    switch (variant) {
      case 'safe':
        return Shield;
      case 'warning':
        return AlertTriangle;
      case 'danger':
        return AlertCircle;
    }
  };

  const getStyles = () => {
    switch (variant) {
      case 'safe':
        return 'bg-success/20 text-success border-success/30';
      case 'warning':
        return 'bg-warning/20 text-warning border-warning/30';
      case 'danger':
        return 'bg-danger/20 text-danger border-danger/30 animate-pulse-slow';
    }
  };

  const Icon = getIcon();

  return (
    <div className={`flex items-center space-x-1 px-2 py-1 rounded-md border text-xs font-medium ${getStyles()}`}>
      <Icon className="w-3 h-3" />
      <span>{healthFactor.toFixed(2)}</span>
    </div>
  );
}
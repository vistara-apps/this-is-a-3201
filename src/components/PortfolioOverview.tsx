import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

export function PortfolioOverview() {
  return (
    <div className="card">
      <div className="mb-4">
        <h2 className="text-2xl font-bold mb-1">$12,567</h2>
        <p className="text-text-muted text-sm">Total Portfolio Value</p>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-success/20 rounded-lg mb-2 mx-auto">
            <TrendingUp className="w-5 h-5 text-success" />
          </div>
          <p className="text-success font-semibold">+14.2%</p>
          <p className="text-text-muted text-xs">7d Return</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/20 rounded-lg mb-2 mx-auto">
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <p className="text-primary font-semibold">$1,234</p>
          <p className="text-text-muted text-xs">Available</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-accent/20 rounded-lg mb-2 mx-auto">
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <p className="text-accent font-semibold">5.2x</p>
          <p className="text-text-muted text-xs">Avg Leverage</p>
        </div>
      </div>
    </div>
  );
}
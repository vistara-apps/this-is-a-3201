import React, { useState } from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface DeployLoopProps {
  onNavigate: (page: 'dashboard' | 'leaderboard' | 'deploy') => void;
}

export function DeployLoop({ onNavigate }: DeployLoopProps) {
  const [leverage, setLeverage] = useState(5);
  const [capital, setCapital] = useState(1000);
  const [protocol, setProtocol] = useState<'aave' | 'compound'>('aave');
  const [token, setToken] = useState<'USDC' | 'USDT'>('USDC');
  const [isDeploying, setIsDeploying] = useState(false);
  const { createSession } = usePaymentContext();

  const calculateAPY = () => {
    const baseAPY = protocol === 'aave' ? 3.2 : 2.8;
    const leverageBonus = leverage * 2.1;
    return Math.min(baseAPY + leverageBonus, 25);
  };

  const calculateTotalPosition = () => {
    return capital * leverage;
  };

  const calculateHealthFactor = () => {
    const baseHealth = 2.5;
    const leveragePenalty = (leverage - 1) * 0.15;
    return Math.max(baseHealth - leveragePenalty, 1.1);
  };

  const handleDeploy = async () => {
    try {
      setIsDeploying(true);
      await createSession(); // This will trigger the payment flow
      
      // Simulate deployment success
      setTimeout(() => {
        alert(`Loop deployed successfully! ${leverage}x leverage @ ${calculateAPY().toFixed(1)}% APY`);
        onNavigate('dashboard');
      }, 1000);
    } catch (error) {
      console.error('Deployment failed:', error);
      alert('Deployment failed. Please try again.');
      setIsDeploying(false);
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={() => onNavigate('dashboard')}
          className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold">Deploy Loop</h2>
          <p className="text-text-muted">Create a leveraged stablecoin position</p>
        </div>
      </div>

      {/* Configuration */}
      <div className="card space-y-6">
        {/* Token Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Collateral Token</label>
          <div className="grid grid-cols-2 gap-2">
            {(['USDC', 'USDT'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setToken(t)}
                className={`p-3 rounded-lg border transition-all ${
                  token === t
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Protocol Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Supply Protocol</label>
          <div className="grid grid-cols-2 gap-2">
            {(['aave', 'compound'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setProtocol(p)}
                className={`p-3 rounded-lg border transition-all ${
                  protocol === p
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover'
                }`}
              >
                {p === 'aave' ? 'Aave V3' : 'Compound V3'}
              </button>
            ))}
          </div>
        </div>

        {/* Capital Input */}
        <div>
          <label className="block text-sm font-medium mb-2">Initial Capital</label>
          <div className="relative">
            <input
              type="number"
              value={capital}
              onChange={(e) => setCapital(Number(e.target.value))}
              className="w-full bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="1000"
              min="100"
              step="100"
            />
            <span className="absolute right-3 top-3 text-text-muted">USDC</span>
          </div>
          <p className="text-text-muted text-sm mt-1">Minimum: $100</p>
        </div>

        {/* Leverage Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium">Leverage</label>
            <span className="text-primary font-bold">{leverage}x</span>
          </div>
          <input
            type="range"
            min="2"
            max="10"
            step="0.1"
            value={leverage}
            onChange={(e) => setLeverage(Number(e.target.value))}
            className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-text-muted mt-1">
            <span>2x (Safe)</span>
            <span>10x (Degen)</span>
          </div>
        </div>
      </div>

      {/* Projected Returns */}
      <div className="card">
        <h3 className="font-semibold mb-4">Projected Returns</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-text-muted text-sm mb-1">Estimated APY</p>
            <p className="text-2xl font-bold text-success">{calculateAPY().toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-text-muted text-sm mb-1">Total Position</p>
            <p className="text-2xl font-bold">${calculateTotalPosition().toLocaleString()}</p>
          </div>
          <div>
            <p className="text-text-muted text-sm mb-1">Health Factor</p>
            <p className={`text-2xl font-bold ${
              calculateHealthFactor() > 1.5 ? 'text-success' : 
              calculateHealthFactor() > 1.2 ? 'text-warning' : 'text-danger'
            }`}>
              {calculateHealthFactor().toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-text-muted text-sm mb-1">Monthly Est.</p>
            <p className="text-2xl font-bold text-primary">
              ${((calculateTotalPosition() * calculateAPY() / 100) / 12).toFixed(0)}
            </p>
          </div>
        </div>
      </div>

      {/* Risk Warning */}
      <div className="bg-warning/10 border border-warning/30 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-warning mt-0.5" />
          <div>
            <p className="text-warning font-medium text-sm mb-1">Risk Warning</p>
            <p className="text-text-muted text-sm">
              Higher leverage increases both potential returns and liquidation risk. 
              Auto-deleverage will trigger at health factor 1.2 to protect your capital.
            </p>
          </div>
        </div>
      </div>

      {/* Deploy Button */}
      <button
        onClick={handleDeploy}
        disabled={isDeploying || capital < 100}
        className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isDeploying ? 'Deploying Loop...' : `Deploy ${leverage}x Loop`}
      </button>

      <p className="text-center text-text-muted text-xs">
        Gas fees sponsored by x402 • 0.1% performance fee applies
      </p>
    </div>
  );
}
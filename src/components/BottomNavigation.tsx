import React from 'react';
import { Home, TrendingUp, Plus } from 'lucide-react';

type Page = 'dashboard' | 'leaderboard' | 'deploy';

interface BottomNavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function BottomNavigation({ currentPage, onNavigate }: BottomNavigationProps) {
  const navItems = [
    { id: 'dashboard' as Page, label: 'Portfolio', icon: Home },
    { id: 'leaderboard' as Page, label: 'Strategies', icon: TrendingUp },
    { id: 'deploy' as Page, label: 'Deploy', icon: Plus },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-surface border-t border-border">
      <div className="flex justify-around py-2">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`flex flex-col items-center py-2 px-4 transition-colors ${
              currentPage === id
                ? 'text-primary'
                : 'text-text-muted hover:text-text'
            }`}
          >
            <Icon className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
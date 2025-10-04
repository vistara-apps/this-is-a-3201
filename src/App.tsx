import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Leaderboard } from './components/Leaderboard';
import { DeployLoop } from './components/DeployLoop';
import { BottomNavigation } from './components/BottomNavigation';

type Page = 'dashboard' | 'leaderboard' | 'deploy';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'leaderboard':
        return <Leaderboard onNavigate={setCurrentPage} />;
      case 'deploy':
        return <DeployLoop onNavigate={setCurrentPage} />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="max-w-md mx-auto bg-bg min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pb-20">
          {renderPage()}
        </main>
        <BottomNavigation currentPage={currentPage} onNavigate={setCurrentPage} />
      </div>
    </div>
  );
}

export default App;
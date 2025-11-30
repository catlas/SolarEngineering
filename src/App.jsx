import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'projects':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Проекти</h2>
            <p className="text-slate-600">Детайлен списък с всички проекти (в разработка)</p>
          </div>
        );
      case 'documents':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Документи</h2>
            <p className="text-slate-600">Хранилище с документи (в разработка)</p>
          </div>
        );
      case 'chat':
        return (
          <div className="h-[calc(100vh-8rem)]">
            <ChatInterface />
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} onNavigate={setCurrentView} />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;

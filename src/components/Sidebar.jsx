import { useState, useEffect } from 'react';
import { LayoutDashboard, FolderKanban, FileText, MessageSquare, Zap, Circle } from 'lucide-react';
import { getServerStatus } from '../services/api';

const Sidebar = ({ currentView, onNavigate }) => {
  const [serverStatus, setServerStatus] = useState({ connected: false, status: 'Изчакване...' });

  useEffect(() => {
    const fetchStatus = async () => {
      const response = await getServerStatus();
      if (response.success) {
        setServerStatus(response.data);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 10000);

    return () => clearInterval(interval);
  }, []);

  const navigationItems = [
    { id: 'dashboard', label: 'Табло', icon: LayoutDashboard },
    { id: 'projects', label: 'Проекти', icon: FolderKanban },
    { id: 'documents', label: 'Документи', icon: FileText },
    { id: 'chat', label: 'Чат с AI', icon: MessageSquare },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <Zap className="w-8 h-8 text-blue-400" />
          <div>
            <h1 className="text-xl font-bold">SolarEng AI</h1>
            <p className="text-xs text-slate-400">Engineering Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-2 text-sm">
          <Circle
            className={`w-3 h-3 fill-current ${
              serverStatus.connected ? 'text-green-500' : 'text-red-500'
            }`}
          />
          <span className="text-slate-300">
            Сървър: <span className="font-medium">{serverStatus.status}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

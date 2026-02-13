
import React from 'react';
import { ViewType } from '../types';
import { Home, Users, Settings, X, Camera } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  onClose: () => void;
  studioName: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, currentView, onNavigate, onClose, studioName }) => {
  return (
    <aside className={`
      fixed top-0 left-0 h-full w-72 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 z-50 transform transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-100">
              <Camera className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-gray-900 dark:text-slate-100 leading-tight truncate w-40">{studioName}</span>
              <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase tracking-widest">Panel de Gestión</span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500 dark:text-slate-300" />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          <button
            onClick={() => onNavigate('dashboard')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              currentView === 'dashboard' 
                ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-200 font-semibold' 
                : 'text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Mis Packs</span>
          </button>
          <button
            onClick={() => onNavigate('clients')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              currentView === 'clients' 
                ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-200 font-semibold' 
                : 'text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Clientes</span>
          </button>
        </nav>

        <div className="pt-6 border-t border-gray-100 dark:border-slate-800">
          <p className="text-[10px] text-gray-400 dark:text-slate-500 font-bold px-4 mb-2 uppercase tracking-widest">Sistema</p>
          <button
            onClick={() => onNavigate('settings')}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              currentView === 'settings' 
                ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-200 font-semibold' 
                : 'text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Ajustes</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

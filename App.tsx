
import React, { useState, useEffect, useCallback } from 'react';
import { ViewType, PhotoPack, Client, PackImage, AppSettings } from './types';
import Dashboard from './views/Dashboard';
import PackDetail from './views/PackDetail';
import ClientsView from './views/Clients';
import SettingsView from './views/Settings';
import Sidebar from './components/Sidebar';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('photo_settings');
    return saved ? JSON.parse(saved) : {
      studioName: 'PhotoPack',
      maxPhotosPerPack: 100,
      theme: 'light'
    };
  });

  const [packs, setPacks] = useState<PhotoPack[]>(() => {
    const saved = localStorage.getItem('photo_packs');
    return saved ? JSON.parse(saved) : [];
  });

  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('photo_clients');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'General Client', phone: '000-000-000', color: '#3b82f6' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('photo_packs', JSON.stringify(packs));
  }, [packs]);

  useEffect(() => {
    localStorage.setItem('photo_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('photo_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const handleAddPack = useCallback(() => {
    const newPack: PhotoPack = {
      id: crypto.randomUUID(),
      name: `Pack ${packs.length + 1}`,
      images: [],
      createdAt: Date.now()
    };
    setPacks(prev => [newPack, ...prev]);
    setSelectedPackId(newPack.id);
    setCurrentView('pack-detail');
  }, [packs.length]);

  const handleOpenPack = (id: string) => {
    setSelectedPackId(id);
    setCurrentView('pack-detail');
  };

  const handleDeletePack = (id: string) => {
    setPacks(prev => prev.filter(p => p.id !== id));
    if (selectedPackId === id) {
      setCurrentView('dashboard');
      setSelectedPackId(null);
    }
  };

  const handleAddImageToPack = (packId: string, image: PackImage) => {
    setPacks(prev => prev.map(p => {
      if (p.id === packId) {
        if (p.images.length >= settings.maxPhotosPerPack) return p;
        const newImages = [image, ...p.images];
        return { 
          ...p, 
          images: newImages,
          filledAt: newImages.length === settings.maxPhotosPerPack ? Date.now() : p.filledAt
        };
      }
      return p;
    }));
  };

  const handleUpdateImageInPack = (packId: string, imageId: string, updates: Partial<PackImage>) => {
    setPacks(prev => prev.map(p => {
      if (p.id === packId) {
        return {
          ...p,
          images: p.images.map(img => img.id === imageId ? { ...img, ...updates } : img)
        };
      }
      return p;
    }));
  };

  const handleDeleteImageFromPack = (packId: string, imageId: string) => {
    setPacks(prev => prev.map(p => {
      if (p.id === packId) {
        const newImages = p.images.filter(img => img.id !== imageId);
        return { 
          ...p, 
          images: newImages,
          filledAt: undefined
        };
      }
      return p;
    }));
  };

  const handleToggleImageStatus = (packId: string, imageId: string) => {
    setPacks(prev => prev.map(p => {
      if (p.id === packId) {
        return {
          ...p,
          images: p.images.map(img => 
            img.id === imageId ? { ...img, isDone: !img.isDone } : img
          )
        };
      }
      return p;
    }));
  };

  const handleUpdateClients = (newClients: Client[]) => {
    setClients(newClients);
  };

  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
  };

  const navigateTo = (view: ViewType) => {
    setCurrentView(view);
    setIsSidebarOpen(false);
  };

  const selectedPack = packs.find(p => p.id === selectedPackId);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-slate-950 overflow-hidden relative">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 dark:bg-black/70 z-40 transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        isOpen={isSidebarOpen} 
        currentView={currentView}
        onNavigate={navigateTo}
        onClose={() => setIsSidebarOpen(false)}
        studioName={settings.studioName}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between px-4 sticky top-0 z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-700 dark:text-slate-200" />
          </button>
          <h1 className="text-xl font-bold text-gray-800 dark:text-slate-100 tracking-tight">
            {currentView === 'dashboard' && 'Mis Packs'}
            {currentView === 'pack-detail' && (selectedPack?.name || 'Cargando...')}
            {currentView === 'clients' && 'Gestión de Clientes'}
            {currentView === 'settings' && 'Ajustes de la App'}
          </h1>
          <div className="w-10" />
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar p-4">
          {currentView === 'dashboard' && (
            <Dashboard 
              packs={packs} 
              onAddPack={handleAddPack} 
              onOpenPack={handleOpenPack}
              onDeletePack={handleDeletePack}
              maxPhotos={settings.maxPhotosPerPack}
            />
          )}
          {currentView === 'pack-detail' && selectedPack && (
            <PackDetail 
              pack={selectedPack} 
              clients={clients}
              maxPhotos={settings.maxPhotosPerPack}
              onAddImage={(img) => handleAddImageToPack(selectedPack.id, img)}
              onUpdateImage={(imgId, updates) => handleUpdateImageInPack(selectedPack.id, imgId, updates)}
              onDeleteImage={(imgId) => handleDeleteImageFromPack(selectedPack.id, imgId)}
              onToggleImageStatus={(imgId) => handleToggleImageStatus(selectedPack.id, imgId)}
              onBack={() => setCurrentView('dashboard')}
            />
          )}
          {currentView === 'clients' && (
            <ClientsView 
              clients={clients} 
              onUpdateClients={handleUpdateClients} 
            />
          )}
          {currentView === 'settings' && (
            <SettingsView 
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              packs={packs}
              clients={clients}
              onRestoreData={(p, c) => {
                setPacks(p);
                setClients(c);
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;

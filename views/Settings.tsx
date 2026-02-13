
import React, { useState } from 'react';
import { AppSettings, PhotoPack, Client } from '../types';
import { Save, Download, Upload, Trash2, Camera, Layers, Monitor, Info, AlertCircle, ShieldCheck } from 'lucide-react';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
  packs: PhotoPack[];
  clients: Client[];
  onRestoreData: (packs: PhotoPack[], clients: Client[]) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ settings, onUpdateSettings, packs, clients, onRestoreData }) => {
  const [studioName, setStudioName] = useState(settings.studioName);
  const [maxPhotos, setMaxPhotos] = useState(settings.maxPhotosPerPack);
  const [theme, setTheme] = useState(settings.theme);

  const handleSave = () => {
    onUpdateSettings({
      studioName,
      maxPhotosPerPack: Number(maxPhotos),
      theme
    });
    alert('Ajustes guardados correctamente');
  };

  const exportData = () => {
    const data = {
      packs,
      clients,
      settings,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_photopack_${new Date().getTime()}.json`;
    a.click();
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.packs && data.clients) {
          if (confirm('Esto reemplazará todos tus datos actuales. ¿Continuar?')) {
            onRestoreData(data.packs, data.clients);
            if (data.settings) onUpdateSettings(data.settings);
            alert('Datos restaurados con éxito');
          }
        }
      } catch (err) {
        alert('Error al leer el archivo de backup');
      }
    };
    reader.readAsText(file);
  };

  const resetAll = () => {
    if (confirm('¿ESTÁS ABSOLUTAMENTE SEGURO? Se borrarán todos los packs, fotos y clientes de forma permanente.')) {
      if (confirm('Última oportunidad: Esta acción es irreversible.')) {
        onRestoreData([], [
          { id: '1', name: 'General Client', phone: '000-000-000', color: '#3b82f6' }
        ]);
        alert('Aplicación restablecida');
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-10">
      {/* Sección Personalización */}
      <section className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
            <Camera className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-800 dark:text-slate-100">Identidad del Estudio</h3>
        </div>
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" /> Máximo Fotos / Pack
              </label>
              <input 
                type="number" 
                value={maxPhotos}
                onChange={(e) => setMaxPhotos(Number(e.target.value))}
                className="w-full px-5 py-3 bg-gray-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 rounded-2xl outline-none transition-all font-medium text-gray-800 dark:text-slate-100"
              />
            </div>
          </div>

          <button 
            onClick={handleSave}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 transition-all active:scale-95"
          >
            <Save className="w-5 h-5" /> Guardar Cambios
          </button>
        </div>
      </section>

      {/* Sección Datos */}
      <section className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-800 dark:text-slate-100">Seguridad y Respaldo</h3>
        </div>
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={exportData}
              className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-2xl border border-gray-100 dark:border-slate-700 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-indigo-500 shadow-sm group-hover:scale-110 transition-transform">
                <Download className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800 dark:text-slate-100 text-sm">Exportar Datos</p>
                <p className="text-[10px] text-gray-400 dark:text-slate-500">Descarga un backup JSON</p>
              </div>
            </button>

            <label className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-2xl border border-gray-100 dark:border-slate-700 transition-colors group cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-green-500 shadow-sm group-hover:scale-110 transition-transform">
                <Upload className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800 dark:text-slate-100 text-sm">Importar Datos</p>
                <p className="text-[10px] text-gray-400 dark:text-slate-500">Restaurar desde archivo</p>
              </div>
              <input type="file" accept=".json" className="hidden" onChange={importData} />
            </label>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-50 dark:border-slate-800">
            <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-500/10 rounded-2xl border border-red-100 dark:border-red-500/30">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-bold text-red-700 text-sm">Zona de Peligro</p>
                <p className="text-xs text-red-500/80 mb-4">Eliminarás todos los clientes registrados y packs activos. No hay marcha atrás.</p>
                <button 
                  onClick={resetAll}
                  className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Restablecer Aplicación
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Info */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-gray-300 dark:text-slate-600">
          <Info className="w-4 h-4" />
          <span className="text-xs font-medium">PhotoPack Manager v2.4.0</span>
        </div>
        <p className="text-[10px] text-gray-400 dark:text-slate-500 font-medium">© 2024 Photo Studio Tools • Todos los datos se guardan localmente</p>
      </div>
    </div>
  );
};

export default SettingsView;

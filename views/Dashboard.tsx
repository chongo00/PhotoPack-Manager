
import React from 'react';
import { PhotoPack } from '../types';
import { Plus, Trash2, FolderOpen, ImageIcon, Calendar, CheckCircle, Clock } from 'lucide-react';

interface DashboardProps {
  packs: PhotoPack[];
  onAddPack: () => void;
  onOpenPack: (id: string) => void;
  onDeletePack: (id: string) => void;
  maxPhotos: number;
}

const Dashboard: React.FC<DashboardProps> = ({ packs, onAddPack, onOpenPack, onDeletePack, maxPhotos }) => {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-10">
      <button 
        onClick={onAddPack}
        className="w-full group h-24 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-2xl flex items-center justify-center gap-3 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all duration-300"
      >
        <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 group-hover:bg-white dark:group-hover:bg-slate-700 flex items-center justify-center transition-colors">
          <Plus className="w-6 h-6 text-gray-400 dark:text-slate-300 group-hover:text-indigo-500" />
        </div>
        <span className="text-gray-500 dark:text-slate-300 font-medium group-hover:text-indigo-600">Crear Nuevo Pack</span>
      </button>

      <div className="space-y-3">
        {packs.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <FolderOpen className="w-10 h-10 text-gray-300 dark:text-slate-600" />
            </div>
            <p className="text-gray-400 dark:text-slate-500 font-medium">No hay packs todavía</p>
          </div>
        ) : (
          packs.map((pack) => {
            const isFull = pack.images.length >= maxPhotos;
            return (
              <div 
                key={pack.id}
                className={`bg-white dark:bg-slate-900 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all cursor-pointer rounded-2xl p-4 flex items-center justify-between group shadow-sm border ${isFull ? 'border-indigo-200 dark:border-indigo-500/40 ring-1 ring-indigo-50 dark:ring-indigo-500/20' : 'border-gray-200 dark:border-slate-800'}`}
                onClick={() => onOpenPack(pack.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-gray-400 dark:text-slate-400 shadow-sm border border-gray-100 dark:border-slate-700 relative overflow-hidden">
                    {pack.images.length > 0 ? (
                      <img src={pack.images[0].url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6" />
                    )}
                    {isFull && (
                      <div className="absolute inset-0 bg-indigo-600/10 flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-indigo-600 drop-shadow-sm" />
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900 dark:text-slate-100 leading-tight truncate max-w-[150px]">{pack.name}</h3>
                      {isFull && (
                        <span className="text-[9px] font-black bg-indigo-600 text-white px-1.5 py-0.5 rounded-md uppercase tracking-widest shadow-sm">
                          Completo
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-xs text-gray-500 dark:text-slate-400 font-semibold flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${isFull ? 'bg-indigo-500' : 'bg-green-500'}`} />
                        {pack.images.length} / {maxPhotos} fotos
                      </p>
                      
                      <div className="flex items-center gap-2 text-[11px] font-medium text-gray-400 dark:text-slate-500">
                        {isFull && pack.filledAt ? (
                          <div className="flex items-center gap-1.5 bg-gray-100/50 dark:bg-slate-800 px-2 py-0.5 rounded-lg border border-gray-100 dark:border-slate-700">
                            <Calendar className="w-3 h-3 text-gray-400 dark:text-slate-500" />
                            <span className="text-gray-500 dark:text-slate-400">{formatDate(pack.createdAt)}</span>
                            <span className="text-gray-300 dark:text-slate-600 mx-0.5">—</span>
                            <CheckCircle className="w-3 h-3 text-indigo-500" />
                            <span className="text-indigo-600 font-bold">{formatDate(pack.filledAt)}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 px-1">
                            <Clock className="w-3 h-3" />
                            <span>Iniciado el {formatDate(pack.createdAt)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if(confirm('¿Estás seguro de eliminar este pack?')) {
                        onDeletePack(pack.id);
                      }
                    }}
                    className="p-2 text-gray-300 dark:text-slate-600 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all active:scale-90"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className={`w-2 h-2 rounded-full ${isFull ? 'bg-indigo-400 animate-pulse' : 'bg-gray-200 dark:bg-slate-700'}`} />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Dashboard;

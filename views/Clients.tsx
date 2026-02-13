
import React, { useState } from 'react';
import { Client } from '../types';
import { DEFAULT_COLORS } from '../constants';
import { UserPlus, Trash2, User, Phone, Palette, Check, X } from 'lucide-react';

interface ClientsViewProps {
  clients: Client[];
  onUpdateClients: (clients: Client[]) => void;
}

const ClientsView: React.FC<ClientsViewProps> = ({ clients, onUpdateClients }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [color, setColor] = useState(DEFAULT_COLORS[0].hex);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    if (!name.trim()) nextErrors.name = 'El nombre es obligatorio';
    if (!phone.trim()) nextErrors.phone = 'El telefono es obligatorio';
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    
    const newClient: Client = {
      id: crypto.randomUUID(),
      name: name.trim(),
      phone: phone.trim(),
      color
    };
    
    onUpdateClients([...clients, newClient]);
    setName('');
    setPhone('');
    setColor(DEFAULT_COLORS[0].hex);
    setErrors({});
    setIsAdding(false);
  };

  const handleDeleteClient = (id: string) => {
    onUpdateClients(clients.filter(c => c.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {!isAdding ? (
        <button 
          onClick={() => setIsAdding(true)}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 transition-all active:scale-95"
        >
          <UserPlus className="w-5 h-5" />
          Nuevo Cliente
        </button>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800 dark:text-slate-100">Añadir Nuevo Cliente</h3>
            <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full">
              <X className="w-5 h-5 text-gray-500 dark:text-slate-300" />
            </button>
          </div>
          <form onSubmit={handleAddClient} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase ml-1">Nombre</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-slate-500 group-focus-within:text-indigo-500" />
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors(prev => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Juan Perez"
                    className={`w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border-2 rounded-xl outline-none transition-all text-gray-900 dark:text-slate-100 font-medium placeholder:text-gray-400 dark:placeholder:text-slate-500 ${
                      errors.name ? 'border-red-400 focus:border-red-500 dark:border-red-500/60' : 'border-transparent focus:border-indigo-500'
                    } focus:bg-white dark:focus:bg-slate-900`}
                  />
                </div>
                {errors.name && (
                  <p className="text-xs text-red-500 font-semibold ml-1">{errors.name}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase ml-1">Teléfono</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-slate-500 group-focus-within:text-indigo-500" />
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors(prev => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+34 600..."
                    className={`w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border-2 rounded-xl outline-none transition-all text-gray-900 dark:text-slate-100 font-medium placeholder:text-gray-400 dark:placeholder:text-slate-500 ${
                      errors.phone ? 'border-red-400 focus:border-red-500 dark:border-red-500/60' : 'border-transparent focus:border-indigo-500'
                    } focus:bg-white dark:focus:bg-slate-900`}
                  />
                </div>
                {errors.phone && (
                  <p className="text-xs text-red-500 font-semibold ml-1">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase ml-1 flex items-center gap-2">
                <Palette className="w-3.5 h-3.5" /> Color Distintivo
              </label>
              <div className="flex flex-wrap gap-3">
                {DEFAULT_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setColor(c.hex)}
                    className={`w-10 h-10 rounded-full border-4 transition-all flex items-center justify-center ${
                      color === c.hex ? 'border-indigo-200 scale-110 shadow-md' : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {color === c.hex && <Check className="w-5 h-5 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              Guardar Cliente
            </button>
          </form>
        </div>
      )}

      {/* Client List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {clients.length === 0 ? (
          <div className="col-span-full text-center py-20 bg-gray-100 dark:bg-slate-800 rounded-[2.5rem] border border-gray-200 dark:border-slate-700">
            <p className="text-gray-400 dark:text-slate-500 font-medium">No has registrado clientes todavía</p>
          </div>
        ) : (
          clients.map((client) => (
            <div key={client.id} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg"
                  style={{ backgroundColor: client.color }}
                >
                  {client.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-slate-100">{client.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-slate-400 flex items-center gap-1">
                    <Phone className="w-3 h-3" /> {client.phone}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => handleDeleteClient(client.id)}
                className="p-3 text-gray-300 dark:text-slate-600 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ClientsView;

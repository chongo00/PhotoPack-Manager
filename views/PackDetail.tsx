
import React, { useState, useRef, useMemo, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { PhotoPack, Client, PackImage } from '../types';
import { ArrowLeft, Plus, X, Upload, Phone, User, Check, Clock, CheckCircle2, MoreVertical, Edit2, Trash2, FileText } from 'lucide-react';

interface PackDetailProps {
  pack: PhotoPack;
  clients: Client[];
  maxPhotos: number;
  onAddImage: (image: PackImage) => void;
  onUpdateImage: (imageId: string, updates: Partial<PackImage>) => void;
  onDeleteImage: (imageId: string) => void;
  onToggleImageStatus: (imageId: string) => void;
  onBack: () => void;
}

interface ImageCardProps {
  image: PackImage;
  clients: Client[];
  onToggleImageStatus: (imageId: string) => void;
  onEdit: (image: PackImage) => void;
  onDelete: (imageId: string) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, clients, onToggleImageStatus, onEdit, onDelete }) => {
  const client = clients.find(c => c.id === image.clientId);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div 
      className={`aspect-square relative group rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-700 bg-gray-200 dark:bg-slate-800 transition-all cursor-pointer 
        ${image.isDone ? 'opacity-70 grayscale-[0.3]' : 'opacity-100'}
      `}
      onClick={() => setShowInfo((prev) => !prev)}
    >
      <img src={image.url} alt="" className="w-full h-full object-cover" />

      {showInfo && (
        <button 
          onClick={(e) => { e.stopPropagation(); onToggleImageStatus(image.id); }}
          className={`absolute top-3 left-3 z-10 p-4 rounded-full shadow-lg transition-transform active:scale-90 ${image.isDone ? 'bg-amber-500 text-white' : 'bg-green-500 text-white'}`}
          aria-label={image.isDone ? 'Marcar como pendiente' : 'Marcar como realizado'}
        >
          {image.isDone ? <Clock className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
        </button>
      )}

      {showInfo && (
        <button
          onClick={(e) => { e.stopPropagation(); setShowDropdown(true); }}
          className="absolute bottom-3 right-3 z-10 p-2 bg-black/60 backdrop-blur-sm rounded-full shadow-lg active:scale-90 transition-transform"
          aria-label="Opciones"
        >
          <MoreVertical className="w-5 h-5 text-white" />
        </button>
      )}

      <div className={`absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col gap-1 transition-all duration-300 ${showInfo ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full border border-white/50" style={{ backgroundColor: client?.color || '#9ca3af' }} />
          <span className="text-[10px] text-white font-medium truncate uppercase tracking-wider">
            {client?.name || 'Sin Cliente'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-white/90">
          <Phone className="w-3 h-3" />
          <span className="text-[11px] font-bold">{image.clientPhone || 'N/A'}</span>
        </div>
        {image.description && (
          <div className="flex items-center gap-1.5 text-white/85">
            <FileText className="w-3 h-3" />
            <span className="text-[11px] font-semibold truncate">{image.description}</span>
          </div>
        )}
      </div>

      <div className={`absolute top-3 left-14 flex gap-1 transition-opacity ${showInfo ? 'opacity-100' : 'opacity-0'}`}>
        {image.isDone && (
          <div className="bg-green-500 text-white p-1 rounded-full shadow-md">
            <Check className="w-3 h-3" />
          </div>
        )}
        {image.description && (
          <div className="bg-amber-500 text-white p-1 rounded-full shadow-md">
            <FileText className="w-3 h-3" />
          </div>
        )}
      </div>

      <div 
        className="absolute top-3 right-3 w-4 h-4 rounded-full border-2 border-white shadow-lg z-10"
        style={{ backgroundColor: client?.color || '#9ca3af' }}
      />

      {showDropdown && ReactDOM.createPortal(
        <>
          <div className="fixed inset-0 z-[9998] bg-black/50" onClick={() => setShowDropdown(false)} />
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-8">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-3 w-52 border border-gray-200 dark:border-slate-700">
              <button 
                onClick={(e) => { e.stopPropagation(); onEdit(image); setShowDropdown(false); setShowInfo(false); }}
                className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 text-gray-700 dark:text-slate-200 hover:text-indigo-600 rounded-xl transition-colors font-semibold text-base"
              >
                <Edit2 className="w-5 h-5" /> Editar
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(image.id); setShowDropdown(false); setShowInfo(false); }}
                className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-red-50 dark:hover:bg-red-500/10 text-red-400 hover:text-red-500 rounded-xl transition-colors font-semibold text-base"
              >
                <Trash2 className="w-5 h-5" /> Eliminar
              </button>
            </div>
          </div>
        </>,
        document.body
      )}
    </div>
  );
};

const PackDetail: React.FC<PackDetailProps> = ({ pack, clients, maxPhotos, onAddImage, onUpdateImage, onDeleteImage, onToggleImageStatus, onBack }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<PackImage | null>(null);
  const [tempImage, setTempImage] = useState<string | null>(null);
  
  const [phone, setPhone] = useState('');
  const [selectedClientId, setSelectedClientId] = useState('');
  const [description, setDescription] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { pendingImages, doneImages } = useMemo(() => {
    const pending = pack.images
      .filter(img => !img.isDone)
      .sort((a, b) => b.createdAt - a.createdAt);
    
    const done = pack.images
      .filter(img => img.isDone)
      .sort((a, b) => b.createdAt - a.createdAt);

    return { pendingImages: pending, doneImages: done };
  }, [pack.images]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempImage(reader.result as string);
        setIsModalOpen(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = (image: PackImage) => {
    setEditingImage(image);
    setPhone(image.clientPhone);
    setSelectedClientId(image.clientId || '');
    setDescription(image.description || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingImage) {
      onUpdateImage(editingImage.id, {
        clientPhone: phone,
        clientId: selectedClientId || undefined,
        description: description
      });
    } else if (tempImage) {
      const newImage: PackImage = {
        id: crypto.randomUUID(),
        url: tempImage,
        clientPhone: phone,
        clientId: selectedClientId || undefined,
        description: description,
        createdAt: Date.now(),
        isDone: false
      };
      onAddImage(newImage);
    }
    
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTempImage(null);
    setEditingImage(null);
    setPhone('');
    setSelectedClientId('');
    setDescription('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const selectedClient = clients.find(c => c.id === selectedClientId);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between mb-2">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-100 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Volver</span>
        </button>
        <div className={`bg-white dark:bg-slate-900 border px-4 py-1.5 rounded-full shadow-sm text-sm font-bold ${pack.images.length >= maxPhotos ? 'text-indigo-600 border-indigo-200 bg-indigo-50 dark:border-indigo-500/40 dark:bg-indigo-500/10' : 'text-gray-600 dark:text-slate-300 border-gray-200 dark:border-slate-700'}`}>
          {pack.images.length} / {maxPhotos} fotos {pack.images.length >= maxPhotos && '• Pack Lleno'}
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <div className="w-2 h-6 bg-indigo-500 rounded-full" />
          <h2 className="text-lg font-bold text-gray-800 dark:text-slate-100">Pendientes de Impresión</h2>
          <span className="ml-2 px-2 py-0.5 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-200 text-xs font-bold rounded-full">{pendingImages.length}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {pack.images.length < maxPhotos && (
            <label className="aspect-square bg-white dark:bg-slate-900 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-3xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all group overflow-hidden">
              <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-500/15 group-hover:bg-white dark:group-hover:bg-slate-800 flex items-center justify-center text-indigo-500 transition-colors shadow-sm">
                <Plus className="w-7 h-7" />
              </div>
              <span className="text-sm font-semibold text-gray-500 dark:text-slate-400 group-hover:text-indigo-600">Agregar Foto</span>
              <input type="file" className="hidden" accept="image/*" ref={fileInputRef} onChange={handleFileChange} />
            </label>
          )}

          {pendingImages.map((image) => (
            <ImageCard 
              key={image.id} 
              image={image} 
              clients={clients} 
              onToggleImageStatus={onToggleImageStatus}
              onEdit={handleEdit}
              onDelete={onDeleteImage}
            />
          ))}

          {pendingImages.length === 0 && pack.images.length > 0 && (
            <div className="col-span-full py-10 flex flex-col items-center justify-center bg-gray-100/50 dark:bg-slate-800 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-[2rem] text-gray-400 dark:text-slate-500">
              <CheckCircle2 className="w-10 h-10 mb-2 text-green-400" />
              <p className="font-medium">¡Todo al día! No hay pendientes.</p>
            </div>
          )}
        </div>
      </section>

      {doneImages.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-gray-200 dark:border-slate-800">
          <div className="flex items-center gap-2 px-1">
            <div className="w-2 h-6 bg-green-500 rounded-full" />
            <h2 className="text-lg font-bold text-gray-800 dark:text-slate-100">Trabajos Realizados</h2>
            <span className="ml-2 px-2 py-0.5 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-200 text-xs font-bold rounded-full">{doneImages.length}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {doneImages.map((image) => (
              <ImageCard 
                key={image.id} 
                image={image} 
                clients={clients} 
                onToggleImageStatus={onToggleImageStatus} 
                onEdit={handleEdit}
                onDelete={onDeleteImage}
              />
            ))}
          </div>
        </section>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-slate-800 shrink-0">
              <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">{editingImage ? 'Editar Imagen' : 'Configurar Imagen'}</h2>
              <button onClick={closeModal} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-500 dark:text-slate-300" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto">
              <div className="flex justify-center shrink-0">
                <div className="w-48 h-48 rounded-3xl overflow-hidden border-4 border-gray-50 dark:border-slate-800 shadow-inner relative group bg-gray-100 dark:bg-slate-800">
                  <img src={editingImage?.url || tempImage!} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-2 py-0.5 rounded-full shadow-sm text-[10px] font-bold">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: selectedClient?.color || '#9ca3af' }} />
                    <span className="text-gray-700 dark:text-slate-200">{selectedClient?.name || 'Marca'}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <label className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest ml-1 mb-1.5 block">Teléfono del Cliente</label>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-slate-500 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Escribe el número..."
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 rounded-2xl outline-none transition-all font-medium text-gray-800 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest ml-1 mb-1.5 block">Seleccionar Cliente</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-slate-500 group-focus-within:text-indigo-500 transition-colors" />
                    <select
                      value={selectedClientId}
                      onChange={(e) => setSelectedClientId(e.target.value)}
                      className="w-full pl-12 pr-10 py-3 bg-gray-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 rounded-2xl outline-none transition-all font-medium text-gray-800 dark:text-slate-100 appearance-none"
                    >
                      <option value="">Ninguno (Marca Gris)</option>
                      {clients.map((client) => (
                        <option key={client.id} value={client.id}>{client.name}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full" style={{ backgroundColor: selectedClient?.color || '#e5e7eb' }} />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest ml-1 mb-1.5 block">Descripción / Notas</label>
                  <div className="relative group">
                    <FileText className="absolute left-4 top-4 w-5 h-5 text-gray-400 dark:text-slate-500 group-focus-within:text-indigo-500 transition-colors" />
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Añade detalles sobre la foto..."
                      rows={3}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 rounded-2xl outline-none transition-all font-medium text-gray-800 dark:text-slate-100 resize-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold rounded-2xl shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-2 shrink-0"
              >
                <Check className="w-6 h-6" />
                {editingImage ? 'Actualizar Imagen' : 'Guardar en Pack'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PackDetail;

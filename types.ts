
export interface Client {
  id: string;
  name: string;
  phone: string;
  color: string;
}

export interface PackImage {
  id: string;
  url: string;
  clientPhone: string;
  clientId?: string;
  description?: string;
  createdAt: number;
  isDone: boolean;
}

export interface PhotoPack {
  id: string;
  name: string;
  images: PackImage[];
  createdAt: number;
  filledAt?: number;
}

export interface AppSettings {
  studioName: string;
  maxPhotosPerPack: number;
  theme: 'light' | 'dark';
}

export type ViewType = 'dashboard' | 'pack-detail' | 'clients' | 'settings';

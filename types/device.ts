export interface Device {
  id: string;
  name: string;
  ip: string;
  mac: string;
  description: string;
  room: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DeviceFormData {
  name: string;
  ip: string;
  mac: string;
  description: string;
  room: string;
}

export type SortField = keyof Device;
export type SortOrder = 'asc' | 'desc';
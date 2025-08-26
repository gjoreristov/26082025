'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Device, DeviceFormData, SortField, SortOrder } from '@/types/device';
import { createDevice } from '@/lib/device-utils';

interface DeviceContextType {
  devices: Device[];
  searchTerm: string;
  sortField: SortField;
  sortOrder: SortOrder;
  filteredDevices: Device[];
  addDevice: (data: DeviceFormData) => void;
  updateDevice: (id: string, data: DeviceFormData) => void;
  deleteDevice: (id: string) => void;
  setSearchTerm: (term: string) => void;
  setSorting: (field: SortField, order: SortOrder) => void;
  getDeviceById: (id: string) => Device | undefined;
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined);

export function DeviceProvider({ children }: { children: React.ReactNode }) {
  const [devices, setDevices] = useState<Device[]>([
    {
      id: '1',
      name: 'Main Router',
      ip: '192.168.1.1',
      mac: '00:1A:2B:3C:4D:5E',
      description: 'Primary network router handling internet connectivity and DHCP services',
      room: 'Server Room',
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      name: 'Office Switch',
      ip: '192.168.1.10',
      mac: '00:2A:3B:4C:5D:6E',
      description: '24-port managed switch for office network distribution',
      room: 'Main Office',
      createdAt: new Date('2024-01-16'),
      updatedAt: new Date('2024-01-16'),
    },
    {
      id: '3',
      name: 'Meeting Room AP',
      ip: '192.168.1.25',
      mac: '00:3A:4B:5C:6D:7E',
      description: 'Wireless access point providing WiFi coverage for meeting rooms',
      room: 'Conference Room A',
      createdAt: new Date('2024-01-17'),
      updatedAt: new Date('2024-01-17'),
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const addDevice = useCallback((data: DeviceFormData) => {
    const newDevice = createDevice(data);
    setDevices(prev => [...prev, newDevice]);
  }, []);

  const updateDevice = useCallback((id: string, data: DeviceFormData) => {
    setDevices(prev =>
      prev.map(device =>
        device.id === id
          ? { ...device, ...data, updatedAt: new Date() }
          : device
      )
    );
  }, []);

  const deleteDevice = useCallback((id: string) => {
    setDevices(prev => prev.filter(device => device.id !== id));
  }, []);

  const setSorting = useCallback((field: SortField, order: SortOrder) => {
    setSortField(field);
    setSortOrder(order);
  }, []);

  const getDeviceById = useCallback((id: string) => {
    return devices.find(device => device.id === id);
  }, [devices]);

  const filteredDevices = React.useMemo(() => {
    let filtered = devices;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(device =>
        device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.ip.includes(searchTerm) ||
        device.mac.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.room.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (aValue instanceof Date) aValue = aValue.getTime();
      if (bValue instanceof Date) bValue = bValue.getTime();

      if (typeof aValue === 'string') aValue = aValue.toLowerCase();
      if (typeof bValue === 'string') bValue = bValue.toLowerCase();

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [devices, searchTerm, sortField, sortOrder]);

  return (
    <DeviceContext.Provider
      value={{
        devices,
        searchTerm,
        sortField,
        sortOrder,
        filteredDevices,
        addDevice,
        updateDevice,
        deleteDevice,
        setSearchTerm,
        setSorting,
        getDeviceById,
      }}
    >
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevices() {
  const context = useContext(DeviceContext);
  if (context === undefined) {
    throw new Error('useDevices must be used within a DeviceProvider');
  }
  return context;
}
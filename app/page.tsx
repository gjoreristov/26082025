'use client';

import React, { useState } from 'react';
import { Device, DeviceFormData } from '@/types/device';
import { DeviceProvider, useDevices } from '@/contexts/DeviceContext';
import { DeviceStats } from '@/components/DeviceStats';
import { SearchBar } from '@/components/SearchBar';
import { DeviceTable } from '@/components/DeviceTable';
import { DeviceForm } from '@/components/DeviceForm';
import { DeleteConfirmDialog } from '@/components/DeleteConfirmDialog';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import { Plus, Network } from 'lucide-react';

function NetworkDeviceManager() {
  const { addDevice, updateDevice, deleteDevice } = useDevices();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState<Device | null>(null);
  const [deletingDevice, setDeletingDevice] = useState<Device | null>(null);

  const handleAddDevice = () => {
    setEditingDevice(null);
    setIsFormOpen(true);
  };

  const handleEditDevice = (device: Device) => {
    setEditingDevice(device);
    setIsFormOpen(true);
  };

  const handleDeleteDevice = (device: Device) => {
    setDeletingDevice(device);
    setIsDeleteDialogOpen(true);
  };

  const handleFormSubmit = (data: DeviceFormData) => {
    if (editingDevice) {
      updateDevice(editingDevice.id, data);
    } else {
      addDevice(data);
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingDevice) {
      deleteDevice(deletingDevice.id);
    }
    setIsDeleteDialogOpen(false);
    setDeletingDevice(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary rounded-lg">
              <Network className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Network Device Manager</h1>
              <p className="text-muted-foreground">
                Manage and monitor your network infrastructure
              </p>
            </div>
          </div>
          <Button onClick={handleAddDevice} className="shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            Add Device
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="mb-8">
          <DeviceStats />
        </div>

        {/* Search and Filters */}
        <div className="mb-6">
          <SearchBar />
        </div>

        {/* Device Table */}
        <DeviceTable onEdit={handleEditDevice} onDelete={handleDeleteDevice} />

        {/* Forms and Dialogs */}
        <DeviceForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingDevice(null);
          }}
          onSubmit={handleFormSubmit}
          initialData={
            editingDevice
              ? {
                  name: editingDevice.name,
                  ip: editingDevice.ip,
                  mac: editingDevice.mac,
                  description: editingDevice.description,
                  room: editingDevice.room,
                }
              : undefined
          }
          title={editingDevice ? 'Edit Device' : 'Add New Device'}
          description={
            editingDevice
              ? 'Update the device information below.'
              : 'Enter the details for the new network device.'
          }
        />

        <DeleteConfirmDialog
          isOpen={isDeleteDialogOpen}
          onClose={() => {
            setIsDeleteDialogOpen(false);
            setDeletingDevice(null);
          }}
          onConfirm={handleDeleteConfirm}
          device={deletingDevice}
        />
      </div>
      <Toaster />
    </div>
  );
}

export default function Home() {
  return (
    <DeviceProvider>
      <NetworkDeviceManager />
    </DeviceProvider>
  );
}
'use client';

import React from 'react';
import { useDevices } from '@/contexts/DeviceContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Server, Wifi, Router, Building } from 'lucide-react';

export function DeviceStats() {
  const { devices } = useDevices();

  const stats = React.useMemo(() => {
    const total = devices.length;
    const rooms = new Set(devices.map(d => d.room)).size;
    
    const deviceTypes = devices.reduce((acc, device) => {
      const name = device.name.toLowerCase();
      if (name.includes('router')) acc.routers++;
      else if (name.includes('switch')) acc.switches++;
      else if (name.includes('ap') || name.includes('access')) acc.accessPoints++;
      else acc.other++;
      return acc;
    }, { routers: 0, switches: 0, accessPoints: 0, other: 0 });

    return { total, rooms, ...deviceTypes };
  }, [devices]);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Devices</CardTitle>
          <Server className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.total}</div>
          <p className="text-xs text-muted-foreground">
            Network devices managed
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Locations</CardTitle>
          <Building className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.rooms}</div>
          <p className="text-xs text-muted-foreground">
            Different rooms/locations
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Routers</CardTitle>
          <Router className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.routers}</div>
          <p className="text-xs text-muted-foreground">
            Network routers
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Access Points</CardTitle>
          <Wifi className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.accessPoints}</div>
          <p className="text-xs text-muted-foreground">
            Wireless access points
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
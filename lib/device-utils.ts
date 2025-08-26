import { Device, DeviceFormData } from '@/types/device';

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function createDevice(data: DeviceFormData): Device {
  const now = new Date();
  return {
    id: generateId(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };
}

export function validateIP(ip: string): boolean {
  const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  return ipRegex.test(ip);
}

export function validateMAC(mac: string): boolean {
  const macRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
  return macRegex.test(mac);
}

export function formatMAC(mac: string): string {
  // Remove all non-alphanumeric characters and convert to uppercase
  const cleaned = mac.replace(/[^0-9A-Fa-f]/g, '').toUpperCase();
  
  // Add colons every 2 characters
  if (cleaned.length === 12) {
    return cleaned.match(/.{2}/g)?.join(':') || cleaned;
  }
  
  return mac;
}

export function getDeviceTypeFromName(name: string): string {
  const lowerName = name.toLowerCase();
  
  if (lowerName.includes('switch')) return 'Network Switch';
  if (lowerName.includes('router')) return 'Router';
  if (lowerName.includes('access') || lowerName.includes('ap')) return 'Access Point';
  if (lowerName.includes('firewall')) return 'Firewall';
  if (lowerName.includes('server')) return 'Server';
  if (lowerName.includes('printer')) return 'Network Printer';
  if (lowerName.includes('camera')) return 'IP Camera';
  if (lowerName.includes('phone')) return 'IP Phone';
  
  return 'Network Device';
}
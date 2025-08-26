'use client';

import React, { useState, useEffect } from 'react';
import { DeviceFormData } from '@/types/device';
import { validateIP, validateMAC, formatMAC, getDeviceTypeFromName } from '@/lib/device-utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface DeviceFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: DeviceFormData) => void;
  initialData?: DeviceFormData;
  title: string;
  description: string;
}

export function DeviceForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
  description,
}: DeviceFormProps) {
  const [formData, setFormData] = useState<DeviceFormData>({
    name: '',
    ip: '',
    mac: '',
    description: '',
    room: '',
  });

  const [errors, setErrors] = useState<Partial<DeviceFormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '',
        ip: '',
        mac: '',
        description: '',
        room: '',
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: Partial<DeviceFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Device name is required';
    }

    if (!formData.ip.trim()) {
      newErrors.ip = 'IP address is required';
    } else if (!validateIP(formData.ip)) {
      newErrors.ip = 'Invalid IP address format';
    }

    if (!formData.mac.trim()) {
      newErrors.mac = 'MAC address is required';
    } else if (!validateMAC(formData.mac)) {
      newErrors.mac = 'Invalid MAC address format (XX:XX:XX:XX:XX:XX)';
    }

    if (!formData.room.trim()) {
      newErrors.room = 'Room location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      // Format MAC address consistently
      const processedData = {
        ...formData,
        mac: formatMAC(formData.mac),
      };
      
      await onSubmit(processedData);
      onClose();
      toast({
        title: initialData ? 'Device updated' : 'Device added',
        description: `${formData.name} has been ${initialData ? 'updated' : 'added'} successfully.`,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const generateDescription = async () => {
    if (!formData.name.trim()) {
      toast({
        title: 'Missing information',
        description: 'Please enter a device name first.',
        variant: 'destructive',
      });
      return;
    }

    setIsGeneratingDescription(true);
    try {
      const response = await fetch('/api/suggest-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          ip: formData.ip,
          room: formData.room,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setFormData(prev => ({ ...prev, description: data.description }));
        toast({
          title: 'Description generated',
          description: 'AI has suggested a description for your device.',
        });
      } else {
        throw new Error('Failed to generate description');
      }
    } catch (error) {
      toast({
        title: 'Generation failed',
        description: 'Could not generate description. Please enter manually.',
        variant: 'destructive',
      });
    } finally {
      setIsGeneratingDescription(false);
    }
  };

  const handleInputChange = (field: keyof DeviceFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Device Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., Main Router"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="room">Room *</Label>
              <Input
                id="room"
                value={formData.room}
                onChange={(e) => handleInputChange('room', e.target.value)}
                placeholder="e.g., Server Room"
              />
              {errors.room && (
                <p className="text-sm text-destructive">{errors.room}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ip">IP Address *</Label>
              <Input
                id="ip"
                value={formData.ip}
                onChange={(e) => handleInputChange('ip', e.target.value)}
                placeholder="192.168.1.1"
              />
              {errors.ip && (
                <p className="text-sm text-destructive">{errors.ip}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="mac">MAC Address *</Label>
              <Input
                id="mac"
                value={formData.mac}
                onChange={(e) => handleInputChange('mac', e.target.value)}
                placeholder="00:1A:2B:3C:4D:5E"
              />
              {errors.mac && (
                <p className="text-sm text-destructive">{errors.mac}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="description">Description</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={generateDescription}
                disabled={isGeneratingDescription}
                className="h-7 px-2 text-xs"
              >
                {isGeneratingDescription ? (
                  <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                ) : (
                  <Sparkles className="mr-1 h-3 w-3" />
                )}
                AI Suggest
              </Button>
            </div>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Enter device description or use AI to generate one..."
              rows={3}
            />
            {formData.name && (
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm text-muted-foreground">Detected type:</span>
                <Badge variant="outline" className="text-xs">
                  {getDeviceTypeFromName(formData.name)}
                </Badge>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {initialData ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                initialData ? 'Update Device' : 'Add Device'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
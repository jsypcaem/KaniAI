'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { IdCard, User, Calendar, Users, Phone } from 'lucide-react';

interface PatientInfoData {
  abhaId: string;
  name: string;
  age: string;
  gender: 'M' | 'F' | 'Other';
  phone: string;
}

interface PatientInfoProps {
  data: PatientInfoData;
  onChange: (data: PatientInfoData) => void;
}

export function PatientInfo({ data, onChange }: PatientInfoProps) {
  const handleChange = (field: keyof PatientInfoData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="animate-fade-in-up animate-hidden stagger-1">
        <Label htmlFor="abhaId" className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
          <IdCard className="w-4 h-4" />
          ABHA ID
        </Label>
        <div className="input-glow rounded-xl mt-2">
          <Input
            id="abhaId"
            placeholder="Enter ABHA ID"
            value={data.abhaId}
            onChange={(e) => handleChange('abhaId', e.target.value)}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1 ml-6">
          Ayushman Bharat Health Account number
        </p>
      </div>

      <div className="animate-fade-in-up animate-hidden stagger-2">
        <Label htmlFor="name" className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
          <User className="w-4 h-4" />
          Patient Name
        </Label>
        <div className="input-glow rounded-xl mt-2">
          <Input
            id="name"
            placeholder="Full name"
            value={data.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="animate-fade-in-up animate-hidden stagger-3">
          <Label htmlFor="age" className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Age
          </Label>
          <div className="input-glow rounded-xl mt-2">
            <Input
              id="age"
              type="number"
              placeholder="Years"
              value={data.age}
              onChange={(e) => handleChange('age', e.target.value)}
            />
          </div>
        </div>

        <div className="animate-fade-in-up animate-hidden stagger-4">
          <Label htmlFor="gender" className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
            <Users className="w-4 h-4" />
            Gender
          </Label>
          <Select value={data.gender} onValueChange={(value) => handleChange('gender', value)}>
            <SelectTrigger className="mt-2 rounded-xl h-11 transition-all duration-200">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="M">Male</SelectItem>
              <SelectItem value="F">Female</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="animate-fade-in-up animate-hidden stagger-5">
        <Label htmlFor="phone" className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
          <Phone className="w-4 h-4" />
          Phone Number
        </Label>
        <div className="input-glow rounded-xl mt-2">
          <Input
            id="phone"
            placeholder="+91 XXXXX XXXXX"
            value={data.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

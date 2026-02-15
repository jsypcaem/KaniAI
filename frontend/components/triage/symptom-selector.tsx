'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { SYMPTOM_CATEGORIES, COMMON_SYMPTOMS } from '@/lib/constants';
import { Activity, Search, Plus, X, Check } from 'lucide-react';
import type { Symptom, SymptomCategory } from '@/lib/types';

interface SymptomSelectorProps {
  symptoms: Symptom[];
  onAddSymptom: (symptom: Symptom) => void;
  onRemoveSymptom: (symptomName: string) => void;
}

const SEVERITY_COLORS: Record<number, { selected: string; shadow: string }> = {
  1: { selected: 'bg-green-500 text-white shadow-green-500/25', shadow: 'shadow-md' },
  2: { selected: 'bg-lime-500 text-white shadow-lime-500/25', shadow: 'shadow-md' },
  3: { selected: 'bg-yellow-500 text-white shadow-yellow-500/25', shadow: 'shadow-md' },
  4: { selected: 'bg-orange-500 text-white shadow-orange-500/25', shadow: 'shadow-md' },
  5: { selected: 'bg-red-500 text-white shadow-red-500/25', shadow: 'shadow-md' },
};

export function SymptomSelector({
  symptoms,
  onAddSymptom,
  onRemoveSymptom,
}: SymptomSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<SymptomCategory>('general');
  const [customSymptom, setCustomSymptom] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState<1 | 2 | 3 | 4 | 5>(3);

  const handleAddCommonSymptom = (symptomName: string) => {
    if (!symptoms.some((s) => s.name === symptomName)) {
      onAddSymptom({
        name: symptomName,
        category: selectedCategory,
        severity: selectedSeverity,
      });
    }
  };

  const handleAddCustomSymptom = () => {
    if (customSymptom.trim()) {
      onAddSymptom({
        name: customSymptom,
        category: selectedCategory,
        severity: selectedSeverity,
      });
      setCustomSymptom('');
    }
  };

  const commonSymptoms = COMMON_SYMPTOMS[selectedCategory] || [];

  return (
    <div className="space-y-6">
      {/* Category Selection */}
      <div>
        <h3 className="text-sm font-semibold text-foreground/80 flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4" />
          Symptom Category
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {SYMPTOM_CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(cat.id as SymptomCategory)}
              className={`justify-center sm:justify-start btn-press transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-primary to-accent text-white shadow-md shadow-primary/20'
                  : 'hover:border-primary/40 hover:bg-primary/5'
              }`}
            >
              <cat.icon className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline text-sm">{cat.label}</span>
              <span className="sm:hidden text-xs inline">{cat.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Severity Selection */}
      <div>
        <h3 className="text-sm font-semibold text-foreground/80 mb-2">Symptom Severity</h3>
        <div className="flex gap-2">
          {([1, 2, 3, 4, 5] as const).map((severity) => (
            <Button
              key={severity}
              variant={selectedSeverity === severity ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedSeverity(severity)}
              className={`flex-1 btn-press transition-all ${
                selectedSeverity === severity
                  ? `${SEVERITY_COLORS[severity].selected} ${SEVERITY_COLORS[severity].shadow}`
                  : 'hover:border-primary/40'
              }`}
            >
              {severity}
            </Button>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          <p className="text-xs text-gray-500">Mild</p>
          <p className="text-xs text-gray-500">Severe</p>
        </div>
      </div>

      {/* Common Symptoms */}
      <div>
        <h3 className="text-sm font-semibold text-foreground/80 mb-3">Common Symptoms</h3>
        <div className="flex flex-wrap gap-2">
          {commonSymptoms.map((symptom) => {
            const isSelected = symptoms.some((s) => s.name === symptom);
            return (
              <Button
                key={symptom}
                variant={isSelected ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleAddCommonSymptom(symptom)}
                className={`rounded-full btn-press transition-all ${
                  isSelected
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-white border hover:border-primary/40 hover:bg-primary/5'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 mr-1" />}
                {symptom}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Custom Symptom */}
      <div>
        <h3 className="text-sm font-semibold text-foreground/80 mb-2">Add Custom Symptom</h3>
        <div className="flex gap-2">
          <div className="relative flex-1 input-glow rounded-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
            <Input
              placeholder="Enter symptom"
              value={customSymptom}
              onChange={(e) => setCustomSymptom(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleAddCustomSymptom();
              }}
              className="pl-9"
            />
          </div>
          <Button
            onClick={handleAddCustomSymptom}
            className="bg-gradient-to-r from-primary to-accent text-white btn-press shadow-md shadow-primary/20"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add
          </Button>
        </div>
      </div>

      {/* Selected Symptoms */}
      {symptoms.length > 0 && (
        <Card className="border-primary/20 bg-primary/5 animate-scale-in">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">
              Selected Symptoms ({symptoms.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {symptoms.map((symptom, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-200 shadow-sm card-lift"
                >
                  <div>
                    <p className="font-medium text-gray-900">{symptom.name}</p>
                    <p className="text-xs text-gray-600">
                      Category: {symptom.category} • Severity: {symptom.severity}/5
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onRemoveSymptom(symptom.name)}
                    className="text-red-600 hover:text-red-600 btn-press"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

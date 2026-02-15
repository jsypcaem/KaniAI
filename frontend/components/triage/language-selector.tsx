'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Globe, Check } from 'lucide-react';

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'od', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', flag: '🇮🇳' },
];

interface LanguageSelectorProps {
  selected: string;
  onChange: (languageCode: string) => void;
}

export function LanguageSelector({ selected, onChange }: LanguageSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Globe className="w-5 h-5 text-accent" />
          Select Language for Voice Input
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Choose the language you'll use to describe symptoms
        </p>
      </div>

      <Card className="border border-gray-200">
        <CardContent className="p-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {LANGUAGES.map((lang) => (
              <Button
                key={lang.code}
                variant={selected === lang.code ? 'default' : 'outline'}
                onClick={() => onChange(lang.code)}
                className={`justify-start h-auto py-3 px-3 flex flex-col items-start transition-all btn-press rounded-xl ${
                  selected === lang.code
                    ? 'bg-gradient-to-br from-accent to-accent/80 border-accent text-white shadow-lg shadow-accent/25'
                    : 'hover:border-accent/40 hover:bg-accent/5'
                }`}
              >
                <div className="flex items-center gap-2 w-full">
                  <span className="text-2xl mb-1">{lang.flag}</span>
                  {selected === lang.code && <Check className="w-4 h-4 ml-auto" />}
                </div>
                <span className="text-xs font-semibold">{lang.name}</span>
                <span className="text-xs opacity-75 mt-1">{lang.nativeName}</span>
              </Button>
            ))}
          </div>

          {/* Currently selected language info */}
          <div className="mt-6 p-4 bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl border border-accent/20">
            <p className="text-sm text-gray-900">
              <span className="font-semibold">Selected Language:</span>{' '}
              <span className="text-accent">
                {LANGUAGES.find((l) => l.code === selected)?.nativeName}{' '}
                ({LANGUAGES.find((l) => l.code === selected)?.name})
              </span>
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Your voice will be recognized in this language and translated to English for processing.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/components/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LogOut, User, Mail, Briefcase, Building2, Globe } from 'lucide-react';

const INDIAN_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi (हिन्दी)' },
  { code: 'ta', name: 'Tamil (தமிழ்)' },
  { code: 'te', name: 'Telugu (తెలుగు)' },
  { code: 'kn', name: 'Kannada (ಕನ್ನಡ)' },
  { code: 'ml', name: 'Malayalam (മലയാളം)' },
  { code: 'mr', name: 'Marathi (मराठी)' },
  { code: 'gu', name: 'Gujarati (ગુજરાતી)' },
  { code: 'bn', name: 'Bengali (বাংলা)' },
  { code: 'or', name: 'Odia (ଓଡିଆ)' },
  { code: 'pa', name: 'Punjabi (ਪੰਜਾਬੀ)' },
];

export default function DoctorSettingsPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [language, setLanguage] = useState('en');

  if (!user || user.role !== 'staff' || user.position !== 'doctor') {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <main className="min-h-screen py-6 px-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Page Title */}
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900">Settings</h1>
          <p className="text-sm text-gray-600 mt-1">Manage your account</p>
        </div>

        {/* Profile Information */}
        <Card className="border border-border rounded-xl shadow-sm bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading">
              <User className="w-5 h-5 text-[hsl(204,75%,38%)]" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Full Name
              </label>
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Email
              </label>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[hsl(174,85%,36%)]" />
                <p className="text-sm font-medium text-gray-900">{user.email}</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Position
              </label>
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[hsl(204,75%,38%)]" />
                <p className="text-sm font-medium text-gray-900 capitalize">{user.position}</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Hospital ID
              </label>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[hsl(174,85%,36%)]" />
                <p className="text-sm font-medium text-gray-900">{user.hospitalId}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Language Settings */}
        <Card className="border border-border rounded-xl shadow-sm bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading">
              <Globe className="w-5 h-5 text-[hsl(204,75%,38%)]" />
              Language
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-2">
                Select Preferred Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(204,75%,38%)]/30 focus:border-[hsl(204,75%,38%)] outline-none transition-all bg-white"
              >
                {INDIAN_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-2">
                Choose your preferred language for the app interface
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card className="border border-border rounded-xl shadow-sm bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-heading text-base">Account</CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleLogout}
              className="w-full h-11 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-md transition-all btn-press flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

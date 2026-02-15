'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/components/auth/auth-provider';
import { createStaff } from '@/lib/storage/local-storage';
import { ChevronLeft, User, Mail, Lock, Clock, Briefcase, Building2 } from 'lucide-react';

export default function AddStaffPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <AddStaffContent />
    </Suspense>
  );
}

function AddStaffContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const role = searchParams.get('role') || 'nurse';

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    position: role as 'nurse' | 'doctor',
    shiftStart: '08:00',
    shiftEnd: '16:00',
  });

  if (!user || user.role !== 'staff' || user.position !== 'admin') {
    return null;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Persist new staff to localStorage
    createStaff({
      email: formData.email,
      password: formData.password,
      name: formData.name,
      hospitalId: user.hospitalId,
      position: formData.position,
      shiftStart: formData.shiftStart,
      shiftEnd: formData.shiftEnd,
      isAvailable: true,
    });

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    setIsSubmitting(false);
    router.push('/admin/dashboard');
  };

  const isDoctor = role === 'doctor';
  const titleColor = isDoctor ? 'text-[hsl(204,75%,38%)]' : 'text-[hsl(174,85%,36%)]';
  const bgColor = isDoctor ? 'bg-[hsl(204,75%,96%)]' : 'bg-[hsl(174,85%,95%)]';
  const borderColor = isDoctor ? 'border-[hsl(204,75%,38%)]/30' : 'border-[hsl(174,85%,36%)]/30';
  const buttonColor = isDoctor ? 'from-[hsl(204,75%,38%)] to-[hsl(204,75%,50%)]' : 'from-[hsl(174,85%,36%)] to-[hsl(174,85%,45%)]';
  const buttonHoverColor = isDoctor ? 'hover:from-[hsl(204,75%,33%)] hover:to-[hsl(204,75%,45%)]' : 'hover:from-[hsl(174,85%,30%)] hover:to-[hsl(174,85%,40%)]';

  return (
    <main className="min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(82,55%,97%)] py-6 px-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/admin/dashboard">
            <Button variant="outline" className={`rounded-xl border-${borderColor} text-${titleColor}`}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className={`text-2xl font-heading font-bold ${titleColor}`}>Add New {role === 'doctor' ? 'Doctor' : 'Nurse'}</h1>
            <p className="text-sm text-gray-600">Create a new staff account</p>
          </div>
        </div>

        {/* Form */}
        <Card className={`border border-border rounded-xl shadow-sm ${bgColor} backdrop-blur-sm`}>
          <CardHeader>
            <CardTitle className="font-heading">Staff Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={`Dr. ${role === 'doctor' ? 'Smith' : 'Johnson'}`}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(204,75%,38%)]/30 focus:border-[hsl(204,75%,38%)] outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={`${role}@apollo.com`}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(204,75%,38%)]/30 focus:border-[hsl(204,75%,38%)] outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter password"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(204,75%,38%)]/30 focus:border-[hsl(204,75%,38%)] outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Shift Times */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Shift Start</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="time"
                      name="shiftStart"
                      value={formData.shiftStart}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(204,75%,38%)]/30 focus:border-[hsl(204,75%,38%)] outline-none transition-all"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Shift End</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="time"
                      name="shiftEnd"
                      value={formData.shiftEnd}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(204,75%,38%)]/30 focus:border-[hsl(204,75%,38%)] outline-none transition-all"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Hidden fields */}
              <input type="hidden" name="position" value={formData.position} />

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Link href="/admin/dashboard" className="flex-1">
                  <Button variant="outline" className="w-full rounded-xl">
                    Cancel
                  </Button>
                </Link>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className={`flex-1 bg-gradient-to-r ${buttonColor} ${buttonHoverColor} text-white font-semibold rounded-xl shadow-md transition-all`}
                >
                  {isSubmitting ? 'Adding...' : `Add ${role === 'doctor' ? 'Doctor' : 'Nurse'}`}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="border border-border rounded-xl shadow-sm bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-xs text-gray-600">
              <strong>Note:</strong> The new staff member will be added to your hospital with the specified shift times. They can log in using their email and password.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

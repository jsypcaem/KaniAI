'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DocumentUpload } from '@/components/doctor/document-upload';
import { ArrowLeft } from 'lucide-react';
import type { PDFDocument } from '@/lib/pdf-parser';
import type { ExtractedEHRData } from '@/lib/ehr-field-extraction';

export default function DocumentUploadPage() {
  const router = useRouter();
  const [extractedData, setExtractedData] = useState<ExtractedEHRData | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocument | null>(null);

  const handleDataExtracted = (data: ExtractedEHRData, pdf: PDFDocument) => {
    setExtractedData(data);
    setPdfDoc(pdf);
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[hsl(204,75%,97%)] via-white to-[hsl(174,85%,97%)]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(204,75%,38%)] via-[hsl(174,85%,36%)] to-[hsl(82,55%,48%)]" />
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/doctor/dashboard">
              <Button variant="outline" className="rounded-xl border-[hsl(204,75%,38%)]/30 text-[hsl(204,75%,38%)]">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
            </Link>
            <h1 className="text-xl font-heading font-bold text-gray-900">Upload Patient Document</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
        {/* Info Section */}
        <div className="mb-8 p-6 bg-blue-50 border border-blue-200 rounded-xl">
          <h2 className="font-semibold text-blue-900 mb-2">EHR/EMR Document Upload</h2>
          <p className="text-sm text-blue-800 mb-4">
            Upload a patient's EHR or EMR document in PDF format. The system will automatically extract:
          </p>
          <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
            <li>Patient demographics (name, age, gender, contact)</li>
            <li>Vital signs (BP, temperature, heart rate, O₂ saturation, etc.)</li>
            <li>Medical history and pre-existing conditions</li>
            <li>Current medications and allergies</li>
            <li>Recent examination findings</li>
          </ul>
          <p className="text-xs text-blue-700 mt-4 italic">
            Extracted data will be matched with the triage form. You can review and make corrections before submission.
          </p>
        </div>

        {/* Upload Component */}
        <DocumentUpload
          onDataExtracted={handleDataExtracted}
        />

        {/* Success Section */}
        {extractedData && pdfDoc && (
          <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl">
            <h3 className="font-semibold text-green-900 mb-4">Document Processed Successfully</h3>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-green-800 font-semibold">File:</span>
                <span className="text-sm text-green-700 ml-2">{pdfDoc.name}</span>
              </div>
              <div>
                <span className="text-sm text-green-800 font-semibold">Pages:</span>
                <span className="text-sm text-green-700 ml-2">{pdfDoc.totalPages}</span>
              </div>
              <div>
                <span className="text-sm text-green-800 font-semibold">Extracted Fields:</span>
                <span className="text-sm text-green-700 ml-2">
                  {Object.values(extractedData.extractionConfidence).length} fields with{' '}
                  {(
                    (Object.values(extractedData.extractionConfidence).reduce((a, b) => a + b, 0) /
                      Object.values(extractedData.extractionConfidence).length) *
                    100
                  ).toFixed(0)}
                  % average confidence
                </span>
              </div>
            </div>
            <Button
              onClick={() => {
                // Store extracted data for pre-filling the triage form
                if (typeof window !== 'undefined') {
                  localStorage.setItem('kaniai_prefill_ehr', JSON.stringify(extractedData));
                }
                router.push('/triage');
              }}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white rounded-xl"
            >
              Use Data for New Triage
            </Button>
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-xl">
          <h3 className="font-semibold text-gray-900 mb-3">Tips for Best Results</h3>
          <ul className="text-sm text-gray-700 space-y-2 ml-4 list-disc">
            <li>Use clear, high-quality PDF documents</li>
            <li>Ensure patient information section is complete</li>
            <li>Include recent vital signs in the document</li>
            <li>Documents with standardized formatting work best</li>
            <li>Review extracted data for accuracy before use</li>
            <li>Manually correct any extraction errors</li>
          </ul>
        </div>
      </div>
    </main>
  );
}

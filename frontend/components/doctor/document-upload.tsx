'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle2, FileText, Upload, X, AlertTriangle } from 'lucide-react';
import {
  parsePDFFile,
  validatePDFFile,
  PDFDocument,
} from '@/lib/pdf-parser';
import {
  extractEHRData,
  getExtractionQualityScore,
  ExtractedEHRData,
  mergeExtractedWithForm,
} from '@/lib/ehr-field-extraction';

interface DocumentUploadProps {
  onDataExtracted: (data: ExtractedEHRData, pdfDoc: PDFDocument) => void;
  onClose?: () => void;
}

export function DocumentUpload({ onDataExtracted, onClose }: DocumentUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [extractedData, setExtractedData] = useState<ExtractedEHRData | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocument | null>(null);
  const [qualityScore, setQualityScore] = useState(0);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const processFile = async (file: File) => {
    // Validate file
    const validation = validatePDFFile(file);
    if (!validation.valid) {
      setError(validation.error || 'Invalid file');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Parse PDF
      const pdf = await parsePDFFile(file);
      setPdfDoc(pdf);

      // Extract EHR data
      const extracted = extractEHRData(pdf.fullText);
      setExtractedData(extracted);

      // Calculate quality score
      const score = getExtractionQualityScore(extracted);
      setQualityScore(score);

      if (score >= 50) {
        onDataExtracted(extracted, pdf);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process PDF');
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setExtractedData(null);
    setPdfDoc(null);
    setError('');
    setQualityScore(0);
  };

  if (isLoading) {
    return (
      <Card className="border border-border rounded-xl">
        <CardContent className="p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[hsl(204,75%,38%)] mx-auto mb-4"></div>
          <p className="text-gray-600">Processing PDF document...</p>
        </CardContent>
      </Card>
    );
  }

  if (extractedData && pdfDoc) {
    return (
      <Card className="border border-border rounded-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            Extraction Complete
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Extraction Quality Score */}
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-blue-900">Extraction Quality</span>
              <span className="text-2xl font-bold text-blue-600">{qualityScore}%</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${qualityScore}%` }}
              ></div>
            </div>
            {qualityScore < 70 && (
              <p className="text-xs text-blue-700 mt-2">
                Quality is lower than ideal. Please review and manually correct fields.
              </p>
            )}
          </div>

          {/* Extracted Fields */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Extracted Information</h3>

            {extractedData.patientName && (
              <div className="text-sm">
                <span className="text-gray-600">Name:</span>
                <span className="ml-2 font-medium text-gray-900">{extractedData.patientName}</span>
              </div>
            )}

            {extractedData.age && (
              <div className="text-sm">
                <span className="text-gray-600">Age:</span>
                <span className="ml-2 font-medium text-gray-900">{extractedData.age}</span>
              </div>
            )}

            {extractedData.gender && (
              <div className="text-sm">
                <span className="text-gray-600">Gender:</span>
                <span className="ml-2 font-medium text-gray-900">{extractedData.gender === 'M' ? 'Male' : extractedData.gender === 'F' ? 'Female' : 'Other'}</span>
              </div>
            )}

            {extractedData.vitals && Object.keys(extractedData.vitals).length > 0 && (
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <span className="text-sm font-semibold text-green-900">Vitals Found:</span>
                <div className="text-xs text-green-800 mt-1 space-y-1">
                  {extractedData.vitals.systolic && <div>BP: {extractedData.vitals.systolic}/{extractedData.vitals.diastolic} mmHg</div>}
                  {extractedData.vitals.temperature && <div>Temp: {extractedData.vitals.temperature}°C</div>}
                  {extractedData.vitals.heartRate && <div>HR: {extractedData.vitals.heartRate} bpm</div>}
                </div>
              </div>
            )}

            {extractedData.currentMedications.length > 0 && (
              <div>
                <span className="text-sm font-semibold text-gray-900">Medications:</span>
                <ul className="text-sm text-gray-700 mt-1 ml-4 list-disc">
                  {extractedData.currentMedications.slice(0, 3).map((med, idx) => (
                    <li key={idx}>{med}</li>
                  ))}
                  {extractedData.currentMedications.length > 3 && (
                    <li>+{extractedData.currentMedications.length - 3} more</li>
                  )}
                </ul>
              </div>
            )}

            {extractedData.allergies.length > 0 && (
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <span className="text-sm font-semibold text-orange-900">Allergies:</span>
                <ul className="text-xs text-orange-800 mt-1 ml-4 list-disc">
                  {extractedData.allergies.map((allergy, idx) => (
                    <li key={idx}>{allergy}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4">
            <Button
              onClick={() => onDataExtracted(extractedData, pdfDoc)}
              className="flex-1 bg-gradient-to-r from-[hsl(82,55%,38%)] to-[hsl(82,55%,48%)] hover:from-[hsl(82,55%,33%)] hover:to-[hsl(82,55%,43%)] text-white rounded-xl"
            >
              Use This Data
            </Button>
            <Button
              onClick={reset}
              variant="outline"
              className="flex-1 rounded-xl"
            >
              Upload Another
            </Button>
          </div>

          {onClose && (
            <Button
              onClick={onClose}
              variant="ghost"
              className="w-full rounded-xl"
            >
              Close
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2 border-dashed border-[hsl(204,75%,38%)]">
      <CardContent className="p-8">
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`text-center transition-all rounded-xl p-8 ${
            isDragging ? 'bg-[hsl(204,75%,96%)]' : 'bg-white'
          }`}
        >
          <Upload className={`w-12 h-12 mx-auto mb-4 ${isDragging ? 'text-[hsl(204,75%,38%)]' : 'text-gray-400'}`} />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Patient Document</h3>
          <p className="text-sm text-gray-600 mb-4">
            Drag and drop a PDF EHR/EMR document or click to select
          </p>

          <input
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            id="pdf-upload"
            className="hidden"
          />

          <Button
            asChild
            className="bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] text-white rounded-xl"
          >
            <label htmlFor="pdf-upload" className="cursor-pointer">
              <FileText className="w-4 h-4 mr-2" />
              Select PDF File
            </label>
          </Button>

          <p className="text-xs text-gray-500 mt-4">
            Supported format: PDF (Max 10MB)
          </p>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl flex gap-2">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-red-900">Error</p>
              <p className="text-xs text-red-700">{error}</p>
            </div>
          </div>
        )}

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-xs text-blue-900">
            <strong>Note:</strong> The system will automatically extract patient information, vitals, medications, and allergies from the PDF. Please review the extracted data for accuracy.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

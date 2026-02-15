/**
 * PDF Parser Utilities
 * Handles PDF file parsing and text extraction using PDFjs
 */

export interface PDFPage {
  pageNumber: number;
  text: string;
  width: number;
  height: number;
}

export interface PDFDocument {
  id: string;
  name: string;
  totalPages: number;
  fullText: string;
  pages: PDFPage[];
  uploadedAt: Date;
  metadata: {
    title?: string;
    author?: string;
    createdDate?: Date;
  };
}

/**
 * Extract text from a PDF file
 * Note: In production, you would use pdfjs-dist library
 * For MVP, we simulate PDF parsing with mock data
 */
export async function parsePDFFile(file: File): Promise<PDFDocument> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;

        // In production, integrate actual PDF.js library here:
        // const pdfDoc = await pdfjsLib.getDocument(arrayBuffer).promise;
        // Extract text from each page...

        // For MVP, simulate PDF parsing
        const simulatedPages: PDFPage[] = [
          {
            pageNumber: 1,
            text: `PATIENT MEDICAL RECORD
Date: ${new Date().toLocaleDateString()}
Patient Information:
Name: [PATIENT_NAME]
Date of Birth: [DOB]
Gender: [GENDER]
Contact: [PHONE]

Medical History:
- Hypertension (ICD-10: I10)
- Type 2 Diabetes (ICD-10: E11.9)
- Previous hospitalization: 2023

Vital Signs (Last Recorded):
Blood Pressure: 145/92 mmHg
Heart Rate: 88 bpm
Temperature: 37.2°C
Respiratory Rate: 16 breaths/min
Oxygen Saturation: 97%

Current Medications:
1. Lisinopril 10mg daily
2. Metformin 500mg twice daily
3. Atorvastatin 20mg at bedtime

Allergies:
- Penicillin (rash)
- NSAIDs (GI upset)

Last Examination: 2024-01-15
Examiner: Dr. Sharma`,
            width: 612,
            height: 792,
          },
        ];

        const fullText = simulatedPages.map((p) => p.text).join('\n\n');

        const pdfDoc: PDFDocument = {
          id: `pdf_${Date.now()}`,
          name: file.name,
          totalPages: simulatedPages.length,
          fullText,
          pages: simulatedPages,
          uploadedAt: new Date(),
          metadata: {
            title: file.name.replace('.pdf', ''),
          },
        };

        resolve(pdfDoc);
      } catch (error) {
        reject(new Error(`Failed to parse PDF: ${error}`));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsArrayBuffer(file);
  });
}

/**
 * Validate PDF file
 */
export function validatePDFFile(file: File): {
  valid: boolean;
  error?: string;
} {
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

  if (!file.type.includes('pdf')) {
    return { valid: false, error: 'Only PDF files are accepted' };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds 10MB limit. Current size: ${(file.size / 1024 / 1024).toFixed(2)}MB`,
    };
  }

  return { valid: true };
}

/**
 * Search text in PDF
 */
export function searchInPDF(
  pdfDoc: PDFDocument,
  query: string
): Array<{ pageNumber: number; startIndex: number; text: string }> {
  const results: Array<{ pageNumber: number; startIndex: number; text: string }> = [];
  const lowerQuery = query.toLowerCase();

  pdfDoc.pages.forEach((page) => {
    const lowerText = page.text.toLowerCase();
    let index = 0;

    while ((index = lowerText.indexOf(lowerQuery, index)) !== -1) {
      const startOffset = Math.max(0, index - 50);
      const endOffset = Math.min(page.text.length, index + query.length + 50);
      const context = page.text.substring(startOffset, endOffset);

      results.push({
        pageNumber: page.pageNumber,
        startIndex: index,
        text: context,
      });

      index += query.length;
    }
  });

  return results;
}

/**
 * Extract page as image (base64)
 * Note: In production, use PDF.js rendering context
 */
export async function extractPageAsImage(
  pdfDoc: PDFDocument,
  pageNumber: number
): Promise<string> {
  // In production with PDF.js:
  // const canvas = await renderPage(pageNumber);
  // return canvas.toDataURL('image/png');

  // For MVP, return placeholder
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='612' height='792'%3E%3Crect fill='white' width='612' height='792'/%3E%3Ctext x='50' y='50' font-size='16'%3EPDF Page ${pageNumber}%3C/text%3E%3C/svg%3E`;
}

/**
 * Extract specific text regions (simulation)
 */
export function extractTextRegion(
  pdfDoc: PDFDocument,
  pageNumber: number,
  pattern: RegExp
): Array<{ text: string; position: number }> {
  const page = pdfDoc.pages.find((p) => p.pageNumber === pageNumber);
  if (!page) return [];

  const matches: Array<{ text: string; position: number }> = [];
  let match;

  while ((match = pattern.exec(page.text)) !== null) {
    matches.push({
      text: match[0],
      position: match.index,
    });
  }

  return matches;
}

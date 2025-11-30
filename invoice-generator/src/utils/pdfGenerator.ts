import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { InvoiceData } from '../types/invoice';

export interface PDFGeneratorOptions {
  invoiceData: InvoiceData;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}

/**
 * Generates a filename for the PDF based on invoice number and client name
 * @param invoiceNumber - The invoice number
 * @param clientName - The client name
 * @returns Sanitized filename
 */
function generateFilename(invoiceNumber: string, clientName: string): string {
  // Sanitize client name for filename
  const sanitizedName = clientName
    .replace(/[^a-z0-9]/gi, '_')
    .replace(/_+/g, '_')
    .toLowerCase();
  
  return `${invoiceNumber}_${sanitizedName || 'invoice'}.pdf`;
}

/**
 * Generates and downloads a PDF of the invoice
 * @param elementId - The ID of the HTML element to convert to PDF
 * @param options - Invoice data and calculated values
 */
export async function generatePDF(
  elementId: string,
  options: PDFGeneratorOptions
): Promise<void> {
  try {
    const element = document.getElementById(elementId);
    
    if (!element) {
      throw new Error(`Element with ID "${elementId}" not found`);
    }

    // Create canvas from HTML element
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    // Calculate PDF dimensions
    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    // Create PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

    // Generate filename and download
    const filename = generateFilename(
      options.invoiceData.invoiceNumber,
      options.invoiceData.clientName
    );
    
    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF. Please try again.');
  }
}

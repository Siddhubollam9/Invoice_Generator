export interface InvoiceData {
  invoiceNumber: string;
  clientName: string;
  serviceDescription: string;
  hoursWorked: number;
  hourlyRate: number;
  taxPercentage: number;
  invoiceDate: string;
  dueDate: string;
  paymentNotes: string;
  currency: string;
}

export interface CalculatedValues {
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}

export const CURRENCY_OPTIONS = [
  'USD',
  'EUR',
  'GBP',
  'CAD',
  'AUD',
  'JPY',
  'INR'
] as const;

export type Currency = typeof CURRENCY_OPTIONS[number];

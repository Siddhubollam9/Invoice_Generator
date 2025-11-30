const INVOICE_NUMBER_KEY = 'lastInvoiceNumber';
const INVOICE_PREFIX = 'INV-';

/**
 * Generates a formatted invoice number with prefix and zero-padding
 * @param number - The numeric part of the invoice number
 * @returns Formatted invoice number (e.g., "INV-0001")
 */
export function formatInvoiceNumber(number: number): string {
  return `${INVOICE_PREFIX}${String(number).padStart(4, '0')}`;
}

/**
 * Gets the last used invoice number from localStorage
 * @returns The last invoice number, or 0 if none exists
 */
function getLastInvoiceNumber(): number {
  const stored = localStorage.getItem(INVOICE_NUMBER_KEY);
  return stored ? parseInt(stored, 10) : 0;
}

/**
 * Saves the invoice number to localStorage
 * @param number - The invoice number to save
 */
function saveInvoiceNumber(number: number): void {
  localStorage.setItem(INVOICE_NUMBER_KEY, String(number));
}

/**
 * Generates a new invoice number by incrementing the last used number
 * @returns Formatted invoice number
 */
export function generateInvoiceNumber(): string {
  const lastNumber = getLastInvoiceNumber();
  const newNumber = lastNumber + 1;
  saveInvoiceNumber(newNumber);
  return formatInvoiceNumber(newNumber);
}

/**
 * Increments and returns the next invoice number
 * @returns Formatted next invoice number
 */
export function incrementInvoiceNumber(): string {
  return generateInvoiceNumber();
}

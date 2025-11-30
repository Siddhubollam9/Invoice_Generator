/**
 * Rounds a number to 2 decimal places
 */
function roundToTwo(num: number): number {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

/**
 * Calculates subtotal by multiplying hours worked by hourly rate
 * @param hoursWorked - Number of hours worked
 * @param hourlyRate - Rate per hour
 * @returns Subtotal rounded to 2 decimal places
 */
export function calculateSubtotal(hoursWorked: number, hourlyRate: number): number {
  return roundToTwo(hoursWorked * hourlyRate);
}

/**
 * Calculates tax amount from subtotal and tax percentage
 * @param subtotal - The subtotal amount
 * @param taxPercentage - Tax percentage (0-100)
 * @returns Tax amount rounded to 2 decimal places
 */
export function calculateTax(subtotal: number, taxPercentage: number): number {
  return roundToTwo(subtotal * (taxPercentage / 100));
}

/**
 * Calculates grand total by adding subtotal and tax amount
 * @param subtotal - The subtotal amount
 * @param taxAmount - The tax amount
 * @returns Grand total rounded to 2 decimal places
 */
export function calculateGrandTotal(subtotal: number, taxAmount: number): number {
  return roundToTwo(subtotal + taxAmount);
}

/**
 * Formats a number as currency with the specified currency code
 * @param amount - The amount to format
 * @param currency - Currency code (e.g., 'USD', 'EUR')
 * @returns Formatted currency string
 */
export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
}

# Design Document

## Overview

The Freelancer Invoice Generator is a single-page React application built with Vite, providing a real-time invoice creation experience. The application uses a reactive state management approach where user inputs immediately update the invoice preview. The system leverages modern web technologies including React hooks for state management, CSS modules for styling, and a PDF generation library for export functionality.

## Architecture

The application follows a component-based architecture with unidirectional data flow:

```
┌─────────────────────────────────────────┐
│           App Component                 │
│  (Main container & state management)    │
└─────────────┬───────────────────────────┘
              │
      ┌───────┴────────┐
      │                │
┌─────▼─────┐    ┌────▼──────┐
│  Input    │    │  Invoice  │
│   Form    │    │  Preview  │
│ Component │    │ Component │
└───────────┘    └─────┬─────┘
                       │
                 ┌─────▼──────┐
                 │    PDF     │
                 │  Generator │
                 │   Utility  │
                 └────────────┘
```

The architecture separates concerns into three main layers:
- **Presentation Layer**: React components for UI rendering
- **State Layer**: React hooks managing application state
- **Utility Layer**: PDF generation and calculation functions

## Components and Interfaces

### App Component
The root component managing global state and layout.

**State:**
```typescript
interface InvoiceData {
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
```

**Methods:**
- `handleInputChange(field: string, value: any): void` - Updates invoice data state
- `generateInvoiceNumber(): string` - Creates unique invoice number
- `calculateSubtotal(): number` - Computes hours × rate
- `calculateTax(): number` - Computes subtotal × (tax% / 100)
- `calculateGrandTotal(): number` - Computes subtotal + tax

### InputForm Component
Renders the left-pane form with all input fields.

**Props:**
```typescript
interface InputFormProps {
  data: InvoiceData;
  onChange: (field: string, value: any) => void;
  currencies: string[];
}
```

**Fields:**
- Text inputs: clientName, serviceDescription, paymentNotes
- Number inputs: hoursWorked, hourlyRate, taxPercentage
- Date inputs: invoiceDate, dueDate
- Select input: currency

### InvoicePreview Component
Renders the right-pane invoice preview with real-time updates.

**Props:**
```typescript
interface InvoicePreviewProps {
  data: InvoiceData;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}
```

**Display Sections:**
- Header: Invoice number and dates
- Client information
- Service details table
- Financial summary (subtotal, tax, grand total)
- Payment notes footer

### PDFGenerator Utility
Handles PDF creation and download functionality.

**Interface:**
```typescript
interface PDFGeneratorOptions {
  invoiceData: InvoiceData;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}

function generatePDF(options: PDFGeneratorOptions): void;
```

## Data Models

### InvoiceData Model
The core data structure representing an invoice.

**Fields:**
- `invoiceNumber: string` - Unique identifier (format: "INV-0001")
- `clientName: string` - Client's full name or company name
- `serviceDescription: string` - Description of services provided
- `hoursWorked: number` - Total hours worked (supports decimals)
- `hourlyRate: number` - Rate per hour (supports decimals)
- `taxPercentage: number` - Tax rate as percentage (0-100)
- `invoiceDate: string` - Date invoice was created (ISO format)
- `dueDate: string` - Payment due date (ISO format)
- `paymentNotes: string` - Payment instructions or notes
- `currency: string` - Currency code (USD, EUR, GBP, etc.)

**Validation Rules:**
- hoursWorked: Must be positive number
- hourlyRate: Must be positive number with max 2 decimal places
- taxPercentage: Must be between 0 and 100
- invoiceDate: Must be valid date
- dueDate: Must be valid date and not before invoiceDate

### Calculation Model
Derived values computed from InvoiceData.

**Formulas:**
- `subtotal = hoursWorked × hourlyRate`
- `taxAmount = subtotal × (taxPercentage / 100)`
- `grandTotal = subtotal + taxAmount`

All monetary values rounded to 2 decimal places.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Subtotal calculation correctness
*For any* positive hours worked value and positive hourly rate value, the calculated subtotal should equal hours worked multiplied by hourly rate, rounded to 2 decimal places.
**Validates: Requirements 2.3**

### Property 2: Tax calculation correctness
*For any* subtotal value and tax percentage between 0 and 100, the calculated tax amount should equal the subtotal multiplied by the tax percentage divided by 100, rounded to 2 decimal places.
**Validates: Requirements 2.4**

### Property 3: Grand total calculation correctness
*For any* subtotal value and tax amount value, the calculated grand total should equal the subtotal plus the tax amount, rounded to 2 decimal places.
**Validates: Requirements 2.5**

### Property 4: Preview reactivity and completeness
*For any* invoice data with all required fields populated, updating any input field should cause the invoice preview to immediately display the updated invoice number, client name, service description, hours worked, hourly rate, subtotal, tax percentage, tax amount, and grand total.
**Validates: Requirements 2.1, 2.2**

### Property 5: Alphanumeric input acceptance
*For any* string containing alphanumeric characters and common special characters, the client name field should accept and store the input without modification.
**Validates: Requirements 1.2**

### Property 6: Multi-line text acceptance
*For any* string containing newline characters, the service description field should accept and preserve the multi-line formatting.
**Validates: Requirements 1.3**

### Property 7: Positive decimal hours acceptance
*For any* positive numeric value including decimal values, the hours worked field should accept the input when it represents a valid positive number.
**Validates: Requirements 1.4**

### Property 8: Rate decimal precision
*For any* positive numeric value with up to two decimal places, the hourly rate field should accept the input and store it with the correct precision.
**Validates: Requirements 1.5**

### Property 9: Invoice number sequential increment
*For any* sequence of invoice creations, each new invoice number should be exactly one greater than the previous invoice number.
**Validates: Requirements 3.2**

### Property 10: Invoice number format consistency
*For any* generated invoice number, it should match the pattern of a prefix followed by a zero-padded numeric sequence (e.g., "INV-0001").
**Validates: Requirements 3.3**

### Property 11: Currency symbol update
*For any* selected currency from the available options, all monetary values in the invoice preview should display with the corresponding currency symbol.
**Validates: Requirements 4.2**

### Property 12: Currency change preserves values
*For any* invoice data with calculated monetary values, changing the currency should preserve the numeric values while only updating the currency symbol in the display.
**Validates: Requirements 4.3**

### Property 13: PDF filename format
*For any* invoice with a client name and invoice number, the generated PDF filename should contain both the invoice number and client name in a consistent format.
**Validates: Requirements 5.3**

### Property 14: PDF generation completeness
*For any* complete invoice data, clicking the download PDF button should generate a PDF file containing all invoice data fields.
**Validates: Requirements 5.1**

### Property 15: Payment notes positioning
*For any* invoice preview with payment notes entered, the payment notes should appear after all other invoice content in the DOM structure.
**Validates: Requirements 7.3**

## Error Handling

The application implements graceful error handling at multiple levels:

### Input Validation Errors
- **Invalid numeric inputs**: Display inline error message, prevent calculation
- **Negative values**: Show validation error, reset to minimum valid value
- **Invalid date formats**: Highlight field, show format hint
- **Empty required fields**: Disable PDF generation, show warning

### Calculation Errors
- **Division by zero**: Handle edge cases in tax calculation
- **Overflow**: Cap values at reasonable maximums
- **Precision errors**: Round all monetary values to 2 decimal places

### PDF Generation Errors
- **Library initialization failure**: Show user-friendly error message
- **Memory constraints**: Implement error boundary, suggest simplifying invoice
- **Download failure**: Retry mechanism, fallback to print dialog

### State Management Errors
- **Invalid state transitions**: Validate state updates before applying
- **Corrupted data**: Reset to default values, notify user
- **Browser storage errors**: Gracefully degrade, use in-memory state only

## Testing Strategy

The application employs a comprehensive testing approach combining unit tests and property-based tests to ensure correctness and reliability.

### Unit Testing Approach

Unit tests will be implemented using Vitest (Vite's testing framework) and React Testing Library. Tests will focus on:

**Component Tests:**
- InputForm component renders all required fields
- InvoicePreview component displays formatted invoice data
- App component initializes with default state
- Currency selector displays available options
- PDF download button is present and clickable

**Integration Tests:**
- Form input changes trigger state updates
- State updates cause preview re-renders
- PDF generation includes all invoice data
- Invoice number increments across sessions

**Edge Cases:**
- Empty string inputs
- Zero values for hours/rate
- Maximum numeric values
- Special characters in text fields
- Invalid date selections

### Property-Based Testing Approach

Property-based tests will be implemented using **fast-check**, a property-based testing library for JavaScript/TypeScript. The testing strategy will:

- Configure each property test to run a minimum of 100 iterations
- Use custom generators for invoice data that respect domain constraints
- Tag each test with the format: `**Feature: freelancer-invoice-generator, Property {number}: {property_text}**`
- Implement one property-based test per correctness property

**Generators:**
- `arbitraryPositiveNumber()`: Generates positive numbers with decimals
- `arbitraryTaxPercentage()`: Generates values between 0-100
- `arbitraryClientName()`: Generates alphanumeric strings with special chars
- `arbitraryMultiLineText()`: Generates strings with newline characters
- `arbitraryCurrency()`: Generates valid currency codes
- `arbitraryInvoiceData()`: Generates complete valid invoice data

**Property Test Coverage:**
- Mathematical calculations (subtotal, tax, grand total)
- Input validation and acceptance
- State reactivity and preview updates
- Invoice number generation and formatting
- Currency handling and value preservation
- PDF generation and filename formatting

### Test Execution

Tests will be run using:
```bash
npm run test        # Run all tests
npm run test:unit   # Run unit tests only
npm run test:pbt    # Run property-based tests only
npm run test:watch  # Run tests in watch mode
```

All tests must pass before considering any feature complete. Property-based tests will help uncover edge cases that might not be covered by example-based unit tests.

## Technology Stack

### Core Framework
- **React 18**: Component-based UI library
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server

### Styling
- **CSS Modules**: Scoped component styling
- **Modern CSS**: Flexbox/Grid for layout

### PDF Generation
- **jsPDF**: Client-side PDF generation library
- Alternative: **html2canvas + jsPDF** for HTML-to-PDF conversion

### Testing
- **Vitest**: Unit testing framework
- **React Testing Library**: Component testing utilities
- **fast-check**: Property-based testing library

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting

## Implementation Notes

### State Management
Use React's built-in `useState` hook for local state management. No external state management library needed for this simple application.

### Real-time Updates
Implement controlled components where each input field's value is tied to state, and onChange handlers update state immediately, triggering automatic re-renders.

### Invoice Number Persistence
Store the last used invoice number in localStorage to maintain sequential numbering across browser sessions.

### Currency Formatting
Use `Intl.NumberFormat` API for locale-aware currency formatting:
```typescript
new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: selectedCurrency
}).format(amount)
```

### PDF Generation Strategy
1. Create a hidden div with invoice HTML structure
2. Apply print-specific CSS styles
3. Use jsPDF with html2canvas to convert HTML to PDF
4. Trigger download with generated blob

### Responsive Design
Use CSS Grid for the two-pane layout with media queries to stack panes vertically on mobile devices (< 768px width).

### Performance Considerations
- Debounce calculation updates if performance issues arise
- Memoize expensive calculations using `useMemo`
- Lazy load PDF generation library only when needed

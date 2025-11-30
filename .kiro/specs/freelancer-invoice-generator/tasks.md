# Implementation Plan

- [x] 1. Initialize project structure and dependencies


  - Create Vite + React + TypeScript project
  - Install required dependencies: jsPDF, html2canvas, fast-check, vitest, @testing-library/react
  - Configure TypeScript with strict mode
  - Set up Vitest configuration for unit and property-based testing
  - Create basic folder structure: src/components, src/utils, src/types, src/tests
  - _Requirements: 8.1, 8.2_

- [x] 2. Define core types and interfaces


  - Create TypeScript interfaces for InvoiceData model
  - Define types for calculation functions
  - Create types for component props
  - Define currency options constant array
  - _Requirements: 1.1, 2.2, 4.1_

- [x] 3. Implement calculation utilities

  - [x] 3.1 Create calculation utility functions


    - Write calculateSubtotal function (hours × rate, rounded to 2 decimals)
    - Write calculateTax function (subtotal × tax% / 100, rounded to 2 decimals)
    - Write calculateGrandTotal function (subtotal + tax, rounded to 2 decimals)
    - Write currency formatting utility using Intl.NumberFormat
    - _Requirements: 2.3, 2.4, 2.5, 4.2_
  
  - [ ]* 3.2 Write property test for subtotal calculation
    - **Property 1: Subtotal calculation correctness**
    - **Validates: Requirements 2.3**
  
  - [ ]* 3.3 Write property test for tax calculation
    - **Property 2: Tax calculation correctness**
    - **Validates: Requirements 2.4**
  
  - [ ]* 3.4 Write property test for grand total calculation
    - **Property 3: Grand total calculation correctness**
    - **Validates: Requirements 2.5**

- [x] 4. Implement invoice number generation

  - [x] 4.1 Create invoice number utility


    - Write generateInvoiceNumber function with prefix and zero-padding
    - Implement localStorage integration for persistence
    - Write incrementInvoiceNumber function
    - _Requirements: 3.1, 3.2, 3.3_
  
  - [ ]* 4.2 Write property test for invoice number format
    - **Property 10: Invoice number format consistency**
    - **Validates: Requirements 3.3**
  
  - [ ]* 4.3 Write property test for sequential increment
    - **Property 9: Invoice number sequential increment**
    - **Validates: Requirements 3.2**

- [x] 5. Build InputForm component

  - [x] 5.1 Create InputForm component structure


    - Create component file with TypeScript interface for props
    - Implement controlled input fields for all invoice data
    - Add client name text input
    - Add service description textarea
    - Add hours worked number input
    - Add hourly rate number input
    - Add tax percentage number input
    - Add invoice date input
    - Add due date input
    - Add payment notes textarea
    - Add currency selector dropdown
    - Apply card-style container with CSS modules
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 4.1, 7.1_
  
  - [ ]* 5.2 Write property test for alphanumeric input acceptance
    - **Property 5: Alphanumeric input acceptance**
    - **Validates: Requirements 1.2**
  
  - [ ]* 5.3 Write property test for multi-line text acceptance
    - **Property 6: Multi-line text acceptance**
    - **Validates: Requirements 1.3**
  
  - [ ]* 5.4 Write property test for positive decimal hours
    - **Property 7: Positive decimal hours acceptance**
    - **Validates: Requirements 1.4**
  
  - [ ]* 5.5 Write property test for rate decimal precision
    - **Property 8: Rate decimal precision**
    - **Validates: Requirements 1.5**

- [x] 6. Build InvoicePreview component

  - [x] 6.1 Create InvoicePreview component structure


    - Create component file with TypeScript interface for props
    - Implement invoice header with invoice number and dates
    - Display client information section
    - Create service details table showing hours, rate, and description
    - Display financial summary with subtotal, tax, and grand total
    - Add payment notes footer section
    - Apply card-style container with CSS modules
    - Use currency formatting for all monetary values
    - _Requirements: 2.2, 4.2, 7.2, 7.3_
  
  - [ ]* 6.2 Write property test for payment notes positioning
    - **Property 15: Payment notes positioning**
    - **Validates: Requirements 7.3**

- [x] 7. Implement PDF generation utility

  - [x] 7.1 Create PDF generator function


    - Write generatePDF function using jsPDF and html2canvas
    - Create hidden invoice HTML structure for PDF rendering
    - Implement filename generation with invoice number and client name
    - Add download trigger functionality
    - Handle PDF generation errors gracefully
    - _Requirements: 5.1, 5.3, 5.4_
  
  - [ ]* 7.2 Write property test for PDF filename format
    - **Property 13: PDF filename format**
    - **Validates: Requirements 5.3**
  
  - [ ]* 7.3 Write property test for PDF generation completeness
    - **Property 14: PDF generation completeness**
    - **Validates: Requirements 5.1**

- [ ] 8. Build main App component
  - [x] 8.1 Create App component with state management


    - Initialize InvoiceData state with default values
    - Implement handleInputChange function for form updates
    - Generate initial invoice number on mount
    - Calculate derived values (subtotal, tax, grand total) from state
    - Implement handleDownloadPDF function
    - _Requirements: 2.1, 2.3, 2.4, 2.5, 3.1_
  
  - [ ] 8.2 Write property test for preview reactivity

    - **Property 4: Preview reactivity and completeness**
    - **Validates: Requirements 2.1, 2.2**
  
  - [ ] 8.3 Write property test for currency symbol update

    - **Property 11: Currency symbol update**
    - **Validates: Requirements 4.2**
  
  - [ ] 8.4 Write property test for currency value preservation

    - **Property 12: Currency change preserves values**
    - **Validates: Requirements 4.3**

- [x] 9. Create application layout and styling


  - Create main App.css with two-pane grid layout
  - Implement responsive design with media queries for mobile
  - Apply modern light theme with CSS variables
  - Style card containers with soft shadows and spacing
  - Add subtle hover and focus states for inputs
  - Ensure clean minimal aesthetic throughout
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

- [x] 10. Add input validation and error handling


  - Implement validation for positive numbers in hours and rate fields
  - Add validation for tax percentage (0-100 range)
  - Validate date inputs (due date not before invoice date)
  - Display inline error messages for invalid inputs
  - Disable PDF button when required fields are empty
  - Add error boundaries for PDF generation failures
  - _Requirements: 1.4, 1.5_

- [x] 11. Checkpoint - Ensure all tests pass


  - Ensure all tests pass, ask the user if questions arise.

- [x] 12. Set up development server configuration


  - Configure Vite to run on port 5173 (default)
  - Add fallback configuration for port 3000 if needed
  - Set up hot module replacement
  - Configure build output directory
  - _Requirements: 8.1, 8.2_

- [ ] 13. Create test utilities and generators for property-based testing

  - Write arbitraryPositiveNumber generator for fast-check
  - Write arbitraryTaxPercentage generator (0-100)
  - Write arbitraryClientName generator (alphanumeric + special chars)
  - Write arbitraryMultiLineText generator
  - Write arbitraryCurrency generator
  - Write arbitraryInvoiceData generator for complete invoice data
  - Configure fast-check to run 100 iterations per property test

- [x] 14. Final checkpoint - Ensure all tests pass


  - Ensure all tests pass, ask the user if questions arise.

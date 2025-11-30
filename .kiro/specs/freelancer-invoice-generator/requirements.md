# Requirements Document

## Introduction

The Freelancer Invoice Generator is a single-page web application that enables freelancers to quickly create professional invoices. The system provides a split-pane interface with real-time invoice preview and PDF export capabilities, allowing users to generate invoices without requiring complex software or templates.

## Glossary

- **Invoice Generator**: The web application system that creates invoices
- **User**: A freelancer or service provider using the system to create invoices
- **Invoice Preview**: The real-time visual representation of the invoice being created
- **PDF Export**: The process of converting the invoice to a downloadable PDF file
- **Input Form**: The left-pane interface containing all invoice data entry fields
- **Invoice Number**: A unique identifier automatically generated for each invoice
- **Subtotal**: The amount calculated by multiplying hours worked by hourly rate
- **Tax Amount**: The amount calculated by applying tax percentage to the subtotal
- **Grand Total**: The final amount including subtotal plus tax amount

## Requirements

### Requirement 1

**User Story:** As a freelancer, I want to enter client and service details, so that I can create a customized invoice for my work.

#### Acceptance Criteria

1. WHEN the User opens the Invoice Generator THEN the system SHALL display an input form with fields for client name, service description, hours worked, hourly rate, tax percentage, invoice date, and due date
2. WHEN the User enters text into the client name field THEN the system SHALL accept alphanumeric characters and special characters
3. WHEN the User enters text into the service description field THEN the system SHALL accept multi-line text input
4. WHEN the User enters a value into the hours worked field THEN the system SHALL accept positive numeric values including decimals
5. WHEN the User enters a value into the hourly rate field THEN the system SHALL accept positive numeric values with up to two decimal places

### Requirement 2

**User Story:** As a freelancer, I want to see a real-time preview of my invoice, so that I can verify the information before generating the final document.

#### Acceptance Criteria

1. WHEN the User enters data into any input field THEN the Invoice Generator SHALL update the Invoice Preview immediately
2. WHEN the Invoice Preview displays THEN the system SHALL show the invoice number, client name, service description, hours worked, hourly rate, subtotal, tax percentage, tax amount, and grand total
3. WHEN calculating the subtotal THEN the Invoice Generator SHALL multiply hours worked by hourly rate
4. WHEN calculating the tax amount THEN the Invoice Generator SHALL multiply the subtotal by the tax percentage divided by 100
5. WHEN calculating the grand total THEN the Invoice Generator SHALL add the subtotal and tax amount

### Requirement 3

**User Story:** As a freelancer, I want to automatically generate unique invoice numbers, so that I can maintain organized records without manual tracking.

#### Acceptance Criteria

1. WHEN the Invoice Generator initializes THEN the system SHALL generate a unique invoice number automatically
2. WHEN a new invoice is created THEN the Invoice Generator SHALL increment the invoice number sequentially
3. WHEN the invoice number is displayed THEN the system SHALL format it with a prefix and zero-padded numeric sequence

### Requirement 4

**User Story:** As a freelancer, I want to select different currencies, so that I can invoice clients in their preferred currency.

#### Acceptance Criteria

1. WHEN the User accesses the currency selector THEN the Invoice Generator SHALL display a list of common currency options
2. WHEN the User selects a currency THEN the system SHALL update all monetary values in the Invoice Preview with the selected currency symbol
3. WHEN the currency is changed THEN the Invoice Generator SHALL preserve all entered numeric values and only update the display format

### Requirement 5

**User Story:** As a freelancer, I want to download my invoice as a PDF, so that I can send it to clients via email or other channels.

#### Acceptance Criteria

1. WHEN the User clicks the download PDF button THEN the Invoice Generator SHALL generate a PDF file containing the invoice data
2. WHEN the PDF is generated THEN the system SHALL format the document to match the Invoice Preview layout
3. WHEN the PDF download completes THEN the Invoice Generator SHALL save the file with a name containing the invoice number and client name
4. WHEN generating the PDF THEN the system SHALL preserve all formatting including fonts, spacing, and alignment

### Requirement 6

**User Story:** As a freelancer, I want to use a clean and minimal interface, so that I can focus on creating invoices without distractions.

#### Acceptance Criteria

1. WHEN the Invoice Generator loads THEN the system SHALL display a two-pane layout with the Input Form on the left and Invoice Preview on the right
2. WHEN displaying UI components THEN the system SHALL use card-style containers with soft shadows and ample spacing
3. WHEN rendering the interface THEN the Invoice Generator SHALL apply a modern light theme with minimal visual clutter
4. WHEN the User interacts with form fields THEN the system SHALL provide subtle visual feedback without disrupting the calm aesthetic
5. WHEN viewed on different screen sizes THEN the Invoice Generator SHALL maintain readability and usability

### Requirement 7

**User Story:** As a freelancer, I want to add payment notes or instructions to my invoice, so that clients know how to pay me.

#### Acceptance Criteria

1. WHEN the Input Form displays THEN the Invoice Generator SHALL include a field for payment notes
2. WHEN the User enters payment notes THEN the system SHALL display them in the Invoice Preview
3. WHEN the payment notes are displayed THEN the Invoice Generator SHALL position them at the bottom of the invoice

### Requirement 8

**User Story:** As a developer, I want the application to run locally on a standard development port, so that I can test and develop the application easily.

#### Acceptance Criteria

1. WHEN the Invoice Generator is started in development mode THEN the system SHALL run on port 5173 or port 3000
2. WHEN the development server starts THEN the system SHALL be accessible via HTTP protocol on localhost
3. WHEN the User accesses the application URL THEN the Invoice Generator SHALL load and display the interface within 3 seconds

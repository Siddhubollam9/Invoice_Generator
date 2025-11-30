import { useState, useEffect, useMemo } from 'react';
import InputForm from './components/InputForm';
import InvoicePreview from './components/InvoicePreview';
import type { InvoiceData } from './types/invoice';
import { generateInvoiceNumber } from './utils/invoiceNumber';
import { 
  calculateSubtotal, 
  calculateTax, 
  calculateGrandTotal 
} from './utils/calculations';
import { generatePDF } from './utils/pdfGenerator';
import styles from './App.module.css';

function App() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>({
    invoiceNumber: '',
    clientName: '',
    serviceDescription: '',
    hoursWorked: 0,
    hourlyRate: 0,
    taxPercentage: 0,
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    paymentNotes: '',
    currency: 'USD'
  });

  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  // Generate invoice number on mount
  useEffect(() => {
    const invoiceNumber = generateInvoiceNumber();
    setInvoiceData(prev => ({ ...prev, invoiceNumber }));
  }, []);

  // Calculate derived values
  const subtotal = useMemo(
    () => calculateSubtotal(invoiceData.hoursWorked, invoiceData.hourlyRate),
    [invoiceData.hoursWorked, invoiceData.hourlyRate]
  );

  const taxAmount = useMemo(
    () => calculateTax(subtotal, invoiceData.taxPercentage),
    [subtotal, invoiceData.taxPercentage]
  );

  const grandTotal = useMemo(
    () => calculateGrandTotal(subtotal, taxAmount),
    [subtotal, taxAmount]
  );

  const handleInputChange = (field: keyof InvoiceData, value: string | number) => {
    // Validate due date is not before invoice date
    if (field === 'dueDate' && typeof value === 'string') {
      if (invoiceData.invoiceDate && value < invoiceData.invoiceDate) {
        alert('Due date cannot be before invoice date');
        return;
      }
    }
    
    setInvoiceData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);
    try {
      await generatePDF('invoice-preview', {
        invoiceData,
        subtotal,
        taxAmount,
        grandTotal
      });
    } catch (error) {
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.appTitle}>Freelancer Invoice Generator</h1>
      </header>
      
      <main className={styles.main}>
        <div className={styles.formSection}>
          <InputForm data={invoiceData} onChange={handleInputChange} />
        </div>
        
        <div className={styles.previewSection}>
          <div id="invoice-preview">
            <InvoicePreview
              data={invoiceData}
              subtotal={subtotal}
              taxAmount={taxAmount}
              grandTotal={grandTotal}
            />
          </div>
          
          <button
            className={styles.downloadButton}
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF || !invoiceData.clientName}
          >
            {isGeneratingPDF ? 'Generating PDF...' : 'Download as PDF'}
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;

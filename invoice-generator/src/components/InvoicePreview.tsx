import type { InvoiceData } from '../types/invoice';
import { formatCurrency } from '../utils/calculations';
import styles from './InvoicePreview.module.css';

interface InvoicePreviewProps {
  data: InvoiceData;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}

export default function InvoicePreview({ 
  data, 
  subtotal, 
  taxAmount, 
  grandTotal 
}: InvoicePreviewProps) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>INVOICE</h1>
        <div className={styles.invoiceNumber}>
          {data.invoiceNumber}
        </div>
      </div>

      <div className={styles.dates}>
        <div className={styles.dateItem}>
          <span className={styles.dateLabel}>Invoice Date:</span>
          <span className={styles.dateValue}>
            {data.invoiceDate || 'Not set'}
          </span>
        </div>
        <div className={styles.dateItem}>
          <span className={styles.dateLabel}>Due Date:</span>
          <span className={styles.dateValue}>
            {data.dueDate || 'Not set'}
          </span>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Bill To:</h3>
        <p className={styles.clientName}>
          {data.clientName || 'Client Name'}
        </p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Service Details</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Description</th>
              <th className={styles.th}>Hours</th>
              <th className={styles.th}>Rate</th>
              <th className={styles.th}>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={styles.td}>
                {data.serviceDescription || 'Service description'}
              </td>
              <td className={styles.td}>{data.hoursWorked || 0}</td>
              <td className={styles.td}>
                {formatCurrency(data.hourlyRate || 0, data.currency)}
              </td>
              <td className={styles.td}>
                {formatCurrency(subtotal, data.currency)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Subtotal:</span>
          <span className={styles.summaryValue}>
            {formatCurrency(subtotal, data.currency)}
          </span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>
            Tax ({data.taxPercentage || 0}%):
          </span>
          <span className={styles.summaryValue}>
            {formatCurrency(taxAmount, data.currency)}
          </span>
        </div>
        <div className={`${styles.summaryRow} ${styles.grandTotalRow}`}>
          <span className={styles.summaryLabel}>Grand Total:</span>
          <span className={styles.summaryValue}>
            {formatCurrency(grandTotal, data.currency)}
          </span>
        </div>
      </div>

      {data.paymentNotes && (
        <div className={styles.footer}>
          <h3 className={styles.sectionTitle}>Payment Notes</h3>
          <p className={styles.paymentNotes}>{data.paymentNotes}</p>
        </div>
      )}
    </div>
  );
}

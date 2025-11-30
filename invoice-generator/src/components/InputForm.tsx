import type { InvoiceData } from '../types/invoice';
import { CURRENCY_OPTIONS } from '../types/invoice';
import styles from './InputForm.module.css';

interface InputFormProps {
  data: InvoiceData;
  onChange: (field: keyof InvoiceData, value: string | number) => void;
}

export default function InputForm({ data, onChange }: InputFormProps) {
  const handleInputChange = (field: keyof InvoiceData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const value = e.target.value;
    
    // Convert to number for numeric fields with validation
    if (['hoursWorked', 'hourlyRate', 'taxPercentage'].includes(field)) {
      const numValue = value === '' ? 0 : parseFloat(value);
      
      // Validate positive numbers
      if (field === 'hoursWorked' || field === 'hourlyRate') {
        if (numValue < 0) return;
      }
      
      // Validate tax percentage range
      if (field === 'taxPercentage') {
        if (numValue < 0 || numValue > 100) return;
      }
      
      onChange(field, numValue);
    } else {
      onChange(field, value);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Invoice Details</h2>
      
      <div className={styles.formGroup}>
        <label htmlFor="clientName" className={styles.label}>
          Client Name
        </label>
        <input
          id="clientName"
          type="text"
          className={styles.input}
          value={data.clientName}
          onChange={handleInputChange('clientName')}
          placeholder="Enter client name"
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="serviceDescription" className={styles.label}>
          Service Description
        </label>
        <textarea
          id="serviceDescription"
          className={styles.textarea}
          value={data.serviceDescription}
          onChange={handleInputChange('serviceDescription')}
          placeholder="Describe the services provided"
          rows={4}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.formGroup}>
          <label htmlFor="hoursWorked" className={styles.label}>
            Hours Worked
          </label>
          <input
            id="hoursWorked"
            type="number"
            className={styles.input}
            value={data.hoursWorked || ''}
            onChange={handleInputChange('hoursWorked')}
            placeholder="0"
            min="0"
            step="0.5"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="hourlyRate" className={styles.label}>
            Hourly Rate
          </label>
          <input
            id="hourlyRate"
            type="number"
            className={styles.input}
            value={data.hourlyRate || ''}
            onChange={handleInputChange('hourlyRate')}
            placeholder="0.00"
            min="0"
            step="0.01"
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="taxPercentage" className={styles.label}>
          Tax Percentage (%)
        </label>
        <input
          id="taxPercentage"
          type="number"
          className={styles.input}
          value={data.taxPercentage || ''}
          onChange={handleInputChange('taxPercentage')}
          placeholder="0"
          min="0"
          max="100"
          step="0.1"
        />
      </div>

      <div className={styles.row}>
        <div className={styles.formGroup}>
          <label htmlFor="invoiceDate" className={styles.label}>
            Invoice Date
          </label>
          <input
            id="invoiceDate"
            type="date"
            className={styles.input}
            value={data.invoiceDate}
            onChange={handleInputChange('invoiceDate')}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="dueDate" className={styles.label}>
            Due Date
          </label>
          <input
            id="dueDate"
            type="date"
            className={styles.input}
            value={data.dueDate}
            onChange={handleInputChange('dueDate')}
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="currency" className={styles.label}>
          Currency
        </label>
        <select
          id="currency"
          className={styles.select}
          value={data.currency}
          onChange={handleInputChange('currency')}
        >
          {CURRENCY_OPTIONS.map((curr) => (
            <option key={curr} value={curr}>
              {curr}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="paymentNotes" className={styles.label}>
          Payment Notes
        </label>
        <textarea
          id="paymentNotes"
          className={styles.textarea}
          value={data.paymentNotes}
          onChange={handleInputChange('paymentNotes')}
          placeholder="Add payment instructions or notes"
          rows={3}
        />
      </div>
    </div>
  );
}

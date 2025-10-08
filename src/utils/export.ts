import { Expense } from '@/types/expense';
import { formatDate } from '@/utils/format';

export const exportExpensesToCSV = (expenses: Expense[]): void => {
  if (expenses.length === 0) {
    alert('No expenses to export');
    return;
  }

  // Prepare data with required columns: Date, Category, Amount, Description
  const csvData = expenses.map(expense => ({
    Date: formatDate(expense.date),
    Category: expense.category,
    Amount: expense.amount,
    Description: expense.description
  }));

  // Create CSV content
  const headers = ['Date', 'Category', 'Amount', 'Description'];
  const csvContent = [
    headers.join(','),
    ...csvData.map(row =>
      headers.map(header => {
        const value = row[header as keyof typeof row];
        // Escape commas and quotes in text fields
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  // Create and trigger download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `expenses_export_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
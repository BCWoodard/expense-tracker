'use client';

import { useState, useEffect } from 'react';
import { Expense } from '@/types/expense';
import { storage } from '@/utils/storage';
import { calculateExpenseSummary } from '@/utils/calculations';
import { exportExpensesToCSV } from '@/utils/export';
import SummaryCards from '@/components/dashboard/SummaryCards';
import CategoryChart from '@/components/dashboard/CategoryChart';
import RecentExpenses from '@/components/dashboard/RecentExpenses';
import ExpenseForm from '@/components/forms/ExpenseForm';
import { Download } from 'lucide-react';

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    loadExpenses();
  }, [refreshTrigger]);

  const loadExpenses = () => {
    const loadedExpenses = storage.getExpenses();
    setExpenses(loadedExpenses);
  };

  const handleExpenseAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleExportData = () => {
    exportExpensesToCSV(expenses);
  };

  const summary = calculateExpenseSummary(expenses);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-2">Track your expenses and manage your budget</p>
          </div>
          <button
            onClick={handleExportData}
            disabled={expenses.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Download size={18} />
            Export Data
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mb-8">
        <SummaryCards summary={summary} />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Add Expense Form */}
        <div className="lg:col-span-1">
          <ExpenseForm onSuccess={handleExpenseAdded} />
        </div>

        {/* Right Column - Charts and Recent */}
        <div className="lg:col-span-2 space-y-8">
          <CategoryChart summary={summary} />
          <RecentExpenses expenses={expenses} />
        </div>
      </div>
    </div>
  );
}
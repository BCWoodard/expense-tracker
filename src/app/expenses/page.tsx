'use client';

import { useState } from 'react';
import { Expense } from '@/types/expense';
import ExpenseList from '@/components/expenses/ExpenseList';
import ExpenseForm from '@/components/forms/ExpenseForm';

export default function ExpensesPage() {
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const handleExpenseUpdated = () => {
    setEditingExpense(null);
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Expenses</h1>
        <p className="text-gray-600 mt-2">View, search, and manage all your expenses</p>
      </div>

      {/* Edit Form Modal */}
      {editingExpense && (
        <div className="mb-8">
          <ExpenseForm
            editingExpense={editingExpense}
            onSuccess={handleExpenseUpdated}
            onCancel={handleCancelEdit}
          />
        </div>
      )}

      {/* Expense List */}
      <ExpenseList
        onEditExpense={handleEditExpense}
        refreshTrigger={refreshTrigger}
      />
    </div>
  );
}
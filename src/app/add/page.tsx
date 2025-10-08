'use client';

import { useRouter } from 'next/navigation';
import ExpenseForm from '@/components/forms/ExpenseForm';

export default function AddExpensePage() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push('/');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Add Expense</h1>
        <p className="text-gray-600 mt-2">Record a new expense to track your spending</p>
      </div>

      <ExpenseForm onSuccess={handleSuccess} />
    </div>
  );
}
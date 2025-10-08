'use client';

import { useState, useEffect } from 'react';
import { Expense, ExpenseCategory, EXPENSE_CATEGORIES, CATEGORY_COLORS } from '@/types/expense';
import { storage } from '@/utils/storage';
import { calculateExpenseSummary } from '@/utils/calculations';
import { formatCurrency } from '@/utils/format';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { startOfMonth, endOfMonth, eachMonthOfInterval, format, subMonths } from 'date-fns';

export default function AnalyticsPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    const loadedExpenses = storage.getExpenses();
    setExpenses(loadedExpenses);
  }, []);

  const summary = calculateExpenseSummary(expenses);

  // Monthly spending trend data
  const getMonthlyTrendData = () => {
    const currentDate = new Date();
    const sixMonthsAgo = subMonths(currentDate, 5);
    const months = eachMonthOfInterval({ start: sixMonthsAgo, end: currentDate });

    return months.map(month => {
      const monthStart = startOfMonth(month);
      const monthEnd = endOfMonth(month);

      const monthlyExpenses = expenses.filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= monthStart && expenseDate <= monthEnd;
      });

      const total = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

      return {
        month: format(month, 'MMM yyyy'),
        total,
      };
    });
  };

  // Category breakdown for bar chart
  const getCategoryBreakdownData = () => {
    return EXPENSE_CATEGORIES.map(category => ({
      category,
      amount: summary.categoryBreakdown[category],
      percentage: summary.totalSpending > 0 ? (summary.categoryBreakdown[category] / summary.totalSpending) * 100 : 0,
    })).filter(item => item.amount > 0);
  };

  const monthlyTrendData = getMonthlyTrendData();
  const categoryBreakdownData = getCategoryBreakdownData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-2">Detailed insights into your spending patterns</p>
      </div>

      {expenses.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <p className="text-lg font-medium text-gray-900 mb-2">No Data Available</p>
          <p className="text-gray-600">Add some expenses to see your spending analytics.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Monthly Spending Trend */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Spending Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `$${value}`} />
                  <Tooltip formatter={(value: number) => [formatCurrency(value), 'Amount']} />
                  <Line
                    type="monotone"
                    dataKey="total"
                    stroke="#3B82F6"
                    strokeWidth={3}
                    dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Spending Breakdown */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Spending by Category</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryBreakdownData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis tickFormatter={(value) => `$${value}`} />
                  <Tooltip formatter={(value: number) => [formatCurrency(value), 'Amount']} />
                  <Bar
                    dataKey="amount"
                    fill="#3B82F6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detailed Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Top Categories */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Spending Categories</h3>
              <div className="space-y-4">
                {summary.topCategories.slice(0, 5).map((item, index) => (
                  <div key={item.category} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                        <span className="text-sm font-semibold text-gray-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{item.category}</p>
                        <p className="text-sm text-gray-600">{item.percentage.toFixed(1)}% of total</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatCurrency(item.amount)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Summary Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Total Expenses</span>
                  <span className="font-semibold text-gray-900">{expenses.length}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Total Amount</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(summary.totalSpending)}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">This Month</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(summary.monthlySpending)}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Average per Expense</span>
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(expenses.length > 0 ? summary.totalSpending / expenses.length : 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600">Categories Used</span>
                  <span className="font-semibold text-gray-900">
                    {summary.topCategories.filter(cat => cat.amount > 0).length} of {EXPENSE_CATEGORIES.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
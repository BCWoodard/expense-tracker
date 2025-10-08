import { Expense, ExpenseCategory, ExpenseSummary } from '@/types/expense';
import { startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';

export const calculateExpenseSummary = (expenses: Expense[]): ExpenseSummary => {
  const currentMonth = new Date();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const totalSpending = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const monthlyExpenses = expenses.filter(expense => {
    const expenseDate = parseISO(expense.date);
    return isWithinInterval(expenseDate, { start: monthStart, end: monthEnd });
  });

  const monthlySpending = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const categoryBreakdown: Record<ExpenseCategory, number> = {
    Food: 0,
    Transportation: 0,
    Entertainment: 0,
    Shopping: 0,
    Bills: 0,
    Other: 0,
  };

  expenses.forEach(expense => {
    categoryBreakdown[expense.category] += expense.amount;
  });

  const topCategories = Object.entries(categoryBreakdown)
    .map(([category, amount]) => ({
      category: category as ExpenseCategory,
      amount,
      percentage: totalSpending > 0 ? (amount / totalSpending) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return {
    totalSpending,
    monthlySpending,
    categoryBreakdown,
    topCategories,
  };
};

export const filterExpenses = (
  expenses: Expense[],
  filters: {
    category?: ExpenseCategory | 'all';
    dateFrom?: string;
    dateTo?: string;
    searchTerm?: string;
  }
): Expense[] => {
  return expenses.filter(expense => {
    // Category filter
    if (filters.category && filters.category !== 'all' && expense.category !== filters.category) {
      return false;
    }

    // Date range filter
    if (filters.dateFrom || filters.dateTo) {
      const expenseDate = new Date(expense.date);
      if (filters.dateFrom && expenseDate < new Date(filters.dateFrom)) {
        return false;
      }
      if (filters.dateTo && expenseDate > new Date(filters.dateTo + 'T23:59:59')) {
        return false;
      }
    }

    // Search term filter
    if (filters.searchTerm) {
      const searchTerm = filters.searchTerm.toLowerCase();
      return (
        expense.description.toLowerCase().includes(searchTerm) ||
        expense.category.toLowerCase().includes(searchTerm) ||
        expense.amount.toString().includes(searchTerm)
      );
    }

    return true;
  });
};
'use client';

import { ExpenseSummary } from '@/types/expense';
import { formatCurrency } from '@/utils/format';
import { DollarSign, TrendingUp, Calendar, Target } from 'lucide-react';

interface SummaryCardsProps {
  summary: ExpenseSummary;
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      title: 'Total Spending',
      value: formatCurrency(summary.totalSpending),
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'This Month',
      value: formatCurrency(summary.monthlySpending),
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Top Category',
      value: summary.topCategories[0]?.category || 'None',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      subtitle: summary.topCategories[0] ? formatCurrency(summary.topCategories[0].amount) : '',
    },
    {
      title: 'Categories Used',
      value: summary.topCategories.filter(cat => cat.amount > 0).length.toString(),
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      subtitle: `of ${Object.keys(summary.categoryBreakdown).length}`,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const IconComponent = card.icon;
        return (
          <div key={card.title} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${card.bgColor}`}>
                <IconComponent className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">{card.title}</p>
              <p className="text-2xl font-semibold text-gray-900 mb-1">{card.value}</p>
              {card.subtitle && (
                <p className="text-xs text-gray-500">{card.subtitle}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
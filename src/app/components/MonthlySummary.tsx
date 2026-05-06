import React from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

export function MonthlySummary() {
  const { getMonthlySummaries } = useApp();
  const summaries = getMonthlySummaries();

  const formatMonth = (month: string) => {
    return new Date(month + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getComparisonWithPreviousMonth = (index: number) => {
    if (index >= summaries.length - 1) return null;

    const current = summaries[index];
    const previous = summaries[index + 1];

    const incomeChange = current.totalIncome - previous.totalIncome;
    const expenseChange = current.totalExpenses - previous.totalExpenses;
    const savingsChange = current.savings - previous.savings;

    return {
      incomeChange,
      expenseChange,
      savingsChange,
      incomePercent: previous.totalIncome > 0 ? (incomeChange / previous.totalIncome) * 100 : 0,
      expensePercent: previous.totalExpenses > 0 ? (expenseChange / previous.totalExpenses) * 100 : 0,
      savingsPercent: previous.savings !== 0 ? (savingsChange / Math.abs(previous.savings)) * 100 : 0
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Monthly Summary</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Detailed breakdown of your finances</p>
      </div>

      {/* Summaries */}
      {summaries.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
          <Calendar className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No data available yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Start adding income and expenses to see your monthly summaries
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {summaries.map((summary, index) => {
            const comparison = getComparisonWithPreviousMonth(index);

            return (
              <div
                key={summary.month}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 dark:bg-indigo-900 p-3 rounded-lg">
                      <Calendar className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {formatMonth(summary.month)}
                      </h3>
                      {index === 0 && (
                        <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                          Current Month
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Main Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-green-800 dark:text-green-300">
                        Total Income
                      </span>
                      {comparison && comparison.incomeChange !== 0 && (
                        <span className={`text-xs flex items-center gap-1 ${comparison.incomeChange > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {comparison.incomeChange > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {Math.abs(comparison.incomePercent).toFixed(1)}%
                        </span>
                      )}
                    </div>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ${summary.totalIncome.toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-red-800 dark:text-red-300">
                        Total Expenses
                      </span>
                      {comparison && comparison.expenseChange !== 0 && (
                        <span className={`text-xs flex items-center gap-1 ${comparison.expenseChange > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                          {comparison.expenseChange > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {Math.abs(comparison.expensePercent).toFixed(1)}%
                        </span>
                      )}
                    </div>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                      ${summary.totalExpenses.toLocaleString()}
                    </p>
                  </div>

                  <div className={`rounded-lg p-4 ${summary.savings >= 0 ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-orange-50 dark:bg-orange-900/20'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-sm font-medium ${summary.savings >= 0 ? 'text-blue-800 dark:text-blue-300' : 'text-orange-800 dark:text-orange-300'}`}>
                        {summary.savings >= 0 ? 'Savings' : 'Deficit'}
                      </span>
                      {comparison && comparison.savingsChange !== 0 && (
                        <span className={`text-xs flex items-center gap-1 ${comparison.savingsChange > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {comparison.savingsChange > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          ${Math.abs(comparison.savingsChange).toLocaleString()}
                        </span>
                      )}
                    </div>
                    <p className={`text-2xl font-bold ${summary.savings >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-orange-600 dark:text-orange-400'}`}>
                      ${Math.abs(summary.savings).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Expense Breakdown */}
                {Object.keys(summary.expensesByCategory).length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                      Expense Breakdown by Category
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {Object.entries(summary.expensesByCategory)
                        .sort(([, a], [, b]) => b - a)
                        .map(([category, amount]) => (
                          <div
                            key={category}
                            className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3"
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <DollarSign className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                                {category}
                              </span>
                            </div>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">
                              ${amount.toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {((amount / summary.totalExpenses) * 100).toFixed(1)}%
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

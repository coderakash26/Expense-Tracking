import React from 'react';
import { useApp } from '../context/AppContext';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Wallet, CreditCard, TrendingUp, PiggyBank, ArrowUp, ArrowDown, Sparkles } from 'lucide-react';

export function Dashboard() {
  const { getCurrentMonthSummary, getMonthlySummaries, savingsGoal, loadDemoData, incomes, expenses } = useApp();
  const currentSummary = getCurrentMonthSummary();
  const monthlySummaries = getMonthlySummaries().slice(0, 6);

  const hasData = incomes.length > 0 || expenses.length > 0;

  const stats = [
    {
      name: 'Total Income',
      value: `$${currentSummary.totalIncome.toLocaleString()}`,
      icon: Wallet,
      color: 'bg-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      textColor: 'text-green-600 dark:text-green-400',
      trend: '+12%'
    },
    {
      name: 'Total Expenses',
      value: `$${currentSummary.totalExpenses.toLocaleString()}`,
      icon: CreditCard,
      color: 'bg-red-500',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      textColor: 'text-red-600 dark:text-red-400',
      trend: '-5%'
    },
    {
      name: 'Balance',
      value: `$${currentSummary.savings.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      textColor: 'text-blue-600 dark:text-blue-400',
      trend: '+8%'
    },
    {
      name: 'Savings',
      value: `$${currentSummary.savings.toLocaleString()}`,
      icon: PiggyBank,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      textColor: 'text-purple-600 dark:text-purple-400',
      progress: savingsGoal > 0 ? Math.min((currentSummary.savings / savingsGoal) * 100, 100) : 0
    },
  ];

  const expensePieData = Object.entries(currentSummary.expensesByCategory).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f97316', '#84cc16'];

  const monthlyBarData = monthlySummaries.reverse().map(summary => ({
    month: new Date(summary.month + '-01').toLocaleDateString('en-US', { month: 'short' }),
    income: summary.totalIncome,
    expenses: summary.totalExpenses,
    savings: summary.savings
  }));

  return (
    <div className="space-y-6">
      {/* Welcome Banner with Demo Data Button */}
      {!hasData && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Welcome to Expense Tracker! 👋</h3>
              <p className="text-indigo-100 mb-4">
                Start tracking your finances or load demo data to explore the features.
              </p>
            </div>
            <button
              onClick={loadDemoData}
              className="flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-colors shadow-lg"
            >
              <Sparkles className="h-5 w-5" />
              Load Demo Data
            </button>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`h-6 w-6 ${stat.textColor}`} />
                </div>
                {stat.trend && (
                  <span className={`text-sm font-medium ${stat.trend.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'} flex items-center gap-1`}>
                    {stat.trend.startsWith('+') ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                    {stat.trend}
                  </span>
                )}
              </div>
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{stat.name}</h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              {stat.progress !== undefined && (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                    <span>Goal Progress</span>
                    <span>{stat.progress.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`${stat.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${stat.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expense Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Expense Breakdown</h3>
          {expensePieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expensePieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expensePieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-gray-400 dark:text-gray-500">
              No expense data available
            </div>
          )}
        </div>

        {/* Monthly Trends */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Trends</h3>
          {monthlyBarData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyBarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                />
                <Legend />
                <Bar dataKey="income" fill="#10b981" name="Income" />
                <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
                <Bar dataKey="savings" fill="#6366f1" name="Savings" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-gray-400 dark:text-gray-500">
              No monthly data available
            </div>
          )}
        </div>
      </div>

      {/* Quick Summary */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-sm p-6 text-white">
        <h3 className="text-lg font-semibold mb-2">Monthly Summary</h3>
        <p className="text-indigo-100 mb-4">
          {currentSummary.savings >= 0
            ? `Great job! You've saved $${currentSummary.savings.toLocaleString()} this month.`
            : `You're over budget by $${Math.abs(currentSummary.savings).toLocaleString()} this month.`
          }
        </p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-indigo-200 text-sm">Income</p>
            <p className="text-xl font-bold">${currentSummary.totalIncome.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-indigo-200 text-sm">Expenses</p>
            <p className="text-xl font-bold">${currentSummary.totalExpenses.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-indigo-200 text-sm">Savings</p>
            <p className="text-xl font-bold">${currentSummary.savings.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

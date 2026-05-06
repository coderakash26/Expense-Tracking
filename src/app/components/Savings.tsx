import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PiggyBank, Target, TrendingUp, AlertCircle } from 'lucide-react';

export function Savings() {
  const { getCurrentMonthSummary, savingsGoal, setSavingsGoal, manualSavings, setManualSavings } = useApp();
  const summary = getCurrentMonthSummary();
  const [goalInput, setGoalInput] = useState(savingsGoal.toString());
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [manualSavingsInput, setManualSavingsInput] = useState('');
  const [showManualSavingsForm, setShowManualSavingsForm] = useState(false);

  const currentMonth = new Date().toISOString().slice(0, 7);
  const hasManualSavings = manualSavings[currentMonth] !== undefined;

  const handleSetGoal = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingsGoal(Number(goalInput));
    setShowGoalForm(false);
  };

  const handleSetManualSavings = (e: React.FormEvent) => {
    e.preventDefault();
    setManualSavings(currentMonth, Number(manualSavingsInput));
    setShowManualSavingsForm(false);
    setManualSavingsInput('');
  };

  const savingsPercentage = savingsGoal > 0 ? Math.min((summary.savings / savingsGoal) * 100, 100) : 0;
  const isOnTrack = summary.savings >= savingsGoal * 0.8;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Savings Tracker</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Monitor your savings progress</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setShowManualSavingsForm(!showManualSavingsForm);
              setManualSavingsInput(hasManualSavings ? manualSavings[currentMonth].toString() : '');
            }}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
          >
            <PiggyBank className="h-5 w-5" />
            {hasManualSavings ? 'Update' : 'Set'} Manual Savings
          </button>
          <button
            onClick={() => setShowGoalForm(!showGoalForm)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
          >
            <Target className="h-5 w-5" />
            {savingsGoal > 0 ? 'Update' : 'Set'} Goal
          </button>
        </div>
      </div>

      {/* Goal Form */}
      {showGoalForm && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Set Savings Goal
          </h3>
          <form onSubmit={handleSetGoal} className="flex gap-4">
            <div className="flex-1">
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Enter your monthly savings goal"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
            >
              Save Goal
            </button>
            <button
              type="button"
              onClick={() => setShowGoalForm(false)}
              className="px-6 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Manual Savings Form */}
      {showManualSavingsForm && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Set Manual Savings Amount
          </h3>
          <form onSubmit={handleSetManualSavings} className="flex gap-4">
            <div className="flex-1">
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={manualSavingsInput}
                onChange={(e) => setManualSavingsInput(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Enter your manual savings amount"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
            >
              Save Savings
            </button>
            <button
              type="button"
              onClick={() => setShowManualSavingsForm(false)}
              className="px-6 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </form>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            This will override the calculated savings (Income - Expenses) for this month.
          </p>
        </div>
      )}

      {/* Savings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl shadow-sm p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <PiggyBank className="h-8 w-8" />
            <h3 className="text-lg font-semibold">Current Savings</h3>
          </div>
          <p className="text-4xl font-bold">${summary.savings.toLocaleString()}</p>
          <p className="text-purple-100 mt-2">This month</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Target className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Savings Goal</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900 dark:text-white">
            ${savingsGoal.toLocaleString()}
          </p>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Monthly target</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Progress</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900 dark:text-white">
            {savingsPercentage.toFixed(0)}%
          </p>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Of goal achieved</p>
        </div>
      </div>

      {/* Progress Bar */}
      {savingsGoal > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Goal Progress</h3>
            <span className={`text-sm font-medium ${isOnTrack ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
              {isOnTrack ? 'On Track' : 'Below Target'}
            </span>
          </div>
          <div className="relative">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-8">
              <div
                className={`h-8 rounded-full transition-all duration-500 flex items-center justify-end pr-4 ${
                  savingsPercentage >= 100
                    ? 'bg-green-500'
                    : savingsPercentage >= 80
                    ? 'bg-blue-500'
                    : savingsPercentage >= 50
                    ? 'bg-yellow-500'
                    : 'bg-orange-500'
                }`}
                style={{ width: `${Math.min(savingsPercentage, 100)}%` }}
              >
                {savingsPercentage > 10 && (
                  <span className="text-white font-semibold text-sm">
                    ${summary.savings.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-600 dark:text-gray-400">
              <span>$0</span>
              <span>${savingsGoal.toLocaleString()}</span>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            {summary.savings >= savingsGoal
              ? `Congratulations! You've exceeded your savings goal by $${(summary.savings - savingsGoal).toLocaleString()}!`
              : `You need $${(savingsGoal - summary.savings).toLocaleString()} more to reach your goal.`
            }
          </div>
        </div>
      )}

      {/* Savings Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Savings Calculation</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-400">Total Income</span>
            <span className="text-lg font-semibold text-green-600 dark:text-green-400">
              ${summary.totalIncome.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-400">Total Expenses</span>
            <span className="text-lg font-semibold text-red-600 dark:text-red-400">
              -${summary.totalExpenses.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-400">Calculated Savings</span>
            <span className="text-lg font-semibold text-blue-600 dark:text-blue-400">
              ${(summary.totalIncome - summary.totalExpenses).toLocaleString()}
            </span>
          </div>
          {hasManualSavings && (
            <div className="flex items-center justify-between py-3 bg-yellow-50 dark:bg-yellow-900/20 px-4 rounded-lg">
              <span className="font-medium text-gray-900 dark:text-white">Manual Savings Override</span>
              <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                ${manualSavings[currentMonth].toLocaleString()}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between py-3 bg-indigo-50 dark:bg-indigo-900/20 px-4 rounded-lg">
            <span className="font-medium text-gray-900 dark:text-white">Net Savings</span>
            <span className={`text-2xl font-bold ${summary.savings >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              ${summary.savings.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Tips */}
      {summary.savings < savingsGoal && savingsGoal > 0 && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <div className="flex gap-3">
            <AlertCircle className="h-6 w-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Tips to Reach Your Goal</h3>
              <ul className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                <li>• Review your expense categories and identify areas to reduce spending</li>
                <li>• Set up automatic transfers to a savings account</li>
                <li>• Look for opportunities to increase your income through side projects</li>
                <li>• Track daily expenses to avoid impulse purchases</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

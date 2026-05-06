import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Income, Expense, Savings, MonthlySummary } from '../types';
import { toast } from 'sonner';
import { generateDemoData } from '../utils/demoData';

interface AppContextType {
  // Auth
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;

  // Income
  incomes: Income[];
  addIncome: (income: Omit<Income, 'id' | 'userId'>) => void;
  updateIncome: (id: string, income: Partial<Income>) => void;
  deleteIncome: (id: string) => void;

  // Expenses
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id' | 'userId'>) => void;
  updateExpense: (id: string, expense: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;

  // Savings
  savingsGoal: number;
  setSavingsGoal: (goal: number) => void;
  manualSavings: Record<string, number>; // month -> amount
  setManualSavings: (month: string, amount: number) => void;

  // Analytics
  getCurrentMonthSummary: () => MonthlySummary;
  getMonthlySummaries: () => MonthlySummary[];

  // Dark mode
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Demo data
  loadDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Demo user credentials
const DEMO_USER = {
  email: 'demo@expense.com',
  password: 'demo123'
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [savingsGoal, setSavingsGoalState] = useState(0);
  const [manualSavings, setManualSavingsState] = useState<Record<string, number>>({});
  const [darkMode, setDarkMode] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedIncomes = localStorage.getItem('incomes');
    const storedExpenses = localStorage.getItem('expenses');
    const storedSavingsGoal = localStorage.getItem('savingsGoal');
    const storedManualSavings = localStorage.getItem('manualSavings');
    const storedDarkMode = localStorage.getItem('darkMode');

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedIncomes) setIncomes(JSON.parse(storedIncomes));
    if (storedExpenses) setExpenses(JSON.parse(storedExpenses));
    if (storedSavingsGoal) setSavingsGoalState(Number(storedSavingsGoal));
    if (storedManualSavings) setManualSavingsState(JSON.parse(storedManualSavings));
    if (storedDarkMode) setDarkMode(JSON.parse(storedDarkMode));
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('incomes', JSON.stringify(incomes));
  }, [incomes]);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('savingsGoal', savingsGoal.toString());
  }, [savingsGoal]);

  useEffect(() => {
    localStorage.setItem('manualSavings', JSON.stringify(manualSavings));
  }, [manualSavings]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const login = (email: string, password: string): boolean => {
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      const newUser = {
        id: '1',
        email: DEMO_USER.email,
        name: 'Demo User'
      };
      setUser(newUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const addIncome = (income: Omit<Income, 'id' | 'userId'>) => {
    const newIncome: Income = {
      ...income,
      id: Date.now().toString(),
      userId: user?.id || '1'
    };
    setIncomes([...incomes, newIncome]);
    toast.success('Income added successfully');
  };

  const updateIncome = (id: string, updatedIncome: Partial<Income>) => {
    setIncomes(incomes.map(inc =>
      inc.id === id ? { ...inc, ...updatedIncome } : inc
    ));
    toast.success('Income updated successfully');
  };

  const deleteIncome = (id: string) => {
    setIncomes(incomes.filter(inc => inc.id !== id));
    toast.success('Income deleted successfully');
  };

  const addExpense = (expense: Omit<Expense, 'id' | 'userId'>) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
      userId: user?.id || '1'
    };
    setExpenses([...expenses, newExpense]);
    toast.success('Expense added successfully');
  };

  const updateExpense = (id: string, updatedExpense: Partial<Expense>) => {
    setExpenses(expenses.map(exp =>
      exp.id === id ? { ...exp, ...updatedExpense } : exp
    ));
    toast.success('Expense updated successfully');
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
    toast.success('Expense deleted successfully');
  };

  const setSavingsGoal = (goal: number) => {
    setSavingsGoalState(goal);
    toast.success('Savings goal updated successfully');
  };

  const setManualSavings = (month: string, amount: number) => {
    setManualSavingsState(prev => ({
      ...prev,
      [month]: amount
    }));
    toast.success('Manual savings updated successfully');
  };

  const getCurrentMonthSummary = (): MonthlySummary => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    return getMonthlySummary(currentMonth);
  };

  const getMonthlySummary = (month: string): MonthlySummary => {
    const monthIncomes = incomes.filter(inc => inc.month === month);
    const monthExpenses = expenses.filter(exp => exp.month === month);

    const totalIncome = monthIncomes.reduce((sum, inc) => sum + inc.amount, 0);
    const totalExpenses = monthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const calculatedSavings = totalIncome - totalExpenses;
    const savings = manualSavings[month] !== undefined ? manualSavings[month] : calculatedSavings;

    const expensesByCategory: Record<string, number> = {};
    monthExpenses.forEach(exp => {
      expensesByCategory[exp.category] = (expensesByCategory[exp.category] || 0) + exp.amount;
    });

    return {
      month,
      totalIncome,
      totalExpenses,
      savings,
      expensesByCategory
    };
  };

  const getMonthlySummaries = (): MonthlySummary[] => {
    const months = new Set([
      ...incomes.map(inc => inc.month),
      ...expenses.map(exp => exp.month)
    ]);

    return Array.from(months)
      .sort()
      .reverse()
      .map(month => getMonthlySummary(month));
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const loadDemoData = () => {
    const demoData = generateDemoData();

    const newIncomes: Income[] = demoData.incomes.map((inc, index) => ({
      ...inc,
      id: `demo-income-${Date.now()}-${index}`,
      userId: user?.id || '1'
    }));

    const newExpenses: Expense[] = demoData.expenses.map((exp, index) => ({
      ...exp,
      id: `demo-expense-${Date.now()}-${index}`,
      userId: user?.id || '1'
    }));

    setIncomes(newIncomes);
    setExpenses(newExpenses);
    setSavingsGoalState(demoData.savingsGoal);
    toast.success('Demo data loaded successfully!');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        incomes,
        addIncome,
        updateIncome,
        deleteIncome,
        expenses,
        addExpense,
        updateExpense,
        deleteExpense,
        savingsGoal,
        setSavingsGoal,
        manualSavings,
        setManualSavings,
        getCurrentMonthSummary,
        getMonthlySummaries,
        darkMode,
        toggleDarkMode,
        loadDemoData
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

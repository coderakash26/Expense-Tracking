export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Income {
  id: string;
  userId: string;
  amount: number;
  source: string;
  date: string;
  month: string; // YYYY-MM format
}

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: string;
  date: string;
  month: string; // YYYY-MM format
  note: string;
}

export interface Savings {
  id: string;
  userId: string;
  amount: number;
  goal: number;
  month: string; // YYYY-MM format
}

export interface MonthlySummary {
  month: string;
  totalIncome: number;
  totalExpenses: number;
  savings: number;
  expensesByCategory: Record<string, number>;
}

export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Bills',
  'Shopping',
  'Health',
  'Entertainment',
  'Education',
  'Others'
] as const;

export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];

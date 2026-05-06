import { Income, Expense } from '../types';

export function generateDemoData() {
  const currentDate = new Date();
  const currentMonth = currentDate.toISOString().slice(0, 7);

  const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
  const lastMonthStr = lastMonth.toISOString().slice(0, 7);

  const twoMonthsAgo = new Date(currentDate.getFullYear(), currentDate.getMonth() - 2, 1);
  const twoMonthsAgoStr = twoMonthsAgo.toISOString().slice(0, 7);

  const demoIncomes: Omit<Income, 'id' | 'userId'>[] = [
    {
      amount: 5000,
      source: 'Monthly Salary',
      date: `${currentMonth}-01`,
      month: currentMonth
    },
    {
      amount: 1200,
      source: 'Freelance Project',
      date: `${currentMonth}-15`,
      month: currentMonth
    },
    {
      amount: 5000,
      source: 'Monthly Salary',
      date: `${lastMonthStr}-01`,
      month: lastMonthStr
    },
    {
      amount: 800,
      source: 'Bonus',
      date: `${lastMonthStr}-20`,
      month: lastMonthStr
    },
    {
      amount: 5000,
      source: 'Monthly Salary',
      date: `${twoMonthsAgoStr}-01`,
      month: twoMonthsAgoStr
    }
  ];

  const demoExpenses: Omit<Expense, 'id' | 'userId'>[] = [
    // Current Month
    {
      amount: 450,
      category: 'Food',
      date: `${currentMonth}-05`,
      month: currentMonth,
      note: 'Grocery shopping'
    },
    {
      amount: 120,
      category: 'Transport',
      date: `${currentMonth}-07`,
      month: currentMonth,
      note: 'Gas and metro card'
    },
    {
      amount: 1200,
      category: 'Bills',
      date: `${currentMonth}-01`,
      month: currentMonth,
      note: 'Rent payment'
    },
    {
      amount: 200,
      category: 'Shopping',
      date: `${currentMonth}-10`,
      month: currentMonth,
      note: 'New clothes'
    },
    {
      amount: 150,
      category: 'Health',
      date: `${currentMonth}-12`,
      month: currentMonth,
      note: 'Gym membership'
    },
    {
      amount: 80,
      category: 'Entertainment',
      date: `${currentMonth}-14`,
      month: currentMonth,
      note: 'Movie and dinner'
    },
    {
      amount: 300,
      category: 'Food',
      date: `${currentMonth}-18`,
      month: currentMonth,
      note: 'Restaurants'
    },
    {
      amount: 60,
      category: 'Transport',
      date: `${currentMonth}-20`,
      month: currentMonth,
      note: 'Uber rides'
    },

    // Last Month
    {
      amount: 500,
      category: 'Food',
      date: `${lastMonthStr}-05`,
      month: lastMonthStr,
      note: 'Groceries and dining'
    },
    {
      amount: 100,
      category: 'Transport',
      date: `${lastMonthStr}-08`,
      month: lastMonthStr,
      note: 'Transportation'
    },
    {
      amount: 1200,
      category: 'Bills',
      date: `${lastMonthStr}-01`,
      month: lastMonthStr,
      note: 'Rent'
    },
    {
      amount: 350,
      category: 'Shopping',
      date: `${lastMonthStr}-12`,
      month: lastMonthStr,
      note: 'Electronics'
    },
    {
      amount: 150,
      category: 'Health',
      date: `${lastMonthStr}-15`,
      month: lastMonthStr,
      note: 'Gym and supplements'
    },
    {
      amount: 120,
      category: 'Entertainment',
      date: `${lastMonthStr}-18`,
      month: lastMonthStr,
      note: 'Concert tickets'
    },
    {
      amount: 200,
      category: 'Education',
      date: `${lastMonthStr}-22`,
      month: lastMonthStr,
      note: 'Online course'
    },

    // Two Months Ago
    {
      amount: 480,
      category: 'Food',
      date: `${twoMonthsAgoStr}-06`,
      month: twoMonthsAgoStr,
      note: 'Monthly groceries'
    },
    {
      amount: 90,
      category: 'Transport',
      date: `${twoMonthsAgoStr}-10`,
      month: twoMonthsAgoStr,
      note: 'Gas'
    },
    {
      amount: 1200,
      category: 'Bills',
      date: `${twoMonthsAgoStr}-01`,
      month: twoMonthsAgoStr,
      note: 'Rent'
    },
    {
      amount: 180,
      category: 'Shopping',
      date: `${twoMonthsAgoStr}-14`,
      month: twoMonthsAgoStr,
      note: 'Home supplies'
    },
    {
      amount: 150,
      category: 'Health',
      date: `${twoMonthsAgoStr}-16`,
      month: twoMonthsAgoStr,
      note: 'Gym membership'
    },
    {
      amount: 75,
      category: 'Entertainment',
      date: `${twoMonthsAgoStr}-20`,
      month: twoMonthsAgoStr,
      note: 'Streaming services'
    }
  ];

  return {
    incomes: demoIncomes,
    expenses: demoExpenses,
    savingsGoal: 2000
  };
}

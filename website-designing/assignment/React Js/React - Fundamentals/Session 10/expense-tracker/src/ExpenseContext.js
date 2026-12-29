import { createContext, useState } from 'react';

export const ExpenseContext = createContext();

const initialExpenses = [
  {
    id: 1,
    title: 'Grocery Shopping',
    amount: 2000,
    category: 'Food',
    date: '2026-12-26',
  },
  {
    id: 2,
    title: 'Train Ticket',
    amount: 1200,
    category: 'Travel',
    date: '2026-12-27',
  },
  {
    id: 3,
    title: 'Electricity Bill',
    amount: 1500,
    category: 'Bills',
    date: '2026-12-28',
  },
  {
    id: 4,
    title: 'Concert Pass',
    amount: 500,
    category: 'Fun',
    date: '2026-12-29',
  },
];

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState(initialExpenses);

  function addExpense(newExpense) {
    setExpenses((prev) => [...prev, newExpense]);
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  }

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}
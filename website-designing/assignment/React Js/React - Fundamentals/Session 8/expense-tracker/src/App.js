import { useState } from 'react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';

const initialExpenses = [
  {
    id: 1,
    title: 'Masala Dosa',
    amount: 80,
    category: 'Food',
    date: '2026-12-25',
  },
  {
    id: 2,
    title: 'Auto Rickshaw',
    amount: 60,
    category: 'Travel',
    date: '2026-12-26',
  },
  {
    id: 3,
    title: 'Electricity Bill',
    amount: 450,
    category: 'Bills',
    date: '2026-12-27',
  },
];

function App() {
  const [expenses, setExpenses] = useState(initialExpenses);

  function handleAddExpense(newExpense) {
    setExpenses((prev) => [...prev, newExpense]);
  }

  return (
    <div>
      <h1>Expense Tracker</h1>
      <ExpenseForm onAddExpense={handleAddExpense} />
      <hr />
      <ExpenseList expenses={expenses} />
    </div>
  );
}

export default App;
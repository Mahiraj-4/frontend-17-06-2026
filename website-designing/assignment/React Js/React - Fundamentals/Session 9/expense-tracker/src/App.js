import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './Navbar';
import AddExpensePage from './pages/AddExpensePage';
import ExpensesPage from './pages/ExpensesPage';
import SummaryPage from './pages/SummaryPage';
import NotFound from './pages/NotFound';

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
    <div style={{ padding: '0 20px' }}>
      <h1>Expense Tracker</h1>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<AddExpensePage onAddExpense={handleAddExpense} />}
        />
        <Route
          path="/expenses"
          element={<ExpensesPage expenses={expenses} />}
        />
        <Route
          path="/summary"
          element={<SummaryPage expenses={expenses} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
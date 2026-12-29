import { Route, Routes } from 'react-router-dom';
import './App.css';
import { ExpenseProvider } from './ExpenseContext';
import { BudgetProvider } from './BudgetContext';
import Navbar from './Navbar';
import AddExpensePage from './pages/AddExpensePage';
import ExpensesPage from './pages/ExpensesPage';
import SummaryPage from './pages/SummaryPage';
import NotFound from './pages/NotFound';

function App() {
  return (
    <ExpenseProvider>
      <BudgetProvider>
        <div style={{ padding: '0 20px' }}>
          <h1>Expense Tracker</h1>
          <Navbar />

          <Routes>
            <Route path="/" element={<AddExpensePage />} />
            <Route path="/expenses" element={<ExpensesPage />} />
            <Route path="/summary" element={<SummaryPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BudgetProvider>
    </ExpenseProvider>
  );
}

export default App;
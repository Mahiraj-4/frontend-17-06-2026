import { useContext } from 'react';
import { ExpenseContext } from '../ExpenseContext';
import ExpenseList from '../ExpenseList';

function ExpensesPage() {
  const { expenses, deleteExpense } = useContext(ExpenseContext);

  return <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />;
}

export default ExpensesPage;
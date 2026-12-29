import { useContext } from 'react';
import { ExpenseContext } from '../ExpenseContext';
import ExpenseForm from '../ExpenseForm';

function AddExpensePage() {
  const { addExpense } = useContext(ExpenseContext);

  return <ExpenseForm onAddExpense={addExpense} />;
}

export default AddExpensePage;
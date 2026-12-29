import ExpenseForm from '../ExpenseForm';

function AddExpensePage({ onAddExpense }) {
  return <ExpenseForm onAddExpense={onAddExpense} />;
}

export default AddExpensePage;
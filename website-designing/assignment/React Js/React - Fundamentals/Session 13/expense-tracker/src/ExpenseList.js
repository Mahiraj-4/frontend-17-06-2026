function ExpenseList({ expenses, onDeleteExpense }) {
  const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section>
      <h2>Expenses ({expenses.length})</h2>
      <p>
        <strong>Total Spent:</strong> ₹{totalAmount}
      </p>

      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id} style={{ marginBottom: '6px' }}>
              <strong>{expense.title}</strong> - ₹{expense.amount} |{' '}
              {expense.category} | {expense.date}{' '}
              <button
                type="button"
                onClick={() => onDeleteExpense(expense.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ExpenseList;
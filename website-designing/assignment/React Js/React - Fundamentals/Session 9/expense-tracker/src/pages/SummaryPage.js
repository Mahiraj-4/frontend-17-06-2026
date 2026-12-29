const CATEGORIES = ['Food', 'Travel', 'Bills', 'Fun'];

function SummaryPage({ expenses }) {
  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);

  const categoryTotals = expenses.reduce(
    (totals, item) => ({
      ...totals,
      [item.category]: (totals[item.category] || 0) + item.amount,
    }),
    { Food: 0, Travel: 0, Bills: 0, Fun: 0 }
  );

  return (
    <section>
      <h2>Expense Summary</h2>
      <p>
        <strong>Total Spent:</strong> ₹{totalSpent}
      </p>

      <h3>By Category</h3>
      <ul>
        {CATEGORIES.map((category) => (
          <li key={category} style={{ marginBottom: '6px' }}>
            <strong>{category}:</strong> ₹{categoryTotals[category]}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default SummaryPage;
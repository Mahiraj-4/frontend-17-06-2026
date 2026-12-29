import { useRef, useState } from 'react';

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const initialForm = {
  title: '',
  amount: '',
  category: 'Food',
  date: getTodayDate(),
};

function ExpenseForm({ onAddExpense }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const titleRef = useRef(null);
  const amountRef = useRef(null);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = form.title.trim();
    if (trimmedTitle === '') {
      setError('Enter a title');
      titleRef.current.focus();
      return;
    }

    const numericAmount = Number(form.amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Amount must be above 0');
      amountRef.current.focus();
      return;
    }

    onAddExpense({
      id: Date.now(),
      title: trimmedTitle,
      amount: numericAmount,
      category: form.category,
      date: form.date,
    });

    setError('');
    setForm(initialForm);
    titleRef.current.focus();
  }

  return (
    <section>
      <h2>Add Expense</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="title">Title: </label>
          <input
            id="title"
            name="title"
            type="text"
            ref={titleRef}
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Chai"
          />
        </div>

        <br />

        <div>
          <label htmlFor="amount">Amount (₹): </label>
          <input
            id="amount"
            name="amount"
            type="number"
            step="any"
            ref={amountRef}
            value={form.amount}
            onChange={handleChange}
            placeholder="e.g. 20"
          />
        </div>

        <br />

        <div>
          <label htmlFor="category">Category: </label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Fun">Fun</option>
          </select>
        </div>

        <br />

        <div>
          <label htmlFor="date">Date: </label>
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
          />
        </div>

        <br />

        <p>
          <strong>Preview:</strong> {form.title || 'Title'} - ₹
          {form.amount || 0} - {form.category}
        </p>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit">Add Expense</button>
      </form>
    </section>
  );
}

export default ExpenseForm;
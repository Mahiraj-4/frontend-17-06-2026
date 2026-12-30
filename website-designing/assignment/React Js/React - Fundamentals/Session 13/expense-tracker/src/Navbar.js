import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ExpenseContext } from './ExpenseContext';
import { BudgetContext } from './BudgetContext';

function Navbar() {
  const { expenses } = useContext(ExpenseContext);
  const { budget } = useContext(BudgetContext);

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const left = budget - totalSpent;
  const isOverBudget = totalSpent > budget;

  return (
    <nav className="navbar">
      <div className="nav-links">
        <NavLink to="/" end>
          Add
        </NavLink>
        <NavLink to="/expenses">Expenses</NavLink>
        <NavLink to="/summary">Summary</NavLink>
      </div>

      <span className={isOverBudget ? 'budget-left over-budget' : 'budget-left'}>
        Left: ₹{left}
      </span>
    </nav>
  );
}

export default Navbar;
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section>
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go back to Add Expense</Link>
    </section>
  );
}

export default NotFound;
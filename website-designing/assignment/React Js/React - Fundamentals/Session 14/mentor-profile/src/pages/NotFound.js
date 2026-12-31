import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';

function NotFound() {
  return (
    <section>
      <SectionTitle text="Page not found" />
      <p className="intro-text">The page you opened does not exist.</p>
      <Link to="/" className="btn-primary">
        Go back Home
      </Link>
    </section>
  );
}

export default NotFound;
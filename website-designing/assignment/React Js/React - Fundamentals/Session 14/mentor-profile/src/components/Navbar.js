import { NavLink } from 'react-router-dom';

function Navbar({ brand }) {
  return (
    <nav className="navbar">
      <span className="nav-brand">{brand}</span>
      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/sessions">Sessions</NavLink>
        <NavLink to="/book">Book</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
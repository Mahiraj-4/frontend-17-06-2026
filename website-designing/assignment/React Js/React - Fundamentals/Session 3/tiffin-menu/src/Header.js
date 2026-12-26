function Header({ name, city, since }) {
  const years = new Date().getFullYear() - since;

  return (
    <header className="app-header">
      <h1>{name}</h1>
      <p>
        Serving homes in {city} for {years} years
      </p>
    </header>
  );
}

export default Header;
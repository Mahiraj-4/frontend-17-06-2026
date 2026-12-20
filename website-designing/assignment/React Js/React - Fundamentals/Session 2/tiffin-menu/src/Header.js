function Header() {
  const serviceName = 'Swadisht Ghar Tiffin';
  const city = 'Ahmedabad';
  const since = 2018;
  const years = new Date().getFullYear() - since;

  return (
    <header className="app-header">
      <h1>{serviceName}</h1>
      <p>Serving homes in {city} for {years} years</p>
    </header>
  );
}

export default Header;
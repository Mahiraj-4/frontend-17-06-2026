import { useState } from 'react';

function RegistrationForm() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [selectedEvent, setSelectedEvent] = useState('Rangoli');
  const [needHostel, setNeedHostel] = useState(false);
  const [message, setMessage] = useState('');
  const [count, setCount] = useState(0);
  const [isOpen, setIsOpen] = useState(true);

  let totalFee = 200;
  if (needHostel) {
    totalFee = totalFee + 150;
  }

  let statusText = 'Open';
  if (!isOpen) {
    statusText = 'Closed';
  }

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleCityChange(event) {
    setCity(event.target.value);
  }

  function handleEventChange(event) {
    setSelectedEvent(event.target.value);
  }

  function handleHostelChange(event) {
    setNeedHostel(event.target.checked);
  }

  function handleToggleRegistration() {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    if (nextOpen) {
      setMessage('Registration is open');
    } else {
      setMessage('Registration is closed');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!isOpen) {
      setMessage('Registration is closed');
      return;
    }

    const trimmedName = name.trim();
    const trimmedCity = city.trim();

    if (trimmedName.length < 3 && trimmedCity === '') {
      setMessage('Name must be at least 3 characters and city cannot be empty.');
      return;
    }

    if (trimmedName.length < 3) {
      setMessage('Name must be at least 3 characters.');
      return;
    }

    if (trimmedCity === '') {
      setMessage('City cannot be empty.');
      return;
    }

    const nextCount = count + 1;
    setCount(nextCount);
    setMessage(`Registration #${nextCount} done for ${trimmedName}`);
    setName('');
    setCity('');
    setSelectedEvent('Rangoli');
    setNeedHostel(false);
  }

  return (
    <div>
      <h2>College Fest Registration</h2>
      <p>Registration status: {statusText}</p>
      <p>Total registrations: {count}</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name: </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="Enter your name"
          />
        </div>

        <br />

        <div>
          <label htmlFor="city">City: </label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={handleCityChange}
            placeholder="Enter your city"
          />
        </div>

        <br />

        <div>
          <label htmlFor="event">Event: </label>
          <select id="event" value={selectedEvent} onChange={handleEventChange}>
            <option value="Rangoli">Rangoli</option>
            <option value="Quiz">Quiz</option>
            <option value="Dance">Dance</option>
          </select>
        </div>

        <br />

        <div>
          <label>
            <input
              type="checkbox"
              checked={needHostel}
              onChange={handleHostelChange}
            />{' '}
            I need hostel stay
          </label>
        </div>

        <p>
          Registering: {name} from {city} for {selectedEvent}
        </p>
        <p>Fee: ₹{totalFee}</p>

        <button type="submit">Register</button>
      </form>

      <br />

      <button type="button" onClick={handleToggleRegistration}>
        Toggle Registration
      </button>

      <p>{message}</p>
    </div>
  );
}

export default RegistrationForm;
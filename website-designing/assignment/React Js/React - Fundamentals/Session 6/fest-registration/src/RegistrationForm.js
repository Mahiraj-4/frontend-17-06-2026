import { useState } from 'react';
import HostelBadge from './HostelBadge';

const INITIAL_REGISTRATIONS = [
  { id: 1, name: 'Aarav Patel', city: 'Ahmedabad', eventName: 'Rangoli', needsHostel: false },
  { id: 2, name: 'Priya Sharma', city: 'Jaipur', eventName: 'Quiz', needsHostel: true },
  { id: 3, name: 'Rohan Mehta', city: 'Mumbai', eventName: 'Rangoli', needsHostel: true },
  { id: 4, name: 'Ananya Nair', city: 'Kochi', eventName: 'Quiz', needsHostel: true },
  { id: 5, name: 'Karan Verma', city: 'Delhi', eventName: 'Rangoli', needsHostel: false },
  { id: 6, name: 'Sneha Joshi', city: 'Pune', eventName: 'Quiz', needsHostel: true },
];

function RegistrationForm() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [selectedEvent, setSelectedEvent] = useState('Rangoli');
  const [needHostel, setNeedHostel] = useState(false);
  const [message, setMessage] = useState('');
  const [registrations, setRegistrations] = useState(INITIAL_REGISTRATIONS);
  const [filterEvent, setFilterEvent] = useState('All');
  const [isOpen, setIsOpen] = useState(true);

  let totalFee = 200;
  if (needHostel) {
    totalFee = totalFee + 150;
  }

  let statusText = 'Open';
  if (!isOpen) {
    statusText = 'Closed';
  }

  const hostelRoomsNeeded = registrations.filter((reg) => reg.needsHostel).length;

  const filteredRegistrations =
    filterEvent === 'All'
      ? registrations
      : registrations.filter((reg) => reg.eventName === filterEvent);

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

  function handleFilterChange(event) {
    setFilterEvent(event.target.value);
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

  function handleRemove(id) {
    setRegistrations((prev) => prev.filter((reg) => reg.id !== id));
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

    const newRegistration = {
      id: Date.now(),
      name: trimmedName,
      city: trimmedCity,
      eventName: selectedEvent,
      needsHostel: needHostel,
    };

    const nextNumber = registrations.length + 1;
    setRegistrations((prev) => [...prev, newRegistration]);
    setMessage(`Registration #${nextNumber} done for ${trimmedName}`);
    setName('');
    setCity('');
    setSelectedEvent('Rangoli');
    setNeedHostel(false);
  }

  return (
    <div>
      <h2>College Fest Registration</h2>
      <p>Registration status: {statusText}</p>
      <p>Total registrations: {registrations.length}</p>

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

      <hr />

      <h3>Registered Participants</h3>

      <div>
        <label htmlFor="filterEvent">Filter by event: </label>
        <select
          id="filterEvent"
          value={filterEvent}
          onChange={handleFilterChange}
        >
          <option value="All">All</option>
          <option value="Rangoli">Rangoli</option>
          <option value="Quiz">Quiz</option>
          <option value="Dance">Dance</option>
        </select>
      </div>

      <p>Hostel rooms needed: {hostelRoomsNeeded}</p>

      {registrations.length === 0 ? (
        <p>No registrations yet. Be the first!</p>
      ) : filteredRegistrations.length === 0 ? (
        <p>No registrations for {filterEvent}</p>
      ) : (
        <ul>
          {filteredRegistrations.map((reg) => (
            <li key={reg.id} style={{ marginBottom: '8px' }}>
              <strong>{reg.name}</strong>
              <HostelBadge needsHostel={reg.needsHostel} /> — {reg.city} (
              {reg.eventName}){' '}
              <button type="button" onClick={() => handleRemove(reg.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RegistrationForm;
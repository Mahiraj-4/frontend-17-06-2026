import { useState } from 'react';
import axios from 'axios';
import { mentor } from '../data/mentor';
import SectionTitle from '../components/SectionTitle';

const BOOKING_URL = 'https://jsonplaceholder.typicode.com/posts';

const TIME_SLOTS = [
  'Sat, 10:00 AM - 11:00 AM',
  'Sun, 11:00 AM - 12:00 PM',
  'Mon, 6:00 PM - 7:00 PM',
  'Wed, 7:00 PM - 8:00 PM',
];

function BookPage() {
  const [learnerName, setLearnerName] = useState('');
  const [selectedSession, setSelectedSession] = useState(
    mentor.sessions[0].title
  );
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOTS[0]);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = learnerName.trim();
    if (!trimmedName) {
      setSuccessMessage('');
      setErrorMessage('Please enter your name.');
      return;
    }

    setSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const response = await axios.post(BOOKING_URL, {
        learnerName: trimmedName,
        session: selectedSession,
        slot: preferredSlot,
      });

      setSuccessMessage(`Booking received, ref ${response.data.id}`);
      setLearnerName('');
      setSelectedSession(mentor.sessions[0].title);
      setPreferredSlot(TIME_SLOTS[0]);
    } catch {
      setErrorMessage('Booking failed, try again');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <SectionTitle text="Book a Session" />
      <p className="intro-text">
        Send a booking request to {mentor.name} and receive a reference ID.
      </p>

      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="learner-name">Learner Name</label>
          <input
            id="learner-name"
            type="text"
            value={learnerName}
            onChange={(event) => setLearnerName(event.target.value)}
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="session-select">Session</label>
          <select
            id="session-select"
            value={selectedSession}
            onChange={(event) => setSelectedSession(event.target.value)}
          >
            {mentor.sessions.map((session) => (
              <option key={session.id} value={session.title}>
                {session.title} ({session.duration} -{' '}
                {session.fee === 0 ? 'Fee waived' : `₹${session.fee}`})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="slot-select">Preferred Slot</label>
          <select
            id="slot-select"
            value={preferredSlot}
            onChange={(event) => setPreferredSlot(event.target.value)}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Booking...' : 'Confirm Booking'}
        </button>

        {successMessage && <p className="status-success">{successMessage}</p>}
        {errorMessage && <p className="status-error">{errorMessage}</p>}
      </form>
    </section>
  );
}

export default BookPage;
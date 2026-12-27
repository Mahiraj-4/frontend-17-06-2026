import { useEffect, useState } from 'react';
import LiveClock from './LiveClock';

const STORAGE_KEY = 'library_books';

const defaultBooks = [
  { id: 1, title: 'Echoes of Sabarmati', author: 'Meera Kulkarni', isIssued: false },
  { id: 2, title: 'Monsoon in Old Jaipur', author: 'Arjun Deshmukh', isIssued: false },
  { id: 3, title: 'The Lantern Keeper', author: 'Kavita Rao', isIssued: false },
  { id: 4, title: 'Shadows of Deccan', author: 'Raghav Menon', isIssued: false },
  { id: 5, title: 'Paper Boats of Kochi', author: 'Neha Banerjee', isIssued: false },
  { id: 6, title: 'Letters from Shimla', author: 'Vikram Joshi', isIssued: false },
];

function loadSavedBooks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : null;
    return Array.isArray(parsed) ? parsed : defaultBooks;
  } catch {
    return defaultBooks;
  }
}

function IssueRegister() {
  const [books, setBooks] = useState(loadSavedBooks);
  const [showClock, setShowClock] = useState(true);

  const issuedCount = books.filter((book) => book.isIssued).length;

  useEffect(() => {
    const count = books.filter((book) => book.isIssued).length;
    document.title = `Library: ${count} issued`;
  }, [books]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  function handleToggleIssue(id) {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === id ? { ...book, isIssued: !book.isIssued } : book
      )
    );
  }

  return (
    <div>
      <h2>Library Issue Register</h2>

      <div>
        <label>
          <input
            type="checkbox"
            checked={showClock}
            onChange={(event) => setShowClock(event.target.checked)}
          />{' '}
          Show clock
        </label>
      </div>

      {showClock && <LiveClock />}

      <p>
        Total books: {books.length} | Issued: {issuedCount} | Available:{' '}
        {books.length - issuedCount}
      </p>

      <ul>
        {books.map((book) => (
          <li key={book.id} style={{ marginBottom: '8px' }}>
            <strong>{book.title}</strong> by {book.author} —{' '}
            <span>{book.isIssued ? 'Issued' : 'Available'}</span>{' '}
            <button type="button" onClick={() => handleToggleIssue(book.id)}>
              {book.isIssued ? 'Return' : 'Issue'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default IssueRegister;
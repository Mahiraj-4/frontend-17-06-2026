import { useState } from 'react';
import axios from 'axios';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

function NewNotice({ onNoticeAdded }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    if (trimmedTitle === '' || trimmedBody === '') {
      setMessage('');
      setError('Please enter both title and body.');
      return;
    }

    setSubmitting(true);
    setError('');
    setMessage('');

    try {
      const response = await axios.post(POSTS_URL, {
        title: trimmedTitle,
        body: trimmedBody,
        userId: 1,
      });

      onNoticeAdded(response.data);
      setMessage(`Notice posted, id ${response.data.id}`);
      setTitle('');
      setBody('');
    } catch (error) {
      if (error.response) {
        setError(
          `Notice could not be posted — Server problem (code ${error.response.status})`
        );
      } else {
        setError('Notice could not be posted — No internet connection');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      style={{
        border: '1px solid #ccc',
        borderRadius: '6px',
        padding: '14px',
        marginBottom: '20px',
      }}
    >
      <h2>New notice</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="notice-title">Title: </label>
          <input
            id="notice-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Water Supply Maintenance"
            style={{ width: '300px', padding: '4px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label
            htmlFor="notice-body"
            style={{ display: 'block', marginBottom: '4px' }}
          >
            Body:
          </label>
          <textarea
            id="notice-body"
            rows="3"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Write notice details..."
            style={{ width: '340px', padding: '4px' }}
          />
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? 'Posting...' : 'Post Notice'}
        </button>
      </form>

      {error && (
        <p
          style={{
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
            border: '1px solid #f87171',
            borderRadius: '6px',
            padding: '10px',
            marginTop: '10px',
          }}
        >
          {error}
        </p>
      )}
      {message && (
        <p style={{ color: 'green', marginTop: '10px' }}>{message}</p>
      )}
    </section>
  );
}

export default NewNotice;
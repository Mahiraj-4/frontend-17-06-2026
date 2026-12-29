function NoticeList({ notices }) {
  if (notices.length === 0) {
    return <p>No notices found.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {notices.map((notice, index) => (
        <li
          key={`${notice.id}-${index}`}
          style={{
            border: '1px solid #ccc',
            borderRadius: '6px',
            padding: '12px',
            marginBottom: '10px',
          }}
        >
          <h3 style={{ margin: '0 0 6px 0' }}>{notice.title}</h3>
          <p style={{ margin: '0 0 6px 0' }}>{notice.body}</p>
          <small style={{ color: '#555' }}>
            Notice ID: {notice.id} | Block User ID: {notice.userId}
          </small>
        </li>
      ))}
    </ul>
  );
}

export default NoticeList;
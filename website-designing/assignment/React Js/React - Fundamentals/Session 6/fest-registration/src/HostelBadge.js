function HostelBadge({ needsHostel }) {
  if (!needsHostel) {
    return null;
  }

  return (
    <span
      style={{
        backgroundColor: '#e0f2fe',
        color: '#0369a1',
        padding: '2px 8px',
        borderRadius: '10px',
        fontSize: '12px',
        fontWeight: 'bold',
        marginLeft: '8px',
      }}
    >
      Hostel
    </span>
  );
}

export default HostelBadge;
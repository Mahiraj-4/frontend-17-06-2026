function ProfileHeader({ name, role, city, bio }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <header className="profile-header">
      <div className="avatar" aria-hidden="true">
        {initials}
      </div>
      <div>
        <h1 className="profile-name">{name}</h1>
        <p className="profile-meta">
          {role} &bull; {city}
        </p>
        <div className="profile-bio">
          {bio.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>
    </header>
  );
}

export default ProfileHeader;
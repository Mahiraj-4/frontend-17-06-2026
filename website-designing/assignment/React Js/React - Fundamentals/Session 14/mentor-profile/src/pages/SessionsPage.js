import { Link } from 'react-router-dom';
import { mentor } from '../data/mentor';
import SectionTitle from '../components/SectionTitle';
import SessionPlan from '../components/SessionPlan';

function SessionsPage() {
  return (
    <section>
      <SectionTitle text="Mentoring Sessions" />
      <p className="intro-text">
        Choose a session with {mentor.name}. Your introductory portfolio check
        is free.
      </p>

      <div className="sessions-grid">
        {mentor.sessions.map((session) => (
          <SessionPlan
            key={session.id}
            title={session.title}
            duration={session.duration}
            fee={session.fee}
            level={session.level}
          />
        ))}
      </div>

      <div className="cta-row">
        <Link to="/book" className="btn-primary">
          Book a Session
        </Link>
      </div>
    </section>
  );
}

export default SessionsPage;
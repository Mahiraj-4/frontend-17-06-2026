import { Link } from 'react-router-dom';
import { mentor } from '../data/mentor';
import ProfileHeader from '../components/ProfileHeader';
import SectionTitle from '../components/SectionTitle';
import SkillTag from '../components/SkillTag';

function HomePage() {
  return (
    <section>
      <ProfileHeader
        name={mentor.name}
        role={mentor.role}
        city={mentor.city}
        bio={mentor.bio}
      />

      <SectionTitle text="Skills" />
      <div className="skills-grid">
        {mentor.skills.map((skill) => (
          <SkillTag key={skill} skill={skill} />
        ))}
      </div>

      <SectionTitle text="Start Learning" />
      <p className="intro-text">
        Explore structured 1-on-1 mentoring sessions and book a slot that fits
        your schedule.
      </p>
      <div className="cta-row">
        <Link to="/sessions" className="btn-primary">
          View Sessions
        </Link>
        <Link to="/book" className="btn-secondary">
          Book a Session
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
import PropTypes from 'prop-types';

function SessionPlan({ title, duration, fee, level = 'Beginner' }) {
  return (
    <article className="session-card">
      <div className="session-card-top">
        <span className="level-badge">{level}</span>
        <span className="session-duration">{duration}</span>
      </div>
      <h3 className="session-title">{title}</h3>
      <p className="session-fee">
        {fee === 0 ? (
          <span className="fee-waived">Fee waived</span>
        ) : (
          <span>Fee: ₹{fee}</span>
        )}
      </p>
    </article>
  );
}

SessionPlan.propTypes = {
  title: PropTypes.string.isRequired,
  duration: PropTypes.string.isRequired,
  fee: PropTypes.number.isRequired,
  level: PropTypes.string,
};

export default SessionPlan;
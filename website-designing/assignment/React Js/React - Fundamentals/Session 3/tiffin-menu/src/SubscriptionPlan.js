import PropTypes from 'prop-types';

function SubscriptionPlan({ planName, days, pricePerDay }) {
  const total = days * pricePerDay;

  return (
    <div className="subscription-plan">
      <h3>{planName} Plan</h3>
      <p>
        {days} days × ₹{pricePerDay}/day = <strong>₹{total}</strong>
      </p>
    </div>
  );
}

SubscriptionPlan.propTypes = {
  planName: PropTypes.string.isRequired,
  days: PropTypes.number.isRequired,
  pricePerDay: PropTypes.number.isRequired,
};

export default SubscriptionPlan;
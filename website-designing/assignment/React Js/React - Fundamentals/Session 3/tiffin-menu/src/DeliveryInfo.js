import React from 'react';

class DeliveryInfo extends React.Component {
  render() {
    return (
      <section className="delivery-info">
        <h2>Delivery Areas & Charges ({this.props.city})</h2>
        <p>
          {this.props.name} has been delivering fresh tiffins since{' '}
          {this.props.since}.
        </p>
        <ul>
          <li>Navrangpura - ₹0</li>
          <li>Satellite - ₹20</li>
          <li>Maninagar - ₹30</li>
        </ul>
      </section>
    );
  }
}

export default DeliveryInfo;
import React from 'react';

class DeliveryInfo extends React.Component {
  render() {
    return (
      <section className="delivery-info">
        <h2>Delivery Areas & Charges</h2>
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
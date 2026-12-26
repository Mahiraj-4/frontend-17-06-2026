import Header from './Header';
import MenuList from './MenuList';
import DeliveryInfo from './DeliveryInfo';
import SubscriptionPlan from './SubscriptionPlan';
import OrderNote from './OrderNote';

function App() {
  const tiffin = {
    name: 'Swadisht Ghar Tiffin',
    city: 'Ahmedabad',
    since: 2018,
  };

  return (
    <div>
      <Header name={tiffin.name} city={tiffin.city} since={tiffin.since} />
      <p>Fresh, home-style meals delivered hot to your doorstep every day.</p>
      <MenuList />
      <DeliveryInfo
        name={tiffin.name}
        city={tiffin.city}
        since={tiffin.since}
      />
      <section>
        <h2>Subscription Plans</h2>
        <SubscriptionPlan planName="Weekly" days={6} pricePerDay={90} />
        <SubscriptionPlan planName="Fortnight" days={12} pricePerDay={88} />
        <SubscriptionPlan planName="Monthly" days={26} pricePerDay={85} />
      </section>
      <OrderNote />
    </div>
  );
}

export default App;
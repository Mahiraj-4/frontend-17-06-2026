import Header from './Header';
import MenuList from './MenuList';
import DeliveryInfo from './DeliveryInfo';
import OrderNote from './OrderNote';

function App() {
  return (
    <div>
      <Header />
      <p>Fresh, home-style meals delivered hot to your doorstep every day.</p>
      <MenuList />
      <DeliveryInfo />
      <OrderNote />
    </div>
  );
}

export default App;
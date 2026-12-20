const dish1Name = 'Dal Tadka';
const dish1Price = 60;

const dish2Name = 'Jeera Rice';
const dish2Price = 50;

const dish3Name = '4 Phulka Rotis';
const dish3Price = 40;

const dish4Name = 'Paneer Butter Masala';
const dish4Price = 110;

function MenuList() {
  return (
    <div>
      <h2>Today's Thali</h2>
      <ul>
        <li>
          {dish1Name} - Base: ₹{dish1Price} | With 5% GST:{' '}
          <span style={{ color: 'green' }}>
            ₹{(dish1Price * 1.05).toFixed(2)}
          </span>
        </li>
        <li>
          {dish2Name} - Base: ₹{dish2Price} | With 5% GST:{' '}
          <span style={{ color: 'green' }}>
            ₹{(dish2Price * 1.05).toFixed(2)}
          </span>
        </li>
        <li>
          {dish3Name} - Base: ₹{dish3Price} | With 5% GST:{' '}
          <span style={{ color: 'green' }}>
            ₹{(dish3Price * 1.05).toFixed(2)}
          </span>
        </li>
        <li>
          {dish4Name} - Base: ₹{dish4Price} | With 5% GST:{' '}
          <span style={{ color: 'green' }}>
            ₹{(dish4Price * 1.05).toFixed(2)}
          </span>
        </li>
      </ul>
    </div>
  );
}

export default MenuList;
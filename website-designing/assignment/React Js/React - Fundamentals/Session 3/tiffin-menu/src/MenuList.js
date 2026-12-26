import DishItem from './DishItem';

function MenuList() {
  return (
    <div>
      <h2>Today's Thali</h2>
      <ul>
        <DishItem name="Dal Tadka" price={60} />
        <DishItem name="Jeera Rice" price={50} foodType="Jain" spice="Mild" />
        <DishItem name="4 Phulka Rotis" price={40} foodType="Veg" />
        <DishItem
          name="Paneer Butter Masala"
          price={110}
          foodType="Veg"
          spice="Spicy"
        />
        <DishItem
          name="Moong Dal Khichdi"
          price={70}
          foodType="Jain"
          spice="Mild"
        />
      </ul>
    </div>
  );
}

export default MenuList;
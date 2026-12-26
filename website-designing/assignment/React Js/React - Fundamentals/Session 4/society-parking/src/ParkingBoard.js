import { useState } from 'react';

const MAX_CAR_SLOTS = 20;
const MAX_BIKE_SLOTS = 30;
const CAR_FEE = 20;
const BIKE_FEE = 10;

function ParkingBoard() {
  const [cars, setCars] = useState(0);
  const [bikes, setBikes] = useState(0);
  const [carEntries, setCarEntries] = useState(0);
  const [bikeEntries, setBikeEntries] = useState(0);

  const freeCarSlots = MAX_CAR_SLOTS - cars;
  const freeBikeSlots = MAX_BIKE_SLOTS - bikes;
  const totalFee = carEntries * CAR_FEE + bikeEntries * BIKE_FEE;

  function handleCarIn() {
    if (cars >= MAX_CAR_SLOTS) return;
    setCars((prev) => prev + 1);
    setCarEntries((prev) => prev + 1);
  }

  function handleCarOut() {
    if (cars <= 0) return;
    setCars((prev) => prev - 1);
  }

  function handleBikeIn() {
    if (bikes >= MAX_BIKE_SLOTS) return;
    setBikes((prev) => prev + 1);
    setBikeEntries((prev) => prev + 1);
  }

  function handleBikeOut() {
    if (bikes <= 0) return;
    setBikes((prev) => prev - 1);
  }

  function handleResetDay() {
    setCars(0);
    setBikes(0);
    setCarEntries(0);
    setBikeEntries(0);
  }

  return (
    <div>
      <h2>Society Parking Board</h2>

      <section>
        <h3>Cars ({MAX_CAR_SLOTS} Slots)</h3>
        <p>Cars parked: {cars}</p>
        <p>Free car slots: {freeCarSlots}</p>
        <p>Today's car entries: {carEntries}</p>
        <button onClick={handleCarIn} disabled={cars >= MAX_CAR_SLOTS}>
          Car In
        </button>{' '}
        <button onClick={handleCarOut} disabled={cars === 0}>
          Car Out
        </button>
      </section>

      <section>
        <h3>Two-Wheelers ({MAX_BIKE_SLOTS} Slots)</h3>
        <p>Bikes parked: {bikes}</p>
        <p>Free bike slots: {freeBikeSlots}</p>
        <p>Today's bike entries: {bikeEntries}</p>
        <button onClick={handleBikeIn} disabled={bikes >= MAX_BIKE_SLOTS}>
          Bike In
        </button>{' '}
        <button onClick={handleBikeOut} disabled={bikes === 0}>
          Bike Out
        </button>
      </section>

      <section>
        <h3>Daily Summary</h3>
        <p>Fee collected: ₹{totalFee}</p>
        <button onClick={handleResetDay}>Reset Day</button>
      </section>
    </div>
  );
}

export default ParkingBoard;
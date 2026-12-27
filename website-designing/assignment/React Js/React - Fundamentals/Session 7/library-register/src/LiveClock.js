import { useEffect, useState } from 'react';

function LiveClock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return (
    <p>
      <strong>Live Clock:</strong> {time.toLocaleTimeString()}
    </p>
  );
}

export default LiveClock;
import React, { useState } from "react";

function DecrementCounter() {
  const [count, setCount] = useState(0);

  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h2>Decrement Counter</h2>
      <h3>{count}</h3>
      <button onClick={handleDecrement}>
        Decrement
      </button>
    </div>
  );
}

export default DecrementCounter;
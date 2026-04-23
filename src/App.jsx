import React from "react";
import IncrementCounter from "./IncrementCounter";
import DecrementCounter from "./DecrementCounter";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter Application</h1>
      <IncrementCounter />
      <DecrementCounter />
    </div>
  );
}

export default App;
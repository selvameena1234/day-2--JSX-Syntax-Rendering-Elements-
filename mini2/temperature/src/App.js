import React from "react";
import Temperature from "./temperature";

function App() {
  return (
    <div>
      <h1>Temperature Checker</h1>

      <Temperature temp={35} />
      <Temperature temp={10} />
      <Temperature temp={22} />

    </div>
  );
}

export default App;
import React from "react";

function Simple({ num1, num2 }) {
  return (
    <div>
      <h2>{num1} + {num2} = {num1 + num2}</h2>
    </div>
  );
}

export default Simple;
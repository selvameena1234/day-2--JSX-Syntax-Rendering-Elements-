import React from "react";

function Temperature(props) {

  let message;

  if (props.temp > 30) {
    message = "Hot";
  } else if (props.temp < 15) {
    message = "Cold";
  } else {
    message = "Normal";
  }

  return (
    <div>
      <h2>Temperature: {props.temp}°C</h2>
      <h3>Weather Status: {message}</h3>
    </div>
  );
}

export default Temperature;
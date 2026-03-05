import React from "react";
import "./ProfileCard.css";

function ProfileCard(props) {

  const cardStyle = {
    backgroundColor: "#f5f5f5",
    padding: "20px",
    borderRadius: "10px",
    width: "250px",
    textAlign: "center",
    margin: "20px auto"
  };

  return (
    <div style={cardStyle} className="card">
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Location: {props.location}</p>
    </div>
  );
}

export default ProfileCard;
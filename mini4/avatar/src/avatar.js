import React from "react";

function Avatar(props) {
  return (
    <div>
      <img 
        src={props.url} 
        alt={props.alt} 
        width="200"
      />
      <p>{props.alt}</p>
    </div>
  );
}

export default Avatar;
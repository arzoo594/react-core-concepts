import { useState } from "react";

export default function Counter() {
  const [gonona, setgonona] = useState(0);
  const handlerAdd = () => {
    const newGonona = gonona + 1;
    setgonona(newGonona);
  };

  const counterStyle = {
    border: "2px solid purple",
    margin: "20px",
    padding: "10px",
  };
  return (
    <div style={counterStyle}>
      <h3>count : {gonona} </h3>
      <button onClick={handlerAdd}>Add</button>
    </div>
  );
}

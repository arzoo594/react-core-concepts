import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Counter from "./state";
import Batiing from "./batting";

function App() {
  const handleClick = () => {
    alert("Btn Click");
  };

  const handleClick2 = (num) => {
    const numNew = num + 5;
    alert(numNew);
  };

  return (
    <>
      <div>
        <a href="">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h3>Vite + React</h3>
      <button onClick={handleClick}>click me</button>
      <br />
      <br />
      <button onClick={() => handleClick2(10)}>Click Me2</button>
      <Counter></Counter>
      <Batiing></Batiing>
    </>
  );
}

export default App;

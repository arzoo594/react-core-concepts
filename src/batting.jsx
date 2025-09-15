import { useState } from "react";

export default function Batiing() {
  const [runs, setRuns] = useState(0);
  const [sixes, updateSixes] = useState(0);
  const [fours, setFours] = useState(0);
  const [single, setSingle] = useState(0);
  const battingStyle = {
    border: "2px solid skyblue",
    padding: "10px",
  };
  const handlerSingles = () => {
    const newSingle = runs + 1;
    const setSingles = single + 1;
    setSingle(setSingles);
    setRuns(newSingle);
  };
  const handlerFour = () => {
    const newFour = runs + 4;
    const newFours = fours + 1;
    setFours(newFours);
    setRuns(newFour);
  };
  const handlerSix = () => {
    const newSix = runs + 6;
    const updateSix = sixes + 1;
    updateSixes(updateSix);
    setRuns(newSix);
  };

  return (
    <div style={battingStyle}>
      <h4>Country : BanglaDesh</h4>
      {runs > 50 && <p>Congratulation for your half century</p>}
      {runs > 100 && <p>Congratulation for your century</p>}
      <h1>score : {runs} </h1>
      <h2>single : {single}</h2>
      <h3>Four : {fours} </h3>
      <h4>Six :{sixes} </h4>

      <button onClick={handlerSingles}>Singles</button>
      <button onClick={handlerFour}>Four</button>
      <button onClick={handlerSix}>Six</button>
    </div>
  );
}

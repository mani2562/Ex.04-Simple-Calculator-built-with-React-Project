import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    setDisplay((prev) => prev + value);
  };

  const clear = () => {
    setDisplay("");
  };

  const calculate = () => {
    try {
      if (!display || !/^[0-9+\-*/.() ]+$/.test(display)) {
        setDisplay("Error");
        return;
      }

      const result = Function('"use strict"; return (' + display + ')')();

      setDisplay(Number.isFinite(result) ? String(result) : "Error");
    } catch {
      setDisplay("Error");
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+"
  ];

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>

      <input type="text" value={display} readOnly />

      <div className="buttons">
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => btn === "=" ? calculate() : handleClick(btn)}
          >
            {btn}
          </button>
        ))}

        <button className="clear" onClick={clear}>C</button>
      </div>
    </div>
  );
}

export default App;
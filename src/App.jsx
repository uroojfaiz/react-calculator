import React, { useState, useRef } from "react";
import "./App.css";

function Calculator() {
  const [result, setResult] = useState("");
  const clickSound = useRef(new Audio("./assets/click.mp3"));

  const handleClick = (e) => {
    clickSound.current.currentTime = 0;
    clickSound.current.play();
    const value = e.target.value;

    if (value === "=") {
      try {
        setResult(eval(result).toString());
      } catch {
        setResult("Error");
      }
    } else if (value === "C") {
      setResult("");
    } else if (value === "+/-") {
      setResult((prev) => {
        if (prev.startsWith("-")) return prev.slice(1);
        return "-" + prev;
      });
    } else if (value === "%") {
      setResult((prev) => (prev ? (parseFloat(prev) / 100).toString() : ""));
    } else {
      setResult(result + value);
    }
  };

  return (
    <div className="calculator">
      <input type="text" value={result} disabled className="display" />
      <div className="keypad">
        <button value="C" onClick={handleClick} className="btn btn-clear">
          C
        </button>
        <button value="+/-" onClick={handleClick} className="btn btn-operator">
          +/-
        </button>
        <button value="%" onClick={handleClick} className="btn btn-operator">
          %
        </button>
        <button value="/" onClick={handleClick} className="btn btn-operator">
          ÷
        </button>

        <button value="7" onClick={handleClick} className="btn">
          7
        </button>
        <button value="8" onClick={handleClick} className="btn">
          8
        </button>
        <button value="9" onClick={handleClick} className="btn">
          9
        </button>
        <button value="*" onClick={handleClick} className="btn btn-operator">
          ×
        </button>

        <button value="4" onClick={handleClick} className="btn">
          4
        </button>
        <button value="5" onClick={handleClick} className="btn">
          5
        </button>
        <button value="6" onClick={handleClick} className="btn">
          6
        </button>
        <button value="-" onClick={handleClick} className="btn btn-operator">
          −
        </button>

        <button value="1" onClick={handleClick} className="btn">
          1
        </button>
        <button value="2" onClick={handleClick} className="btn">
          2
        </button>
        <button value="3" onClick={handleClick} className="btn">
          3
        </button>
        <button value="+" onClick={handleClick} className="btn btn-operator">
          +
        </button>

        <button value="0" onClick={handleClick} className="btn btn-zero">
          0
        </button>
        <button value="." onClick={handleClick} className="btn">
          .
        </button>
        <button value="=" onClick={handleClick} className="btn btn-equal">
          =
        </button>
      </div>
    </div>
  );
}

export default Calculator;
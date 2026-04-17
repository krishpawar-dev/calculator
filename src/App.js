import { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState("");
  const [fvalue, setFvalue] = useState("");
  const [svalue, setSvalue] = useState("");
  const [operator, setOperator] = useState("");

  const calcu = (e) => {
    const value = e.target.value;
    if (value === "+" || value === "-" || value === "*" || value === "/") {

      if (fvalue !== "" && display !== "") {
        let result = 0;

        switch (operator) {
          case "+":
            result = parseFloat(fvalue) + parseFloat(display);
            break;
          case "-":
            result = parseFloat(fvalue) - parseFloat(display);
            break;
          case "*":
            result = parseFloat(fvalue) * parseFloat(display);
            break;
          case "/":
            result = parseFloat(fvalue) / parseFloat(display);
            break;
          default:
            result = parseFloat(display);
        }

        setFvalue(result.toString());
      } else {
        setFvalue(display);
      }

      setOperator(value);
      setDisplay("");

    }

    else if (value === "=") {

      if (fvalue !== "" && display !== "") {
        let result = 0;

        switch (operator) {
          case "+":
            result = parseFloat(fvalue) + parseFloat(display);
            break;
          case "-":
            result = parseFloat(fvalue) - parseFloat(display);
            break;
          case "*":
            result = parseFloat(fvalue) * parseFloat(display);
            break;
          case "/":
            result = parseFloat(fvalue) / parseFloat(display);
            break;
          default:
            break;
        }

        setDisplay(result.toString());
        setFvalue("");
        setOperator("");
        setSvalue("");
      }
    }

    else if (value === "ac") {
      setFvalue("");
      setDisplay("");
      setSvalue("");
      setOperator("");
    }

    else if (value === "de") {
      setDisplay(display.slice(0, -1));
    }

    else if (value === "%") {
      if (display !== "") {
        setDisplay((parseFloat(display) / 100).toString());
      }
    }

    else {
      setDisplay(display + value);
    }
  };

  return (
    <div className='app'>
      <div className='box'>
        <div className='ans'>
          <input type='text' value={display} />
        </div>
        <div className='buttons'>
          <button onClick={calcu} value="ac">AC</button>
          <button onClick={calcu} value="de">DE</button>
          <button onClick={calcu} value="%">%</button>
          <button onClick={calcu} value="/">/</button>
        </div>
        <div className='buttons'>
          <button onClick={calcu} value="9">9</button>
          <button onClick={calcu} value="8">8</button>
          <button onClick={calcu} value="7">7</button>
          <button onClick={calcu} value="*">*</button>
        </div>
        <div className='buttons'>
          <button onClick={calcu} value="6">6</button>
          <button onClick={calcu} value="5">5</button>
          <button onClick={calcu} value="4">4</button>
          <button onClick={calcu} value="-">-</button>
        </div>
        <div className='buttons'>
          <button onClick={calcu} value="3">3</button>
          <button onClick={calcu} value="2">2</button>
          <button onClick={calcu} value="1">1</button>
          <button onClick={calcu} value="+">+</button>
        </div>
        <div className='buttons'>
          <button onClick={calcu} value="0">0</button>
          <button onClick={calcu} value="00">00</button>
          <button onClick={calcu} value=".">.</button>
          <button onClick={calcu} value="=">=</button>
        </div>
      </div>
    </div>

  );
}

export default App;

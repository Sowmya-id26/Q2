import { useState } from "react";

function Calculator() {
  const [firstValue, setFirstValue] = useState("");
  const [secondValue, setSecondValue] = useState("");
  const [action, setAction] = useState("add");
  const [history, setHistory] = useState([]);

  const calculateResult = () => {
    const x = parseFloat(firstValue);
    const y = parseFloat(secondValue);

    let output;

    switch (action) {
      case "add":
        output = x + y;
        break;
      case "sub":
        output = x - y;
        break;
      case "mul":
        output = x * y;
        break;
      default:
        output = 0;
    }

    setHistory((prev) => [...prev, output]);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "320px" }}>
      <h2>Calculator</h2>

      <input
        type="number"
        value={firstValue}
        placeholder="First number"
        onChange={(e) => setFirstValue(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        value={secondValue}
        placeholder="Second number"
        onChange={(e) => setSecondValue(e.target.value)}
      />

      <br /><br />

      <select value={action} onChange={(e) => setAction(e.target.value)}>
        <option value="add">Add</option>
        <option value="sub">Subtract</option>
        <option value="mul">Multiply</option>
      </select>

      <br /><br />

      <button onClick={calculateResult}>Perform Action</button>

      <h3>Result History</h3>
      <ul>
        {history.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Calculator;




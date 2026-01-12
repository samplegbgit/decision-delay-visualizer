import { useEffect, useState } from "react";

function App() {
  const [startTime, setStartTime] = useState(null);
  const [delay, setDelay] = useState(0);
  const [choice, setChoice] = useState(null);

  useEffect(() => {
    if (!startTime) return;

    const interval = setInterval(() => {
      setDelay(((Date.now() - startTime) / 1000).toFixed(2));
    }, 50);

    return () => clearInterval(interval);
  }, [startTime]);

  const start = () => {
    setChoice(null);
    setDelay(0);
    setStartTime(Date.now());
  };

  const decide = (value) => {
    setChoice(value);
    setStartTime(null);
  };

  return (
    <div className="app">
      <h1>Decision Delay Visualizer</h1>

      {!startTime && !choice && (
        <button className="start-btn" onClick={start}>
          Start Decision
        </button>
      )}

      {startTime && (
        <>
          <p className="question">
            Do you value certainty more than freedom?
          </p>

          <div className="choices">
            <button onClick={() => decide("YES")}>YES</button>
            <button onClick={() => decide("NO")}>NO</button>
          </div>

          <div
            className="pressure"
            style={{ transform: `scale(${1 + delay / 4})` }}
          ></div>
        </>
      )}

      {choice && (
        <div className="result">
          <p>Choice: {choice}</p>
          <p>Decision Time: {delay} seconds</p>
        </div>
      )}
    </div>
  );
}

export default App;

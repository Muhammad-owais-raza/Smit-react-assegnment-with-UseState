import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  function add() {
    setCount(count + 1);
  }

  function subpract() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="app-container">
      <main className="counter-card">

        <p className="counter-label">REACT PRACTICE</p>

        <h2 className="counter-heading">Counter App</h2>

        <div className="count-box">
          <h1 className="count-value">{count}</h1>
        </div>

        <div className="counter-actions">

          <button
            className="counter-btn increase-btn"
            onClick={add}
          >
            +
          </button>

          <button
            className="counter-btn decrease-btn"
            onClick={subpract}
          >
            -
          </button>

          <button
            className="reset-btn"
            onClick={reset}
          >
            Reset
          </button>

        </div>

        <p className="footer-text">Built with React & useState</p>

      </main>
    </div>
  );
}

export default App;
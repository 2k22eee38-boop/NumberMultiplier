// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [numbers, setNumbers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30); // 30-second game

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Generate numbers every second
  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      const id = Date.now();
      const value = Math.floor(Math.random() * 10) + 1;
      const multiplier = Math.floor(Math.random() * 3) + 1; // 1x,2x,3x
      const left = Math.random() * 80; // horizontal position
      setNumbers((prev) => [...prev, { id, value, multiplier, left }]);

      // Remove number after 4 seconds if not clicked
      setTimeout(() => {
        setNumbers((prev) => prev.filter((n) => n.id !== id));
      }, 4000);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  const handleClick = (id, value, multiplier) => {
    setScore(score + value * multiplier);
    setNumbers(numbers.filter((n) => n.id !== id));
  };

  return (
    <div className="game-container">
      <h1>Number Multiplier Game</h1>
      <h2>Score: {score}</h2>
      <h3>Time Left: {timeLeft}s</h3>

      <div className="numbers-area">
        {numbers.map((n) => (
          <div
            key={n.id}
            className="number-item"
            style={{ left: `${n.left}%` }}
            onClick={() => handleClick(n.id, n.value, n.multiplier)}
          >
            {n.value}x{n.multiplier}
          </div>
        ))}
      </div>

      {timeLeft === 0 && <h2>Game Over! Final Score: {score}</h2>}
    </div>
  );
}

export default App;

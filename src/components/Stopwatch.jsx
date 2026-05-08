import React, { useState, useRef } from 'react';
import './Stopwatch.css';

const Stopwatch = () => {

  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);

  const start = () => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 10);
    }, 10);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  const formatTime = () => {
    const h = Math.floor(time / 3600000);
    const m = Math.floor((time % 3600000) / 60000);
    const s = Math.floor((time % 60000) / 1000);
    const ms = Math.floor((time % 1000) / 10);

    return `${h.toString().padStart(2,'0')} :
            ${m.toString().padStart(2,'0')} :
            ${s.toString().padStart(2,'0')} :
            ${ms.toString().padStart(2,'0')}`;
  };

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">STOPWATCH</h1>

        <div className="time">{formatTime()}</div>

        <div className="buttons">
          <button className="btn start" onClick={start}>Start</button>
          <button className="btn stop" onClick={stop}>Stop</button>
          <button className="btn reset" onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  );
};

export default Stopwatch;
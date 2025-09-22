import React, { useEffect, useState } from "react";
import "./App.css";

const rows = 15;
const cols = 20;
const barWidth = 6;

export default function App() {
  const [wavePos, setWavePos] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setWavePos((prev) => {
        if (prev >= cols - barWidth) {
          setDirection(-1);
          return prev - 1;
        } else if (prev <= 0) {
          setDirection(1);
          return prev + 1;
        }
        return prev + direction;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [direction]);

  return (
    <div className="app">
      <div className="grid">
        {Array.from({ length: rows }).map((_, row) =>
          Array.from({ length: cols }).map((_, col) => {
            const isLit = col >= wavePos && col < wavePos + barWidth;
            const color = isLit ? "#8ad892ff" : "black"; // single neon pink color

            return (
              <div
                key={`${row}-${col}`}
                className="cell"
                style={{ backgroundColor: color }}
              ></div>
            );
          })
        )}
      </div>
    </div>
  );
}

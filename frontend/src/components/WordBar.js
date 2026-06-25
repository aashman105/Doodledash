import React from "react";
import { CountdownCircleTimer } from "react-countdown-circle-timer";
import "./WordBar.css";

const RoundTimer = () => (
  <CountdownCircleTimer
    isPlaying
    duration={60}
    size={74}
    strokeWidth={8}
    colors={["#1f9d8a", "#ffd166", "#ff6b57", "#ff6b57"]}
    colorsTime={[60, 40, 20, 0]}
  >
    {({ remainingTime }) => (
      <div className="clock">
        <div
          className="hand second-hand"
          style={{ transform: "rotate(" + ((60 - (remainingTime % 60)) * 6 - 90) + "deg)" }}
        />
        <div className="center-dot" />
        <div className="timer-text">{remainingTime}</div>
      </div>
    )}
  </CountdownCircleTimer>
);

const WordBar = ({ showClock, wordLen, gameStarted, showWords, currentUserDrawing, selectedWord }) => {
  const title = !gameStarted
    ? "Waiting for players"
    : currentUserDrawing
      ? "Your turn to draw"
      : showWords
        ? "Choosing a word"
        : "Guess the sketch";

  const wordDisplay = !gameStarted
    ? "Join with 2 players to begin"
    : currentUserDrawing && selectedWord
      ? selectedWord.toUpperCase()
      : showWords
        ? "Drawer is picking"
        : "_ ".repeat(wordLen).trim();

  return (
    <div className="wordbar">
      <div className="wordbar-timer">
        {showClock ? <RoundTimer /> : <span className="timer-placeholder">60</span>}
      </div>

      <div className="wordbar-copy">
        <p className="wordbar-title">{title}</p>
        <p className="wordbar-word">{wordDisplay}</p>
      </div>

      <div className="wordbar-badge">DoodleDash</div>
    </div>
  );
};

export default WordBar;

import React from "react";
import "./HowToPlay.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle, faXmark } from "@fortawesome/free-solid-svg-icons";

const HowToPlay = ({ onClose }) => {
  return (
    <div className="main-container-how">
      <header className="home-header">
        <FontAwesomeIcon icon={faQuestionCircle} className="icon" />
        <h1 className="how-h1">How to Play</h1>
        <FontAwesomeIcon icon={faXmark} className="icon" id="icon-cross" onClick={onClose} />
      </header>
      <ol className="paragraph-how">
        <li>Open DoodleDash in two tabs or two browsers.</li>
        <li>Enter a different player name in each tab.</li>
        <li>The game starts automatically when two players join.</li>
        <li>The drawing player chooses a word and sketches it on the canvas.</li>
        <li>The guessing player types answers in the chat box.</li>
        <li>Correct guesses earn points, then the next player gets a turn.</li>
      </ol>
    </div>
  );
};

export default HowToPlay;

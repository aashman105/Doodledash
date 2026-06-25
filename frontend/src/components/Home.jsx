import React from "react";
import "./Home.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome, faXmark } from "@fortawesome/free-solid-svg-icons";

const Home = ({ onClose }) => {
  return (
    <div className="main-container-home">
      <header className="home-header">
        <FontAwesomeIcon icon={faHome} className="icon" />
        <h1 className="home-h1">About DoodleDash</h1>
        <FontAwesomeIcon icon={faXmark} className="icon" id="icon-cross" onClick={onClose} />
      </header>
      <p className="paragraph-home">
        DoodleDash is a real-time drawing and guessing game where players race through quick sketch rounds. Choose an avatar, join with a friend, draw your word, and score points by guessing fast.
      </p>
    </div>
  );
};

export default Home;

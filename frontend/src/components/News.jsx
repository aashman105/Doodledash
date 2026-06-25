import React from "react";
import "./News.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faXmark } from "@fortawesome/free-solid-svg-icons";

const News = ({ onClose }) => {
  return (
    <div className="main-container-home">
      <header className="home-header">
        <FontAwesomeIcon icon={faEnvelope} className="icon" />
        <h1 className="home-h1">Updates</h1>
        <FontAwesomeIcon icon={faXmark} className="icon" id="icon-cross" onClick={onClose} />
      </header>
      <p className="paragraph-home">
        This version adds a fresh DoodleDash interface, local multiplayer testing, avatar selection, live guessing, and a cleaner game board made for quick classroom demos.
      </p>
    </div>
  );
};

export default News;

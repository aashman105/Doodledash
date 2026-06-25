import React, { useState } from "react";
import Home from "./Home.jsx";
import HowToPlay from "./HowToPlay.jsx";
import Updates from "./News.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome, faEnvelope, faQuestionCircle } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  const [selectedIcon, setSelectedIcon] = useState(null);

  const handleIconClick = (icon) => {
    setSelectedIcon(icon);
  };

  const closeDetail = () => {
    setSelectedIcon(null);
  };

  return (
    <div className="footer">
      <div className="icon-container">
        <div className="back-rectangle">
          <button onClick={() => handleIconClick("home")} title="About DoodleDash">
            <FontAwesomeIcon icon={faHome} className="icon" />
          </button>
        </div>
        <div className="back-rectangle">
          <button onClick={() => handleIconClick("how")} title="How to play">
            <FontAwesomeIcon icon={faQuestionCircle} className="icon" />
          </button>
        </div>
        <div className="back-rectangle">
          <button onClick={() => handleIconClick("updates")} title="Updates">
            <FontAwesomeIcon icon={faEnvelope} className="icon" />
          </button>
        </div>
      </div>

      {selectedIcon === "home" && <Home onClose={closeDetail} />}
      {selectedIcon === "how" && <HowToPlay onClose={closeDetail} />}
      {selectedIcon === "updates" && <Updates onClose={closeDetail} />}
    </div>
  );
};

export default Footer;

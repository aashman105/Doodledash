// HomeScreen.jsx
import React, { useState } from "react";
import "../App.css";
import AvatarChanger from "../components/AvatarChanger";
import Footer from "../components/Footer";
import { createAvatar } from "@dicebear/core";
import { openPeeps, adventurer, avataaars, bigEars, bigSmile, bottts, croodles, funEmoji, lorelei, loreleiNeutral, micah, miniavs, notionists, personas } from "@dicebear/collection";
import { useNavigate } from "react-router-dom";

const HomeScreen = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [language, setLanguage] = useState("en");
  const [avatar, setAvatar] = useState(() => generateAvatar());
  const [roomCode, setRoomCode] = useState("");

  function generateAvatar() {
    const collections = [
      openPeeps, adventurer, avataaars, bigEars, bigSmile,
      bottts, croodles, funEmoji, lorelei, loreleiNeutral, micah,
      miniavs, notionists, personas
    ];
    const selectedCollection = collections[Math.floor(Math.random() * collections.length)];
    const avatarSvg = createAvatar(selectedCollection, {
      seed: Math.random().toString(),
      size: 128,
    });
    const base64String = btoa(unescape(encodeURIComponent(avatarSvg.toString())));
    return "data:image/svg+xml;base64," + base64String;
  }

  const changeAvatar = () => {
    setAvatar(generateAvatar());
  };

  const handlePlayButtonClick = () => {
    if (!username || !avatar || !language) {
      console.log("please fill in all the details");
      return;
    }

    localStorage.setItem("username", username);
    navigate("/play", { state: { username, avatar } });
  };

  return (
    <div>
      <header className="app-header">
        <span className="brand-kicker">Real-time sketch battle</span>
        <h1>DoodleDash</h1>
        <p className="home-subtitle">Draw fast. Guess faster.</p>
      </header>

      <div className="main-container">
        <div className="input-container">
          <input
            type="text"
            placeholder="Player name"
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <select className="input" value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
            <option value="it">Italian</option>
          </select>
        </div>

        <AvatarChanger avatar={avatar} setAvatar={setAvatar} generateAvatar={generateAvatar} changeAvatar={changeAvatar} />

        <input
          type="text"
          placeholder="Room code (optional)"
          className="room-code-input"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value)}
        />

        <button className="play-button" onClick={handlePlayButtonClick}>
          Start Drawing
        </button>
      </div>

      <Footer className="footer-icon" />
    </div>
  );
};

export default HomeScreen;

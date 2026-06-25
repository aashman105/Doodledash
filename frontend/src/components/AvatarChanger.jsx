import React from "react";
import "./AvatarChanger.css";

function AvatarChanger({ avatar, changeAvatar }) {
  return (
    <div className="avatar-container">
      <button className="arrow-button-changer" onClick={changeAvatar} aria-label="Previous avatar">&lt;</button>
      <img src={avatar} alt="Avatar" className="avatar-img" />
      <button className="arrow-button-changer" onClick={changeAvatar} aria-label="Next avatar">&gt;</button>
    </div>
  );
}

export default AvatarChanger;

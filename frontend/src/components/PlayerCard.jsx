import React from "react";

function PlayerCard({ pl, curruser, playerDrawing }) {
  return (
    <div className={"player-card " + (playerDrawing && playerDrawing.id === pl.id ? "active-drawer" : "")}>
      <div className="player-avatar-frame">
        <img src={pl.avatar} alt="Avatar" className="avatar-img" />
      </div>
      <div className="player-details">
        <p className="player-name">{pl.name} {curruser ? "(you)" : ""}</p>
        <p className="player-score">{pl.points} points</p>
      </div>
    </div>
  );
}

export default PlayerCard;

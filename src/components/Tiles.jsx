import React from "react";

const Tile = ({ index, onClick, revealed, isMine, showAllTiles }) => {
  const isVisible = revealed || showAllTiles;

  return (
    <div
      className={`tile 
        ${showAllTiles && !revealed ? "disabled" : ""} 
        ${isVisible ? "visible" : ""}
      `}
      onClick={() => onClick(index)}
    >
      {isVisible ? (isMine ? "💣" : "💎") : ""}
    </div>
  );
};

export default Tile;
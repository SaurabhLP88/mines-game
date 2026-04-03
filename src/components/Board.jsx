import React from "react";
import Tiles from "./Tiles";

const Board = ({ revealed, mines, handleTileClick, showAllTiles }) => {
  return (
    <div className="board">
      <div className="grid">
        {Array(25)
          .fill(0)
          .map((_, index) => (
            <Tiles
              key={index}
              index={index}
              onClick={handleTileClick}
              revealed={revealed[index]}
              isMine={mines.has(index)}
              showAllTiles={showAllTiles}
            />
          ))}
      </div>
    </div>
  );
};

export default Board;
const TOTAL_TILES = 25;

export const generateMines = (mineCount) => {
  let mines = new Set();

  while (mines.size < mineCount) {
    let random = Math.floor(Math.random() * TOTAL_TILES);
    mines.add(random);
  }

  return mines;
};
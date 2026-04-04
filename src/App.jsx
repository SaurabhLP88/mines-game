import { useState, useEffect, useRef } from 'react';
import { generateMines } from "./utils/gameLogic";

import Controls from "./components/Controls";
import Board from "./components/Board";

import diamondSound from "./assets/sounds/diamond.mp3";
import bombSound from "./assets/sounds/bomb.mp3";

import './App.css'

function App() {

  const diamondAudioRef = useRef(null);
  const bombAudioRef = useRef(null);

  const [betAmount, setBetAmount] = useState(0);
  const [mineCount, setMineCount] = useState(3);
  const [mines, setMines] = useState(new Set());
  const [revealed, setRevealed] = useState(Array(24).fill(false));
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const [demoMode, setDemoMode] = useState(false);
  const [profit, setProfit] = useState(0);
  const [safeClicks, setSafeClicks] = useState(0);
  const [demoStep, setDemoStep] = useState("idle");
  const [showAllTiles, setShowAllTiles] = useState(false);
  const [showInsufficient, setShowInsufficient] = useState(false);

  useEffect(() => {
    diamondAudioRef.current = new Audio(diamondSound);
    bombAudioRef.current = new Audio(bombSound);
  }, []);

  const startGame = () => {
    if (betAmount > 0) {
      setShowInsufficient(true); // 🔥 trigger UI
      return;
    }

    setShowInsufficient(false);
    resetGame();

    const minePositions = generateMines(mineCount);

    setMines(minePositions);
    setRevealed(Array(25).fill(false));
    setGameOver(false);
    setGameStarted(true);
    setSafeClicks(0);
    setProfit(0);

    setDemoMode(true);
    setDemoStep("started");
  };

  const handleTileClick = (index) => {
    if (!gameStarted) {
      alert("Please place your bet first");
      return;
    }

    if (gameOver || revealed[index]) return;

    const newRevealed = [...revealed];
    newRevealed[index] = true;
    setRevealed(newRevealed);

    if (mines.has(index)) {

      bombAudioRef.current.currentTime = 0;
      bombAudioRef.current.play();

      setGameOver(true);
      setShowAllTiles(true);

      // 🔥 RESET UI STATES
      setGameStarted(false);
      setDemoStep("idle");

      alert("💣 Game Over!");
    } else {

      diamondAudioRef.current.currentTime = 0;
      diamondAudioRef.current.play();

      const newSafeClicks = safeClicks + 1;
      setSafeClicks(newSafeClicks);
      setDemoStep("playing");

      // simple profit logic (we’ll improve later)
      const newProfit = betAmount * (newSafeClicks * 0.2);
      setProfit(newProfit);
    }
  };

  const pickRandomTile = () => {
    if (!gameStarted) return;

    let randomIndex;

    do {
      randomIndex = Math.floor(Math.random() * 25);
    } while (revealed[randomIndex]);

    handleTileClick(randomIndex);

    setDemoStep("playing"); // 🔥 now game is active
  };

  const handleCashout = () => {
    setShowAllTiles(true); // 🔥 reveal all tiles

    setTimeout(() => {
      setGameStarted(false);
      setGameOver(false);
      setDemoMode(false);
      setDemoStep("idle");
      setSafeClicks(0);
      setProfit(0);
      setMines(new Set());
      setRevealed(Array(25).fill(false));
      setShowAllTiles(false); // reset
      resetGame();
    }, 1500); // small delay for UX
  };

  const resetGame = () => {
    setMines(new Set());
    setRevealed(Array(25).fill(false));
    setGameOver(false);
    setGameStarted(false);
    setSafeClicks(0);
    setProfit(0);
    setDemoStep("idle");
    setShowAllTiles(false);
  };

  return (
    <>
      <div className="container">
        <div className="left">
          <Controls
            betAmount={betAmount}
            setBetAmount={setBetAmount}
            mineCount={mineCount}
            setMineCount={setMineCount}
            startGame={startGame}
            demoMode={demoMode}
            pickRandomTile={pickRandomTile}
            gameStarted={gameStarted}
            profit={profit}
            safeClicks={safeClicks}
            handleCashout={handleCashout}
            demoStep={demoStep}
            showInsufficient={showInsufficient}
            setShowInsufficient={setShowInsufficient}
          />
        </div>

        <div className="right">
          <Board
            revealed={revealed}
            mines={mines}
            handleTileClick={handleTileClick}
            showAllTiles={showAllTiles}
          />
          <p className="footer">Made with ❤️ by Saurabh Lakhanpal</p>
        </div>
      </div>
    </>
  )
}

export default App

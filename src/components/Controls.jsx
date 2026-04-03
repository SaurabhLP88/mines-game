import React, { useState } from "react";

const Controls = ({
  betAmount,
  setBetAmount,
  mineCount,
  setMineCount,
  startGame,
  pickRandomTile,
  gameStarted,
  profit,
  safeClicks,
  handleCashout,
  demoStep,
  showInsufficient,
  setShowInsufficient
}) => {

    const [showRange, setShowRange] = useState(false);
    const STEPS = [0, 2500, 5000, 7500, 10000];

    const getStepIndex = (value) => {
        let index = STEPS.findIndex((v) => v >= value);
        return index === -1 ? STEPS.length - 1 : index;
    };

    const toggleRange = () => {
        setShowRange((prev) => !prev);
    };

    const increaseValue = () => {
        toggleRange(); // 🔥 toggle instead of always open

        /*const currentIndex = getStepIndex(betAmount);
        const nextIndex = Math.min(currentIndex + 1, STEPS.length - 1);
        setBetAmount(STEPS[nextIndex]);*/
    };

    const decreaseValue = () => {
        toggleRange(); // 🔥 toggle instead of always open

        /*const currentIndex = getStepIndex(betAmount);
        const prevIndex = Math.max(currentIndex - 1, 0);
        setBetAmount(STEPS[prevIndex]);*/
    };

  return (
    <div className="controls">
      <h2>Mines Game</h2>

      {/* Bet Amount */}
      <div className="field">
        <div className="label-row">
            <label>Amount</label>

            <span className="info-icon">
            i 
            <div className="tooltip">
                Max Profit: ₹32,816,000.00
            </div>
            </span>
        </div>

        <div className="amount-wrapper">
            {/* Currency */}
            <span className="currency">₹</span>

            {/* Input */}
            <input
            type="number"
            value={betAmount}
            disabled={gameStarted}
            onChange={(e) => setBetAmount(Number(e.target.value))}
            />

            {/* Actions */}
            <div className="amount-actions">
                <button onClick={() => setBetAmount(Math.floor(betAmount / 2))}>
                    1/2
                </button>

                <button onClick={() => setBetAmount(betAmount === 0 ? 1 : betAmount * 2)}>
                    2x
                </button>

                {/* 🔥 New Buttons */}
                <span>
                    <button onClick={increaseValue}>▲</button>
                    <button onClick={decreaseValue}>▼</button>
                </span>
            </div>

        </div>

        {/* Popup */}
        {showRange && (
            <div className="range-popup">
                <button className="range-min" onClick={() => setBetAmount(STEPS[0])}>
                    Min
                </button>

                <input
                    type="range"
                    min="0"
                    max="4"
                    step="1"
                    value={getStepIndex(betAmount)}
                    onChange={(e) => {
                        const index = Number(e.target.value);
                        setBetAmount(STEPS[index]);
                    }}
                />

                <button className="range-max" onClick={() => setBetAmount(STEPS[STEPS.length - 1])}>
                    Max
                </button>
            </div>
        )}        

        {/* Quick Buttons */}
        <div className="quick-amounts">
            <button onClick={() => setBetAmount(10)} disabled="disabled">10</button>
            <button onClick={() => setBetAmount(100)} disabled="disabled">100</button>
            <button onClick={() => setBetAmount(1000)} disabled="disabled">1.0k</button>
            <button onClick={() => setBetAmount(10000)} disabled="disabled">10.0k</button>
        </div>

        </div>

      {/* Mines Slider */}
      <div className="field">
            <label>Mines</label>

            <div className="range-wrapper">
                <span className="range-value">{mineCount}</span>

                <input
                type="range"
                min="1"
                max="24"
                value={mineCount}
                className="form-control"
                disabled={gameStarted}
                onChange={(e) => setMineCount(Number(e.target.value))}
                />

                <span className="range-max">24</span>
            </div>
        </div>

        {/* Bet Button */}
        <button
            className={`bet-btn ${gameStarted && demoStep === "playing" ? "gold" : ""}`}
            disabled={gameStarted && demoStep === "started"}
            onClick={gameStarted ? handleCashout : startGame}
        >
            {gameStarted && demoStep === "playing"
                ? `Cash out ₹${profit.toFixed(2)}`
                : "Bet"}
        </button>

        {betAmount === 0 && (
            <p className="demo-mode">
                Betting with 0 will enter demo mode
            </p>
        )}

        {betAmount === 0 && gameStarted && (
            <button className="pick-btn" onClick={pickRandomTile}>
                Pick a Tile Randomly
            </button>
        )}

        {demoStep === "playing" && gameStarted && (
            <>
                <div className="field">
                    <label>Remaining Gems</label>
                    <input
                        type="text"
                        value={25 - mineCount - safeClicks}
                        className="form-control"
                        readOnly
                    />
                </div>
                <div className="field">
                    <label>Total Profit</label>
                    <input
                        type="text"
                        value={`₹${profit.toFixed(2)}`}
                        className="form-control"
                        readOnly
                    />
                </div>
            </>
        )}

        {betAmount > 0 && !gameStarted && showInsufficient && (
            <div className="balance-popup">
                <div className="balance-content">
                    <span
                        className="close-btn"
                        onClick={() => setShowInsufficient(false)}
                    >
                        ✕
                    </span>
                    <h3>Insufficient balance</h3>
                    <p>Insufficient INRFIAT Balance. Please switch to another asset to continue playing.</p>
                    <p style={{ color: "gold", textAlign: "center", fontWeight: "bold" }}>Deposit Bonus +180%</p>
                    <button className="bet-btn">Deposit</button>
                </div>
            </div>
        )}

    </div>
  );
};

export default Controls;
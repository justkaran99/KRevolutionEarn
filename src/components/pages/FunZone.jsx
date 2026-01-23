import React, { useState, useEffect, useRef, useCallback } from 'react';
import '../../../src/assets/css/fun-zone.css';

function AviatorGame() {
  const [multiplier, setMultiplier] = useState(1.00);
  const [gameState, setGameState] = useState('idle');
  const [balance, setBalance] = useState(10000);
  const [betAmount, setBetAmount] = useState(100);
  const [autoCashout, setAutoCashout] = useState('');
  const [gameHistory, setGameHistory] = useState([]);
  const [playerStats, setPlayerStats] = useState({ wins: 0, losses: 0, profit: 0 });
  const [showStats, setShowStats] = useState(false);
  const [planePosition, setPlanePosition] = useState({ x: 0, y: 0 });
  const [trajectory, setTrajectory] = useState([]);
  
  const gameInterval = useRef(null);
  const crashPoint = useRef(null);
  const canvasRef = useRef(null);
  const startTime = useRef(null);

  const generateCrashPoint = useCallback(() => {
    const random = Math.random();
    if (random < 0.33) return 1 + Math.random() * 1;
    if (random < 0.66) return 2 + Math.random() * 2;
    if (random < 0.90) return 4 + Math.random() * 6;
    return 10 + Math.random() * 40;
  }, []);

  const startGame = useCallback(() => {
    if (balance < betAmount || gameState === 'flying') return;
    
    crashPoint.current = generateCrashPoint();
    setBalance(prev => prev - betAmount);
    setGameState('flying');
    setMultiplier(1.00);
    setTrajectory([]);
    setPlanePosition({ x: 0, y: 0 });
    startTime.current = Date.now();
    
    let currentMultiplier = 1.00;
    let speed = 0.008;
    
    gameInterval.current = setInterval(() => {
      const elapsed = (Date.now() - startTime.current) / 1000;
      
      speed *= 1.008;
      currentMultiplier += speed;
      
      const newX = elapsed * 10;
      const newY = Math.log(currentMultiplier) * 50;
      
      setMultiplier(parseFloat(currentMultiplier.toFixed(2)));
      setPlanePosition({ x: newX, y: newY });
      setTrajectory(prev => [...prev, { x: newX, y: newY }]);
      
      if (autoCashout && currentMultiplier >= parseFloat(autoCashout)) {
        cashOut();
        return;
      }
      
      if (currentMultiplier >= crashPoint.current) {
        crash();
      }
    }, 50);
  }, [balance, betAmount, gameState, autoCashout, generateCrashPoint]);

  const crash = useCallback(() => {
    if (gameInterval.current) clearInterval(gameInterval.current);
    
    const finalMultiplier = multiplier;
    setGameState('crashed');
    
    setGameHistory(prev => [{
      multiplier: finalMultiplier,
      result: 'loss',
      bet: betAmount,
      profit: -betAmount,
      timestamp: new Date().toLocaleTimeString()
    }, ...prev.slice(0, 19)]);
    
    setPlayerStats(prev => ({
      wins: prev.wins,
      losses: prev.losses + 1,
      profit: prev.profit - betAmount
    }));

    setTimeout(() => setGameState('idle'), 2000);
  }, [multiplier, betAmount]);

  const cashOut = useCallback(() => {
    if (gameState !== 'flying') return;
    if (gameInterval.current) clearInterval(gameInterval.current);
    
    const winnings = parseFloat((betAmount * multiplier).toFixed(2));
    const profit = parseFloat((winnings - betAmount).toFixed(2));
    
    setBalance(prev => parseFloat((prev + winnings).toFixed(2)));
    setGameState('cashedOut');
    
    setGameHistory(prev => [{
      multiplier: multiplier,
      result: 'win',
      bet: betAmount,
      profit: profit,
      timestamp: new Date().toLocaleTimeString()
    }, ...prev.slice(0, 19)]);
    
    setPlayerStats(prev => ({
      wins: prev.wins + 1,
      losses: prev.losses,
      profit: prev.profit + profit
    }));

    setTimeout(() => setGameState('idle'), 2000);
  }, [gameState, betAmount, multiplier]);

  useEffect(() => {
    return () => {
      if (gameInterval.current) clearInterval(gameInterval.current);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    ctx.clearRect(0, 0, rect.width, rect.height);
    
    // Draw grid
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i < rect.width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, rect.height);
      ctx.stroke();
    }
    for (let i = 0; i < rect.height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(rect.width, i);
      ctx.stroke();
    }
    
    // Draw trajectory
    if (trajectory.length > 1) {
      const gradient = ctx.createLinearGradient(0, 0, rect.width, 0);
      gradient.addColorStop(0, '#8b5cf6');
      gradient.addColorStop(0.5, '#a78bfa');
      gradient.addColorStop(1, '#c4b5fd');
      
      ctx.strokeStyle = gameState === 'crashed' ? '#ef4444' : gradient;
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      
      ctx.beginPath();
      trajectory.forEach((point, i) => {
        const x = point.x;
        const y = rect.height - point.y - 50;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      
      ctx.shadowBlur = 20;
      ctx.shadowColor = gameState === 'crashed' ? '#ef4444' : '#8b5cf6';
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }, [trajectory, gameState]);

  return (
    <div className="aviator-container">
      <div className="aviator-wrapper">
        {/* Header */}
        <div className="header">
          <div className="header-left">
            <h1 className="game-title">✈️ Aviator</h1>
            <p className="game-subtitle">Provably Fair Gaming</p>
          </div>
          <div className="header-right">
            <div className="balance-card">
              <div className="balance-label">Balance</div>
              <div className="balance-amount">${balance.toFixed(2)}</div>
            </div>
            <button className="stats-btn" onClick={() => setShowStats(!showStats)}>
              ⚙️
            </button>
          </div>
        </div>

        <div className="main-layout">
          {/* Main Game Area */}
          <div className="game-section">
            {/* Game Canvas */}
            <div className="canvas-container">
              <div className="multiplier-overlay">
                <div className={`multiplier-display ${multiplier > 2 ? 'high' : ''} ${multiplier > 5 ? 'very-high' : ''} ${multiplier > 10 ? 'extreme' : ''}`}>
                  {multiplier.toFixed(2)}x
                </div>
                {gameState === 'flying' && (
                  <div className="potential-win">
                    Potential Win: ${(betAmount * multiplier).toFixed(2)}
                  </div>
                )}
              </div>

              <canvas ref={canvasRef} className="game-canvas" />

              {/* Plane */}
              {gameState !== 'idle' && (
                <div
                  className={`plane ${gameState === 'crashed' ? 'crashed' : ''}`}
                  style={{
                    transform: `translateX(${planePosition.x}px) translateY(-${planePosition.y}px)`,
                  }}
                >
                  ✈️
                </div>
              )}

              {/* Game Status Messages */}
              {gameState === 'crashed' && (
                <div className="game-message crash-message">
                  <div className="message-icon">💥</div>
                  <div className="message-title">CRASHED!</div>
                  <div className="message-subtitle">at {multiplier.toFixed(2)}x</div>
                </div>
              )}

              {gameState === 'cashedOut' && (
                <div className="game-message cashout-message">
                  <div className="message-icon">✅</div>
                  <div className="message-title">CASHED OUT!</div>
                  <div className="message-subtitle">
                    {multiplier.toFixed(2)}x • +${(betAmount * multiplier - betAmount).toFixed(2)}
                  </div>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="controls-panel">
              <div className="controls-grid">
                <div className="control-group">
                  <label className="control-label">Bet Amount</label>
                  <input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Math.max(1, parseFloat(e.target.value) || 0))}
                    disabled={gameState === 'flying'}
                    className="control-input"
                    min="1"
                    step="10"
                  />
                  <div className="quick-bet-buttons">
                    {[10, 50, 100, 500].map(amount => (
                      <button
                        key={amount}
                        onClick={() => setBetAmount(amount)}
                        disabled={gameState === 'flying'}
                        className={`quick-bet-btn ${betAmount === amount ? 'active' : ''}`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="control-group">
                  <label className="control-label">Auto Cashout (Optional)</label>
                  <input
                    type="number"
                    value={autoCashout}
                    onChange={(e) => setAutoCashout(e.target.value)}
                    disabled={gameState === 'flying'}
                    placeholder="e.g., 2.00"
                    className="control-input"
                    min="1.01"
                    step="0.1"
                  />
                  <div className="auto-cashout-info">
                    {autoCashout && `Auto cashout at ${parseFloat(autoCashout).toFixed(2)}x`}
                  </div>
                </div>
              </div>

              {gameState === 'idle' || gameState === 'crashed' || gameState === 'cashedOut' ? (
                <button
                  onClick={startGame}
                  disabled={balance < betAmount}
                  className="action-btn place-bet-btn"
                >
                  <span>📈</span>
                  <span>PLACE BET ${betAmount.toFixed(2)}</span>
                </button>
              ) : (
                <button onClick={cashOut} className="action-btn cashout-btn">
                  <span>💰</span>
                  <span>CASH OUT ${(betAmount * multiplier).toFixed(2)}</span>
                </button>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar">
            {/* Stats Panel */}
            {showStats && (
              <div className="stats-panel">
                <h3 className="panel-title">
                  <span>📊</span>
                  <span>Your Statistics</span>
                </h3>
                <div className="stats-list">
                  <div className="stat-item">
                    <span className="stat-label">Wins</span>
                    <span className="stat-value win">{playerStats.wins}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Losses</span>
                    <span className="stat-value loss">{playerStats.losses}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Win Rate</span>
                    <span className="stat-value">
                      {playerStats.wins + playerStats.losses > 0
                        ? ((playerStats.wins / (playerStats.wins + playerStats.losses)) * 100).toFixed(1)
                        : 0}%
                    </span>
                  </div>
                  <div className="stat-item total">
                    <span className="stat-label">Total Profit</span>
                    <span className={`stat-value ${playerStats.profit >= 0 ? 'win' : 'loss'}`}>
                      {playerStats.profit >= 0 ? '+' : ''}${playerStats.profit.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Game History */}
            <div className="history-panel">
              <h3 className="panel-title">
                <span>📜</span>
                <span>Game History</span>
              </h3>
              <div className="history-list">
                {gameHistory.length === 0 ? (
                  <div className="empty-history">
                    No games played yet
                  </div>
                ) : (
                  gameHistory.map((game, index) => (
                    <div key={index} className={`history-item ${game.result}`}>
                      <div className="history-left">
                        <div className={`history-multiplier ${game.multiplier > 5 ? 'gold' : game.multiplier > 2 ? 'green' : ''}`}>
                          {game.multiplier.toFixed(2)}x
                        </div>
                        <div className="history-time">{game.timestamp}</div>
                      </div>
                      <div className="history-right">
                        <div className={`history-profit ${game.profit >= 0 ? 'positive' : 'negative'}`}>
                          {game.profit >= 0 ? '+' : ''}${Math.abs(game.profit).toFixed(2)}
                        </div>
                        <div className="history-bet">Bet: ${game.bet}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AviatorGame;
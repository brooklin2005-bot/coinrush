"use client";

import { useState, useEffect, useRef } from "react";
import { useMiniApp } from "./providers/MiniAppProvider";

interface Coin {
  id: number;
  x: number;     // left % in play-field
  y: number;     // top % in play-field
  value: number;
  size: number;  // px
  speed: number; // % per 50ms tick
  emoji: string;
}

type GameState = "idle" | "playing" | "gameover";

const GAME_DURATION = 30;

function getHighScore(): number {
  try {
    const v = parseInt(localStorage.getItem("coinrush-hs") ?? "0", 10);
    return isNaN(v) ? 0 : v;
  } catch {
    return 0;
  }
}

function saveHighScore(score: number): void {
  try {
    localStorage.setItem("coinrush-hs", score.toString());
  } catch {
    /* ignore */
  }
}

export default function CoinRushGame() {
  const { context, isReady } = useMiniApp();

  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [highScore, setHighScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [comboKey, setComboKey] = useState(0);
  const [showNewRecord, setShowNewRecord] = useState(false);

  const scoreRef = useRef(0);
  const coinIdRef = useRef(0);
  const comboTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const userName =
    context?.user?.displayName ??
    context?.user?.username ??
    "Player";

  // Load saved high score once
  useEffect(() => {
    setHighScore(getHighScore());
  }, []);

  // Main game loop — runs when gameState becomes "playing"
  useEffect(() => {
    if (gameState !== "playing") return;

    let timeRemaining = GAME_DURATION;
    const ids: ReturnType<typeof setInterval>[] = [];
    const stopAll = () => ids.forEach(clearInterval);

    // 1. Countdown timer
    ids.push(
      setInterval(() => {
        timeRemaining -= 1;
        setTimeLeft(timeRemaining);

        if (timeRemaining <= 0) {
          stopAll();
          const final = scoreRef.current;
          setCoins([]);
          setGameState("gameover");
          const saved = getHighScore();
          if (final > saved) {
            setHighScore(final);
            setShowNewRecord(true);
            saveHighScore(final);
          }
        }
      }, 1000)
    );

    // 2. Coin spawner
    ids.push(
      setInterval(() => {
        const rand = Math.random();
        let value: number, size: number, emoji: string;

        if (rand < 0.6)       { value = 10; size = 55; emoji = "🪙"; }
        else if (rand < 0.85) { value = 25; size = 68; emoji = "💰"; }
        else                  { value = 50; size = 80; emoji = "💎"; }

        coinIdRef.current += 1;
        const newCoin: Coin = {
          id: coinIdRef.current,
          x: 4 + Math.random() * 82,
          y: -12,
          value,
          size,
          speed: 0.7 + Math.random() * 0.9,
          emoji,
        };
        setCoins((prev) => [...prev, newCoin]);
      }, 850)
    );

    // 3. Physics — move coins downward
    ids.push(
      setInterval(() => {
        setCoins((prev) =>
          prev
            .map((c) => ({ ...c, y: c.y + c.speed }))
            .filter((c) => c.y < 115)
        );
      }, 50)
    );

    return stopAll;
  }, [gameState]);

  function startGame() {
    scoreRef.current = 0;
    coinIdRef.current = 0;
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setCoins([]);
    setCombo(0);
    setShowNewRecord(false);
    setGameState("playing");
  }

  function collectCoin(id: number, value: number) {
    setCoins((prev) => prev.filter((c) => c.id !== id));

    scoreRef.current += value;
    setScore(scoreRef.current);

    setCombo((prev) => {
      const next = prev + 1;
      if (next >= 2) setComboKey((k) => k + 1);
      return next;
    });

    if (comboTimerRef.current) clearTimeout(comboTimerRef.current);
    comboTimerRef.current = setTimeout(() => setCombo(0), 1500);
  }

  // Show spinner while SDK initialises
  if (!isReady) {
    return (
      <div className="loading-screen">
        <div className="loading-coin">🪙</div>
        <p>Loading…</p>
      </div>
    );
  }

  return (
    <div className="game-wrapper">
      {/* ── IDLE SCREEN ── */}
      {gameState === "idle" && (
        <div className="screen">
          <div className="logo">🪙</div>
          <h1 className="title">Base Coin Rush</h1>
          <p className="subtitle">
            Hey {userName}!<br />
            Tap coins before they fall!
          </p>
          {highScore > 0 && (
            <div className="hs-badge">🏆 Best: {highScore} pts</div>
          )}
          <button className="btn-play" onClick={startGame}>
            PLAY NOW
          </button>
          <div className="coin-legend">
            <span>🪙 10 pts</span>
            <span>💰 25 pts</span>
            <span>💎 50 pts</span>
          </div>
        </div>
      )}

      {/* ── PLAYING SCREEN ── */}
      {gameState === "playing" && (
        <div className="game-area">
          <div className="hud">
            <div className="hud-item">
              <span className="hud-label">Score</span>
              <span className="hud-value">{score}</span>
            </div>
            <div className="hud-item">
              <span className="hud-label">Time</span>
              <span className={`hud-value${timeLeft <= 10 ? " danger" : ""}`}>
                {timeLeft}s
              </span>
            </div>
          </div>

          {combo >= 2 && (
            <div key={comboKey} className="combo-toast">
              ⚡ x{combo} COMBO!
            </div>
          )}

          <div className="play-field">
            {coins.map((coin) => (
              <button
                key={coin.id}
                className="coin-btn"
                style={{
                  left: `${coin.x}%`,
                  top: `${coin.y}%`,
                  width: coin.size,
                  height: coin.size,
                  fontSize: coin.size * 0.55,
                }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  collectCoin(coin.id, coin.value);
                }}
              >
                {coin.emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── GAME OVER SCREEN ── */}
      {gameState === "gameover" && (
        <div className="screen">
          <div className="logo trophy">🏆</div>
          <h1 className="title">Time&apos;s Up!</h1>
          <div className="final-score">{score}</div>
          <div className="final-label">points</div>
          {showNewRecord && (
            <div className="new-record">🎉 NEW HIGH SCORE!</div>
          )}
          <div className="hs-badge">🏆 Best: {highScore} pts</div>
          <button className="btn-play" onClick={startGame}>
            PLAY AGAIN
          </button>
        </div>
      )}
    </div>
  );
}

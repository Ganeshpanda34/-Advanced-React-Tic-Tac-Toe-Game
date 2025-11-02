// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import moveSound from './assets/Tap.mp3';
import winSound from './assets/won.mp3';
import gameOverSound from './assets/GameOver.mp3';

import Board from './components/Board';
import Modal from './components/Modal';
import ScoreBoard from './components/ScoreBoard';

export default function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [winner, setWinner] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [winningLine, setWinningLine] = useState(null);
  const [isResetting, setIsResetting] = useState(false);
  const [gameMode, setGameMode] = useState('pvp'); // 'pvp' or 'pva'
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Audio refs
  const moveAudioRef = useRef(typeof Audio !== "undefined" ? new Audio(moveSound) : undefined);
  const winAudioRef = useRef(typeof Audio !== "undefined" ? new Audio(winSound) : undefined);
  const drawAudioRef = useRef(typeof Audio !== "undefined" ? new Audio(gameOverSound) : undefined);
  const resetAudioRef = useRef(typeof Audio !== "undefined" ? new Audio(moveSound) : undefined); // Re-using move sound for reset

  // Helper function to play audio
  const playSound = (audioRef) => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(error => console.error("Audio play failed:", error));
    }
  };

  // Calculate winner and winning line
  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6]             // Diagonals
    ];
    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: [a, b, c] };
      }
    }
    return { winner: null, line: null };
  }

  // Handle player move
  function handlePlay(i) {
    if (squares[i] || winner || isAiThinking) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    playSound(moveAudioRef);
    setXIsNext(!xIsNext);
  }

  // Check for winner or draw after every move
  useEffect(() => {
    const { winner: gameWinner, line } = calculateWinner(squares);
    const isDraw = !gameWinner && squares.every(square => square !== null);

    if (gameWinner) {
      setWinner(gameWinner);
      setWinningLine(line);
      setScores(prevScores => ({
        ...prevScores,
        [gameWinner]: prevScores[gameWinner] + 1,
      }));
      setShowModal(true);
      playSound(winAudioRef);
    } else if (isDraw) {
      setWinner(null); // Explicitly set winner to null for a draw
      setShowModal(true);
      setScores(prevScores => ({
        ...prevScores,
        draws: prevScores.draws + 1,
      }));
      playSound(drawAudioRef);
    }
  }, [squares]);

  // Smarter AI move logic
  function findBestMove(currentSquares) {
    const availableSquares = currentSquares
      .map((sq, index) => (sq === null ? index : null))
      .filter(index => index !== null);

    // 1. Check if AI ('O') can win in the next move
    for (const i of availableSquares) {
      const nextSquares = currentSquares.slice();
      nextSquares[i] = 'O';
      if (calculateWinner(nextSquares).winner === 'O') {
        return i; // Winning move
      }
    }

    // 2. Check if Player ('X') can win in the next move, and block them
    for (const i of availableSquares) {
      const nextSquares = currentSquares.slice();
      nextSquares[i] = 'X';
      if (calculateWinner(nextSquares).winner === 'X') {
        return i; // Blocking move
      }
    }

    // 3. Fallback to a random move if no winning or blocking move is found
    return availableSquares[Math.floor(Math.random() * availableSquares.length)];
  }

  // AI Move Logic
  useEffect(() => {
    if (gameMode === 'pva' && !xIsNext && !winner && !squares.every(s => s !== null)) {
      setIsAiThinking(true);
      const thinkingTimer = setTimeout(() => {
        const bestMove = findBestMove(squares);
        if (bestMove !== undefined) {
          handlePlay(bestMove);
        }
        setIsAiThinking(false);
      }, 700); // AI "thinking" time

      return () => clearTimeout(thinkingTimer);
    }
  }, [xIsNext, squares, gameMode, winner]);

  // Auto-reset the game after a delay
  useEffect(() => {
    if (showModal) {
      const timer = setTimeout(() => {
        handleReset();
      }, 5000); // Reset after 5 seconds

      return () => clearTimeout(timer); // Cleanup timer on component unmount
    }
  }, [showModal]);

  // Reset the game
  function handleReset() {
    setIsResetting(true);
    playSound(resetAudioRef);

    // Wait for flip animation to complete before clearing the board
    setTimeout(() => {
      setSquares(Array(9).fill(null));
      setXIsNext(true);
      setShowModal(false);
      setWinner(null);
      setWinningLine(null);
      setIsResetting(false);
    }, 500); // This duration should match the animation duration
  }

  function handleModeChange(mode) {
    setGameMode(mode);
    setIsAiThinking(false);
    setScores({ X: 0, O: 0, draws: 0 });
    handleReset();
  }


  const status = `Next Player: ${xIsNext ? 'X' : 'O'}`;
  const isDraw = !winner && squares.every(square => square !== null);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white font-exo2 p-4">
      {/* Glassmorphism Container */}
      <div className="w-full max-w-md p-4 sm:p-8 border border-gray-700/50 rounded-2xl bg-gray-500/10 backdrop-blur-xl shadow-2xl shadow-cyan-500/10">
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => handleModeChange('pvp')}
            className={`px-4 py-2 font-bold rounded-lg transition-all duration-300 ${gameMode === 'pvp' ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/30' : 'bg-gray-800/50 border border-gray-700'}`}
          >
            Player vs Player
          </button>
          <button
            onClick={() => handleModeChange('pva')}
            className={`px-4 py-2 font-bold rounded-lg transition-all duration-300 ${gameMode === 'pva' ? 'bg-pink-400 text-black shadow-lg shadow-pink-400/30' : 'bg-gray-800/50 border border-gray-700'}`}
          >
            Player vs AI
          </button>
        </div>

        <h1 className="mb-4 text-center text-3xl sm:text-4xl md:text-5xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400 animate-pulse [text-shadow:0_0_10px_rgba(72,187,255,0.5)] whitespace-nowrap">
          TIC TAC TOE
        </h1>
        
        <ScoreBoard scores={scores} />

        <div className="mb-4 text-center text-xl sm:text-2xl font-bold text-cyan-300 h-8">
          {isDraw && "It's a Draw!"}
          {!winner && !isDraw && status}
        </div>

        <Board squares={squares} onPlay={handlePlay} winningLine={winningLine} isResetting={isResetting} isAiThinking={isAiThinking} />

        <div className="mt-8 text-center">
          <button
            onClick={handleReset}
            className="px-6 py-2 font-bold text-white transition-all duration-300 border-2 rounded-lg border-cyan-400 bg-cyan-400/10 hover:bg-cyan-400/20 hover:shadow-lg hover:shadow-cyan-400/20 active:scale-95"
          >
            Reset Game
          </button>
        </div>
      </div>

      {showModal && <Modal winner={winner} onPlayAgain={handleReset} />}
    </main>
  );
}
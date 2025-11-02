// src/components/Board.jsx
import React from 'react';
import Square from './Square';

export default function Board({ squares, onPlay, winningLine, isResetting, isAiThinking }) {
  function renderSquare(i) {
    const isWinning = winningLine && winningLine.includes(i);
    return (
      <div key={i} className="rounded-lg p-0.5 bg-gradient-to-r from-cyan-400 to-pink-400 animate-pulse">
        <Square
          value={squares[i]}
          onSquareClick={() => onPlay(i)}
          isWinning={isWinning}
          isResetting={isResetting}
          disabled={isAiThinking || squares[i]}
        />
      </div>
    );
  }

  return (
    <div className={`w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] aspect-square mx-auto ${isAiThinking ? 'cursor-not-allowed' : ''}`}>
      <div className="grid grid-cols-3 grid-rows-3 gap-2 sm:gap-3 md:gap-4 h-full">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => renderSquare(i))}
      </div>
    </div>
  );
}
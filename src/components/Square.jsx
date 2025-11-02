// src/components/Square.jsx
import React from 'react';

export default function Square({ value, onSquareClick, isWinning, isResetting, disabled }) {
  const textColor = value === 'X' ? 'text-pink-400' : 'text-cyan-400';

  const winningClass = isWinning ? 'animate-pulse bg-yellow-500/50' : '';
  const resetClass = isResetting ? 'animate-flip-over' : '';
  const disabledClass = disabled && !value ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-700/50 active:scale-90';

  return (
    <button
      className={`w-full h-full flex items-center justify-center text-5xl sm:text-7xl md:text-8xl font-black rounded-[6px] bg-gray-900 backdrop-blur-sm transition-all duration-200 ${winningClass} ${resetClass} ${disabledClass}`}
      onClick={onSquareClick}
      disabled={disabled}
    >
      <span className={`${value ? `${textColor} animate-pop-in` : ''}`}>
        {value}
      </span>
    </button>
  );
}
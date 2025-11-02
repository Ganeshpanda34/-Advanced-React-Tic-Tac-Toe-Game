// src/components/Modal.jsx
import React from 'react';

export default function Modal({ winner, onPlayAgain }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm">
      <div className="relative p-8 text-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 rounded-2xl shadow-2xl animate-pulse">
        <h2 className="mb-4 text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400 font-orbitron">
          {winner ? `${winner} Wins!` : "It's a Draw!"}
        </h2>
        <p className="mb-6 text-xl text-gray-300">
          {winner ? 'A legendary victory!' : 'A battle of equals.'}
        </p>
        <button
          onClick={onPlayAgain}
          className="px-8 py-3 text-lg font-bold text-white transition-all duration-300 transform bg-gradient-to-r from-pink-500 to-violet-500 rounded-full shadow-lg hover:scale-110 hover:shadow-pink-500/50"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
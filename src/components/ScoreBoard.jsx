// src/components/ScoreBoard.jsx
import React from 'react';

export default function ScoreBoard({ scores }) {
  return (
    <div className="flex justify-around gap-4 mb-4 text-2xl font-black">
      <div className="p-2 rounded-md">
        <span className="text-pink-400">X:</span> <span className="text-white">{scores.X}</span>
      </div>
      <div className="p-2 rounded-md">
        <span className="text-gray-400">Draws:</span> <span className="text-white">{scores.draws}</span>
      </div>
      <div className="p-2 rounded-md">
        <span className="text-cyan-400">O:</span> <span className="text-white">{scores.O}</span>
      </div>
    </div>
  );
}
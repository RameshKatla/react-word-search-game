import React from 'react';

const GameStatus = ({ totalWords, foundWords, gameState, onNewGame }) => {
  const progressPercentage = totalWords > 0 ? (foundWords / totalWords) * 100 : 0;

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-md border border-white/20 space-y-4">
      {gameState === 'completed' && (
        <div className="text-center p-4 bg-gradient-to-r from-success-50 to-primary-50 rounded-lg border border-success-200">
          <h2 className="text-2xl font-bold text-success-700 mb-2">
            🎉 Congratulations! 🎉
          </h2>
          <p className="text-success-600">
            You found all {totalWords} words!
          </p>
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-gray-800">Progress</h3>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold text-success-600">{foundWords}</span>
            <span className="text-gray-400 text-lg">/</span>
            <span className="text-xl font-semibold text-gray-600">{totalWords}</span>
          </div>
        </div>
        
        <div className="relative">
          <svg className="w-20 h-20 transform -rotate-90" width="80" height="80">
            <circle
              cx="40"
              cy="40"
              r="32"
              stroke="#e0e0e0"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="40"
              cy="40"
              r="32"
              stroke="#22c55e"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={`${progressPercentage * 2.01} 201`}
              strokeDashoffset="0"
              className="transition-all duration-500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold text-gray-700">
              {Math.round(progressPercentage)}%
            </span>
          </div>
        </div>
      </div>
      
      <button 
        className="btn-primary w-full"
        onClick={onNewGame}
      >
        Create New Puzzle
      </button>
      
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-2">How to Play:</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li className="flex items-start">
            <span className="text-primary-500 mr-2">•</span>
            Click and drag to select words
          </li>
          <li className="flex items-start">
            <span className="text-primary-500 mr-2">•</span>
            Words can be horizontal, vertical, or diagonal
          </li>
          <li className="flex items-start">
            <span className="text-primary-500 mr-2">•</span>
            Words can be forwards or backwards
          </li>
          <li className="flex items-start">
            <span className="text-primary-500 mr-2">•</span>
            Find all words to complete the puzzle
          </li>
        </ul>
      </div>
    </div>
  );
};

export default GameStatus;
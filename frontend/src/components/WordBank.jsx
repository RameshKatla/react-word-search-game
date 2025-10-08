import React from 'react';

const WordBank = ({ words, foundWords }) => {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-md border border-white/20">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Words to Find</h3>
      <div className="space-y-2 mb-4">
        {words.map((word, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-2 rounded-lg transition-all duration-200 ${
              foundWords.has(word) 
                ? 'bg-success-100 text-success-800 line-through' 
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="font-medium">{word}</span>
            {foundWords.has(word) && (
              <span className="text-success-600 font-bold text-lg">✓</span>
            )}
          </div>
        ))}
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>Progress</span>
          <span className="font-medium">
            {foundWords.size} of {words.length} words found
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary-500 to-success-500 h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${(foundWords.size / words.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default WordBank;
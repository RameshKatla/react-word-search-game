import React, { useState } from 'react';

const WordInput = ({ onGeneratePuzzle, loading, error }) => {
  const [words, setWords] = useState('');
  const [gridSize, setGridSize] = useState(15);
  const [wordList, setWordList] = useState([]);

  const handleWordsChange = (e) => {
    const input = e.target.value;
    setWords(input);
    
    // Update word list preview
    const wordArray = input
      .split(/[,\n]/)
      .map(word => word.trim())
      .filter(word => word.length > 0);
    setWordList(wordArray);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (wordList.length === 0) {
      alert('Please enter at least one word');
      return;
    }
    
    if (wordList.length > 20) {
      alert('Maximum 20 words allowed');
      return;
    }
    
    onGeneratePuzzle(wordList, gridSize);
  };

  const addSampleWords = () => {
    const sampleWords = [
      'JAVASCRIPT', 'PYTHON', 'REACT', 'COMPUTER', 'PROGRAMMING',
      'ALGORITHM', 'DATABASE', 'FRONTEND', 'BACKEND', 'DEVELOPER'
    ];
    setWords(sampleWords.join(', '));
    setWordList(sampleWords);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Create Your Word Search Puzzle
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="words" className="block text-sm font-medium text-gray-700">
              Enter Words (separated by commas or new lines):
            </label>
            <textarea
              id="words"
              value={words}
              onChange={handleWordsChange}
              placeholder="Enter your words here...&#10;e.g., REACT, JAVASCRIPT, PYTHON"
              rows={6}
              disabled={loading}
              className="input-field resize-none"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="gridSize" className="block text-sm font-medium text-gray-700">
              Grid Size: {gridSize} × {gridSize}
            </label>
            <div className="relative">
              <input
                type="range"
                id="gridSize"
                min="10"
                max="20"
                value={gridSize}
                onChange={(e) => setGridSize(parseInt(e.target.value))}
                disabled={loading}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>10</span>
                <span>15</span>
                <span>20</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={addSampleWords}
              disabled={loading}
              className="btn-secondary flex-1"
            >
              Use Sample Words
            </button>
            
            <button
              type="submit"
              disabled={loading || wordList.length === 0}
              className="btn-primary flex-1"
            >
              {loading ? 'Generating...' : 'Generate Puzzle'}
            </button>
          </div>
        </form>
        
        {wordList.length > 0 && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Words to include ({wordList.length}):
            </h3>
            <div className="flex flex-wrap gap-2">
              {wordList.map((word, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium"
                >
                  {word.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start">
              <div className="text-red-800">
                <strong className="font-semibold">Error:</strong> {error}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WordInput;
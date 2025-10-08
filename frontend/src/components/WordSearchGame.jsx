import React, { useState, useCallback } from 'react';
import WordInput from './WordInput';
import GameGrid from './GameGrid';
import WordBank from './WordBank';
import GameStatus from './GameStatus';

// API configuration - always use proxy route for consistency
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const WordSearchGame = () => {
  const [gameState, setGameState] = useState('input'); // 'input', 'playing', 'completed'
  const [puzzle, setPuzzle] = useState(null);
  const [foundWords, setFoundWords] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCells, setSelectedCells] = useState([]);
  const [isSelecting, setIsSelecting] = useState(false);
  const [startCell, setStartCell] = useState(null);

  const generatePuzzle = async (words, gridSize = 15) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/generate-puzzle`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          words: words,
          grid_size: gridSize
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to generate puzzle');
      }
      
      const puzzleData = await response.json();
      setPuzzle(puzzleData);
      setFoundWords(new Set());
      setGameState('playing');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const validateWord = useCallback(async (startRow, startCol, endRow, endCol, expectedWord) => {
    try {
      const response = await fetch(`${API_BASE_URL}/validate-word`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          word: expectedWord,
          start_row: startRow,
          start_col: startCol,
          end_row: endRow,
          end_col: endCol,
          grid: puzzle.grid
        })
      });
      
      const result = await response.json();
      return result;
    } catch (err) {
      console.error('Validation error:', err);
      return { valid: false, message: 'Validation failed' };
    }
  }, [puzzle]);

  const handleCellSelection = useCallback(async (row, col, isMouseDown) => {
    if (gameState !== 'playing' || !puzzle) return;

    if (isMouseDown) {
      // Start selection
      setIsSelecting(true);
      setStartCell({ row, col });
      setSelectedCells([{ row, col }]);
    } else if (isSelecting && startCell) {
      // End selection
      setIsSelecting(false);
      
      // Calculate the path from start to end
      const path = calculatePath(startCell.row, startCell.col, row, col);
      
      // Check if this selection matches any word
      const word = path.map(cell => puzzle.grid[cell.row][cell.col]).join('');
      const reverseWord = word.split('').reverse().join('');
      
      // Find matching word in the puzzle
      const matchingWord = puzzle.words.find(w => 
        w === word || w === reverseWord
      );
      
      if (matchingWord && !foundWords.has(matchingWord)) {
        // Validate with backend
        const validation = await validateWord(
          startCell.row,
          startCell.col,
          row,
          col,
          matchingWord
        );
        
        if (validation.valid) {
          setFoundWords(prev => new Set([...prev, matchingWord]));
          
          // Check if all words are found
          if (foundWords.size + 1 === puzzle.words.length) {
            setGameState('completed');
          }
        }
      }
      
      // Clear selection
      setSelectedCells([]);
      setStartCell(null);
    }
  }, [gameState, puzzle, isSelecting, startCell, foundWords, validateWord]);

  const handleCellHover = useCallback((row, col) => {
    if (isSelecting && startCell) {
      const path = calculatePath(startCell.row, startCell.col, row, col);
      setSelectedCells(path);
    }
  }, [isSelecting, startCell]);

  const calculatePath = (startRow, startCol, endRow, endCol) => {
    const path = [];
    const dr = endRow === startRow ? 0 : (endRow > startRow ? 1 : -1);
    const dc = endCol === startCol ? 0 : (endCol > startCol ? 1 : -1);
    
    let currentRow = startRow;
    let currentCol = startCol;
    
    while (true) {
      path.push({ row: currentRow, col: currentCol });
      
      if (currentRow === endRow && currentCol === endCol) break;
      
      currentRow += dr;
      currentCol += dc;
    }
    
    return path;
  };

  const startNewGame = () => {
    setGameState('input');
    setPuzzle(null);
    setFoundWords(new Set());
    setError(null);
    setSelectedCells([]);
    setIsSelecting(false);
    setStartCell(null);
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      {gameState === 'input' && (
        <WordInput
          onGeneratePuzzle={generatePuzzle}
          loading={loading}
          error={error}
        />
      )}
      
      {(gameState === 'playing' || gameState === 'completed') && puzzle && (
        <div className="card">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6 lg:gap-8 items-start">
            <div className="flex justify-center items-center min-h-[500px]">
              <GameGrid
                grid={puzzle.grid}
                selectedCells={selectedCells}
                foundWords={foundWords}
                wordPositions={puzzle.word_positions}
                onCellSelect={handleCellSelection}
                onCellHover={handleCellHover}
              />
            </div>
            
            <div className="flex flex-col gap-5 order-first lg:order-last">
              <GameStatus
                totalWords={puzzle.words.length}
                foundWords={foundWords.size}
                gameState={gameState}
                onNewGame={startNewGame}
              />
              
              <WordBank
                words={puzzle.words}
                foundWords={foundWords}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WordSearchGame;
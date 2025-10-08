import React, { useEffect, useState } from 'react';

const GameGrid = ({ 
  grid, 
  selectedCells, 
  foundWords, 
  wordPositions, 
  onCellSelect, 
  onCellHover 
}) => {
  const [foundCells, setFoundCells] = useState(new Set());

  useEffect(() => {
    // Calculate which cells are part of found words
    const newFoundCells = new Set();
    
    wordPositions.forEach(wordPos => {
      if (foundWords.has(wordPos.word)) {
        const path = calculateWordPath(wordPos);
        path.forEach(cell => {
          newFoundCells.add(`${cell.row}-${cell.col}`);
        });
      }
    });
    
    setFoundCells(newFoundCells);
  }, [foundWords, wordPositions]);

  const calculateWordPath = (wordPosition) => {
    const path = [];
    const { start_row, start_col, end_row, end_col } = wordPosition;
    
    const dr = end_row === start_row ? 0 : (end_row > start_row ? 1 : -1);
    const dc = end_col === start_col ? 0 : (end_col > start_col ? 1 : -1);
    
    let currentRow = start_row;
    let currentCol = start_col;
    
    while (true) {
      path.push({ row: currentRow, col: currentCol });
      
      if (currentRow === end_row && currentCol === end_col) break;
      
      currentRow += dr;
      currentCol += dc;
    }
    
    return path;
  };

  const getCellClass = (row, col) => {
    const cellKey = `${row}-${col}`;
    let classes = ['game-cell'];
    
    // Check if cell is selected
    const isSelected = selectedCells.some(cell => cell.row === row && cell.col === col);
    if (isSelected) {
      classes.push('selected');
    }
    
    // Check if cell is part of a found word
    if (foundCells.has(cellKey)) {
      classes.push('found');
    }
    
    return classes.join(' ');
  };

  const handleMouseDown = (row, col) => {
    onCellSelect(row, col, true);
  };

  const handleMouseUp = (row, col) => {
    onCellSelect(row, col, false);
  };

  const handleMouseEnter = (row, col) => {
    onCellHover(row, col);
  };

  if (!grid || grid.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[300px] text-lg text-gray-600">
        Loading grid...
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center p-4 md:p-6">
      <div 
        className="grid gap-0.5 bg-gray-200 p-2.5 rounded-lg shadow-md select-none"
        style={{ gridTemplateColumns: `repeat(${grid.length}, 1fr)` }}
      >
        {grid.map((row, rowIndex) =>
          row.map((letter, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={`${getCellClass(rowIndex, colIndex)} w-6 h-6 text-xs md:w-8 md:h-8 md:text-base sm:w-7 sm:h-7 sm:text-sm`}
              onMouseDown={() => handleMouseDown(rowIndex, colIndex)}
              onMouseUp={() => handleMouseUp(rowIndex, colIndex)}
              onMouseEnter={() => handleMouseEnter(rowIndex, colIndex)}
            >
              {letter}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GameGrid;
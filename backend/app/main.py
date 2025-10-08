from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Tuple
import random
import string
from enum import Enum

app = FastAPI(title="Word Search Game API", version="1.0.0")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
        "http://localhost:3000",  # Create React App dev server
        "http://localhost",       # Docker frontend (port 80)
        "http://localhost:80",    # Docker frontend (explicit port)
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Direction(str, Enum):
    HORIZONTAL = "horizontal"
    VERTICAL = "vertical"
    DIAGONAL_DOWN = "diagonal_down"
    DIAGONAL_UP = "diagonal_up"
    HORIZONTAL_REVERSE = "horizontal_reverse"
    VERTICAL_REVERSE = "vertical_reverse"
    DIAGONAL_DOWN_REVERSE = "diagonal_down_reverse"
    DIAGONAL_UP_REVERSE = "diagonal_up_reverse"

class WordRequest(BaseModel):
    words: List[str]
    grid_size: Optional[int] = 15

class WordPosition(BaseModel):
    word: str
    start_row: int
    start_col: int
    end_row: int
    end_col: int
    direction: Direction

class WordSearchResponse(BaseModel):
    grid: List[List[str]]
    words: List[str]
    word_positions: List[WordPosition]
    grid_size: int

class WordValidationRequest(BaseModel):
    word: str
    start_row: int
    start_col: int
    end_row: int
    end_col: int
    grid: List[List[str]]

class WordValidationResponse(BaseModel):
    valid: bool
    word: str
    message: str

@app.get("/")
async def root():
    return {"message": "Word Search Game API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/generate-puzzle", response_model=WordSearchResponse)
async def generate_puzzle(request: WordRequest):
    """Generate a word search puzzle with the given words."""
    if not request.words:
        raise HTTPException(status_code=400, detail="At least one word is required")
    
    if len(request.words) > 20:
        raise HTTPException(status_code=400, detail="Maximum 20 words allowed")
    
    # Clean and validate words
    cleaned_words = []
    for word in request.words:
        cleaned = word.strip().upper().replace(" ", "")
        if len(cleaned) < 2:
            continue
        if len(cleaned) > request.grid_size:
            raise HTTPException(status_code=400, detail=f"Word '{word}' is too long for grid size {request.grid_size}")
        if cleaned.isalpha():
            cleaned_words.append(cleaned)
    
    if not cleaned_words:
        raise HTTPException(status_code=400, detail="No valid words provided")
    
    try:
        grid, word_positions = generate_word_search_grid(cleaned_words, request.grid_size)
        return WordSearchResponse(
            grid=grid,
            words=cleaned_words,
            word_positions=word_positions,
            grid_size=request.grid_size
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate puzzle: {str(e)}")

@app.post("/validate-word", response_model=WordValidationResponse)
async def validate_word(request: WordValidationRequest):
    """Validate if a selected word is correct."""
    try:
        word = extract_word_from_selection(
            request.grid,
            request.start_row,
            request.start_col,
            request.end_row,
            request.end_col
        )
        
        is_valid = word == request.word.upper()
        
        return WordValidationResponse(
            valid=is_valid,
            word=word,
            message="Correct!" if is_valid else f"Selected '{word}', expected '{request.word.upper()}'"
        )
    except Exception as e:
        return WordValidationResponse(
            valid=False,
            word="",
            message=f"Invalid selection: {str(e)}"
        )

def generate_word_search_grid(words: List[str], grid_size: int) -> Tuple[List[List[str]], List[WordPosition]]:
    """Generate a word search grid with the given words."""
    # Initialize empty grid
    grid = [['.' for _ in range(grid_size)] for _ in range(grid_size)]
    word_positions = []
    
    # Define all possible directions
    directions = [
        (0, 1, Direction.HORIZONTAL),      # Right
        (1, 0, Direction.VERTICAL),        # Down
        (1, 1, Direction.DIAGONAL_DOWN),   # Diagonal down-right
        (1, -1, Direction.DIAGONAL_UP),    # Diagonal down-left
        (0, -1, Direction.HORIZONTAL_REVERSE),     # Left
        (-1, 0, Direction.VERTICAL_REVERSE),       # Up
        (-1, -1, Direction.DIAGONAL_DOWN_REVERSE), # Diagonal up-left
        (-1, 1, Direction.DIAGONAL_UP_REVERSE),    # Diagonal up-right
    ]
    
    # Sort words by length (longer words first for better placement)
    sorted_words = sorted(words, key=len, reverse=True)
    
    for word in sorted_words:
        placed = False
        attempts = 0
        max_attempts = 100
        
        while not placed and attempts < max_attempts:
            # Random starting position
            start_row = random.randint(0, grid_size - 1)
            start_col = random.randint(0, grid_size - 1)
            
            # Random direction
            dr, dc, direction = random.choice(directions)
            
            # Check if word can fit in this direction
            if can_place_word(grid, word, start_row, start_col, dr, dc, grid_size):
                # Place the word
                place_word(grid, word, start_row, start_col, dr, dc)
                
                # Calculate end position
                end_row = start_row + dr * (len(word) - 1)
                end_col = start_col + dc * (len(word) - 1)
                
                word_positions.append(WordPosition(
                    word=word,
                    start_row=start_row,
                    start_col=start_col,
                    end_row=end_row,
                    end_col=end_col,
                    direction=direction
                ))
                
                placed = True
            
            attempts += 1
        
        if not placed:
            # If we can't place a word after many attempts, continue with others
            continue
    
    # Fill empty cells with random letters
    fill_empty_cells(grid, grid_size)
    
    return grid, word_positions

def can_place_word(grid: List[List[str]], word: str, start_row: int, start_col: int, 
                  dr: int, dc: int, grid_size: int) -> bool:
    """Check if a word can be placed at the given position and direction."""
    for i, char in enumerate(word):
        row = start_row + i * dr
        col = start_col + i * dc
        
        # Check bounds
        if row < 0 or row >= grid_size or col < 0 or col >= grid_size:
            return False
            
        # Check if cell is empty or contains the same character
        if grid[row][col] != '.' and grid[row][col] != char:
            return False
    
    return True

def place_word(grid: List[List[str]], word: str, start_row: int, start_col: int, dr: int, dc: int):
    """Place a word in the grid at the given position and direction."""
    for i, char in enumerate(word):
        row = start_row + i * dr
        col = start_col + i * dc
        grid[row][col] = char

def fill_empty_cells(grid: List[List[str]], grid_size: int):
    """Fill empty cells with random letters."""
    for row in range(grid_size):
        for col in range(grid_size):
            if grid[row][col] == '.':
                grid[row][col] = random.choice(string.ascii_uppercase)

def extract_word_from_selection(grid: List[List[str]], start_row: int, start_col: int, 
                               end_row: int, end_col: int) -> str:
    """Extract the word from a selection in the grid."""
    # Calculate direction
    dr = 0 if end_row == start_row else (1 if end_row > start_row else -1)
    dc = 0 if end_col == start_col else (1 if end_col > start_col else -1)
    
    # Calculate length
    length = max(abs(end_row - start_row), abs(end_col - start_col)) + 1
    
    word = ""
    for i in range(length):
        row = start_row + i * dr
        col = start_col + i * dc
        if 0 <= row < len(grid) and 0 <= col < len(grid[0]):
            word += grid[row][col]
        else:
            raise ValueError("Selection out of bounds")
    
    return word

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
# Word Search Game - Copilot Instructions

This is a full-stack word search puzzle game built with modern web technologies.

## Project Structure

- **Frontend**: React 18 + Vite with responsive CSS Grid layout
- **Backend**: FastAPI + Python with word generation algorithms
- **DevOps**: Docker containers and Kubernetes deployment manifests
- **Features**: Interactive drag-to-select, custom word input, progress tracking

## Development Guidelines

- Use functional React components with hooks
- Follow RESTful API design patterns
- Implement proper error handling and validation
- Maintain responsive design principles
- Use TypeScript where beneficial
- Write clean, documented code

## Key Components

- `WordSearchGame`: Main game orchestrator
- `GameGrid`: Interactive puzzle grid with drag selection
- `WordInput`: Custom word entry and puzzle generation
- `WordBank`: Progress tracking and word list display
- `GameStatus`: Game state management and completion handling

## API Endpoints

- `POST /generate-puzzle`: Create new word search puzzle
- `POST /validate-word`: Validate selected words
- `GET /health`: Health check endpoint

## Deployment

- Local development with hot reload
- Docker Compose for containerized deployment
- Kubernetes manifests for production scaling
- Multi-stage builds for optimized images
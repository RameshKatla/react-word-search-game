# Word Search Game Frontend

React frontend for the Word Search Game with Vite build system and Express.js proxy server for production deployment.

## 🏗️ Architecture

### Development vs Production
- **Development**: Vite dev server with direct API calls to `http://localhost:8000`
- **Production**: Express.js server serving static files with API proxy to eliminate CORS

### Key Components
- **React 18** with functional components and hooks
- **Vite** for fast development and optimized builds  
- **Express.js** proxy server for production deployment
- **CSS Grid** for responsive game board layout
- **Environment variables** for API configuration

## 🚀 Development Setup

### Prerequisites
- Node.js 18+
- Backend running on port 8000

### Local Development
```bash
# Install dependencies
npm install

# Set environment for local development
echo "VITE_API_URL=http://localhost:8000" > .env

# Start development server
npm run dev
```

Access at: http://localhost:5173

## 🐳 Production Deployment

### Environment Configuration

**Critical**: The `.env` file controls API routing

```bash
# For Kubernetes deployment (uses Express.js proxy)
echo "VITE_API_URL=/api" > .env

# For local development (direct API calls)
echo "VITE_API_URL=http://localhost:8000" > .env
```

### Docker Build
```bash
# Build production image (ensure .env is configured first)
docker build -t wordsearch-frontend:latest .
```

### Express.js Proxy Server

The production Docker image includes an Express.js server (`server.js`) that:
- Serves static React build files
- Proxies `/api/*` requests to backend service
- Eliminates CORS issues in Kubernetes deployment
- Runs on port 3000

```javascript
// server.js highlights
app.use('/api', proxy('http://wordsearch-backend-service:8000'));
app.use(express.static('dist'));
```

## 🔧 Configuration

### Environment Variables
- `VITE_API_URL`: Backend API base URL
  - **Development**: `http://localhost:8000`  
  - **Production/K8s**: `/api` (uses proxy)

### Build Scripts
- `npm run dev`: Start Vite development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build locally
- `npm start`: Start Express.js production server

## 🎮 Game Features

### Core Functionality
- Interactive drag-to-select word finding
- Custom word input for personalized puzzles
- Real-time word validation and highlighting
- Progress tracking with visual indicators
- Responsive design for all screen sizes

### Game Components
- `WordSearchGame.jsx`: Main game orchestrator
- `GameGrid.jsx`: Interactive puzzle grid
- `WordInput.jsx`: Custom word entry form
- `WordBank.jsx`: Progress tracking display
- `GameStatus.jsx`: Game state management

## 🛠️ API Integration

### API Endpoints Used
```javascript
// Generate new puzzle
POST /api/generate-puzzle
{
  "words": ["REACT", "JAVASCRIPT"], 
  "size": 15
}

// Validate selected word  
POST /api/validate-word
{
  "word": "REACT",
  "start_row": 0,
  "start_col": 0,
  "end_row": 0, 
  "end_col": 4,
  "grid": [...]
}

// Health check
GET /api/health
```

## 🚨 Common Issues

### CORS Errors
**Problem**: Frontend shows CORS policy errors
**Solution**: Ensure `.env` contains `VITE_API_URL=/api` for production

### Build Issues  
**Problem**: Build fails or API calls don't work
**Solution**: Check environment variables and rebuild:
```bash
echo "VITE_API_URL=/api" > .env
docker build -t wordsearch-frontend:latest .
```

### Kubernetes Deployment Issues
**Problem**: API calls return connection refused
**Solution**: The frontend must use proxy routes in K8s:
```bash
# Fix environment and rebuild
echo "VITE_API_URL=/api" > .env
eval $(minikube docker-env)
docker build -t wordsearch-frontend:latest .
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── WordSearchGame.jsx    # Main game component
│   │   ├── GameGrid.jsx          # Interactive puzzle grid
│   │   ├── WordInput.jsx         # Word input form
│   │   ├── WordBank.jsx          # Progress display
│   │   └── GameStatus.jsx        # Game state management
│   ├── App.jsx                   # App root component
│   └── main.jsx                  # React entry point
├── server.js                     # Express.js production server
├── Dockerfile                    # Production container image
├── .env                          # Environment configuration
├── package.json                  # Dependencies and scripts
└── vite.config.js               # Vite configuration
```

This frontend provides a complete, production-ready React application with robust API integration and deployment flexibility.

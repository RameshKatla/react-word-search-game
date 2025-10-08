# Word Search Game

[![CI](https://github.com/YOUR_USERNAME/react-word-search-game/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/react-word-search-game/actions/workflows/ci.yml)
[![Docker Build](https://github.com/YOUR_USERNAME/react-word-search-game/actions/workflows/docker-build.yml/badge.svg)](https://github.com/YOUR_USERNAME/react-word-search-game/actions/workflows/docker-build.yml)
[![Deploy to K8s](https://github.com/YOUR_USERNAME/react-word-search-game/actions/workflows/deploy-k8s.yml/badge.svg)](https://github.com/YOUR_USERNAME/react-word-search-game/actions/workflows/deploy-k8s.yml)
[![Release](https://github.com/YOUR_USERNAME/react-word-search-game/actions/workflows/release.yml/badge.svg)](https://github.com/YOUR_USERNAME/react-word-search-game/actions/workflows/release.yml)

A full-stack word search puzzle game built with React frontend and FastAPI backend, with Docker, Kubernetes, and complete CI/CD automation.

## 🎮 Features

- **Interactive Word Search**: Click and drag to find words in any direction (horizontal, vertical, diagonal)
- **Custom Puzzles**: Enter your own words to generate personalized puzzles
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Validation**: Instant feedback when words are found
- **Progress Tracking**: Visual progress indicators and completion celebration
- **Multiple Directions**: Words can be placed forwards or backwards
- **Sample Words**: Quick start with pre-defined word lists

## 🏗️ Architecture

### Frontend (React + Vite + Tailwind CSS)
- **React 18** with modern hooks and functional components
- **Vite** for fast development and optimized builds
- **Tailwind CSS v3** for utility-first styling and responsive design
- **PostCSS** integration for Tailwind processing and optimization
- **Custom color palette** with primary (#667eea) and success (#22c55e) variants
- **Express.js proxy server** for API routing and CORS handling
- **CSS Grid** for responsive game board layout with Tailwind utilities
- **Interactive animations** and hover effects with Tailwind classes
- **Component-based styling** with custom @apply directives
- **Hot reload** with instant style updates during development
- **Environment variable configuration** for API endpoints

### Backend (FastAPI + Python)
- **FastAPI** for modern, fast API development
- **Pydantic** for data validation and serialization
- **CORS middleware** for cross-origin requests
- **Word placement algorithm** with collision detection
- **RESTful API design** with proper error handling
- **Health check endpoints** for Kubernetes probes

### DevOps & Deployment
- **Docker** containerization with multi-stage builds
- **Kubernetes** deployment with namespace isolation and auto-scaling
- **GitHub Actions** for complete CI/CD automation
- **GitHub Container Registry** for Docker image storage
- **Automated testing** with linting and security scanning
- **Multi-platform builds** (amd64, arm64)
- **Express.js proxy** to eliminate CORS issues
- **Port-forwarding** and LoadBalancer access methods
- **Health probes** and resource management
- **Automated rollback** on deployment failures
- **Environment-specific configuration** (staging/production)

## 🎨 Tailwind CSS Implementation

This project has been modernized with **Tailwind CSS v3** for utility-first styling:

### Key Features
- **Utility-First Approach**: All components use Tailwind utility classes instead of separate CSS files
- **Custom Design System**: Consistent color palette and spacing throughout the application
- **Responsive Design**: Mobile-first responsive utilities for all screen sizes
- **Interactive States**: Hover effects, focus states, and smooth transitions
- **Component Classes**: Custom `@apply` directives for reusable component patterns
- **Build Optimization**: Automatic CSS purging and minification in production

### Color Palette
```css
primary: {
  50: '#eef2ff',   100: '#e0e7ff',   200: '#c7d2fe',
  300: '#a5b4fc',  400: '#818cf8',   500: '#667eea',   (Main)
  600: '#5b21b6',  700: '#4c1d95',   800: '#3730a3',  900: '#312e81'
}

success: {
  50: '#f0fdf4',   100: '#dcfce7',   200: '#bbf7d0',
  300: '#86efac',  400: '#4ade80',   500: '#22c55e',   (Main)
  600: '#16a34a',  700: '#15803d',   800: '#166534',  900: '#14532d'
}
```

### Component Architecture
- **GameGrid**: Responsive CSS Grid with interactive cell hover states
- **WordBank**: Card-based layout with status indicators
- **WordInput**: Form styling with focus states and validation feedback  
- **GameStatus**: Progress indicators with gradient backgrounds
- **Buttons**: Consistent styling with hover animations and disabled states

## � CI/CD Pipeline

This project uses **GitHub Actions** for complete CI/CD automation:

### Workflows

| Workflow | Trigger | Purpose |
|----------|---------|---------|
| **CI - Test & Build** | Push, PR | Automated testing, linting, and building |
| **Docker Build & Push** | Push to main, Tags | Build and push multi-platform Docker images |
| **Deploy to Kubernetes** | Manual, Post-build | Deploy to K8s staging/production |
| **Pull Request Checks** | Pull Request | Automated PR validation and code review |
| **Release** | Git Tags | Create releases with changelog |

### Key Features

- ✅ **Automated Testing**: Frontend (ESLint) and Backend (Flake8) linting
- ✅ **Security Scanning**: Trivy vulnerability scanning for code and images
- ✅ **Multi-platform Builds**: Docker images for amd64 and arm64
- ✅ **Container Registry**: Automatic push to GitHub Container Registry
- ✅ **Kubernetes Deployment**: Automated deployment with health checks
- ✅ **Automatic Rollback**: Rolls back on deployment failures
- ✅ **Release Automation**: Changelog generation and artifact creation
- ✅ **Environment Support**: Separate staging and production environments

### Quick Actions

```bash
# Trigger Docker build manually
gh workflow run docker-build.yml

# Deploy to staging
gh workflow run deploy-k8s.yml -f environment=staging -f image_tag=latest

# Deploy to production
gh workflow run deploy-k8s.yml -f environment=production -f image_tag=v1.0.0

# Create a release
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

📖 **For detailed workflow documentation, see [.github/WORKFLOWS.md](.github/WORKFLOWS.md)**

## �🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **Python** (v3.9 or higher)
- **Docker** (optional, for containerized deployment)
- **Kubernetes** (optional, for K8s deployment)

### Quick Access Scripts

For the fastest setup, use the provided access script:

```bash
# Clone the repository
git clone <repository-url>
cd react-word-search-game

# Make script executable
chmod +x access-app.sh

# Start local development with Tailwind CSS hot reload
./access-app.sh local     # or just ./access-app.sh

# OR access Kubernetes deployment
./access-app.sh k8s

# Get help
./access-app.sh help
```

### Local Development

#### Option 1: Manual Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-word-search-game
   ```

2. **Setup Backend**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\\Scripts\\activate
   pip install -r requirements.txt
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure Frontend Environment**
   ```bash
   cd frontend
   echo "VITE_API_URL=http://localhost:8000" > .env
   ```

5. **Run the Applications**
   
   Terminal 1 (Backend):
   ```bash
   cd backend
   source venv/bin/activate
   PYTHONPATH=. uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

#### Option 2: Docker Compose

1. **Development with hot reload**
   ```bash
   docker-compose -f docker-compose.dev.yml up --build
   ```

2. **Production build**
   ```bash
   docker-compose up --build
   ```

## 🐳 Docker Deployment

### Build Images

```bash
# Build backend image
docker build -t wordsearch-backend ./backend

# Build frontend image
docker build -t wordsearch-frontend ./frontend
```

### Run with Docker Compose

```bash
# Development
docker-compose -f docker-compose.dev.yml up

# Production
docker-compose up
```

## ☸️ Kubernetes Deployment

### Prerequisites
- **Minikube** or Kubernetes cluster
- **kubectl** configured and connected
- **Docker** for building images

### Deploy to Kubernetes (Minikube)

1. **Start Minikube and setup environment**
   ```bash
   minikube start
   eval $(minikube docker-env)
   ```

2. **Configure frontend environment for production**
   ```bash
   echo "VITE_API_URL=/api" > frontend/.env
   ```

3. **Build Docker images locally**
   ```bash
   docker build -t wordsearch-backend:latest ./backend
   docker build -t wordsearch-frontend:latest ./frontend
   ```

4. **Deploy to Kubernetes**
   ```bash
   kubectl apply -f k8s/
   ```

5. **Wait for deployment to be ready**
   ```bash
   kubectl rollout status deployment/wordsearch-backend -n wordsearch
   kubectl rollout status deployment/wordsearch-frontend -n wordsearch
   ```

6. **Access the application**
   
   **Option A: Port Forwarding (Recommended)**
   ```bash
   kubectl port-forward -n wordsearch service/wordsearch-frontend-service 8080:80
   ```
   Then open: http://localhost:8080
   
   **Option B: Minikube Tunnel (requires sudo)**
   ```bash
   minikube tunnel
   # Get the external IP
   kubectl get service wordsearch-frontend-service -n wordsearch
   ```

### Kubernetes Features

- **Namespace isolation** (`wordsearch` namespace) for resource management
- **Express.js proxy** eliminates CORS issues in production
- **Health probes** with liveness and readiness checks on port 3000
- **Resource limits** and requests for optimal performance
- **LoadBalancer** and **ClusterIP** services for different access patterns
- **Horizontal Pod Autoscaling** ready for backend services

### Troubleshooting Kubernetes Deployment

**Common Issues and Solutions:**

1. **CORS Errors / API Connection Issues**
   - Ensure `frontend/.env` contains `VITE_API_URL=/api`
   - Rebuild frontend image: `docker build -t wordsearch-frontend:latest ./frontend`
   - Restart deployment: `kubectl rollout restart deployment/wordsearch-frontend -n wordsearch`

2. **Port Forward Connection Issues**
   ```bash
   # Kill existing port-forwards
   pkill -f "kubectl port-forward"
   # Start new port-forward
   kubectl port-forward -n wordsearch service/wordsearch-frontend-service 8080:80
   ```

3. **Check Pod Status**
   ```bash
   kubectl get pods -n wordsearch
   kubectl logs -l app=wordsearch-frontend -n wordsearch
   kubectl logs -l app=wordsearch-backend -n wordsearch
   ```

## 🎯 How to Play

1. **Enter Words**: Type words separated by commas or new lines
2. **Set Grid Size**: Adjust the puzzle size using the slider (10-20)
3. **Generate Puzzle**: Click "Generate Puzzle" to create your word search
4. **Find Words**: Click and drag across letters to select words
5. **Track Progress**: Watch your progress in the sidebar
6. **Complete**: Find all words to see the celebration!
7. **New Game**: Click "Create New Puzzle" to start over

## 🛠️ API Endpoints

### POST /generate-puzzle
Generate a new word search puzzle.

**Request Body:**
```json
{
  \"words\": [\"REACT\", \"PYTHON\", \"JAVASCRIPT\"],
  \"grid_size\": 15
}
```

**Response:**
```json
{
  \"grid\": [[\"A\", \"B\", \"C\"], ...],
  \"words\": [\"REACT\", \"PYTHON\", \"JAVASCRIPT\"],
  \"word_positions\": [...],
  \"grid_size\": 15
}
```

### POST /validate-word
Validate a selected word.

**Request Body:**
```json
{
  \"word\": \"REACT\",
  \"start_row\": 0,
  \"start_col\": 0,
  \"end_row\": 0,
  \"end_col\": 4,
  \"grid\": [[\"R\", \"E\", \"A\", \"C\", \"T\"], ...]
}
```

### GET /health
Health check endpoint.

## 🧪 Testing

### Backend Tests
```bash
cd backend
python -m pytest tests/
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Integration Tests
```bash
docker-compose -f docker-compose.test.yml up --build
```

## 📁 Project Structure

```
react-word-search-game/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx         # Main application component
│   │   └── main.jsx        # Application entry point
│   ├── server.js           # Express.js proxy server for production
│   ├── Dockerfile          # Production Docker image with Express.js
│   ├── .env                # Environment variables (VITE_API_URL)
│   └── package.json        # Node.js dependencies
├── backend/                 # FastAPI backend application
│   ├── app/
│   │   ├── main.py         # FastAPI application with CORS
│   │   └── __init__.py
│   ├── Dockerfile          # Production Docker image
│   └── requirements.txt    # Python dependencies
├── k8s/                    # Kubernetes manifests
│   ├── namespace.yaml      # wordsearch namespace
│   ├── backend-deployment.yaml
│   ├── frontend-deployment.yaml
│   ├── services.yaml       # LoadBalancer and ClusterIP services
│   └── ingress.yaml        # Path-based routing
├── docs/                   # Comprehensive documentation
│   ├── quick-start.md      # One-command deployment
│   ├── deployment-guide.md # Step-by-step instructions
│   ├── kubernetes-commands.md
│   └── docker-commands.md
├── docker-compose.yml      # Production Docker Compose
└── README.md              # This file
```

## 🔧 Configuration

### Environment Variables

#### Backend
- `ENVIRONMENT`: Application environment (development/production)
- `CORS_ORIGINS`: Allowed CORS origins
- `MAX_WORDS`: Maximum words per puzzle (default: 20)
- `DEFAULT_GRID_SIZE`: Default grid size (default: 15)

#### Frontend
- `VITE_API_URL`: Backend API URL
  - **Local development**: `http://localhost:8000`
  - **Kubernetes deployment**: `/api` (uses Express.js proxy)
- `NODE_ENV`: Node environment

### Configuration Files

- `k8s/configmap.yaml`: Kubernetes configuration
- `nginx.conf`: Nginx configuration for frontend
- `docker-compose.yml`: Docker Compose configuration

## 🚀 Production Considerations

### Security
- CORS properly configured
- Input validation and sanitization
- Rate limiting (recommended)
- HTTPS termination at load balancer

### Performance
- Gzip compression enabled
- Static asset caching
- CDN integration (recommended)
- Database connection pooling (if adding persistence)

### Monitoring
- Health check endpoints implemented
- Kubernetes liveness/readiness probes
- Application logging
- Metrics collection (recommended)

### Scaling
- Horizontal Pod Autoscaler configured
- Stateless application design
- Session-free architecture
- Database scaling considerations (if adding persistence)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎉 Acknowledgments

- React team for the amazing framework
- FastAPI for the modern Python web framework
- Vite for the lightning-fast build tool
- Docker and Kubernetes communities

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Happy word searching! 🔍🎮**
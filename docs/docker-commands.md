# Docker Commands Reference

This document contains all Docker commands used in the Word Search Game project.

## Table of Contents
- [Development Setup](#development-setup)
- [Building Images](#building-images)
- [Running Containers](#running-containers)
- [Docker Compose](#docker-compose)
- [Minikube Docker Environment](#minikube-docker-environment)
- [Image Management](#image-management)
- [Troubleshooting](#troubleshooting)

## Development Setup

### Check Docker Installation
```bash
# Verify Docker is installed and running
docker --version
docker info
```

### Configure Docker for Minikube (ESSENTIAL for K8s deployment)
```bash
# Point Docker to minikube's Docker daemon (MUST do this before building)
eval $(minikube docker-env)

# Verify Docker is using minikube
echo $DOCKER_HOST
docker images

# Build images in minikube context
echo "VITE_API_URL=/api" > frontend/.env
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend

# Verify images are available to Kubernetes
docker images | grep wordsearch
```

## Building Images

### Build Backend Image
```bash
# Build backend image for local development
docker build -t wordsearch-backend:latest ./backend

# Build with specific tag
docker build -t wordsearch-backend:v1.0.0 ./backend

# Build with no cache
docker build --no-cache -t wordsearch-backend:latest ./backend
```

### Build Frontend Image
```bash
# CRITICAL: Set environment variable before building for Kubernetes
echo "VITE_API_URL=/api" > frontend/.env

# Build frontend image for Kubernetes deployment
docker build -t wordsearch-frontend:latest ./frontend

# For local development (direct API calls)
echo "VITE_API_URL=http://localhost:8000" > frontend/.env
docker build -t wordsearch-frontend:dev ./frontend

# Build with specific tag
docker build -t wordsearch-frontend:v1.0.0 ./frontend

# Build with no cache (useful when .env changed)
docker build --no-cache -t wordsearch-frontend:latest ./frontend
```

### Multi-stage Build Analysis
```bash
# Show build history and layers
docker history wordsearch-frontend:latest
docker history wordsearch-backend:latest

# Analyze image size
docker images | grep wordsearch
```

## Running Containers

### Run Backend Container
```bash
# Run backend in development mode
docker run -d \
  --name wordsearch-backend \
  -p 8000:8000 \
  -e ENVIRONMENT=development \
  wordsearch-backend:latest

# Run with volume mount for development
docker run -d \
  --name wordsearch-backend-dev \
  -p 8000:8000 \
  -v $(pwd)/backend/app:/app/app \
  -e ENVIRONMENT=development \
  wordsearch-backend:latest

# Run with custom environment variables
docker run -d \
  --name wordsearch-backend \
  -p 8000:8000 \
  -e ENVIRONMENT=production \
  -e PYTHONPATH=/app \
  wordsearch-backend:latest
```

### Run Frontend Container
```bash
# Run frontend container
docker run -d \
  --name wordsearch-frontend \
  -p 3000:3000 \
  wordsearch-frontend:latest

# Run with nginx (port 8080)
docker run -d \
  --name wordsearch-frontend-nginx \
  -p 8080:8080 \
  wordsearch-frontend:latest
```

### Container Management
```bash
# List running containers
docker ps

# List all containers
docker ps -a

# Stop containers
docker stop wordsearch-backend wordsearch-frontend

# Remove containers
docker rm wordsearch-backend wordsearch-frontend

# View container logs
docker logs wordsearch-backend
docker logs -f wordsearch-frontend  # Follow logs

# Execute commands in running container
docker exec -it wordsearch-backend bash
docker exec -it wordsearch-frontend sh
```

## Docker Compose

### Development Environment
```bash
# Start all services in development mode
docker-compose -f docker-compose.dev.yml up

# Start services in background
docker-compose -f docker-compose.dev.yml up -d

# Stop services
docker-compose -f docker-compose.dev.yml down

# Rebuild and start services
docker-compose -f docker-compose.dev.yml up --build

# View logs
docker-compose -f docker-compose.dev.yml logs -f
docker-compose -f docker-compose.dev.yml logs backend
docker-compose -f docker-compose.dev.yml logs frontend
```

### Production Environment
```bash
# Start all services in production mode
docker-compose up

# Start services in background
docker-compose up -d

# Stop services
docker-compose down

# Rebuild and start services
docker-compose up --build

# Scale services
docker-compose up --scale backend=3 --scale frontend=2

# View service status
docker-compose ps
```

## Minikube Docker Environment

### Setup Minikube Docker Environment
```bash
# Configure shell to use minikube's Docker daemon
eval $(minikube docker-env)

# Build images in minikube environment
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend

# Verify images are available in minikube
docker images | grep wordsearch

# Reset to local Docker daemon
eval $(minikube docker-env -u)
```

### Building for Kubernetes
```bash
# Set minikube docker environment
eval $(minikube docker-env)

# Build backend for Kubernetes
docker build -t wordsearch-backend:latest ./backend

# Build frontend for Kubernetes
docker build -t wordsearch-frontend:latest ./frontend

# Tag images for registry (if using external registry)
docker tag wordsearch-backend:latest your-registry/wordsearch-backend:latest
docker tag wordsearch-frontend:latest your-registry/wordsearch-frontend:latest

# Push to registry (if using external registry)
docker push your-registry/wordsearch-backend:latest
docker push your-registry/wordsearch-frontend:latest
```

## Image Management

### List Images
```bash
# List all images
docker images

# List project-specific images
docker images | grep wordsearch

# Show image details
docker inspect wordsearch-backend:latest
docker inspect wordsearch-frontend:latest
```

### Clean Up Images
```bash
# Remove specific images
docker rmi wordsearch-backend:latest
docker rmi wordsearch-frontend:latest

# Remove dangling images
docker image prune

# Remove all unused images
docker image prune -a

# Remove all project images
docker rmi $(docker images | grep wordsearch | awk '{print $3}')
```

### Image Security Scanning
```bash
# Scan images for vulnerabilities (if Docker scan available)
docker scan wordsearch-backend:latest
docker scan wordsearch-frontend:latest

# Alternative: Use trivy for security scanning
trivy image wordsearch-backend:latest
trivy image wordsearch-frontend:latest
```

## Troubleshooting

### Debug Container Issues
```bash
# Check container health
docker inspect --format='{{.State.Health.Status}}' wordsearch-backend

# View detailed container information
docker inspect wordsearch-backend

# Check container resource usage
docker stats wordsearch-backend wordsearch-frontend

# Debug network issues
docker network ls
docker network inspect bridge
```

### Build Troubleshooting
```bash
# Build with verbose output
docker build --progress=plain -t wordsearch-backend:latest ./backend

# Build without cache to debug layer issues
docker build --no-cache -t wordsearch-backend:latest ./backend

# Show build context size
docker build --dry-run -t wordsearch-backend:latest ./backend
```

### Container Debugging
```bash
# Run container with interactive shell
docker run -it --entrypoint /bin/bash wordsearch-backend:latest

# Run container with specific user
docker run -it --user root wordsearch-backend:latest /bin/bash

# Mount local directory for debugging
docker run -it -v $(pwd):/workspace wordsearch-backend:latest /bin/bash
```

### Log Analysis
```bash
# View container logs with timestamps
docker logs -t wordsearch-backend

# Follow logs with tail
docker logs -f --tail=100 wordsearch-backend

# Export logs to file
docker logs wordsearch-backend > backend-logs.txt 2>&1
```

## Environment-Specific Commands

### Development
```bash
# Quick development setup
eval $(minikube docker-env)
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend
docker-compose -f docker-compose.dev.yml up -d
```

### Production
```bash
# Production build and deploy
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend
docker-compose up -d
```

### Testing
```bash
# Run tests in containers
docker run --rm wordsearch-backend:latest python -m pytest
docker run --rm wordsearch-frontend:latest npm test
```

## Useful Docker Aliases

Add these to your `~/.zshrc` or `~/.bashrc`:

```bash
# Docker aliases
alias dps='docker ps'
alias dpsa='docker ps -a'
alias di='docker images'
alias drm='docker rm'
alias drmi='docker rmi'
alias dlog='docker logs'
alias dexec='docker exec -it'

# Project-specific aliases
alias ws-build='docker build -t wordsearch-backend:latest ./backend && docker build -t wordsearch-frontend:latest ./frontend'
alias ws-up='docker-compose up -d'
alias ws-down='docker-compose down'
alias ws-logs='docker-compose logs -f'
```
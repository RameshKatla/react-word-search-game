# Deployment Guide

This document provides step-by-step instructions for deploying the Word Search Game application using Docker and Kubernetes.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Docker Deployment](#docker-deployment)
- [Kubernetes Deployment](#kubernetes-deployment)
- [Verification](#verification)
- [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Software
- Docker Desktop or Docker Engine
- minikube (for local Kubernetes)
- kubectl (Kubernetes CLI)
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

### Installation Commands
```bash
# Install Docker Desktop (macOS)
brew install --cask docker

# Install minikube
brew install minikube

# Install kubectl
brew install kubectl

# Verify installations
docker --version
minikube version
kubectl version --client
```

## Docker Deployment

### Method 1: Docker Compose (Recommended for Development)

1. **Start the application:**
   ```bash
   # Navigate to project directory
   cd react-word-search-game
   
   # Start all services
   docker-compose up -d
   
   # View logs
   docker-compose logs -f
   ```

2. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

3. **Stop the application:**
   ```bash
   docker-compose down
   ```

### Method 2: Individual Containers

1. **Build images:**
   ```bash
   # Build backend image
   docker build -t wordsearch-backend:latest ./backend
   
   # Build frontend image
   docker build -t wordsearch-frontend:latest ./frontend
   ```

2. **Run containers:**
   ```bash
   # Run backend container
   docker run -d \
     --name wordsearch-backend \
     -p 8000:8000 \
     -e ENVIRONMENT=production \
     wordsearch-backend:latest
   
   # Run frontend container
   docker run -d \
     --name wordsearch-frontend \
     -p 3000:3000 \
     wordsearch-frontend:latest
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:8000

## Kubernetes Deployment

### Step 1: Setup Minikube

1. **Start minikube cluster:**
   ```bash
   minikube start
   ```

2. **Enable required addons:**
   ```bash
   minikube addons enable ingress
   minikube addons enable metrics-server
   ```

3. **Start tunnel for LoadBalancer services:**
   ```bash
   # Run in separate terminal
   minikube tunnel
   ```

### Step 2: Configure Environment and Build Images

1. **Configure frontend environment for Kubernetes:**
   ```bash
   # CRITICAL: Set API URL to use proxy route
   echo "VITE_API_URL=/api" > frontend/.env
   ```

2. **Configure Docker to use minikube:**
   ```bash
   eval $(minikube docker-env)
   ```

3. **Build images in minikube environment:**
   ```bash
   # Build backend image
   docker build -t wordsearch-backend:latest ./backend
   
   # Build frontend image (with correct .env)
   docker build -t wordsearch-frontend:latest ./frontend
   
   # Verify images are built
   docker images | grep wordsearch
   ```

### Step 3: Deploy to Kubernetes

1. **Apply all manifests:**
   ```bash
   # Apply all manifests at once
   kubectl apply -f k8s/
   ```

2. **Wait for deployments to be ready:**
   ```bash
   # Wait for backend deployment
   kubectl rollout status deployment/wordsearch-backend -n wordsearch
   
   # Wait for frontend deployment
   kubectl rollout status deployment/wordsearch-frontend -n wordsearch
   ```

3. **Verify deployment:**
   ```bash
   # Check all resources in namespace
   kubectl get all -n wordsearch
   
   # Check pod logs
   kubectl logs -l app=wordsearch-backend -n wordsearch
   kubectl logs -l app=wordsearch-frontend -n wordsearch
   ```

### Step 4: Access the Application

#### Method 1: Port Forwarding (Recommended)

```bash
# Forward frontend service to local port
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch

# Access application at: http://localhost:8080
```

#### Method 2: Minikube Tunnel (Requires sudo)

```bash
# Start tunnel in separate terminal (requires password)
minikube tunnel

# Get external IP (should show 127.0.0.1)
kubectl get service wordsearch-frontend-service -n wordsearch

# Access application at external IP shown
```

#### Method 3: Direct Pod Access (Development)

```bash
# Get pod name
kubectl get pods -n wordsearch -l app=wordsearch-frontend

# Port forward directly to pod
kubectl port-forward <pod-name> 8080:3000 -n wordsearch
   # http://localhost:3000/
   ```

## Verification

### Check Deployment Status

1. **Check all resources:**
   ```bash
   kubectl get all -n wordsearch
   ```

2. **Check pod health:**
   ```bash
   kubectl get pods -n wordsearch
   kubectl describe pods -n wordsearch
   ```

3. **Check services:**
   ```bash
   kubectl get services -n wordsearch
   kubectl get endpoints -n wordsearch
   ```

### Test Application Functionality

1. **Test frontend access:**
   ```bash
   curl -s http://127.0.0.1/ | head -5
   ```

2. **Test backend API:**
   ```bash
   curl -s http://127.0.0.1/api/health
   ```

3. **Test game functionality:**
   ```bash
   curl -X POST -H "Content-Type: application/json" \
        -d '{"words": ["HELLO", "WORLD"], "size": 10}' \
        http://127.0.0.1/api/generate-puzzle
   ```

### Monitor Logs

1. **View backend logs:**
   ```bash
   kubectl logs -l app=wordsearch-backend -n wordsearch -f
   ```

2. **View frontend logs:**
   ```bash
   kubectl logs -l app=wordsearch-frontend -n wordsearch -f
   ```

## Scaling

### Manual Scaling

1. **Scale backend:**
   ```bash
   kubectl scale deployment wordsearch-backend --replicas=5 -n wordsearch
   ```

2. **Scale frontend:**
   ```bash
   kubectl scale deployment wordsearch-frontend --replicas=3 -n wordsearch
   ```

### Auto Scaling

1. **Apply HPA configuration:**
   ```bash
   kubectl apply -f k8s/hpa-backend.yaml
   ```

2. **Check HPA status:**
   ```bash
   kubectl get hpa -n wordsearch
   ```

## Updates and Rollbacks

### Update Application

1. **Build new images:**
   ```bash
   eval $(minikube docker-env)
   docker build -t wordsearch-backend:latest ./backend
   docker build -t wordsearch-frontend:latest ./frontend
   ```

2. **Restart deployments:**
   ```bash
   kubectl rollout restart deployment/wordsearch-backend -n wordsearch
   kubectl rollout restart deployment/wordsearch-frontend -n wordsearch
   ```

3. **Check rollout status:**
   ```bash
   kubectl rollout status deployment/wordsearch-backend -n wordsearch
   kubectl rollout status deployment/wordsearch-frontend -n wordsearch
   ```

### Rollback if Needed

1. **View rollout history:**
   ```bash
   kubectl rollout history deployment/wordsearch-backend -n wordsearch
   ```

2. **Rollback to previous version:**
   ```bash
   kubectl rollout undo deployment/wordsearch-backend -n wordsearch
   ```

## Cleanup

### Remove Kubernetes Deployment

1. **Delete all resources:**
   ```bash
   kubectl delete -f k8s/
   ```

2. **Or delete namespace:**
   ```bash
   kubectl delete namespace wordsearch
   ```

### Stop Minikube

1. **Stop minikube:**
   ```bash
   minikube stop
   ```

2. **Delete minikube cluster:**
   ```bash
   minikube delete
   ```

### Remove Docker Images

1. **Remove project images:**
   ```bash
   docker rmi wordsearch-backend:latest
   docker rmi wordsearch-frontend:latest
   ```

2. **Clean up unused images:**
   ```bash
   docker image prune -a
   ```

## Troubleshooting

### Most Common Issues and Solutions

#### 1. CORS Errors and API Connection Issues

**Problem**: Frontend shows CORS errors or "ERR_CONNECTION_REFUSED :8000/generate-puzzle"

**Root Cause**: Frontend environment variable pointing directly to backend instead of using proxy

**Solution**:
```bash
# Fix the environment variable
echo "VITE_API_URL=/api" > frontend/.env

# Rebuild frontend image
eval $(minikube docker-env)
docker build -t wordsearch-frontend:latest ./frontend

# Restart frontend deployment
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch

# Wait for rollout to complete
kubectl rollout status deployment/wordsearch-frontend -n wordsearch
```

#### 2. Port Forward Connection Issues

**Problem**: `curl http://localhost:8080` returns "connection refused"

**Solution**:
```bash
# Kill existing port-forwards
pkill -f "kubectl port-forward"

# Start fresh port-forward
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch

# Test connection (wait a moment for connection to establish)
sleep 3
curl -s http://localhost:8080/api/health
```

#### 3. Pods Not Starting

**Problem**: Pods stuck in "ImagePullBackOff" or "Pending" state

**Solution**:
```bash
# Check pod status
kubectl get pods -n wordsearch

# Describe failing pod
kubectl describe pod <pod-name> -n wordsearch

# Verify images exist in minikube Docker
eval $(minikube docker-env)
docker images | grep wordsearch

# Rebuild images if missing
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend
```

#### 4. Minikube Tunnel Issues

**Problem**: LoadBalancer service shows "pending" external IP

**Solution**:
```bash
# Start tunnel (requires sudo password)
minikube tunnel

# Alternative: Use port-forwarding instead
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch
```

### Getting Help

1. **Check logs:**
   ```bash
   kubectl logs -l app=wordsearch-backend -n wordsearch --tail=50
   kubectl logs -l app=wordsearch-frontend -n wordsearch --tail=50
   ```

2. **Debug with shell access:**
   ```bash
   kubectl exec -it <pod-name> -n wordsearch -- /bin/bash
   ```

3. **Monitor resources:**
   ```bash
   kubectl top pods -n wordsearch
   kubectl top nodes
   ```

## Quick Reference

### One-Command Deployment

```bash
# Complete deployment from scratch
minikube start && \
eval $(minikube docker-env) && \
echo "VITE_API_URL=/api" > frontend/.env && \
docker build -t wordsearch-backend:latest ./backend && \
docker build -t wordsearch-frontend:latest ./frontend && \
kubectl apply -f k8s/ && \
kubectl rollout status deployment/wordsearch-backend -n wordsearch && \
kubectl rollout status deployment/wordsearch-frontend -n wordsearch && \
echo "🎉 Deploy complete! Run: kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch"
```

### Access URLs

After running port-forward command:
- **Main Application**: http://localhost:8080
- **API Health Check**: http://localhost:8080/api/health  
- **API Docs**: http://localhost:8080/api/docs
- **Test API**: `curl -X POST -H "Content-Type: application/json" -d '{"words": ["TEST"], "size": 10}' http://localhost:8080/api/generate-puzzle`

### Key Commands

```bash
# Check status
kubectl get all -n wordsearch

# View logs
kubectl logs -l app=wordsearch-backend -n wordsearch -f

# Restart deployment
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch

# Scale application
kubectl scale deployment wordsearch-backend --replicas=3 -n wordsearch

# Clean up
kubectl delete namespace wordsearch
```
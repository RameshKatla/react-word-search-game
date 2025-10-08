# Project Commands Summary

This document provides a quick reference of all essential commands executed in the Word Search Game project.

## Table of Contents
- [Project Setup](#project-setup)
- [Docker Commands](#docker-commands)
- [Kubernetes Commands](#kubernetes-commands)
- [Testing Commands](#testing-commands)
- [Monitoring Commands](#monitoring-commands)
- [Troubleshooting Commands](#troubleshooting-commands)

## Project Setup

### Initial Setup
```bash
# Navigate to project
cd react-word-search-game

# Check project structure
ls -la
tree . -I 'node_modules|.git|__pycache__'
```

### Environment Setup
```bash
# Install dependencies (if needed)
cd frontend && npm install && cd ..
cd backend && pip install -r requirements.txt && cd ..
```

## Docker Commands

### Critical Build Sequence (WORKING DEPLOYMENT)
```bash
# 1. Configure environment for Kubernetes deployment
echo "VITE_API_URL=/api" > frontend/.env

# 2. Set Docker to use minikube
eval $(minikube docker-env)

# 3. Build images in minikube context
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend

# 4. Verify images are available
docker images | grep wordsearch
```

### Local Development Build
```bash
# For local development with direct API calls
echo "VITE_API_URL=http://localhost:8000" > frontend/.env
docker build -t wordsearch-frontend:dev ./frontend
```

### Container Management
```bash
# Using Docker Compose
docker-compose up -d
docker-compose logs -f
docker-compose down

# Individual containers
docker run -d --name wordsearch-backend -p 8000:8000 wordsearch-backend:latest
docker run -d --name wordsearch-frontend -p 3000:3000 wordsearch-frontend:latest
```

### Image Management
```bash
# List images
docker images | grep wordsearch

# Remove images
docker rmi wordsearch-backend:latest wordsearch-frontend:latest

# Clean up
docker image prune -a
```

## Kubernetes Commands

### Cluster Management
```bash
# Start minikube
minikube start

# Enable addons
minikube addons enable ingress
minikube addons enable metrics-server

# Start tunnel
minikube tunnel

# Check cluster
kubectl cluster-info
minikube status
```

### Deployment Commands
```bash
# Apply all manifests
kubectl apply -f k8s/

# Apply specific manifests
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml
kubectl apply -f k8s/ingress.yaml

# Restart deployments (after image updates)
kubectl rollout restart deployment/wordsearch-backend -n wordsearch
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch
```

### Resource Management
```bash
# Get all resources
kubectl get all -n wordsearch

# Check specific resources
kubectl get pods -n wordsearch
kubectl get services -n wordsearch
kubectl get deployments -n wordsearch
kubectl get ingress -n wordsearch

# Describe resources
kubectl describe pod <pod-name> -n wordsearch
kubectl describe service wordsearch-backend-service -n wordsearch
kubectl describe deployment wordsearch-frontend -n wordsearch
```

### Scaling Commands
```bash
# Manual scaling
kubectl scale deployment wordsearch-backend --replicas=3 -n wordsearch
kubectl scale deployment wordsearch-frontend --replicas=2 -n wordsearch

# Auto scaling
kubectl apply -f k8s/hpa-backend.yaml
kubectl get hpa -n wordsearch
```

### Access Commands (WORKING METHODS)
```bash
# Method 1: Port Forwarding (RECOMMENDED)
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch &

# Method 2: Minikube Tunnel (requires sudo)
minikube tunnel &
kubectl get service wordsearch-frontend-service -n wordsearch

# Kill port-forwards when needed
pkill -f "kubectl port-forward"
```

## Testing Commands

### Working API Tests (After port-forward on 8080)
```bash
# Health check
curl -s http://localhost:8080/api/health

# Frontend accessibility  
curl -s http://localhost:8080/ | head -5

# Game functionality
curl -X POST -H "Content-Type: application/json" \
     -d '{"words": ["TEST", "GAME"], "size": 10}' \
     http://localhost:8080/api/generate-puzzle | head -3
```

### Health Checks
# Test backend health (via LoadBalancer)
curl -s http://127.0.0.1/api/health

# Test frontend access
curl -s http://127.0.0.1/ | head -5

# Test via port forwarding
kubectl port-forward service/wordsearch-backend-service 8000:8000 -n wordsearch &
curl http://localhost:8000/health

kubectl port-forward service/wordsearch-frontend-service 3000:80 -n wordsearch &
curl http://localhost:3000/
```

### API Testing
```bash
# Test puzzle generation
curl -X POST -H "Content-Type: application/json" \
     -d '{"words": ["HELLO", "WORLD", "GAME"], "size": 10}' \
     http://127.0.0.1/api/generate-puzzle

# Test word validation
curl -X POST -H "Content-Type: application/json" \
     -d '{"word": "HELLO", "positions": [[0,0], [0,1], [0,2], [0,3], [0,4]]}' \
     http://127.0.0.1/api/validate-word
```

### Ingress Testing
```bash
# Add to /etc/hosts
echo "$(minikube ip) wordsearch.local" | sudo tee -a /etc/hosts

# Test ingress
curl -H "Host: wordsearch.local" http://$(minikube ip)/
curl -H "Host: wordsearch.local" http://$(minikube ip)/api/health
```

## Monitoring Commands

### Pod Monitoring
```bash
# Watch pods
kubectl get pods -n wordsearch -w

# Check pod logs
kubectl logs -l app=wordsearch-backend -n wordsearch -f
kubectl logs -l app=wordsearch-frontend -n wordsearch -f
kubectl logs <pod-name> -n wordsearch --tail=50

# Resource usage
kubectl top pods -n wordsearch
kubectl top nodes
```

### Service Monitoring
```bash
# Check services
kubectl get services -n wordsearch
kubectl get endpoints -n wordsearch

# Check ingress
kubectl get ingress -n wordsearch
kubectl describe ingress wordsearch-ingress -n wordsearch
```

### Events Monitoring
```bash
# Get events
kubectl get events -n wordsearch
kubectl get events -n wordsearch --sort-by='.metadata.creationTimestamp'

# Watch events
kubectl get events -n wordsearch -w
```

## Troubleshooting Commands

### Pod Troubleshooting
```bash
# Check pod status
kubectl get pods -n wordsearch
kubectl describe pod <failing-pod> -n wordsearch

# Check logs for errors
kubectl logs <pod-name> -n wordsearch
kubectl logs <pod-name> -n wordsearch --previous

# Execute shell in pod
kubectl exec -it <pod-name> -n wordsearch -- /bin/bash
kubectl exec -it <pod-name> -n wordsearch -- /bin/sh
```

### Network Troubleshooting
```bash
# Test service connectivity
kubectl run test-pod --rm -i --tty --image=busybox -n wordsearch -- /bin/sh
# Inside pod: wget -qO- wordsearch-backend-service:8000/health

# Check DNS resolution
kubectl exec -it <pod-name> -n wordsearch -- nslookup wordsearch-backend-service

# Check service endpoints
kubectl get endpoints -n wordsearch
```

### Image Troubleshooting
```bash
# Check if images exist in minikube
eval $(minikube docker-env)
docker images | grep wordsearch

# Rebuild images if needed
docker build --no-cache -t wordsearch-backend:latest ./backend
docker build --no-cache -t wordsearch-frontend:latest ./frontend
```

### Cleanup Commands
```bash
# Delete specific pods
kubectl delete pod <pod-name> -n wordsearch

# Delete problematic pods by label
kubectl delete pods -l app=wordsearch-frontend -n wordsearch

# Clean up failed pods
kubectl delete pods --field-selector status.phase=Failed -n wordsearch

# Delete all resources in namespace
kubectl delete all --all -n wordsearch

# Delete namespace
kubectl delete namespace wordsearch

# Stop and clean up minikube
minikube stop
minikube delete
```

## Complete Deployment Workflow

### From Scratch Deployment
```bash
# 1. Start minikube and enable addons
minikube start
minikube addons enable ingress
minikube addons enable metrics-server

# 2. Start tunnel in background
minikube tunnel &

# 3. Build images in minikube environment
eval $(minikube docker-env)
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend

# 4. Deploy to Kubernetes
kubectl apply -f k8s/

# 5. Wait for deployments
kubectl rollout status deployment/wordsearch-backend -n wordsearch
kubectl rollout status deployment/wordsearch-frontend -n wordsearch

# 6. Verify deployment
kubectl get all -n wordsearch

# 7. Test application
curl -s http://127.0.0.1/api/health
curl -s http://127.0.0.1/ | head -5
```

### Update Deployment
```bash
# 1. Make code changes
# 2. Rebuild images
eval $(minikube docker-env)
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend

# 3. Restart deployments
kubectl rollout restart deployment/wordsearch-backend -n wordsearch
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch

# 4. Verify update
kubectl rollout status deployment/wordsearch-backend -n wordsearch
kubectl rollout status deployment/wordsearch-frontend -n wordsearch
```

### Monitoring Workflow
```bash
# 1. Check overall status
kubectl get all -n wordsearch

# 2. Monitor pods
kubectl get pods -n wordsearch -w

# 3. Check logs
kubectl logs -l app=wordsearch-backend -n wordsearch -f

# 4. Monitor resources
kubectl top pods -n wordsearch
kubectl top nodes

# 5. Check events for issues
kubectl get events -n wordsearch --sort-by='.metadata.creationTimestamp'
```

## Access Methods Summary

| Method | URL | Use Case |
|--------|-----|----------|
| LoadBalancer | http://127.0.0.1/ | Production access with minikube tunnel |
| Ingress | http://wordsearch.local/ | Production access with custom domain |
| Port Forward | http://localhost:3000/ | Development and debugging |
| Direct Backend | http://localhost:8000/ | Backend API testing |

## Critical Troubleshooting Commands (From Real Deployment)

### Fix CORS/API Issues (Most Common)
```bash
# 1. Fix environment variable
echo "VITE_API_URL=/api" > frontend/.env

# 2. Rebuild frontend with fix
eval $(minikube docker-env)
docker build -t wordsearch-frontend:latest ./frontend

# 3. Restart frontend deployment  
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch

# 4. Verify fix worked
kubectl rollout status deployment/wordsearch-frontend -n wordsearch
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch &
curl -s http://localhost:8080/api/health
```

### Fix Port Forward Issues
```bash
# 1. Kill existing port-forwards
pkill -f "kubectl port-forward"

# 2. Start fresh port-forward
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch &

# 3. Test connection
sleep 3
curl -s http://localhost:8080/api/health
```

### One-Command Deployment (Complete Working Solution)
```bash
minikube start && \
eval $(minikube docker-env) && \
echo "VITE_API_URL=/api" > frontend/.env && \
docker build -t wordsearch-backend:latest ./backend && \
docker build -t wordsearch-frontend:latest ./frontend && \
kubectl apply -f k8s/ && \
kubectl rollout status deployment/wordsearch-backend -n wordsearch && \
kubectl rollout status deployment/wordsearch-frontend -n wordsearch && \
echo "🎉 Access: kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch"
```

## Common Command Combinations

### Quick Status Check
```bash
kubectl get pods,svc -n wordsearch && \
ps aux | grep "kubectl port-forward" | grep -v grep
```

### Quick Test (After Port Forward)
```bash
curl -s http://localhost:8080/api/health && echo "✅ API OK" || echo "❌ API Failed"
curl -s http://localhost:8080/ | head -3 | grep -q "html" && echo "✅ Frontend OK" || echo "❌ Frontend Failed"
```

This comprehensive command reference should help you manage and troubleshoot the Word Search Game deployment effectively.
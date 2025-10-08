# Quick Start Guide

Get the Word Search Game running in minutes with these streamlined commands.

## 🚀 One-Command Deploy (Kubernetes)

```bash
# Complete deployment from scratch
minikube start && \
eval $(minikube docker-env) && \
echo "VITE_API_URL=/api" > frontend/.env && \
docker build -t wordsearch-backend:latest ./backend && \
docker build -t wordsearch-frontend:latest ./frontend && \
kubectl apply -f k8s/ && \
echo "Waiting for deployment..." && \
kubectl rollout status deployment/wordsearch-backend -n wordsearch && \
kubectl rollout status deployment/wordsearch-frontend -n wordsearch && \
echo "🎉 Application deployed! Use: kubectl port-forward -n wordsearch service/wordsearch-frontend-service 8080:80"
```

## 🎯 Quick Access

After deployment, run this command to access the application:
```bash
kubectl port-forward -n wordsearch service/wordsearch-frontend-service 8080:80 &
echo "🎮 Game available at: http://localhost:8080"
```

## 🐳 Docker Compose (Alternative)

```bash
# Simple Docker deployment
docker-compose up -d
echo "🎉 Application running! Frontend: http://localhost:3000, Backend: http://localhost:8000"
```

## ✅ Verify Deployment

```bash
# Check Kubernetes deployment
kubectl get all -n wordsearch

# Start port forwarding (if not already running)
kubectl port-forward -n wordsearch service/wordsearch-frontend-service 8080:80 &

# Test application (wait a moment for port-forward to establish)
sleep 3
curl -s http://localhost:8080/api/health
curl -s http://localhost:8080/ | head -5

# Test game functionality
curl -X POST -H "Content-Type: application/json" \
     -d '{"words": ["HELLO", "WORLD"], "size": 10}' \
     http://localhost:8080/api/generate-puzzle | head -3
```

## 🔧 Common Operations

### Update Application
```bash
# Rebuild and redeploy (ensure .env is configured)
echo "VITE_API_URL=/api" > frontend/.env && \
eval $(minikube docker-env) && \
docker build -t wordsearch-backend:latest ./backend && \
docker build -t wordsearch-frontend:latest ./frontend && \
kubectl rollout restart deployment/wordsearch-backend deployment/wordsearch-frontend -n wordsearch
```

### Check Status
```bash
kubectl get pods,svc -n wordsearch
```

### View Logs
```bash
kubectl logs -l app=wordsearch-backend -n wordsearch -f
```

### Scale Application
```bash
kubectl scale deployment wordsearch-backend --replicas=3 -n wordsearch
```

## 🧹 Cleanup

### Stop Application
```bash
# Kubernetes
kubectl delete namespace wordsearch
minikube stop

# Docker Compose
docker-compose down
```

### Complete Cleanup
```bash
kubectl delete namespace wordsearch
minikube delete
docker image prune -a
```

## 📋 Access URLs

After running port-forward command:
- **Main Application**: http://localhost:8080
- **API Documentation**: http://localhost:8080/api/docs
- **Health Check**: http://localhost:8080/api/health

## 🆘 Troubleshooting

### Port Forward Issues
```bash
# Kill existing port-forwards and restart
pkill -f "kubectl port-forward"
kubectl port-forward -n wordsearch service/wordsearch-frontend-service 8080:80

# Check if pods are running
kubectl get pods -n wordsearch
```

### CORS/API Issues
```bash
# Ensure frontend .env is correct
echo "VITE_API_URL=/api" > frontend/.env

# Rebuild frontend image
eval $(minikube docker-env)
docker build -t wordsearch-frontend:latest ./frontend

# Restart frontend deployment
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch
```

### Connection Refused Errors
```bash
# Check if port-forward is running
ps aux | grep "kubectl port-forward" | grep -v grep

# Start port-forward (use consistent port 8080)
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch

# Test connection
curl -s http://localhost:8080/api/health

# Check pod logs if still issues
kubectl logs -l app=wordsearch-frontend -n wordsearch
kubectl logs -l app=wordsearch-backend -n wordsearch

# Method 2: Fix LoadBalancer tunnel
sudo pkill -f "minikube tunnel"
sudo minikube tunnel
# Then visit: http://127.0.0.1

# Method 3: Use the access script
./access-app.sh
```

### Check Pod Status
```bash
kubectl get pods -n wordsearch
kubectl describe pod <pod-name> -n wordsearch
```

### View Events
```bash
kubectl get events -n wordsearch --sort-by='.metadata.creationTimestamp'
```

### Restart Problematic Pods
```bash
kubectl delete pod <pod-name> -n wordsearch
```

## 🎯 Success Indicators

✅ **Backend**: 3 pods running  
✅ **Frontend**: 1+ pods running  
✅ **Services**: LoadBalancer has external IP (127.0.0.1)  
✅ **Health**: `curl http://127.0.0.1/api/health` returns `{"status":"healthy"}`  
✅ **Game**: Puzzle generation API works  

**You're ready to play!** 🎮
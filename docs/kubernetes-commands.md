# Kubernetes Commands Reference

This document contains all Kubernetes commands used in the Word Search Game project.

## Table of Contents
- [Cluster Management](#cluster-management)
- [Namespace Operations](#namespace-operations)
- [Deployment Management](#deployment-management)
- [Service Management](#service-management)
- [Pod Management](#pod-management)
- [Ingress Configuration](#ingress-configuration)
- [Monitoring and Debugging](#monitoring-and-debugging)
- [Scaling Operations](#scaling-operations)
- [Troubleshooting](#troubleshooting)

## Cluster Management

### Minikube Setup
```bash
# Start minikube cluster
minikube start

# Check minikube status
minikube status

# Configure Docker to use minikube's Docker daemon (ESSENTIAL)
eval $(minikube docker-env)

# Verify Docker environment
docker images | grep wordsearch

# Get minikube IP
minikube ip

# Enable ingress addon (optional)
minikube addons enable ingress

# Start minikube tunnel for LoadBalancer (requires sudo)
minikube tunnel

# Stop minikube
minikube stop

# Delete minikube cluster
minikube delete
```

### Cluster Information
```bash
# Check cluster info
kubectl cluster-info

# Get cluster nodes
kubectl get nodes

# Get cluster version
kubectl version --client

# Check cluster health
kubectl get componentstatuses

# View cluster configuration
kubectl config view

# Get current context
kubectl config current-context
```

## Namespace Operations

### Create and Manage Namespaces
```bash
# Create namespace
kubectl create namespace wordsearch

# Apply namespace from file
kubectl apply -f k8s/namespace.yaml

# Get all namespaces
kubectl get namespaces

# Describe namespace
kubectl describe namespace wordsearch

# Delete namespace
kubectl delete namespace wordsearch

# Set default namespace context
kubectl config set-context --current --namespace=wordsearch
```

### Namespace Resource Management
```bash
# Get all resources in namespace
kubectl get all -n wordsearch

# Get specific resource types in namespace
kubectl get pods,services,deployments -n wordsearch

# Watch resources in real-time
kubectl get pods -n wordsearch -w

# Get resources with wide output
kubectl get pods -n wordsearch -o wide

# Delete all resources in namespace
kubectl delete all --all -n wordsearch
```

## Deployment Management

### Apply Deployments
```bash
# Apply single deployment
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml

# Apply all manifests in directory
kubectl apply -f k8s/

# Apply with namespace
kubectl apply -f k8s/backend-deployment.yaml -n wordsearch

# Dry run to validate manifests
kubectl apply -f k8s/ --dry-run=client
```

### Manage Deployments
```bash
# Get deployments
kubectl get deployments -n wordsearch

# Describe deployment
kubectl describe deployment wordsearch-backend -n wordsearch
kubectl describe deployment wordsearch-frontend -n wordsearch

# Get deployment details with wide output
kubectl get deployment wordsearch-backend -n wordsearch -o wide

# Edit deployment
kubectl edit deployment wordsearch-backend -n wordsearch

# Delete deployment
kubectl delete deployment wordsearch-backend -n wordsearch
```

### Deployment Updates
```bash
# Update image in deployment
kubectl set image deployment/wordsearch-backend backend=wordsearch-backend:v2.0.0 -n wordsearch
kubectl set image deployment/wordsearch-frontend frontend=wordsearch-frontend:v2.0.0 -n wordsearch

# Rollout restart (useful after building new images)
kubectl rollout restart deployment/wordsearch-backend -n wordsearch
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch

# Check rollout status
kubectl rollout status deployment/wordsearch-backend -n wordsearch
kubectl rollout status deployment/wordsearch-frontend -n wordsearch

# View rollout history
kubectl rollout history deployment/wordsearch-backend -n wordsearch

# Rollback to previous version
kubectl rollout undo deployment/wordsearch-backend -n wordsearch

# Rollback to specific revision
kubectl rollout undo deployment/wordsearch-backend --to-revision=2 -n wordsearch
```

## Service Management

### Apply Services
```bash
# Apply services
kubectl apply -f k8s/backend-service.yaml
kubectl apply -f k8s/frontend-service.yaml

# Get services
kubectl get services -n wordsearch
kubectl get svc -n wordsearch

# Describe services
kubectl describe service wordsearch-backend-service -n wordsearch
kubectl describe service wordsearch-frontend-service -n wordsearch

# Get service endpoints
kubectl get endpoints -n wordsearch
```

### Service Access

#### Port Forwarding (Recommended for Local Access)
```bash
# Forward frontend service to local port 8080 (MAIN ACCESS METHOD)
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch

# Forward backend service for direct API access
kubectl port-forward service/wordsearch-backend-service 8000:8000 -n wordsearch

# Forward to pod directly (alternative)
kubectl port-forward <pod-name> 8080:3000 -n wordsearch

# Run port-forward in background
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch &

# Kill all port-forward processes
pkill -f "kubectl port-forward"

# Check running port-forwards
ps aux | grep "kubectl port-forward" | grep -v grep
```

#### Service Testing
```bash
# Test frontend service (after port-forward)
curl -s http://localhost:8080/api/health

# Test backend service directly
curl -s http://localhost:8000/health

# Test API functionality
curl -X POST -H "Content-Type: application/json" \
     -d '{"words": ["TEST", "GAME"], "size": 10}' \
     http://localhost:8080/api/generate-puzzle

# Get service URL (minikube)
minikube service wordsearch-frontend-service -n wordsearch --url
```

## Pod Management

### View Pods
```bash
# Get pods in namespace
kubectl get pods -n wordsearch

# Get pods with wide output (shows node, IP, etc.)
kubectl get pods -n wordsearch -o wide

# Get pods with labels
kubectl get pods -n wordsearch --show-labels

# Get pods by label selector
kubectl get pods -l app=wordsearch-backend -n wordsearch
kubectl get pods -l app=wordsearch-frontend -n wordsearch

# Watch pods in real-time
kubectl get pods -n wordsearch -w
```

### Pod Details and Debugging
```bash
# Describe pod
kubectl describe pod <pod-name> -n wordsearch

# Get pod logs
kubectl logs <pod-name> -n wordsearch

# Follow pod logs
kubectl logs -f <pod-name> -n wordsearch

# Get logs from all pods with label
kubectl logs -l app=wordsearch-backend -n wordsearch
kubectl logs -l app=wordsearch-frontend -n wordsearch

# Get previous container logs (if pod restarted)
kubectl logs <pod-name> -n wordsearch --previous

# Execute commands in pod
kubectl exec -it <pod-name> -n wordsearch -- /bin/bash
kubectl exec -it <pod-name> -n wordsearch -- /bin/sh

# Copy files to/from pod
kubectl cp <local-file> <pod-name>:<remote-path> -n wordsearch
kubectl cp <pod-name>:<remote-path> <local-file> -n wordsearch
```

### Pod Management
```bash
# Delete specific pod
kubectl delete pod <pod-name> -n wordsearch

# Delete pods by label
kubectl delete pods -l app=wordsearch-frontend -n wordsearch

# Force delete pod
kubectl delete pod <pod-name> -n wordsearch --force --grace-period=0

# Delete all pods in namespace
kubectl delete pods --all -n wordsearch
```

## Ingress Configuration

### Apply Ingress
```bash
# Apply ingress configuration
kubectl apply -f k8s/ingress.yaml

# Get ingress
kubectl get ingress -n wordsearch

# Describe ingress
kubectl describe ingress wordsearch-ingress -n wordsearch

# Get ingress with wide output
kubectl get ingress -n wordsearch -o wide

# Edit ingress
kubectl edit ingress wordsearch-ingress -n wordsearch
```

### Ingress Troubleshooting
```bash
# Check ingress controller pods
kubectl get pods -n ingress-nginx

# Check ingress controller logs
kubectl logs deployment/ingress-nginx-controller -n ingress-nginx

# Test ingress with curl
curl -H "Host: wordsearch.local" http://$(minikube ip)/

# Add ingress host to /etc/hosts
echo "$(minikube ip) wordsearch.local" | sudo tee -a /etc/hosts
```

## Monitoring and Debugging

### Resource Monitoring
```bash
# Get resource usage (requires metrics-server)
kubectl top nodes
kubectl top pods -n wordsearch

# Get events
kubectl get events -n wordsearch
kubectl get events -n wordsearch --sort-by='.metadata.creationTimestamp'

# Watch events in real-time
kubectl get events -n wordsearch -w
```

### Debugging Commands
```bash
# Check pod readiness and liveness probes
kubectl describe pod <pod-name> -n wordsearch | grep -A 5 "Liveness\|Readiness"

# Check resource quotas
kubectl get resourcequota -n wordsearch

# Check persistent volumes and claims
kubectl get pv
kubectl get pvc -n wordsearch

# Check secrets and configmaps
kubectl get secrets -n wordsearch
kubectl get configmaps -n wordsearch
```

### Health Checks
```bash
# Test backend health
kubectl port-forward service/wordsearch-backend-service 8000:8000 -n wordsearch &
curl http://localhost:8000/health

# Test frontend accessibility
kubectl port-forward service/wordsearch-frontend-service 3000:80 -n wordsearch &
curl http://localhost:3000/

# Test API through frontend proxy
curl http://localhost:3000/api/health
```

## Scaling Operations

### Manual Scaling
```bash
# Scale deployment replicas
kubectl scale deployment wordsearch-backend --replicas=5 -n wordsearch
kubectl scale deployment wordsearch-frontend --replicas=3 -n wordsearch

# Get current replica count
kubectl get deployment wordsearch-backend -n wordsearch

# Check scaling status
kubectl get pods -l app=wordsearch-backend -n wordsearch
```

### Horizontal Pod Autoscaler (HPA)
```bash
# Apply HPA configuration
kubectl apply -f k8s/hpa-backend.yaml

# Get HPA status
kubectl get hpa -n wordsearch

# Describe HPA
kubectl describe hpa wordsearch-backend-hpa -n wordsearch

# Delete HPA
kubectl delete hpa wordsearch-backend-hpa -n wordsearch

# Create HPA via command line
kubectl autoscale deployment wordsearch-backend --cpu-percent=50 --min=3 --max=10 -n wordsearch
```

## Configuration Management

### ConfigMaps
```bash
# Apply configmap
kubectl apply -f k8s/configmap.yaml

# Get configmaps
kubectl get configmaps -n wordsearch

# Describe configmap
kubectl describe configmap wordsearch-config -n wordsearch

# Create configmap from literal values
kubectl create configmap app-config --from-literal=ENV=production -n wordsearch

# Create configmap from file
kubectl create configmap app-config --from-file=config.properties -n wordsearch
```

### Secrets
```bash
# Create secret from literal
kubectl create secret generic app-secret --from-literal=password=secret123 -n wordsearch

# Create secret from file
kubectl create secret generic app-secret --from-file=credentials.json -n wordsearch

# Get secrets
kubectl get secrets -n wordsearch

# Describe secret (values are hidden)
kubectl describe secret app-secret -n wordsearch

# View secret values (base64 encoded)
kubectl get secret app-secret -n wordsearch -o yaml
```

## Troubleshooting

### Critical Issues and Working Solutions

#### 1. CORS/API Connection Errors (Most Common)
```bash
# Problem: Frontend gets CORS errors or connection refused to :8000
# Root Cause: Frontend .env pointing to direct backend instead of proxy

# SOLUTION: Fix environment variable and rebuild
echo "VITE_API_URL=/api" > frontend/.env
eval $(minikube docker-env)
docker build -t wordsearch-frontend:latest ./frontend
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch

# Verify fix
kubectl rollout status deployment/wordsearch-frontend -n wordsearch
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch &
curl -s http://localhost:8080/api/health
```

#### 2. Port Forward Connection Issues
```bash
# Problem: curl localhost:8080 returns connection refused

# Check existing port-forwards
ps aux | grep "kubectl port-forward" | grep -v grep

# Kill all port-forwards and restart
pkill -f "kubectl port-forward"
kubectl port-forward service/wordsearch-frontend-service 8080:80 -n wordsearch &

# Test after waiting for connection
sleep 3
curl -s http://localhost:8080/api/health
```

#### 3. Image Pull/Build Issues
```bash
# Verify minikube Docker environment
eval $(minikube docker-env)
echo $DOCKER_HOST

# Check images exist
docker images | grep wordsearch

# Rebuild if missing
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend

# Restart deployments
kubectl rollout restart deployment/wordsearch-backend -n wordsearch
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch
```

### General Debugging Commands

#### Pod Diagnostics
```bash
# Check pod status
kubectl get pods -n wordsearch -o wide

# Get recent events
kubectl get events -n wordsearch --sort-by='.metadata.creationTimestamp' | tail -10

# Describe failing pod
kubectl describe pod <pod-name> -n wordsearch

# Check pod logs
kubectl logs -l app=wordsearch-frontend -n wordsearch --tail=20
kubectl logs -l app=wordsearch-backend -n wordsearch --tail=20
```

#### Service Diagnostics
kubectl get endpoints wordsearch-backend-service -n wordsearch

# Test service connectivity from within cluster
kubectl run test-pod --image=busybox -n wordsearch -- sleep 3600
kubectl exec -it test-pod -n wordsearch -- wget -qO- wordsearch-backend-service:8000/health
```

#### Ingress Not Working
```bash
# Check ingress controller
kubectl get pods -n ingress-nginx

# Verify ingress rules
kubectl get ingress -n wordsearch -o yaml

# Test ingress connectivity
curl -v -H "Host: wordsearch.local" http://$(minikube ip)/
```

#### Resource Issues
```bash
# Check resource constraints
kubectl describe nodes
kubectl top nodes
kubectl top pods -n wordsearch

# Check for resource quotas
kubectl get resourcequota -n wordsearch
kubectl describe resourcequota -n wordsearch
```

### Cleanup Commands
```bash
# Delete all resources in namespace
kubectl delete all --all -n wordsearch

# Delete namespace (removes all resources)
kubectl delete namespace wordsearch

# Clean up completed jobs
kubectl delete jobs --field-selector status.successful=1 -n wordsearch

# Remove failed pods
kubectl delete pods --field-selector status.phase=Failed -n wordsearch
```

## Useful Kubernetes Aliases

Add these to your `~/.zshrc` or `~/.bashrc`:

```bash
# Kubernetes aliases
alias k='kubectl'
alias kgp='kubectl get pods'
alias kgs='kubectl get services'
alias kgd='kubectl get deployments'
alias kgi='kubectl get ingress'
alias kdp='kubectl describe pod'
alias kds='kubectl describe service'
alias kdd='kubectl describe deployment'
alias kl='kubectl logs'
alias kex='kubectl exec -it'
alias kpf='kubectl port-forward'

# Project-specific aliases
alias ws-pods='kubectl get pods -n wordsearch'
alias ws-svc='kubectl get services -n wordsearch'
alias ws-deploy='kubectl get deployments -n wordsearch'
alias ws-logs-be='kubectl logs -l app=wordsearch-backend -n wordsearch'
alias ws-logs-fe='kubectl logs -l app=wordsearch-frontend -n wordsearch'
alias ws-restart-be='kubectl rollout restart deployment/wordsearch-backend -n wordsearch'
alias ws-restart-fe='kubectl rollout restart deployment/wordsearch-frontend -n wordsearch'
```

## Environment-Specific Commands

### Development
```bash
# Quick development deployment
eval $(minikube docker-env)
docker build -t wordsearch-backend:latest ./backend
docker build -t wordsearch-frontend:latest ./frontend
kubectl apply -f k8s/
kubectl rollout restart deployment/wordsearch-backend -n wordsearch
kubectl rollout restart deployment/wordsearch-frontend -n wordsearch
```

### Production
```bash
# Production deployment with image updates
kubectl set image deployment/wordsearch-backend backend=wordsearch-backend:v1.0.0 -n wordsearch
kubectl set image deployment/wordsearch-frontend frontend=wordsearch-frontend:v1.0.0 -n wordsearch
kubectl rollout status deployment/wordsearch-backend -n wordsearch
kubectl rollout status deployment/wordsearch-frontend -n wordsearch
```

### Testing
```bash
# Run one-time test pod
kubectl run test-pod --rm -i --tty --image=busybox -n wordsearch -- /bin/sh

# Test API endpoints
kubectl port-forward service/wordsearch-backend-service 8000:8000 -n wordsearch &
curl -X POST -H "Content-Type: application/json" -d '{"words": ["TEST"], "size": 10}' http://localhost:8000/generate-puzzle
```
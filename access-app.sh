#!/bin/bash

# Word Search Game - Quick Access Script
# This script provides quick access to both local development and Kubernetes deployment

echo "🎮 Word Search Game - Quick Access"
echo "================================="

# Function to start local development
start_local() {
    echo "🚀 Starting local development server with Tailwind CSS..."
    cd frontend
    if [ ! -d "node_modules" ]; then
        echo "📦 Installing dependencies..."
        npm install
    fi
    
    echo "🌟 Development server will be available at: http://localhost:5173"
    echo "✨ With hot reload and Tailwind CSS enabled!"
    echo ""
    npm run dev
}

# Function to access Kubernetes deployment
access_k8s() {
    # Check if kubectl is available
    if ! command -v kubectl &> /dev/null; then
        echo "❌ kubectl is not installed or not in PATH"
        exit 1
    fi

    # Check if minikube is running
    if ! minikube status | grep -q "Running"; then
        echo "❌ Minikube is not running. Starting minikube..."
        minikube start
    fi

    # Check if the application is deployed
    if ! kubectl get namespace wordsearch &> /dev/null; then
        echo "❌ Application is not deployed. Please deploy first:"
        echo "   kubectl apply -f k8s/"
        exit 1
    fi

    echo "✅ Minikube is running"
    echo "✅ Application is deployed"

    # Check deployment status
    echo "📋 Checking deployment status..."
    kubectl get pods -n wordsearch

    # Start port forwarding
    echo ""
    echo "🚀 Starting port-forward on localhost:3000..."
    kubectl port-forward service/wordsearch-frontend-service 3000:80 -n wordsearch &
    PORT_FORWARD_PID=$!

    sleep 3

    # Test the connection
    if curl -s http://localhost:3000/api/health > /dev/null; then
        echo "✅ Application is running at: http://localhost:3000"
        echo "✅ API Health Check: http://localhost:3000/api/health"
        echo ""
        echo "🎯 Open your browser and visit: http://localhost:3000"
        echo ""
        echo "To stop the port-forward, run: kill $PORT_FORWARD_PID"
    else
        echo "❌ Port-forward failed to start properly"
        echo "Alternative access methods:"
        echo ""
        echo "🌐 LoadBalancer with Tunnel:"
        echo "  sudo minikube tunnel"
        echo "  Then visit: http://127.0.0.1"
        echo ""
        echo "🔗 NodePort (Direct):"
        MINIKUBE_IP=$(minikube ip)
        NODEPORT=$(kubectl get svc wordsearch-frontend-service -n wordsearch -o jsonpath='{.spec.ports[0].nodePort}' 2>/dev/null)
        if [ -n "$NODEPORT" ]; then
            echo "  http://$MINIKUBE_IP:$NODEPORT"
        else
            echo "  Unable to get NodePort"
        fi
    fi
}

# Parse command line arguments
case "${1:-local}" in
    "local"|"dev"|"development")
        start_local
        ;;
    "k8s"|"kubernetes"|"kube")
        access_k8s
        ;;
    "help"|"-h"|"--help")
        echo "Usage: $0 [local|k8s|help]"
        echo ""
        echo "Options:"
        echo "  local, dev       Start local development server with Tailwind CSS (default)"
        echo "  k8s, kubernetes  Access Kubernetes deployment"
        echo "  help             Show this help message"
        echo ""
        echo "Examples:"
        echo "  $0                # Start local development"
        echo "  $0 local          # Start local development"
        echo "  $0 k8s            # Access Kubernetes deployment"
        echo ""
        echo "📖 For more help, check: docs/quick-start.md"
        ;;
    *)
        echo "❌ Unknown option: $1"
        echo "Use '$0 help' for usage information"
        exit 1
        ;;
esac
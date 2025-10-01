#!/bin/bash

# Best Burger Teramat Viral - Frontend Startup Script
# This script helps you start the frontend development server

echo "🍔 Best Burger Teramat Viral - Frontend Startup"
echo "================================================"
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "   Please install Node.js v18 or higher from https://nodejs.org"
    exit 1
fi

# Check node version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "⚠️  Node.js version is too old (v$NODE_VERSION)"
    echo "   Please upgrade to Node.js v18 or higher"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    echo "   npm should come with Node.js installation"
    exit 1
fi

echo "✅ npm $(npm --version) detected"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    echo "✅ Dependencies installed successfully"
    echo ""
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found, creating from .env.example..."
    cp .env.example .env
    echo "✅ .env file created"
    echo ""
fi

# Check backend connectivity
echo "🔍 Checking backend API connectivity..."
BACKEND_URL=$(grep VITE_API_BASE_URL .env | cut -d '=' -f2)
if [ -z "$BACKEND_URL" ]; then
    BACKEND_URL="http://localhost:5000"
fi

if command -v curl &> /dev/null; then
    HEALTH_CHECK=$(curl -s -o /dev/null -w "%{http_code}" "${BACKEND_URL}/api/health" 2>/dev/null)
    if [ "$HEALTH_CHECK" = "200" ]; then
        echo "✅ Backend API is running at ${BACKEND_URL}"
    else
        echo "⚠️  Backend API is not responding at ${BACKEND_URL}"
        echo "   Make sure your backend is running!"
        echo "   You can still start the frontend, but it won't work without the backend."
        echo ""
        read -p "   Continue anyway? (y/n) " -n 1 -r
        echo ""
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
else
    echo "⚠️  curl not found, skipping backend health check"
    echo "   Make sure your backend is running at ${BACKEND_URL}"
fi

echo ""
echo "🚀 Starting development server..."
echo "================================================"
echo ""
echo "📍 Frontend will be available at: http://localhost:3000"
echo "📍 Backend should be available at: ${BACKEND_URL}"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the development server
npm run dev

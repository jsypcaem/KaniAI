#!/bin/bash

# KaniAI Complete Pipeline Setup & Run Script
# Orchestrates data preprocessing, model training, and server startup

set -e  # Exit on error

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DATA_DIR="$(dirname "$SCRIPT_DIR")"
PROJECT_ROOT="$(dirname "$(dirname "$DATA_DIR")")"

echo "=========================================="
echo "🚀 KANIÁI COMPLETE PIPELINE"
echo "=========================================="
echo "Script Dir: $SCRIPT_DIR"
echo "Data Dir: $DATA_DIR"
echo "Project Root: $PROJECT_ROOT"
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_step() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

# ========== PHASE 0: Environment Setup ==========
echo ""
echo "========== PHASE 0: Environment Setup =========="

# Check Python
if ! command -v python3 &> /dev/null; then
    print_error "Python 3 not found. Please install Python 3.10+"
    exit 1
fi

PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
print_step "Python $PYTHON_VERSION found"

# Create virtual environment if it doesn't exist
if [ ! -d "$DATA_DIR/venv" ]; then
    print_step "Creating virtual environment..."
    python3 -m venv "$DATA_DIR/venv"
fi

# Activate virtual environment
source "$DATA_DIR/venv/bin/activate"
print_step "Virtual environment activated"

# Upgrade pip
print_step "Upgrading pip..."
pip install --upgrade pip setuptools wheel > /dev/null 2>&1

# ========== PHASE 1: Install Dependencies ==========
echo ""
echo "========== PHASE 1: Installing Dependencies =========="

print_step "Installing required packages..."
if pip install -q -r "$SCRIPT_DIR/requirements.txt"; then
    print_step "All dependencies installed successfully"
else
    print_warning "Some dependencies may have failed. Continuing..."
fi

# ========== PHASE 2: Data Preprocessing ==========
echo ""
echo "========== PHASE 2: Data Preprocessing =========="

print_step "Running data preprocessing..."
cd "$SCRIPT_DIR"

if python3 01_data_preprocessing.py; then
    print_step "Data preprocessing complete"
else
    print_error "Data preprocessing failed"
    exit 1
fi

# ========== PHASE 3: Model Training ==========
echo ""
echo "========== PHASE 3: Training ESI Classifier =========="

print_step "Training XGBoost ESI classifier..."

if python3 02_train_esi_classifier.py; then
    print_step "Model training complete"

    # Check if models were created
    if [ -f "$DATA_DIR/models/esi_classifier_xgboost.pkl" ]; then
        print_step "Model saved successfully"
    else
        print_warning "Model file not found, will use fallback predictions"
    fi
else
    print_error "Model training failed"
    print_warning "Will use fallback predictions"
fi

# ========== PHASE 4: Federated Learning Setup (Optional) ==========
echo ""
echo "========== PHASE 4: Federated Learning Setup =========="

read -p "Run Federated Learning simulation? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_step "Starting FL simulation..."
    python3 05_federated_learning.py
    print_step "FL simulation complete"
else
    print_warning "Skipping FL simulation"
fi

# ========== PHASE 5: Start Backend Server ==========
echo ""
echo "========== PHASE 5: Starting Backend Server =========="

print_step "Backend server starting at http://localhost:8000"
print_step "API Docs: http://localhost:8000/docs"
print_step "Press Ctrl+C to stop the server"
echo ""

# Start the server
python3 -m uvicorn 04_backend_server:app --host 0.0.0.0 --port 8000 --reload

# Cleanup on exit
cleanup() {
    echo ""
    echo "Shutting down..."
    deactivate
}

trap cleanup EXIT

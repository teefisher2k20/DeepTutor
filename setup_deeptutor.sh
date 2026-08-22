#!/bin/bash
set -euo pipefail

# Project: DeepTutor (100% Capability Setup)
# Purpose: Complete Automated Dependency & Environment Provisioning Script
# Target Environment: Linux (Debian / Ubuntu)

# ==============================================================================
# LOGGING & STYLING HELPER FUNCTIONS
# ==============================================================================
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1" >&2
}

# Trap unexpected errors
trap 'error "An unexpected error occurred on line $LINENO. Setup incomplete."' ERR

# ==============================================================================
# 1. OS & PRIVILEGE DETECTION
# ==============================================================================
check_environment() {
    info "Checking OS environment and privileges..."
    if [ -f /etc/os-release ]; then
        # shellcheck disable=SC1091
        source /etc/os-release
        info "Operating System: ${NAME:-Linux} ${VERSION:-}"
        if [[ "${ID:-}" != "ubuntu" && "${ID:-}" != "debian" && "${ID_LIKE:-}" != *"debian"* && "${ID_LIKE:-}" != *"ubuntu"* ]]; then
            warn "Non-Debian/Ubuntu OS detected. Package installation commands will use apt-get."
        fi
    fi

    SUDO=""
    if [ "$EUID" -ne 0 ]; then
        if command -v sudo &>/dev/null; then
            SUDO="sudo"
        else
            error "Root access or 'sudo' is required to install system-level C/C++ libraries and tools."
            exit 1
        fi
    fi
}

# ==============================================================================
# 2. SYSTEM DEPENDENCIES & LIBRARIES (100% CAPABILITY)
# ==============================================================================
install_system_dependencies() {
    info "Updating system package repositories..."
    $SUDO apt-get update -y

    info "Installing base build tools, Python C extensions headers, and media libraries..."
    $SUDO apt-get install -y --no-install-recommends \
        build-essential \
        curl \
        git \
        ca-certificates \
        gnupg \
        pkg-config \
        cmake \
        ffmpeg \
        libcairo2-dev \
        libgirepository1.0-dev \
        libolm-dev \
        python3 \
        python3-dev \
        python3-venv \
        python3-pip

    info "Installing LaTeX prerequisites for Manim Math-Animator capability..."
    $SUDO apt-get install -y --no-install-recommends \
        texlive-latex-base \
        texlive-latex-extra \
        texlive-fonts-recommended \
        texlive-science \
        dvisvgm \
        sox || warn "Optional LaTeX components failed to install. Manim PDF render fallback will be used."

    # Install/upgrade Node.js 22 LTS if missing or outdated (< 20)
    local install_node=false
    if command -v node &>/dev/null; then
        NODE_MAJOR=$(node -v | sed 's/^v//' | cut -d. -f1)
        if [ "$NODE_MAJOR" -lt 20 ]; then
            install_node=true
        fi
    else
        install_node=true
    fi

    if [ "$install_node" = true ]; then
        info "Installing Node.js 22 LTS via NodeSource repository..."
        curl -fsSL https://deb.nodesource.com/setup_22.x | $SUDO -E bash -
        $SUDO apt-get install -y nodejs
    fi

    info "Node.js version: $(node -v) | npm version: $(npm -v)"
    info "Python version: $(python3 --version)"
    success "System package dependencies installed."
}

# ==============================================================================
# 3. PYTHON VIRTUAL ENVIRONMENT & ALL EXTRAS
# ==============================================================================
setup_python_environment() {
    info "Setting up Python virtual environment (.venv)..."
    if [ ! -d ".venv" ]; then
        python3 -m venv .venv
        success "Created isolated virtual environment in .venv/"
    else
        info "Virtual environment .venv/ already exists."
    fi

    # Activate virtual environment
    # shellcheck disable=SC1091
    source .venv/bin/activate

    info "Upgrading core Python package managers..."
    python -m pip install --upgrade pip setuptools wheel

    info "Installing DeepTutor in editable mode with ALL extras: [tutorbot], [matrix-e2e], [math-animator], [dev]..."
    python -m pip install -e ".[all]"

    success "Python backend dependencies installed successfully."
}

# ==============================================================================
# 4. FRONTEND NODE.JS DEPENDENCIES & BUILD
# ==============================================================================
setup_frontend_environment() {
    info "Setting up Next.js Web Frontend..."
    if [ ! -d "web" ]; then
        error "Directory 'web/' not found. Ensure script is run from project root."
        exit 1
    fi

    (
        cd web
        info "Installing Node.js packages via npm ci --legacy-peer-deps..."
        npm ci --legacy-peer-deps
    )

    success "Frontend dependencies installed successfully."
}

# ==============================================================================
# 5. RUNTIME LAYOUT & INITIALIZATION
# ==============================================================================
initialize_runtime() {
    info "Configuring runtime directories under data/user/..."
    mkdir -p data/user/settings data/user/workspace

    # shellcheck disable=SC1091
    source .venv/bin/activate

    info "Verifying deeptutor CLI executable..."
    if command -v deeptutor &>/dev/null; then
        success "deeptutor CLI binary verified: $(which deeptutor)"
    else
        error "Executable 'deeptutor' not found in active virtual environment."
        exit 1
    fi
}

# ==============================================================================
# MAIN WORKFLOW ROUTINE
# ==============================================================================
main() {
    echo "======================================================================"
    echo "          DeepTutor Full 100% Capability Automated Setup             "
    echo "======================================================================"

    check_environment
    install_system_dependencies
    setup_python_environment
    setup_frontend_environment
    initialize_runtime

    echo "======================================================================"
    success "DeepTutor setup completed successfully with all capabilities enabled!"
    echo "======================================================================"
    echo ""
    echo "To activate and run DeepTutor:"
    echo "  1. Activate virtual environment:"
    echo "     source .venv/bin/activate"
    echo ""
    echo "  2. Initialize runtime settings (interactive configuration):"
    echo "     deeptutor init"
    echo ""
    echo "  3. Launch full stack (Backend on :8001, Frontend on :3782):"
    echo "     deeptutor start"
    echo ""
    echo "  4. Verify capabilities & tools via CLI:"
    echo "     deeptutor plugin list"
    echo "     deeptutor config show"
    echo "======================================================================"
}

main "$@"

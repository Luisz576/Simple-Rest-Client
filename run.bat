@echo off
setlocal

rem 1) Check Python installation
python --version >nul 2>nul
if errorlevel 1 (
    echo Python not found. Installing Python...
    winget install -e --id Python.Python.3 --silent
    python --version >nul 2>nul
    if errorlevel 1 (
        echo Failed to install Python. Please install Python 3 manually and try again.
        exit /b 1
    )
)

rem 2) Check virtual environment
if not exist .venv\Scripts\python.exe (
    echo Creating virtual environment...
    python -m venv .venv
    if errorlevel 1 (
        echo Failed to create .venv. Aborting.
        exit /b 1
    )
)

rem 3) Start the server
start "" "http://localhost:8080/index.html"
.venv\Scripts\python.exe app.py

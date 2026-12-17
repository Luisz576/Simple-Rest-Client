@echo off
start "Simple-Rest-Client server" python -m http.server 8080
start "" "http://localhost:8080/index.html"

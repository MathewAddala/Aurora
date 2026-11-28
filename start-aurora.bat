@echo off
title Aurora P2P Renewable Energy Platform Launcher
color 0b

echo ====================================================================
echo   AURORA: Decentralized P2P Renewable Energy Trading Platform
echo   Automated Multi-Service Startup Script for Review / Evaluation
echo ====================================================================
echo.

set PROJECT_DIR=%~dp0
set JAVA_EXE=java
set MAVEN_CMD=C:\Users\addal\.m2\wrapper\dists\apache-maven-3.9.8-bin\337e6d14\apache-maven-3.9.8\bin\mvn.cmd

:: 1. Start Eureka Service Registry (8761)
echo [1/7] Starting Eureka Service Registry (Port 8761)...
start "Aurora - Service Registry (8761)" cmd /c "title Service Registry && java -jar "%PROJECT_DIR%service-registry\target\aurora-service-registry-1.0.0.jar""
timeout /t 6 /nobreak >nul

:: 2. Start API Gateway (8080)
echo [2/7] Starting Spring Cloud API Gateway (Port 8080)...
start "Aurora - API Gateway (8080)" cmd /c "title API Gateway && java -jar "%PROJECT_DIR%api-gateway\target\aurora-api-gateway-1.0.0.jar""
timeout /t 3 /nobreak >nul

:: 3. Start Prosumer Service (8081)
echo [3/7] Starting Prosumer Service (Port 8081)...
start "Aurora - Prosumer Service (8081)" cmd /c "title Prosumer Service && java -jar "%PROJECT_DIR%prosumer-service\target\aurora-prosumer-service-1.0.0.jar""

:: 4. Start Telemetry Service (8082)
echo [4/7] Starting Telemetry Service (Port 8082)...
start "Aurora - Telemetry Service (8082)" cmd /c "title Telemetry Service && java -jar "%PROJECT_DIR%telemetry-service\target\aurora-telemetry-service-1.0.0.jar""

:: 5. Start Matching Service (8083)
echo [5/7] Starting Matching Service (Port 8083)...
start "Aurora - Matching Service (8083)" cmd /c "title Matching Service && java -jar "%PROJECT_DIR%matching-service\target\aurora-matching-service-1.0.0.jar""

:: 6. Start Settlement Service (8084)
echo [6/7] Starting Settlement Service (Port 8084)...
start "Aurora - Settlement Service (8084)" cmd /c "title Settlement Service && java -jar "%PROJECT_DIR%settlement-service\target\aurora-settlement-service-1.0.0.jar""
timeout /t 4 /nobreak >nul

:: 7. Start Frontend (5173)
echo [7/7] Starting React Vite Frontend (Port 5173)...
start "Aurora - Frontend (5173)" cmd /c "title Frontend && cd /d "%PROJECT_DIR%frontend" && npm run dev"

echo.
echo ====================================================================
echo   ALL 7 AURORA SERVICES LAUNCHED SUCCESSFULLY!
echo.
echo   - Eureka Registry Dashboard: http://localhost:8761
echo   - API Gateway Entry Point:   http://localhost:8080
echo   - Web Application UI:        http://localhost:5173
echo.
echo   Login Accounts:
echo   - Mathew (Grid Operator): mathew@aurora.io / aaaa1234
echo   - Sasank (Solar Prosumer): sasank@aurora.io / aaaa1234
echo   - Vijay  (Energy Consumer): vijay@aurora.io  / aaaa1234
echo ====================================================================
echo.
timeout /t 5 /nobreak >nul
start http://localhost:5173
pause

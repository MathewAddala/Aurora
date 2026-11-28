@echo off
title Aurora Platform - Stop All Services
color 0c

echo ====================================================================
echo   Stopping All Aurora Services and Processes...
echo ====================================================================

for %%p in (8761 8080 8081 8082 8083 8084 5173) do (
    for /f "tokens=5" %%a in ('netstat -aon ^| findstr :%%p ^| findstr LISTENING') do (
        echo Killing process on port %%p (PID: %%a)...
        taskkill /F /PID %%a >nul 2>&1
    )
)

echo.
echo All Aurora microservices and frontend have been stopped.
timeout /t 3

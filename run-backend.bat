@echo off
echo ===================================================
echo Starting AgroSense Backend (Embedded Tomcat)
echo ===================================================

:: Set Java Home to Eclipse Adoptium OpenJDK 17
set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot"
set "PATH=%JAVA_HOME%\bin;%PATH%"

:: Navigate to backend directory
cd /d "%~dp0backend\backend"

:: Check if port 8080 is in use and free it
echo Checking for processes on port 8080...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8080 ^| findstr LISTENING 2^>nul') do (
    echo Port 8080 is occupied by process %%a. Freeing port...
    taskkill /f /pid %%a
)

:: Run spring-boot application (embedded Tomcat)
echo Launching Spring Boot Backend...
call mvnw.cmd spring-boot:run
pause

@echo off
echo ========================================
echo    Freelinx Setup Script
echo ========================================
echo.

echo [1/4] Installing server dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install server dependencies
    pause
    exit /b 1
)
echo Server dependencies installed successfully!
echo.

echo [2/4] Installing client dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install client dependencies
    cd ..
    pause
    exit /b 1
)
cd ..
echo Client dependencies installed successfully!
echo.

echo [3/4] Creating .env file...
if not exist .env (
    copy .env.example .env
    echo .env file created! Please update it with your configuration.
) else (
    echo .env file already exists.
)
echo.

echo [4/4] Creating uploads directory...
if not exist uploads mkdir uploads
echo Uploads directory ready!
echo.

echo ========================================
echo    Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Update the .env file with your MongoDB URI
echo 2. Make sure MongoDB is running
echo 3. Run 'npm run dev' to start the application
echo.
echo Frontend will be available at: http://localhost:3000
echo Backend API will be available at: http://localhost:5000
echo.
pause

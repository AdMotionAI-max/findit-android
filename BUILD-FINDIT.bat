@echo off
setlocal
cd /d "%~dp0"
echo ========================================
echo Findit Android preparation
 echo ========================================
where node >nul 2>nul || (echo ERROR: Install Node.js LTS first. & pause & exit /b 1)
where npm >nul 2>nul || (echo ERROR: npm was not found. Reinstall Node.js LTS. & pause & exit /b 1)
if not exist node_modules (
  echo Installing project dependencies...
  call npm install
  if errorlevel 1 (echo ERROR: npm install failed. Check your internet connection. & pause & exit /b 1)
)
echo Building the web game...
call npm run build
if errorlevel 1 (echo ERROR: Web build failed. & pause & exit /b 1)
if not exist android (
  echo Creating the native Android project...
  call npx cap add android
  if errorlevel 1 (echo ERROR: Android project creation failed. & pause & exit /b 1)
)
echo Syncing the game and plugins into Android...
call npx cap sync android
if errorlevel 1 (echo ERROR: Capacitor sync failed. & pause & exit /b 1)
echo.
echo SUCCESS: Android project prepared in the android folder.
echo Next: Open android\ in Android Studio, wait for Gradle sync,
echo then choose Build ^> Generate Signed Bundle / APK ^> Android App Bundle.
echo Use your Play upload key. Keep its keystore and passwords private.
echo.
pause

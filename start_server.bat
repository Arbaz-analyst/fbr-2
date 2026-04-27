@echo off
echo ========================================
echo   FBR Digital Invoicing Portal
echo ========================================
echo.
echo Starting the server...
echo.
echo Keep this window open while using the portal.
echo Close this window to stop the server.
echo.
echo ========================================

node proxy-server.js

echo.
echo Server stopped. Press any key to close...
pause > nul
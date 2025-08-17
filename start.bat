@echo off
echo 正在启动ECharts桑基图演示项目...
echo.

REM 检查Node.js是否安装
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到Node.js，请先安装Node.js
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

REM 检查是否已安装依赖
if not exist "node_modules" (
    echo 正在安装项目依赖...
    npm install
    if %errorlevel% neq 0 (
        echo 依赖安装失败，请检查网络连接
        pause
        exit /b 1
    )
)

echo 启动开发服务器...
echo 项目将在浏览器中自动打开
echo 如果没有自动打开，请手动访问: http://localhost:8080
echo.
echo 按 Ctrl+C 停止服务器
echo.

npm start

pause

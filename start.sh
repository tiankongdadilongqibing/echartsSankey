#!/bin/bash

echo "正在启动ECharts桑基图演示项目..."
echo

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "错误: 未检测到Node.js，请先安装Node.js"
    echo "下载地址: https://nodejs.org/"
    exit 1
fi

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "正在安装项目依赖..."
    npm install
    if [ $? -ne 0 ]; then
        echo "依赖安装失败，请检查网络连接"
        exit 1
    fi
fi

echo "启动开发服务器..."
echo "项目将在浏览器中自动打开"
echo "如果没有自动打开，请手动访问: http://localhost:8080"
echo
echo "按 Ctrl+C 停止服务器"
echo

npm start

#!/bin/bash
# 生產線下線管理系統 - 快速啟動腳本

echo "🏭 生產線下線管理系統"
echo "================================"
echo ""

# 檢查是否在正確的目錄
if [ ! -f "index.html" ]; then
    echo "❌ 錯誤：請在項目目錄中運行此腳本"
    exit 1
fi

# 選擇啟動方式
echo "選擇啟動方式："
echo "1) Python 伺服器 (推薦)"
echo "2) Node.js http-server"
echo "3) 直接打開文件"
echo ""

read -p "請選擇 (1-3): " choice

case $choice in
    1)
        echo "🚀 啟動 Python 伺服器..."
        echo ""
        python3 -m http.server 8000 &
        SERVER_PID=$!
        sleep 2
        echo "✅ 伺服器已啟動"
        echo "📍 訪問地址: http://localhost:8000"
        echo "🛑 按 Ctrl+C 停止伺服器"
        wait $SERVER_PID
        ;;
    2)
        echo "🚀 啟動 Node.js http-server..."
        echo ""
        if ! command -v http-server &> /dev/null; then
            echo "⚠️  http-server 未安裝，正在安裝..."
            npm install -g http-server
        fi
        http-server
        ;;
    3)
        echo "📂 打開文件..."
        echo ""
        if [[ "$OSTYPE" == "darwin"* ]]; then
            # macOS
            open index.html
        elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
            # Linux
            xdg-open index.html
        elif [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]]; then
            # Windows
            start index.html
        else
            echo "❌ 無法自動打開文件，請手動在瀏覽器中打開 index.html"
        fi
        echo "✅ 文件已打開"
        ;;
    *)
        echo "❌ 無效選擇"
        exit 1
        ;;
esac

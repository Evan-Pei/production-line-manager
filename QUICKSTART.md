# 🚀 快速開始

## 一句話安裝

```bash
# 只需在瀏覽器打開 index.html 即可立即使用
# 無需任何安裝或配置
```

## 本地開發伺服器（可選）

如果想用伺服器運行，選擇以下任一方法：

### 方法1：Python (推薦)
```bash
cd /root/production-line-manager
python3 -m http.server 8000
# 然後在瀏覽器打開：http://localhost:8000
```

### 方法2：Node.js
```bash
cd /root/production-line-manager
npx http-server
# 然後在瀏覽器打開：http://localhost:8080
```

### 方法3：直接打開文件
```bash
# macOS
open /root/production-line-manager/index.html

# Linux
xdg-open /root/production-line-manager/index.html

# Windows
start C:\path\to\production-line-manager\index.html
```

## 第一次使用？

1. 點擊 **「📋 載入範例」** 按鈕
2. 修改投入量和投入時間
3. 點擊 **「💾 保存配置」**
4. 在右側選擇製程查看完整時程表

## 核心功能展示

### ✨ 一鍵計算
```
投入量：100 件
投入時間：2024-12-10 08:00
↓
系統自動計算每個站點的完成時間
↓
結果：預計 2024-12-15 15:30 完成（5天12小時30分）
```

### 📊 詳細報表
- 各站點開始和完成時間
- 站點耗時和進度
- 完整的甘特圖視圖（可擴展）

## 文件說明

```
production-line-manager/
├── index.html          ← 👈 打開這個文件即可
├── README.md           ← 完整文檔
├── GUIDE.md            ← 詳細使用指南
├── QUICKSTART.md       ← 本文件
└── .git/              ← 版本控制
```

## 常用快捷操作

| 操作 | 說明 |
|------|------|
| 點擊「新增站點」| 添加新的製程站點 |
| 點擊「保存配置」| 保存當前製程 |
| 在表格中點擊「查看」| 查看製程時程表 |
| 在表格中點擊「刪除」| 刪除製程配置 |
| 按「Ctrl+Shift+J」| 打開開發者工具（備份用） |

## 系統特點

✅ **完全離線** - 無需網絡連接
✅ **自動保存** - 無需手動備份
✅ **無需安裝** - 下載後直接使用
✅ **隱私安全** - 數據完全在本地
✅ **響應式** - 支持桌面和移動設備

## 下一步？

- 閱讀 [README.md](./README.md) 了解完整功能
- 查看 [GUIDE.md](./GUIDE.md) 學習詳細操作
- 開始創建您的第一個製程配置！

---

有任何問題？查看文檔或在控制台查看錯誤信息。

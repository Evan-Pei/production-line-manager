# 生產線下線管理系統

一個功能完整的製程管理工具，幫助您根據各站點的 Cycle Time 和投入量，精確計算投入時間、各站完成時間和整體製程完成時間。

## ✨ 功能特性

- 📍 **靈活的站點配置** - 輕鬆新增、編輯、排序製程站點
- 🔄 **站點排序** - 上移/下移按鈕調整站點執行順序（NEW！）
- ✏️ **站點編輯** - 修改站點名稱和 Cycle Time（NEW！）
- ⏱️ **完整時間格式** - 支持日/時/分/秒，自動轉換（NEW！）
- 📊 **詳細的時程表** - 展示投入時間、各站開始/完成時間
- 💾 **數據持久化** - 自動保存到本地瀏覽器存儲
- 📋 **範例數據** - 包含參考工藝流程的範例
- 📱 **響應式設計** - 在桌面和移動設備上都可使用
- 🎨 **現代化UI** - 美觀的漸變色設計和直觀的操作界面

## 🚀 快速開始

### 方式1：直接打開 (推薦 - 無需任何環境配置)

```bash
# 只需在瀏覽器中打開 index.html 文件即可
# 例如：在文件管理器中雙擊 index.html，或
# 在終端運行：
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

### 方式2：使用本地伺服器 (推薦用於開發)

```bash
# 使用 Python
python -m http.server 8000

# 或使用 Node.js http-server
npx http-server

# 或使用 Node.js
node -e "require('http').createServer((req, res) => { \
  const fs = require('fs'); \
  const file = req.url === '/' ? 'index.html' : req.url; \
  try { \
    res.write(fs.readFileSync(file)); \
  } catch(e) { \
    res.statusCode = 404; \
  } \
  res.end(); \
}).listen(8000); console.log('http://localhost:8000');"
```

然後在瀏覽器打開：http://localhost:8000

## 📖 使用指南

### 1. **基本步驟**

```
① 輸入製程名稱 (例：PCB組裝製程)
   ↓
② 設置投入數量 (件數)
   ↓
③ 設置投入時間 (日期和時間)
   ↓
④ 新增製程站點 (點擊「新增站點」按鈕)
   ├─ 輸入站點名稱 (例：Plasma Deoxidation)
   └─ 輸入 Cycle Time (每件製品的加工時間，單位：分鐘)
   ↓
⑤ 重複第④步，添加所有站點
   ↓
⑥ 點擊「保存配置」按鈕
   ↓
⑦ 在右側選擇製程，查看詳細的時程表
```

### 2. **時間計算原理**

```
每個站點的總耗時 = Cycle Time × 投入數量

例如：
  投入數量 = 100 件
  Plasma Deoxidation Cycle Time = 15 分鐘/件
  
  那麼 Plasma Deoxidation 站點的耗時 = 15 × 100 = 1500 分鐘 = 25 小時

製程完成時間 = 投入時間 + 所有站點耗時之和
```

### 3. **載入範例數據**

點擊「載入範例」按鈕，系統會自動載入一個包含多個站點的示例製程，您可以：
- 查看完整的站點配置結構
- 修改數值並重新計算
- 用作參考進行調整

### 4. **查看結果**

保存配置後，在右側的「已保存的製程」表格中選擇製程，系統會顯示：

| 信息 | 說明 |
|------|------|
| 投入時間 | 製品進入生產線的時間 |
| 預計完成時間 | 最後一個站點完成的時間 |
| 總耗時 | 從投入到完成的總時間 |
| 各站點時程 | 每個站點的開始和完成時間 |

### 5. **導出數據**

右鍵點擊瀏覽器窗口 → 檢查 → 控制台，運行：

```javascript
// 導出所有製程數據為 JSON
console.log(localStorage.getItem('productionLineData'));

// 或複製到剪貼板
copy(localStorage.getItem('productionLineData'));
```

## 🎯 應用場景

### 場景1：PCB多層板組裝
```
投入量：100 件
投入時間：2024-12-10 08:00

製程流程：
1. Plasma Deoxidation (15分/件)
2. Bottom Plate Stacking (10分/件)
3. Bottom Plate Bonding (20分/件)
...
結果：預計 2024-12-15 15:30 完成
```

### 場景2：快速訂單評估
```
客戶詢問：1000 件需要多久交貨？

只需輸入：
- 投入量：1000 件
- 投入時間：現在
- 站點配置：(已保存的配置)

系統即時計算交貨時間
```

## 💾 數據管理

### 自動保存
- 所有配置自動保存到瀏覽器本地存儲（localStorage）
- 關閉瀏覽器後數據不會丟失
- 無需任何伺服器或數據庫

### 導出備份
```javascript
// 在控制台運行以備份數據
const data = localStorage.getItem('productionLineData');
// 複製上述輸出到文本文件保存
```

### 恢復備份
```javascript
// 在控制台運行以恢復備份
localStorage.setItem('productionLineData', '你的備份JSON數據');
location.reload();
```

### 清空數據
- 點擊「清空全部」按鈕 (確認後無法撤銷)
- 或清空瀏覽器本地存儲（Settings → Clear browsing data）

## 📊 高級功能

### 多種時間格式
系統自動支持多種時間格式顯示：
- 分鐘 (< 60 分鐘)
- 小時 (< 24 小時)
- 天 (≥ 24 小時)

### 批量管理
- 一次配置多個製程
- 快速切換不同製程查看結果
- 對比不同投入量的完成時間

## 🔧 技術詳情

### 環境要求
- 現代化網絡瀏覽器 (Chrome, Firefox, Safari, Edge 等)
- 無需 Node.js、Python 或任何後端服務

### 核心技術
- 純 HTML5 + CSS3 + JavaScript (Vanilla)
- 瀏覽器 localStorage API 進行本地數據存儲
- 無外部依賴，不需要npm或其他包管理器

### 文件結構
```
production-line-manager/
├── index.html          # 完整的應用程序（單文件）
├── README.md           # 本文檔
└── .git/              # Git 版本控制
```

## 🐛 常見問題

### Q: 為什麼我的數據在清除瀏覽器緩存後消失了？
A: 數據存儲在瀏覽器的 localStorage 中。建議定期導出備份。

### Q: 能否支持多個瀏覽器同步？
A: 目前數據僅在單個瀏覽器/設備中本地存儲。如需多設備同步，可以手動匯出/匯入。

### Q: 如何在手機上使用？
A: 在手機瀏覽器中打開 index.html 即可，系統支持響應式設計。

### Q: 可以離線使用嗎？
A: 是的！下載 index.html 文件後，即使沒有網絡連接也可以完全離線使用。

## 📝 更新日誌

### v1.0.0 (2024-12-10)
- ✅ 初始版本發布
- ✅ 完整的製程配置功能
- ✅ 實時時間計算
- ✅ 本地數據存儲
- ✅ 範例數據

## 📧 支持和反饋

如有任何問題或建議，歡迎：
- 提交 GitHub Issue
- 發送電郵反饋
- 提交 Pull Request

## 📄 許可證

MIT License

---

**開發者備註**：
本系統設計為完全獨立的前端應用，無需任何後端服務或數據庫。
所有數據完全在客戶端存儲，確保數據隱私和安全性。

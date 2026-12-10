# 技術文檔

## 系統架構

```
┌─────────────────────────────────────────────────────┐
│          瀏覽器環境 (Browser Environment)             │
├─────────────────────────────────────────────────────┤
│                                                       │
│  ┌──────────────────────────────────────────────┐  │
│  │          HTML UI 層 (HTML5 + CSS3)           │  │
│  │  - 製程配置表單                              │  │
│  │  - 站點管理界面                              │  │
│  │  - 結果展示面板                              │  │
│  └──────────────────────────────────────────────┘  │
│                        ↓                             │
│  ┌──────────────────────────────────────────────┐  │
│  │      邏輯層 (JavaScript - Vanilla)           │  │
│  │  - 製程計算引擎                              │  │
│  │  - 事件處理                                  │  │
│  │  - 數據驗證                                  │  │
│  └──────────────────────────────────────────────┘  │
│                        ↓                             │
│  ┌──────────────────────────────────────────────┐  │
│  │      存儲層 (Browser localStorage)           │  │
│  │  - 製程配置存儲                              │  │
│  │  - 自動序列化/反序列化                        │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
└─────────────────────────────────────────────────────┘
```

## 核心算法

### 時間計算引擎

```javascript
// 伪代码
function calculateTimeline(process) {
  let currentTime = process.inputTime;
  let timeline = [];
  
  for each step in process.steps:
    stepStartTime = currentTime
    stepDuration = step.cycleTime * process.inputQuantity
    stepEndTime = stepStartTime + stepDuration
    
    timeline.push({
      stepName: step.name,
      startTime: stepStartTime,
      endTime: stepEndTime,
      duration: stepDuration
    })
    
    currentTime = stepEndTime
  
  return {
    completionTime: timeline.last().endTime,
    totalDuration: completionTime - process.inputTime,
    steps: timeline
  }
}
```

### 時間複雜度
- **時間複雜度**: O(n)，其中 n 是站點數量
- **空間複雜度**: O(n)，存儲時程表

## 數據結構

### Process 對象
```javascript
{
  id: 1702184400000,                    // 時間戳作為唯一標識
  name: "PCB組裝製程",
  input_quantity: 100,                  // 投入件數
  input_time: Date,                     // 投入時間
  steps: [
    {
      id: 1702184400001,
      name: "Plasma Deoxidation",
      cycle_time: 15                    // 分鐘/件
    },
    // ... more steps
  ],
  created_at: Date
}
```

### Timeline 對象
```javascript
{
  input_time: Date,
  input_quantity: 100,
  steps: [
    {
      step_index: 1,
      step_name: "Plasma Deoxidation",
      cycle_time: 15,                   // 分鐘/件
      quantity: 100,
      start_time: Date,
      end_time: Date,
      duration_minutes: 1500,           // 15 × 100
      duration_hours: "25.00",
      duration_days: "1.04"
    },
    // ... more steps
  ],
  completion_time: Date,
  total_duration_minutes: 42000,
  total_duration_hours: "700.00",
  total_duration_days: "29.17"
}
```

## 存儲機制

### localStorage 結構
```
Key: "productionLineData"
Value: JSON.stringify([
  {process1},
  {process2},
  // ...
])
```

### 存儲大小
- **典型配置**：1 KB - 10 KB per process
- **瀏覽器限制**：通常 5-10 MB
- **支持容量**：可存儲 500+ 個配置

## 擴展性設計

### 易於添加新功能

#### 1. 新增計算算法
```javascript
// 添加到 app 對象
calculateWorkload(process) {
  // 計算各站點的工作負荷
}

calculateBottleneck(timeline) {
  // 找出瓶頸站點
}
```

#### 2. 添加報表功能
```javascript
// 添加報表生成
exportToPDF(process) { }
exportToExcel(timeline) { }
generateGanttChart(timeline) { }
```

#### 3. 連接後端（可選）
```javascript
// 改為調用後端 API
async saveToServer(process) {
  const response = await fetch('/api/processes', {
    method: 'POST',
    body: JSON.stringify(process)
  });
  return response.json();
}
```

## 性能優化

### 已實施的優化
1. **DOM 批量更新** - 使用 innerHTML 而不是逐個 appendChild
2. **事件委託** - 減少事件監聽器數量
3. **本地緩存** - 避免重複計算
4. **CSS 動畫硬件加速** - 使用 transform 和 opacity

### 可進一步優化的方向
1. 添加虛擬滾動支持超大列表
2. Web Worker 處理複雜計算
3. IndexedDB 存儲超大型數據集
4. Service Worker 實現 PWA 離線支持

## 安全性考慮

### 已實施的安全措施
1. ✅ 無遠程代碼執行風險（純前端）
2. ✅ XSS 防護 - 使用 textContent 替代 innerHTML
3. ✅ 數據驗證 - 檢查輸入類型和範圍
4. ✅ 本地存儲 - 無敏感信息泄露風險

### 建議的安全加強
1. 添加用戶認證（如連接後端）
2. 實施數據加密存儲
3. 添加審計日誌
4. 實施速率限制（後端）

## 瀏覽器兼容性

### 支持的瀏覽器
- ✅ Chrome/Chromium 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 15+
- ✅ 移動瀏覽器（iOS Safari, Chrome Mobile）

### 使用的 API
- `localStorage` - 廣泛支持
- `Intl.DateTimeFormat` - 國際化日期
- `Object.map()` / `filter()` - ES5+

### 不支持的瀏覽器
- ❌ IE 11 及以下
- ❌ 極舊的移動瀏覽器

## 已知限制

1. **單文件限制** - 所有功能在一個 HTML 文件中
   - 優點：部署簡單、無依賴
   - 缺點：文件較大（~25 KB）

2. **localStorage 限制** - 5-10 MB
   - 足以存儲 500+ 個配置
   - 超大數據集需要換用 IndexedDB

3. **時區處理** - 使用設備本地時區
   - 多地區協作需要後端支持

4. **實時協作** - 無法多用戶同時編輯
   - 需要後端和 WebSocket 支持

## 測試檢查清單

```javascript
// 在控制台運行以驗證功能

// 1. 檢查存儲
localStorage.getItem('productionLineData')

// 2. 驗證計算
app.calculateTimeline({
  input_quantity: 100,
  input_time: new Date(),
  steps: [{name: "Test", cycle_time: 10}]
})

// 3. 測試添加
app.addStep()
app.tempSteps.length > 0

// 4. 測試保存
app.saveProcess()
app.processes.length > 0

// 5. 測試日期格式化
app.formatDateTime(new Date())
```

## 開發建議

### 添加新功能的流程
1. 在 `app` 對象中添加新方法
2. 在 HTML 中添加 UI 控件
3. 在 `render()` 中更新顯示
4. 測試並驗證

### 調試技巧
```javascript
// 在控制台啟用詳細日誌
app.debug = true;

// 導出所有數據
copy(localStorage.getItem('productionLineData'))

// 導入備份
localStorage.setItem('productionLineData', '備份數據')
location.reload()
```

## 未來路線圖

### v2.0（計劃中）
- [ ] 後端 API 集成
- [ ] 多用戶支持
- [ ] 實時協作
- [ ] 高級報表
- [ ] 甘特圖可視化

### v3.0（願景）
- [ ] 移動應用（React Native）
- [ ] AI 優化建議
- [ ] IoT 設備集成
- [ ] 實時監控系統

---

**技術棧總結**
- 語言：JavaScript (Vanilla)
- 存儲：Browser localStorage
- UI 框架：無（純 HTML + CSS）
- 構建工具：無（直接運行）
- 依賴：0

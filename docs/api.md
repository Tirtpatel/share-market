# API & Mathematical Documentation

This document describes the design, API methods, and technical analysis indicators for the **AlphaPulse Stock AI Platform**.

---

## 1. Directory Layout

The codebase matches the requested design guidelines exactly:
- `frontend/` - Single Page Application utilizing CSS Glassmorphism and Chart.js dashboards.
- `backend/` - JavaScript service routers modeling the API Gateway endpoints.
- `ai/` - Pure mathematical scripts computing technical signals, candlestick shapes, and textual sentiment indices.
- `database/` - LocalStorage state schemas simulating relational structures.
- `admin/` - Management and reset tools.

---

## 2. Technical Indicators (`/ai`)

### A. Simple Moving Average (SMA)
- **File:** [sma.js](file:///C:/Users/patel/.gemini/antigravity-ide/scratch/stock-ai-platform/ai/SMA/sma.js)
- **Math Formula:** Sum of the last $N$ close prices divided by $N$.
- **Function:** `calculateSMA(prices, period)`

### B. Exponential Moving Average (EMA)
- **File:** [ema.js](file:///C:/Users/patel/.gemini/antigravity-ide/scratch/stock-ai-platform/ai/EMA/ema.js)
- **Math Formula:**
  $$\text{EMA}_t = \text{Price}_t \times k + \text{EMA}_{t-1} \times (1 - k)$$
  where $k = \frac{2}{\text{period} + 1}$. The first seed is the SMA of the initial period.
- **Function:** `calculateEMA(prices, period)`

### C. Relative Strength Index (RSI)
- **File:** [rsi.js](file:///C:/Users/patel/.gemini/antigravity-ide/scratch/stock-ai-platform/ai/RSI/rsi.js)
- **Formula:**
  $$\text{RSI} = 100 - \frac{100}{1 + \text{RS}}$$
  where $\text{RS} = \frac{\text{Average Gain}}{\text{Average Loss}}$ smoothed over $N$ periods using Wilder's Technique.
- **Function:** `calculateRSI(prices, period)`

### D. Moving Average Convergence Divergence (MACD)
- **File:** [macd.js](file:///C:/Users/patel/.gemini/antigravity-ide/scratch/stock-ai-platform/ai/MACD/macd.js)
- **Formula:**
  - MACD Line = 12-day EMA - 26-day EMA
  - Signal Line = 9-day EMA of the MACD Line
  - Histogram = MACD Line - Signal Line
- **Function:** `calculateMACD(prices)`

### E. Support and Resistance Level Detection
- **File:** [supportResistance.js](file:///C:/Users/patel/.gemini/antigravity-ide/scratch/stock-ai-platform/ai/Support%20Resistance/supportResistance.js)
- **Method:** Rolling window local peaks (resistance) and troughs (support) combined with close-proximity grouping/clustering.

---

## 3. Backend Endpoints (`/backend`)

Our API services are simulated in client modules:
1. **Authentication API:** `login`, `register`, `getCurrentUser`, `logout`.
2. **Stock API:** `getStocks`, `getStockHistory`, `getLivePriceTicks`.
3. **AI Analysis API:** `getAIReport` (triggers indicators + headlines + compiles report).
4. **Portfolio API:** `getPortfolioDetails`, `buyStock`, `sellStock`, watchlists, and alerts.
5. **Payment API:** Subscription management.
6. **Admin API:** Metrics reporting and DB resets.

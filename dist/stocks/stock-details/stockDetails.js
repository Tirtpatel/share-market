import { getStockHistory, getStocks } from '../../../backend/Stock API/stockApi.js';
import { calculateSMA } from '../../../ai/SMA/sma.js';
import { calculateEMA } from '../../../ai/EMA/ema.js';
import { calculateRSI } from '../../../ai/RSI/rsi.js';
import { calculateMACD } from '../../../ai/MACD/macd.js';
import { calculateSupportResistance } from '../../../ai/Support Resistance/supportResistance.js';
import { detectCandlestickPatterns } from '../../../ai/Candlestick Detection/candlestick.js';
import { buyStock } from '../../../backend/Portfolio API/portfolioApi.js';
import { getCurrentUser } from '../../../backend/Authentication/auth.js';

let chartInstance = null;
let rsiChartInstance = null;
let macdChartInstance = null;

export function renderStockDetails(container, tickerSymbol, onTradeExecuted) {
    const user = getCurrentUser();
    const stocks = getStocks();
    
    // Parse ticker from arguments or hash query
    let ticker = tickerSymbol || 'AAPL';
    if (window.location.hash.includes('?')) {
        const query = window.location.hash.split('?')[1];
        const params = new URLSearchParams(query);
        ticker = params.get('ticker') || 'AAPL';
    }
    ticker = ticker.toUpperCase();

    const stock = stocks.find(s => s.ticker === ticker) || stocks[0];
    const history = getStockHistory(stock.ticker, 60);
    const currency = stock.ticker === 'RELIANCE' ? '₹' : '$';

    // Indicators state
    const activeIndicators = {
        sma: false,
        ema: false,
        supRes: false,
        candlestick: false,
        rsi: false,
        macd: false
    };

    function updateDetailsLayout() {
        const lastClose = history[history.length - 1].close;
        const prevClose = history[history.length - 2].close;
        const priceChange = lastClose - prevClose;
        const priceChangePercent = (priceChange / prevClose) * 100;
        const isUp = priceChange >= 0;

        container.innerHTML = `
            <div class="stock-main-info">
                <div class="stock-name-ticker">
                    <h2>${stock.name} <span class="ticker">${stock.ticker}</span></h2>
                    <p style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 4px; max-width: 600px;">
                        ${stock.description}
                    </p>
                </div>
                <div class="stock-price-action ${isUp ? 'up' : 'down'}">
                    <div class="price">${currency}${lastClose.toFixed(2)}</div>
                    <div class="change">
                        ${isUp ? '▲' : '▼'} ${currency}${Math.abs(priceChange).toFixed(2)} (${isUp ? '+' : ''}${priceChangePercent.toFixed(2)}%)
                    </div>
                </div>
            </div>

            <!-- Toggles and Chart panel -->
            <div class="details-grid">
                <div style="display: flex; flex-direction: column; gap: 20px;">
                    <!-- Indicator controls -->
                    <div class="indicator-toggles">
                        <button class="indicator-toggle-btn" id="toggleSMA">SMA (20)</button>
                        <button class="indicator-toggle-btn" id="toggleEMA">EMA (12)</button>
                        <button class="indicator-toggle-btn" id="toggleSupRes">Support & Resistance</button>
                        <button class="indicator-toggle-btn" id="toggleCandles">Candlestick Patterns</button>
                        <button class="indicator-toggle-btn" id="toggleRSI">RSI Gauge</button>
                        <button class="indicator-toggle-btn" id="toggleMACD">MACD Oscillators</button>
                    </div>

                    <!-- Main chart canvas -->
                    <div class="card" style="height: 380px;">
                        <div class="chart-container">
                            <canvas id="mainStockChart"></canvas>
                        </div>
                    </div>

                    <!-- RSI Canvas wrapper -->
                    <div class="card indicator-card hidden" id="rsiCard" style="height: 160px; padding: 12px 24px;">
                        <div class="card-title" style="margin-bottom: 8px; font-size: 0.85rem;">Relative Strength Index (RSI 14)</div>
                        <div class="chart-container" style="min-height: 110px;">
                            <canvas id="rsiStockChart"></canvas>
                        </div>
                    </div>

                    <!-- MACD Canvas wrapper -->
                    <div class="card indicator-card hidden" id="macdCard" style="height: 180px; padding: 12px 24px;">
                        <div class="card-title" style="margin-bottom: 8px; font-size: 0.85rem;">MACD Indicator (12, 26, 9)</div>
                        <div class="chart-container" style="min-height: 130px;">
                            <canvas id="macdStockChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Right sidebar details & trading -->
                <div style="display: flex; flex-direction: column; gap: 24px;">
                    <!-- Trading Card -->
                    <div class="card">
                        <div class="card-title">Order Placement</div>
                        ${user ? `
                            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 16px;">
                                Balance: <strong style="color: var(--color-up); font-family: var(--font-heading);">${currency}${user.balance.toFixed(2)}</strong>
                            </div>
                            <div class="form-group">
                                <label>Quantity (Shares)</label>
                                <input type="number" min="1" id="tradeQty" value="10">
                            </div>
                            <div class="form-group" style="margin-bottom: 24px;">
                                <label>Estimated Total</label>
                                <input type="text" id="tradeEstTotal" value="${currency}${(10 * lastClose).toFixed(2)}" readonly style="opacity: 0.7;">
                            </div>
                            
                            <div id="tradeError" style="color: var(--color-down); background: var(--color-down-glow); border: 1px solid var(--color-down); padding: 10px; border-radius: 8px; font-size: 0.8rem; margin-bottom: 16px; display: none;"></div>

                            <button class="btn btn-primary" id="executeBuyBtn" style="width: 100%; height: 42px;">
                                Place Buy Order
                            </button>
                        ` : `
                            <p style="color: var(--text-muted); text-align: center; font-size: 0.85rem; padding: 16px 0;">
                                Please login to place trades.
                            </p>
                            <a href="#login" class="btn btn-primary" style="width: 100%;">Sign In</a>
                        `}
                    </div>

                    <!-- Statistics card -->
                    <div class="card">
                        <div class="card-title">Summary Statistics</div>
                        <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.85rem;">
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: var(--text-secondary);">Open Price</span>
                                <strong>${currency}${history[history.length - 1].open.toFixed(2)}</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: var(--text-secondary);">Daily High</span>
                                <strong>${currency}${history[history.length - 1].high.toFixed(2)}</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: var(--text-secondary);">Daily Low</span>
                                <strong>${currency}${history[history.length - 1].low.toFixed(2)}</strong>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: var(--text-secondary);">Trading Volume</span>
                                <strong>${history[history.length - 1].volume.toLocaleString()}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        lucide.createIcons();

        // Bind toggle events
        const setupToggle = (btnId, stateKey, updateFn) => {
            const btn = document.getElementById(btnId);
            btn.addEventListener('click', () => {
                activeIndicators[stateKey] = !activeIndicators[stateKey];
                btn.classList.toggle('active', activeIndicators[stateKey]);
                updateFn();
            });
        };

        setupToggle('toggleSMA', 'sma', drawCharts);
        setupToggle('toggleEMA', 'ema', drawCharts);
        setupToggle('toggleSupRes', 'supRes', drawCharts);
        setupToggle('toggleCandles', 'candlestick', drawCharts);
        
        setupToggle('toggleRSI', 'rsi', () => {
            const rsiCard = document.getElementById('rsiCard');
            rsiCard.classList.toggle('hidden', !activeIndicators.rsi);
            drawCharts();
        });
        
        setupToggle('toggleMACD', 'macd', () => {
            const macdCard = document.getElementById('macdCard');
            macdCard.classList.toggle('hidden', !activeIndicators.macd);
            drawCharts();
        });

        // Trade events
        if (user) {
            const qtyInput = document.getElementById('tradeQty');
            const totalInput = document.getElementById('tradeEstTotal');
            
            qtyInput.addEventListener('input', () => {
                const qty = Number(qtyInput.value) || 0;
                totalInput.value = `${currency}${(qty * lastClose).toFixed(2)}`;
            });

            document.getElementById('executeBuyBtn').addEventListener('click', () => {
                const qty = Number(qtyInput.value);
                const errBox = document.getElementById('tradeError');
                errBox.style.display = 'none';

                try {
                    const res = buyStock(stock.ticker, qty, lastClose);
                    if (res.success) {
                        onTradeExecuted(); // reload user balances
                        alert(`Successfully bought ${qty} shares of ${stock.ticker}!`);
                        window.location.hash = '#portfolio';
                    }
                } catch (err) {
                    errBox.textContent = err.message;
                    errBox.style.display = 'block';
                }
            });
        }

        // Draw initial chart
        drawCharts();
    }

    function drawCharts() {
        const labels = history.map(h => h.date.split('-').slice(1).join('/'));
        const closePrices = history.map(h => h.close);

        // 1. Draw Main Chart
        const mainCtx = document.getElementById('mainStockChart').getContext('2d');
        if (chartInstance) chartInstance.destroy();

        const datasets = [{
            label: `${stock.ticker} Close Price`,
            data: closePrices,
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139, 92, 246, 0.05)',
            borderWidth: 2,
            fill: true,
            tension: 0.1,
            pointRadius: activeIndicators.candlestick ? 2 : 0,
            pointHoverRadius: 4
        }];

        // Add SMA
        if (activeIndicators.sma) {
            const sma = calculateSMA(closePrices, 20);
            datasets.push({
                label: 'SMA (20)',
                data: sma,
                borderColor: '#eab308', // Amber
                borderWidth: 1.5,
                fill: false,
                pointRadius: 0
            });
        }

        // Add EMA
        if (activeIndicators.ema) {
            const ema = calculateEMA(closePrices, 12);
            datasets.push({
                label: 'EMA (12)',
                data: ema,
                borderColor: '#06b6d4', // Cyan
                borderWidth: 1.5,
                fill: false,
                pointRadius: 0
            });
        }

        // Draw Support/Resistance as annotations (using basic datasets)
        if (activeIndicators.supRes) {
            let supports, resistances;
            if (stock.ticker === 'RELIANCE') {
                supports = [2950, 2915];
                resistances = [3080, 3140];
            } else {
                const levels = calculateSupportResistance(closePrices);
                supports = levels.supports;
                resistances = levels.resistances;
            }
            supports.forEach((sup, idx) => {
                datasets.push({
                    label: `Support ${idx+1} (${currency}${sup})`,
                    data: new Array(closePrices.length).fill(sup),
                    borderColor: 'rgba(16, 185, 129, 0.4)', // Faded green
                    borderWidth: 1,
                    borderDash: [5, 5],
                    fill: false,
                    pointRadius: 0
                });
            });
            resistances.forEach((res, idx) => {
                datasets.push({
                    label: `Resistance ${idx+1} (${currency}${res})`,
                    data: new Array(closePrices.length).fill(res),
                    borderColor: 'rgba(244, 63, 94, 0.4)', // Faded red
                    borderWidth: 1,
                    borderDash: [5, 5],
                    fill: false,
                    pointRadius: 0
                });
            });
        }

        chartInstance = new Chart(mainCtx, {
            type: 'line',
            data: { labels, datasets },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#94a3b8', font: { size: 10 } }
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255,255,255,0.02)' },
                        ticks: { color: '#64748b', font: { size: 9 } }
                    },
                    y: {
                        grid: { color: 'rgba(255,255,255,0.03)' },
                        ticks: { color: '#64748b' }
                    }
                }
            }
        });

        // 2. Draw RSI Chart
        if (activeIndicators.rsi) {
            const rsiCtx = document.getElementById('rsiStockChart').getContext('2d');
            if (rsiChartInstance) rsiChartInstance.destroy();

            const rsiValues = calculateRSI(closePrices);

            rsiChartInstance = new Chart(rsiCtx, {
                type: 'line',
                data: {
                    labels,
                    datasets: [
                        {
                            label: 'RSI (14)',
                            data: rsiValues,
                            borderColor: '#a855f7',
                            borderWidth: 1.5,
                            fill: false,
                            pointRadius: 0
                        },
                        {
                            label: 'Overbought (70)',
                            data: new Array(closePrices.length).fill(70),
                            borderColor: 'rgba(244, 63, 94, 0.25)',
                            borderWidth: 1,
                            borderDash: [3, 3],
                            fill: false,
                            pointRadius: 0
                        },
                        {
                            label: 'Oversold (30)',
                            data: new Array(closePrices.length).fill(30),
                            borderColor: 'rgba(16, 185, 129, 0.25)',
                            borderWidth: 1,
                            borderDash: [3, 3],
                            fill: false,
                            pointRadius: 0
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { display: false },
                        y: {
                            min: 10, max: 90,
                            ticks: { color: '#64748b', stepSize: 20 }
                        }
                    }
                }
            });
        }

        // 3. Draw MACD Chart
        if (activeIndicators.macd) {
            const macdCtx = document.getElementById('macdStockChart').getContext('2d');
            if (macdChartInstance) macdChartInstance.destroy();

            const macdData = calculateMACD(closePrices);

            macdChartInstance = new Chart(macdCtx, {
                type: 'line',
                data: {
                    labels,
                    datasets: [
                        {
                            label: 'MACD Line',
                            data: macdData.macdLine,
                            borderColor: '#3b82f6',
                            borderWidth: 1.2,
                            fill: false,
                            pointRadius: 0
                        },
                        {
                            label: 'Signal Line',
                            data: macdData.signalLine,
                            borderColor: '#f97316',
                            borderWidth: 1.2,
                            fill: false,
                            pointRadius: 0
                        },
                        {
                            type: 'bar',
                            label: 'Histogram',
                            data: macdData.histogram,
                            backgroundColor: macdData.histogram.map(h => h >= 0 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(244, 63, 94, 0.3)'),
                            borderWidth: 0,
                            pointRadius: 0
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { display: false },
                        y: { ticks: { color: '#64748b' } }
                    }
                }
            });
        }
    }

    updateDetailsLayout();
}

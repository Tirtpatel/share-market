import { LocalDatabase } from '../../database/db.js';

const db = new LocalDatabase();

// Cache to store generated historical data so it's consistent during a session
const historyCache = {};

export function getStocks() {
    return db.getStocks();
}

/**
 * Generates historical stock data using a seeded random walk
 * to ensure charts look natural and are consistent for the ticker.
 */
export function getStockHistory(ticker, days = 60) {
    const cleanTicker = ticker.toUpperCase();
    const cacheKey = `${cleanTicker}_${days}`;
    
    if (historyCache[cacheKey]) {
        return historyCache[cacheKey];
    }

    const stocks = db.getStocks();
    const stock = stocks.find(s => s.ticker === cleanTicker);
    if (!stock) throw new Error('Stock not found');

    const basePrice = stock.basePrice;
    const history = [];
    let currentPrice = basePrice;
    
    // Seeded random based on ticker character codes for consistency
    let seed = 0;
    for (let i = 0; i < cleanTicker.length; i++) {
        seed += cleanTicker.charCodeAt(i);
    }
    const rand = () => {
        const x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    };

    const today = new Date();
    
    for (let i = days; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        
        // Skip weekends
        if (date.getDay() === 0 || date.getDay() === 6) continue;

        const dateStr = date.toISOString().split('T')[0];

        // Random walk change
        const changePercent = (rand() - 0.49) * 0.03; // Slight upward bias
        const prevClose = currentPrice;
        currentPrice = currentPrice * (1 + changePercent);
        
        const dailyRange = currentPrice * 0.025 * rand();
        const open = prevClose;
        const close = currentPrice;
        const high = Math.max(open, close) + dailyRange * rand();
        const low = Math.min(open, close) - dailyRange * rand();
        const volume = Math.floor(100000 + rand() * 900000);

        history.push({
            date: dateStr,
            open: Number(open.toFixed(2)),
            high: Number(high.toFixed(2)),
            low: Number(low.toFixed(2)),
            close: Number(close.toFixed(2)),
            volume
        });
    }
    
    // Shift RELIANCE history so the last close is exactly 2995.80
    if (cleanTicker === 'RELIANCE' && history.length > 0) {
        const targetClose = 2995.80;
        const diff = targetClose - history[history.length - 1].close;
        for (let i = 0; i < history.length; i++) {
            history[i].open = Number((history[i].open + diff).toFixed(2));
            history[i].high = Number((history[i].high + diff).toFixed(2));
            history[i].low = Number((history[i].low + diff).toFixed(2));
            history[i].close = Number((history[i].close + diff).toFixed(2));
        }
    }

    historyCache[cacheKey] = history;
    return history;
}

/**
 * Generates a simulated live price tick.
 */
export function getLivePriceTicks(ticker) {
    const history = getStockHistory(ticker, 1);
    const lastClose = history[history.length - 1].close;
    
    // Random fluctuation: +/- 0.25%
    const change = (Math.random() - 0.5) * 0.005;
    const nextPrice = Number((lastClose * (1 + change)).toFixed(2));
    
    // Save updated base price in DB
    const pricesMap = {};
    pricesMap[ticker.toUpperCase()] = nextPrice;
    db.updateStockPrices(pricesMap);
    
    return {
        ticker: ticker.toUpperCase(),
        price: nextPrice,
        changePercent: Number((change * 100).toFixed(2)),
        timestamp: new Date().toLocaleTimeString()
    };
}

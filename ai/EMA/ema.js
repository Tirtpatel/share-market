import { calculateSMA } from '../SMA/sma.js';

/**
 * Exponential Moving Average (EMA)
 * @param {number[]} prices - Array of historical prices.
 * @param {number} period - Number of periods (default 12).
 * @returns {number[]} Array of EMA values (null for first period-1 items).
 */
export function calculateEMA(prices, period = 12) {
    const ema = [];
    if (prices.length < period) {
        return prices.map(() => null);
    }
    
    // First EMA is the SMA of the initial period
    const sma = calculateSMA(prices, period);
    const k = 2 / (period + 1);
    
    for (let i = 0; i < prices.length; i++) {
        if (i < period - 1) {
            ema.push(null);
        } else if (i === period - 1) {
            ema.push(sma[i]);
        } else {
            const currentEma = prices[i] * k + ema[i - 1] * (1 - k);
            ema.push(Number(currentEma.toFixed(2)));
        }
    }
    return ema;
}

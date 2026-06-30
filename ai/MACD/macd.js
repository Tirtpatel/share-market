import { calculateEMA } from '../EMA/ema.js';

/**
 * Moving Average Convergence Divergence (MACD)
 * @param {number[]} prices - Array of historical prices.
 * @returns {object} Object containing MACDLine, SignalLine, and Histogram arrays.
 */
export function calculateMACD(prices) {
    const ema12 = calculateEMA(prices, 12);
    const ema26 = calculateEMA(prices, 26);
    
    const macdLine = [];
    for (let i = 0; i < prices.length; i++) {
        if (ema12[i] === null || ema26[i] === null) {
            macdLine.push(null);
        } else {
            macdLine.push(Number((ema12[i] - ema26[i]).toFixed(4)));
        }
    }
    
    // Signal Line is 9-day EMA of the MACD Line
    // We filter nulls to compute EMA, then realign
    const nonNullStartIndex = macdLine.findIndex(val => val !== null);
    const validMacd = macdLine.slice(nonNullStartIndex);
    const validSignal = calculateEMA(validMacd, 9);
    
    const signalLine = new Array(nonNullStartIndex).fill(null).concat(validSignal);
    
    const histogram = [];
    for (let i = 0; i < prices.length; i++) {
        if (macdLine[i] === null || signalLine[i] === null) {
            histogram.push(null);
        } else {
            histogram.push(Number((macdLine[i] - signalLine[i]).toFixed(4)));
        }
    }
    
    return {
        macdLine,
        signalLine,
        histogram
    };
}

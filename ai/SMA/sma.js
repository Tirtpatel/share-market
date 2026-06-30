/**
 * Simple Moving Average (SMA)
 * Calculates the average price over a specified period.
 * @param {number[]} prices - Array of historical prices.
 * @param {number} period - Number of periods (default 14).
 * @returns {number[]} Array of SMA values (null for first period-1 items).
 */
export function calculateSMA(prices, period = 14) {
    const sma = [];
    for (let i = 0; i < prices.length; i++) {
        if (i < period - 1) {
            sma.push(null);
        } else {
            let sum = 0;
            for (let j = 0; j < period; j++) {
                sum += prices[i - j];
            }
            sma.push(Number((sum / period).toFixed(2)));
        }
    }
    return sma;
}

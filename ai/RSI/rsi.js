/**
 * Relative Strength Index (RSI)
 * @param {number[]} prices - Array of historical prices.
 * @param {number} period - Number of periods (default 14).
 * @returns {number[]} Array of RSI values (null for first period items).
 */
export function calculateRSI(prices, period = 14) {
    const rsi = [];
    if (prices.length <= period) {
        return prices.map(() => null);
    }
    
    let gains = [];
    let losses = [];
    
    // Calculate differences
    for (let i = 1; i < prices.length; i++) {
        const diff = prices[i] - prices[i - 1];
        gains.push(diff > 0 ? diff : 0);
        losses.push(diff < 0 ? -diff : 0);
    }
    
    // Pad RSI array with null for the first `period` elements
    for (let i = 0; i <= period; i++) {
        rsi.push(null);
    }
    
    // First averages
    let avgGain = gains.slice(0, period).reduce((a, b) => a + b, 0) / period;
    let avgLoss = losses.slice(0, period).reduce((a, b) => a + b, 0) / period;
    
    // First RSI value
    let rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsi.push(Number((100 - 100 / (1 + rs)).toFixed(2)));
    
    // Wilders smoothing for remaining periods
    for (let i = period; i < gains.length; i++) {
        avgGain = (avgGain * (period - 1) + gains[i]) / period;
        avgLoss = (avgLoss * (period - 1) + losses[i]) / period;
        
        rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
        rsi.push(Number((100 - 100 / (1 + rs)).toFixed(2)));
    }
    
    return rsi;
}

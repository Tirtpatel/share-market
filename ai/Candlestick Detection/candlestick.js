/**
 * Candlestick Pattern Detection
 * Detects common candlestick patterns (Doji, Hammer, Shooting Star, Engulfing).
 * @param {object[]} ohlc - Array of OHLC objects { open, high, low, close }.
 * @returns {object[]} Array of objects with { index, patternName, type: 'bullish'|'bearish'|'neutral' }
 */
export function detectCandlestickPatterns(ohlc) {
    const patterns = [];
    if (ohlc.length < 2) return patterns;

    for (let i = 1; i < ohlc.length; i++) {
        const prev = ohlc[i - 1];
        const curr = ohlc[i];

        const prevBody = Math.abs(prev.close - prev.open);
        const currBody = Math.abs(curr.close - curr.open);
        const currRange = curr.high - curr.low;

        // 1. Doji Detection (Body is less than 10% of total range)
        if (currRange > 0 && currBody / currRange < 0.1) {
            patterns.push({
                index: i,
                patternName: 'Doji',
                type: 'neutral',
                description: 'Indicates market indecision. Possible trend reversal.'
            });
            continue;
        }

        // 2. Hammer Detection (Bullish: small body at top, lower shadow >= 2x body, upper shadow very small)
        const lowerShadow = Math.min(curr.open, curr.close) - curr.low;
        const upperShadow = curr.high - Math.max(curr.open, curr.close);
        if (currBody > 0 && lowerShadow >= 2 * currBody && upperShadow <= 0.1 * currRange) {
            patterns.push({
                index: i,
                patternName: 'Hammer',
                type: 'bullish',
                description: 'Bullish reversal pattern. Buyers pushed price up from lows.'
            });
            continue;
        }

        // 3. Shooting Star Detection (Bearish: small body at bottom, upper shadow >= 2x body, lower shadow very small)
        if (currBody > 0 && upperShadow >= 2 * currBody && lowerShadow <= 0.1 * currRange) {
            patterns.push({
                index: i,
                patternName: 'Shooting Star',
                type: 'bearish',
                description: 'Bearish reversal pattern. Sellers rejected intraday highs.'
            });
            continue;
        }

        // 4. Engulfing Patterns
        const prevIsRed = prev.close < prev.open;
        const currIsGreen = curr.close > curr.open;
        
        // Bullish Engulfing (Red followed by larger Green body that engulfs it)
        if (prevIsRed && currIsGreen && curr.close > prev.open && curr.open < prev.close) {
            patterns.push({
                index: i,
                patternName: 'Bullish Engulfing',
                type: 'bullish',
                description: 'Strong bullish reversal. Buyers completely overtook sellers.'
            });
            continue;
        }

        // Bearish Engulfing (Green followed by larger Red body that engulfs it)
        if (!prevIsRed && !currIsGreen && curr.close < prev.open && curr.open > prev.close) {
            patterns.push({
                index: i,
                patternName: 'Bearish Engulfing',
                type: 'bearish',
                description: 'Strong bearish reversal. Sellers completely overtook buyers.'
            });
            continue;
        }
    }

    return patterns;
}

/**
 * Support and Resistance Levels
 * Identifies local peaks (resistance) and troughs (support) within a rolling window,
 * then clusters them to find the most significant levels.
 * @param {number[]} prices - Array of historical close prices.
 * @param {number} window - Lookaround window size (default 10).
 * @returns {object} Object containing { supports: number[], resistances: number[] }.
 */
export function calculateSupportResistance(prices, window = 10) {
    if (prices.length < window * 2) {
        // Return simple min/max if not enough data
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        return { supports: [min], resistances: [max] };
    }

    const rawSupports = [];
    const rawResistances = [];

    // Find local minima and maxima
    for (let i = window; i < prices.length - window; i++) {
        const val = prices[i];
        let isMin = true;
        let isMax = true;

        for (let j = i - window; j <= i + window; j++) {
            if (prices[j] < val) isMax = false;
            if (prices[j] > val) isMin = false;
        }

        if (isMin) rawSupports.push(val);
        if (isMax) rawResistances.push(val);
    }

    // Cluster levels that are within 1.5% of each other
    const cluster = (levels) => {
        if (levels.length === 0) return [];
        levels.sort((a, b) => a - b);
        const clustered = [];
        let currentGroup = [levels[0]];

        for (let i = 1; i < levels.length; i++) {
            const last = currentGroup[currentGroup.length - 1];
            if ((levels[i] - last) / last < 0.015) {
                currentGroup.push(levels[i]);
            } else {
                // Average the group
                const avg = currentGroup.reduce((a, b) => a + b, 0) / currentGroup.length;
                clustered.push(Number(avg.toFixed(2)));
                currentGroup = [levels[i]];
            }
        }
        const avg = currentGroup.reduce((a, b) => a + b, 0) / currentGroup.length;
        clustered.push(Number(avg.toFixed(2)));
        return clustered;
    };

    // Return the top 3 strongest support and resistance levels
    const supports = cluster(rawSupports).slice(0, 3);
    const resistances = cluster(rawResistances).slice(-3);

    return {
        supports: supports.length > 0 ? supports : [Number(Math.min(...prices).toFixed(2))],
        resistances: resistances.length > 0 ? resistances : [Number(Math.max(...prices).toFixed(2))]
    };
}

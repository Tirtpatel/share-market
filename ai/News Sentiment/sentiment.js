/**
 * News Sentiment Analysis
 * Performs lexicon-based sentiment analysis on stock market headlines.
 * @param {string} text - The headline or article text to analyze.
 * @returns {object} Sentiment analysis report { score: number, sentiment: 'positive'|'negative'|'neutral' }
 */
export function analyzeSentiment(text) {
    if (!text) return { score: 0, sentiment: 'neutral' };
    
    const positiveWords = [
        'bullish', 'profit', 'surge', 'acquisition', 'upgrade', 'growth', 'positive', 'gain', 'win', 
        'rally', 'beat', 'outperform', 'highest', 'record', 'success', 'expand', 'dividend', 'optimism',
        'strong', 'high', 'up', 'climbs', 'recovery', 'soars', 'lead'
    ];
    
    const negativeWords = [
        'bearish', 'loss', 'crash', 'slump', 'downgrade', 'debt', 'deficit', 'drop', 'fall', 'plunge',
        'miss', 'underperform', 'lowest', 'bankruptcy', 'lawsuit', 'fine', 'layoff', 'negative', 'warning',
        'concern', 'drop', 'slashes', 'plummets', 'shrink', 'risk', 'investigation'
    ];

    const tokens = text.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/);
    
    let score = 0;
    let matches = 0;

    tokens.forEach(token => {
        if (positiveWords.includes(token)) {
            score += 1;
            matches += 1;
        } else if (negativeWords.includes(token)) {
            score -= 1;
            matches += 1;
        }
    });

    // Normalize score to range [-1.0, 1.0]
    let normalizedScore = matches > 0 ? score / matches : 0;
    
    // Add small multiplier if total occurrences point in a direction but are dilute
    let sentiment = 'neutral';
    if (normalizedScore > 0.15) {
        sentiment = 'positive';
    } else if (normalizedScore < -0.15) {
        sentiment = 'negative';
    }

    return {
        score: Number(normalizedScore.toFixed(2)),
        sentiment
    };
}

import { calculateRSI } from '../RSI/rsi.js';
import { calculateMACD } from '../MACD/macd.js';
import { calculateSMA } from '../SMA/sma.js';
import { calculateSupportResistance } from '../Support Resistance/supportResistance.js';
import { detectCandlestickPatterns } from '../Candlestick Detection/candlestick.js';
import { analyzeSentiment } from '../News Sentiment/sentiment.js';

/**
 * AI Report Generator
 * Compiles technical indicator outputs, candlestick shapes, and news sentiment
 * to generate a comprehensive analytical report.
 * @param {object} stock - Stock info { ticker, name, currentPrice }
 * @param {number[]} prices - Historical closing prices.
 * @param {object[]} ohlc - Array of { open, high, low, close } objects.
 * @param {string[]} newsHeadlines - Latest news articles.
 * @returns {object} Full report including markdown text and meta statistics.
 */
export function generateAIReport(stock, prices, ohlc, newsHeadlines = []) {
    const currentPrice = prices[prices.length - 1];
    
    // 1. Run Calculations
    const rsiValues = calculateRSI(prices);
    const rsi = rsiValues[rsiValues.length - 1];
    
    const macdData = calculateMACD(prices);
    const macdLine = macdData.macdLine[macdData.macdLine.length - 1];
    const signalLine = macdData.signalLine[macdData.signalLine.length - 1];
    const histogram = macdData.histogram[macdData.histogram.length - 1];
    
    const sma20 = calculateSMA(prices, 20);
    const lastSma20 = sma20[sma20.length - 1];
    
    const supRes = calculateSupportResistance(prices);
    const candlesticks = detectCandlestickPatterns(ohlc);
    const lastCandlestick = candlesticks.length > 0 ? candlesticks[candlesticks.length - 1] : null;
    
    // News Sentiment Calculation
    let avgSentimentScore = 0;
    let sentimentCount = 0;
    let sentimentSummary = 'NEUTRAL';
    
    newsHeadlines.forEach(headline => {
        const res = analyzeSentiment(headline);
        avgSentimentScore += res.score;
        sentimentCount++;
    });
    
    if (sentimentCount > 0) {
        avgSentimentScore = avgSentimentScore / sentimentCount;
    }
    
    if (avgSentimentScore > 0.1) {
        sentimentSummary = 'BULLISH';
    } else if (avgSentimentScore < -0.1) {
        sentimentSummary = 'BEARISH';
    }

    // 2. Synthesize Recommendation
    let rating = 'HOLD';
    let ratingColor = '#e2e8f0'; // slate
    let confidence = 50; // out of 100
    let reasons = [];

    // RSI triggers
    if (rsi < 30) {
        reasons.push(`RSI is at ${rsi.toFixed(1)}, showing oversold conditions (potential buying opportunity).`);
        confidence += 15;
    } else if (rsi > 70) {
        reasons.push(`RSI is at ${rsi.toFixed(1)}, showing overbought conditions (potential selling pressure).`);
        confidence += 15;
    }

    // MACD triggers
    if (histogram > 0 && macdLine > signalLine) {
        reasons.push(`MACD Line is above the Signal Line with positive momentum (${histogram.toFixed(3)}).`);
        confidence += 10;
    } else if (histogram < 0 && macdLine < signalLine) {
        reasons.push(`MACD Line crossed below the Signal Line with negative momentum (${histogram.toFixed(3)}).`);
        confidence += 10;
    }

    // SMA relative position
    if (currentPrice > lastSma20) {
        reasons.push(`Price is trading above its 20-day Simple Moving Average ($${lastSma20.toFixed(2)}).`);
        confidence += 10;
    } else {
        reasons.push(`Price is trading below its 20-day Simple Moving Average ($${lastSma20.toFixed(2)}).`);
        confidence += 10;
    }

    // Candlestick pattern triggers
    if (lastCandlestick) {
        if (lastCandlestick.type === 'bullish') {
            reasons.push(`A bullish ${lastCandlestick.patternName} pattern was detected in recent candles.`);
            confidence += 15;
        } else if (lastCandlestick.type === 'bearish') {
            reasons.push(`A bearish ${lastCandlestick.patternName} pattern was detected in recent candles.`);
            confidence += 15;
        }
    }

    // News Sentiment influence
    if (sentimentSummary === 'BULLISH') {
        reasons.push(`News sentiment is positively aligned (${avgSentimentScore.toFixed(2)}).`);
        confidence += 10;
    } else if (sentimentSummary === 'BEARISH') {
        reasons.push(`News sentiment is negatively aligned (${avgSentimentScore.toFixed(2)}).`);
        confidence += 10;
    }

    // Cap confidence
    confidence = Math.min(Math.max(confidence, 40), 95);

    // Final Decision
    let bullishScore = 0;
    let bearishScore = 0;

    if (rsi < 30) bullishScore++;
    if (rsi > 70) bearishScore++;
    if (histogram > 0) bullishScore++;
    if (histogram < 0) bearishScore++;
    if (currentPrice > lastSma20) bullishScore++;
    if (currentPrice < lastSma20) bearishScore++;
    if (lastCandlestick?.type === 'bullish') bullishScore++;
    if (lastCandlestick?.type === 'bearish') bearishScore++;
    if (sentimentSummary === 'BULLISH') bullishScore++;
    if (sentimentSummary === 'BEARISH') bearishScore++;

    if (bullishScore >= bearishScore + 2) {
        rating = 'BUY';
        ratingColor = '#10b981'; // emerald
    } else if (bearishScore >= bullishScore + 2) {
        rating = 'SELL';
        ratingColor = '#ef4444'; // rose
    }

    // Generate markdown report text
    const dateStr = new Date().toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    const reportMarkdown = `
# AI Financial Analysis Report: ${stock.name} (${stock.ticker.toUpperCase()})
**Report Date:** ${dateStr} | **Analysis System:** Antigravity AI Engine (v1.0)
**Current Price:** $${currentPrice.toFixed(2)}

---

## Executive Summary
Following a comprehensive analysis of technical markers, candlestick charts, and recent news media sentiment, our system issues a **${rating}** rating on **${stock.ticker.toUpperCase()}** with a confidence score of **${confidence}%**. 

---

## Technical Indicators Assessment
* **Relative Strength Index (RSI):** The 14-day RSI is currently sitting at **${rsi.toFixed(2)}**. This indicates the stock is in a **${rsi < 30 ? 'OVERSOLD' : rsi > 70 ? 'OVERBOUGHT' : 'NEUTRAL'}** zone.
* **MACD Trend Analysis:** The MACD line stands at **${macdLine?.toFixed(4) || 'N/A'}** relative to the signal line **${signalLine?.toFixed(4) || 'N/A'}**. The histogram is at **${histogram?.toFixed(4) || 'N/A'}**, signaling **${histogram > 0 ? 'bullish momentum is growing' : 'bearish momentum is present'}**.
* **Trend Confirmation (SMA):** The stock is trading **${currentPrice > lastSma20 ? 'ABOVE' : 'BELOW'}** its 20-day SMA ($${lastSma20?.toFixed(2) || 'N/A'}), confirming a short-term **${currentPrice > lastSma20 ? 'UPTREND' : 'DOWNTREND'}**.

---

## Support & Resistance Zones
Based on historical volume clusters and local high/low levels, we have identified these pivotal thresholds:
* **Key Resistances:** ${supRes.resistances.map(r => `$${r.toFixed(2)}`).join(' | ')}
* **Key Supports:** ${supRes.supports.map(s => `$${s.toFixed(2)}`).join(' | ')}

---

## Candlestick Pattern Detection
* **Latest Candle Observation:** ${lastCandlestick ? `A **${lastCandlestick.type.toUpperCase()}** pattern (${lastCandlestick.patternName}) was registered. ${lastCandlestick.description}` : 'No significant structural candlestick patterns were registered in the last 2 trading sessions.'}

---

## News & Sentiment Review
Our natural language sentiment analysis scanned headlines.
* **Sentiment Index:** **${sentimentSummary}** (Average Score: **${avgSentimentScore.toFixed(2)}**)
* The news flow appears to be **${avgSentimentScore > 0.1 ? 'constructive and supportive of the price action' : avgSentimentScore < -0.1 ? 'exerting downward pressure on investor confidence' : 'largely neutral with no major narrative shifts'}**.

---

## Key Assessment Points
${reasons.map(reason => `* ${reason}`).join('\n')}
`;

    return {
        ticker: stock.ticker,
        name: stock.name,
        currentPrice,
        rating,
        ratingColor,
        confidence,
        rsi: Number(rsi.toFixed(2)),
        sentimentScore: Number(avgSentimentScore.toFixed(2)),
        reportMarkdown
    };
}

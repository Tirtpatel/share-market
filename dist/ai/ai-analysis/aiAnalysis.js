import { getAIReport } from '../../../backend/AI Analysis API/aiApi.js';
import { getStocks } from '../../../backend/Stock API/stockApi.js';
import { getCurrentUser } from '../../../backend/Authentication/auth.js';

export function renderAIAnalysis(container) {
    const user = getCurrentUser();
    
    // Pro check: Only pro or enterprise can access AI Analysis reports
    if (!user) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px;">Sign in Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please login to access the AI Stock Report Generator.</p>
                <a href="#login" class="btn btn-primary">Login Now</a>
            </div>
        `;
        return;
    }
    
    if (user.tier === 'free') {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px; color: var(--color-warning);">Upgrade Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">The AI Report Generator is exclusive to Pro and Ultra Pro plans.</p>
                <a href="#pricing" class="btn btn-primary">Explore Pricing Plans</a>
            </div>
        `;
        return;
    }

    const stocks = getStocks();

    container.innerHTML = `
        <div style="margin-bottom: 32px;">
            <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">AI Analyst Engine</h1>
            <p style="color: var(--text-secondary);">Combine real-time mathematical indicators, market patterns, and sentiment indices into an executive research report.</p>
        </div>

        <div class="card" style="margin-bottom: 32px;">
            <div class="card-title">Select Asset to Analyze</div>
            <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
                <div class="form-group" style="margin-bottom: 0; min-width: 250px;">
                    <select id="analysisTickerSelect" style="width: 100%;">
                        ${stocks.map(s => `<option value="${s.ticker}">${s.ticker} - ${s.name}</option>`).join('')}
                    </select>
                </div>
                <button class="btn btn-primary" id="generateReportBtn" style="height: 46px;">
                    <i data-lucide="cpu"></i> Run AI Analysis
                </button>
            </div>
        </div>

        <div id="analysisOutputContainer">
            <!-- Reports render here -->
            <div style="text-align: center; padding: 60px 20px; color: var(--text-muted);">
                <i data-lucide="line-chart" style="width: 48px; height: 48px; stroke-width: 1; margin-bottom: 16px;"></i>
                <p>Choose a stock from the dropdown above and run analysis to generate report.</p>
            </div>
        </div>
    `;

    lucide.createIcons();

    document.getElementById('generateReportBtn').addEventListener('click', () => {
        const select = document.getElementById('analysisTickerSelect');
        const ticker = select.value;
        const out = document.getElementById('analysisOutputContainer');

        // Show spinner
        out.innerHTML = `
            <div class="card" style="text-align: center; padding: 80px 20px;">
                <div class="spinner" style="margin: 0 auto 24px auto;"></div>
                <h3 style="font-family: var(--font-heading); margin-bottom: 8px;">Assembling AI Financial Report...</h3>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">Running technical formulas, parsing media indices, and rendering candlestick matrices.</p>
            </div>
        `;

        setTimeout(() => {
            try {
                const report = getAIReport(ticker);
                
                // Convert markdown headers to styled HTML
                let formattedHtml = report.reportMarkdown
                    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
                    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
                    .replace(/^---$/gim, '<hr>')
                    .replace(/^\* (.*$)/gim, '<li>$1</li>')
                    .replace(/^- (.*$)/gim, '<li>$1</li>')
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\*(.*?)\*/g, '<em>$1</em>');
                
                // Wrap double li instances
                formattedHtml = formattedHtml.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');

                out.innerHTML = `
                    <div class="grid-container" style="margin-bottom: 24px;">
                        <!-- Decison gauge card -->
                        <div class="card" style="grid-column: span 4; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;">
                            <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 12px;">AI Core Verdict</div>
                            <div style="font-family: var(--font-heading); font-size: 3rem; font-weight: 800; color: ${report.ratingColor}; text-shadow: 0 0 20px ${report.ratingColor}40;">
                                ${report.rating}
                            </div>
                            <span class="badge" style="background-color: var(--bg-tertiary); margin-top: 12px; font-size: 0.8rem; padding: 6px 12px;">
                                Confidence Score: ${report.confidence}%
                            </span>
                        </div>

                        <!-- Technical Markers overview -->
                        <div class="card" style="grid-column: span 4; display: flex; flex-direction: column; justify-content: center;">
                            <div class="card-title" style="margin-bottom: 12px;">Market Momentum</div>
                            <div style="display: flex; flex-direction: column; gap: 8px;">
                                <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                                    <span style="color: var(--text-secondary);">Relative Strength (RSI)</span>
                                    <strong style="color: ${report.rsi < 30 ? 'var(--color-up)' : report.rsi > 70 ? 'var(--color-down)' : 'white'};">${report.rsi}</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                                    <span style="color: var(--text-secondary);">RSI Stance</span>
                                    <strong>${report.rsi < 30 ? 'OVERSOLD' : report.rsi > 70 ? 'OVERBOUGHT' : 'NEUTRAL'}</strong>
                                </div>
                            </div>
                        </div>

                        <!-- Sentiment Summary -->
                        <div class="card" style="grid-column: span 4; display: flex; flex-direction: column; justify-content: center;">
                            <div class="card-title" style="margin-bottom: 12px;">Media Consensus</div>
                            <div style="display: flex; flex-direction: column; gap: 8px;">
                                <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                                    <span style="color: var(--text-secondary);">Sentiment Index</span>
                                    <strong style="color: ${report.sentimentScore > 0.1 ? 'var(--color-up)' : report.sentimentScore < -0.1 ? 'var(--color-down)' : 'white'};">${report.sentimentScore.toFixed(2)}</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                                    <span style="color: var(--text-secondary);">News Sentiment</span>
                                    <strong>${report.sentimentScore > 0.1 ? 'BULLISH' : report.sentimentScore < -0.1 ? 'BEARISH' : 'NEUTRAL'}</strong>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Main Report Text -->
                    <div class="card">
                        <div class="ai-report-output">
                            ${formattedHtml}
                        </div>
                    </div>
                `;
            } catch (err) {
                out.innerHTML = `
                    <div class="card" style="color: var(--color-down); background: var(--color-down-glow); border: 1px solid var(--color-down); text-align: center; padding: 40px;">
                        <h3>Report Generation Failed</h3>
                        <p style="margin-top: 8px;">${err.message}</p>
                    </div>
                `;
            }
        }, 1200);
    });
}

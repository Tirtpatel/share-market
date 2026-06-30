export function renderHome(container) {
    container.innerHTML = `
        <div class="hero-section">
            <h1>Trade Smarter with <span>AI-Generated Analytics</span></h1>
            <p>AlphaPulse combines real-time technical analysis markers (RSI, MACD, Moving Averages), candlestick structure diagnostics, and media sentiment to deliver institutional-grade stock intelligence.</p>
            <div style="display: flex; gap: 16px; justify-content: center;">
                <button class="btn btn-primary" id="heroStartBtn">Launch Live Terminal</button>
                <a href="#pricing" class="btn btn-secondary">Explore Plans</a>
            </div>
        </div>

        <div class="feature-cards">
            <div class="feature-card">
                <div class="icon-box"><i data-lucide="trending-up"></i></div>
                <h3>Technical indicators</h3>
                <p>Real-time calculation of SMA, EMA, RSI, and MACD overlays. Plot multiple indicators simultaneously on interactive custom charts.</p>
            </div>
            <div class="feature-card">
                <div class="icon-box"><i data-lucide="cpu"></i></div>
                <h3>Candlestick Recognition</h3>
                <p>Automated algorithms identify Hammer, Shooting Star, Doji, and Engulfing candlestick structures immediately as they form.</p>
            </div>
            <div class="feature-card">
                <div class="icon-box"><i data-lucide="message-square"></i></div>
                <h3>News Sentiment</h3>
                <p>Natural Language processing scans recent reports and feeds, assigning sentiment tags to quantify market opinions.</p>
            </div>
        </div>
        
        <div style="margin-top: 80px; text-align: center;">
            <h2 style="font-family: var(--font-heading); margin-bottom: 12px; font-size: 1.8rem;">Supported Assets</h2>
            <p style="color: var(--text-secondary); max-width: 500px; margin: 0 auto 32px auto; font-size: 0.9rem;">
                Scan, trade, and generate AI insights on leading technology, automotive, and semiconductor giants.
            </p>
            
            <div class="grid-container" style="justify-content: center; gap: 16px;">
                <div style="background-color: var(--bg-secondary); border: 1px solid var(--border-color); padding: 12px 24px; border-radius: 12px; font-weight: 600;">AAPL</div>
                <div style="background-color: var(--bg-secondary); border: 1px solid var(--border-color); padding: 12px 24px; border-radius: 12px; font-weight: 600;">MSFT</div>
                <div style="background-color: var(--bg-secondary); border: 1px solid var(--border-color); padding: 12px 24px; border-radius: 12px; font-weight: 600;">NVDA</div>
                <div style="background-color: var(--bg-secondary); border: 1px solid var(--border-color); padding: 12px 24px; border-radius: 12px; font-weight: 600;">TSLA</div>
                <div style="background-color: var(--bg-secondary); border: 1px solid var(--border-color); padding: 12px 24px; border-radius: 12px; font-weight: 600;">GOOGL</div>
            </div>
        </div>
    `;
    
    // Initialize icons
    lucide.createIcons();

    // Event listener
    document.getElementById('heroStartBtn').addEventListener('click', () => {
        window.location.hash = '#market';
    });
}

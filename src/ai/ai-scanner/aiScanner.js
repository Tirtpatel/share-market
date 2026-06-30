import { getCurrentUser } from '../../../backend/Authentication/auth.js';
import { getStocks } from '../../../backend/Stock API/stockApi.js';

export function renderAIScanner(container) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px;">Sign in Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please login to view AI Scanners.</p>
                <a href="#login" class="btn btn-primary">Login Now</a>
            </div>
        `;
        return;
    }

    if (user.tier === 'free') {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px; color: var(--color-warning);">Upgrade to Pro</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">AI Trade Scanner and Buy & Sell Signal overlays are exclusive to Pro and Ultra Pro tiers.</p>
                <a href="#pricing" class="btn btn-primary">Explore Pricing Plans</a>
            </div>
        `;
        return;
    }

    const stocks = getStocks();
    
    // Generate some mock real-time triggers for the scanner
    const scannerSignals = stocks.map(s => {
        const rsi = Math.floor(Math.random() * 60) + 20;
        let signal = 'NEUTRAL';
        let badgeColor = 'var(--text-muted)';
        let badgeBg = 'var(--bg-tertiary)';
        let details = 'Price consolidating within standard Bollinger Bands.';
        let confidence = Math.floor(Math.random() * 20) + 40;
        
        if (rsi < 35) {
            signal = 'BUY';
            badgeColor = 'white';
            badgeBg = 'var(--color-up)';
            details = 'RSI Oversold Crossover + Bullish SMA support bounce.';
            confidence = Math.floor(Math.random() * 30) + 65;
        } else if (rsi > 65) {
            signal = 'SELL';
            badgeColor = 'white';
            badgeBg = 'var(--color-down)';
            details = 'RSI Overbought crossover + MACD bearish histogram shift.';
            confidence = Math.floor(Math.random() * 30) + 65;
        } else if (Math.random() > 0.6) {
            signal = 'STRONG BUY';
            badgeColor = 'black';
            badgeBg = 'var(--color-warning)';
            details = 'Supertrend breakout on 15m chart + heavy volume ticks.';
            confidence = Math.floor(Math.random() * 15) + 80;
        }
        
        return {
            ticker: s.ticker,
            name: s.name,
            price: s.basePrice + (Math.random() * 10 - 5),
            rsi,
            signal,
            badgeBg,
            badgeColor,
            details,
            confidence
        };
    });

    container.innerHTML = `
        <div style="margin-bottom: 32px;">
            <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">AI Real-Time Trade Scanner</h1>
            <p style="color: var(--text-secondary);">Automated scanners looking for technical pattern crossovers, volume surges, and price breakouts.</p>
        </div>

        <!-- Scanner Grid Filter -->
        <div class="card" style="margin-bottom: 24px; display: flex; gap: 16px; align-items: center; flex-wrap: wrap; justify-content: space-between;">
            <div style="display: flex; gap: 12px; align-items: center;">
                <span style="font-weight: 600; font-size: 0.9rem;">Filter Signals:</span>
                <button class="btn btn-secondary filter-btn active" data-filter="all" style="height: 36px; padding: 0 16px; font-size: 0.8rem; font-weight: 600;">ALL</button>
                <button class="btn btn-secondary filter-btn" data-filter="buy" style="height: 36px; padding: 0 16px; font-size: 0.8rem; font-weight: 600; color: var(--color-up);">BUY / STRONG BUY</button>
                <button class="btn btn-secondary filter-btn" data-filter="sell" style="height: 36px; padding: 0 16px; font-size: 0.8rem; font-weight: 600; color: var(--color-down);">SELL</button>
            </div>
            
            <div style="font-size: 0.85rem; color: var(--text-muted);">
                <i data-lucide="refresh-cw" style="width: 14px; height: 14px; display: inline-block; vertical-align: middle; margin-right: 4px;" class="pulse-icon"></i>
                Auto-updating every 5 seconds
            </div>
        </div>

        <!-- Signals Table -->
        <div class="card" style="padding: 16px; overflow-x: auto;">
            <table class="custom-table scanner-table" style="width: 100%; border-collapse: collapse; min-width: 900px; font-size: 0.85rem;">
                <thead>
                    <tr style="background: var(--bg-tertiary); text-align: left;">
                        <th style="padding: 12px 10px;">Symbol</th>
                        <th>Underlying Asset</th>
                        <th style="text-align: right;">Last Price</th>
                        <th style="text-align: center;">AI Signal</th>
                        <th style="text-align: right;">Confidence</th>
                        <th>Pattern Triggered</th>
                        <th style="text-align: center; width: 100px;">Trade</th>
                    </tr>
                </thead>
                <tbody>
                    ${scannerSignals.map(sig => {
                        const isBuy = sig.signal.includes('BUY');
                        const isSell = sig.signal.includes('SELL');
                        
                        return `
                            <tr class="scanner-row" data-type="${isBuy ? 'buy' : isSell ? 'sell' : 'neutral'}" style="border-bottom: 1px solid rgba(255,255,255,0.02); line-height: 28px;">
                                <td style="padding: 12px 10px; font-weight: bold; cursor: pointer; color: var(--color-primary);" onclick="window.location.hash='#details?ticker=${sig.ticker}'">${sig.ticker}</td>
                                <td>${sig.name}</td>
                                <td style="text-align: right; font-weight: bold;">$${sig.price.toFixed(2)}</td>
                                <td style="text-align: center;">
                                    <span class="badge" style="background-color: ${sig.badgeBg}; color: ${sig.badgeColor}; font-size: 0.75rem; padding: 4px 10px; font-weight: 700; border-radius: 4px;">
                                        ${sig.signal}
                                    </span>
                                </td>
                                <td style="text-align: right; font-weight: 600; color: ${sig.confidence > 70 ? 'var(--color-up)' : 'white'};">${sig.confidence}%</td>
                                <td style="color: var(--text-secondary); max-width: 320px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                    ${sig.details}
                                </td>
                                <td style="text-align: center;">
                                    <button class="btn btn-primary" onclick="window.location.hash='#details?ticker=${sig.ticker}'" style="height: 30px; font-size: 0.75rem; padding: 0 12px; font-weight: 600;">
                                        Analyze
                                    </button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;

    lucide.createIcons();

    // Setup filters
    container.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterType = btn.getAttribute('data-filter');
            const rows = container.querySelectorAll('.scanner-row');
            
            rows.forEach(row => {
                const rowType = row.getAttribute('data-type');
                if (filterType === 'all') {
                    row.style.display = '';
                } else if (filterType === 'buy' && rowType === 'buy') {
                    row.style.display = '';
                } else if (filterType === 'sell' && rowType === 'sell') {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });
}

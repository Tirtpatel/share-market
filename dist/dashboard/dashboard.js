import { getPortfolioDetails, getWatchlistDetails, getUserAlerts } from '../../backend/Portfolio API/portfolioApi.js';
import { getCurrentUser } from '../../backend/Authentication/auth.js';

export function renderDashboard(container) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px;">Sign in Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please login to view your personal dashboard metrics.</p>
                <a href="#login" class="btn btn-primary">Login Now</a>
            </div>
        `;
        return;
    }

    const portfolio = getPortfolioDetails();
    const watchlist = getWatchlistDetails();
    const alerts = getUserAlerts().filter(a => a.isActive);

    container.innerHTML = `
        <div style="margin-bottom: 32px;">
            <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">Workspace Dashboard</h1>
            <p style="color: var(--text-secondary);">Overview of holdings, active alerts, and watchlist indicators.</p>
        </div>

        <div class="grid-container">
            <!-- 1. Left hand: Portfolio and summary metrics -->
            <div style="grid-column: span 8; display: flex; flex-direction: column; gap: 24px;">
                
                <!-- Quick stats -->
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="label">Portfolio Valuation</div>
                        <div class="value">$${portfolio.summary.totalValue.toFixed(2)}</div>
                    </div>
                    <div class="stat-item">
                        <div class="label">Net Profit / Loss</div>
                        <div class="value" style="color: ${portfolio.summary.netGainLoss >= 0 ? 'var(--color-up)' : 'var(--color-down)'};">
                            ${portfolio.summary.netGainLoss >= 0 ? '+' : ''}$${portfolio.summary.netGainLoss.toFixed(2)}
                        </div>
                    </div>
                    <div class="stat-item">
                        <div class="label">Active Price Targets</div>
                        <div class="value">${alerts.length} Rules</div>
                    </div>
                </div>

                <!-- Open Positions -->
                <div class="card">
                    <div class="card-title">Holdings Summary <a href="#portfolio" style="font-size: 0.8rem; color: var(--color-primary);">Full portfolio</a></div>
                    <div class="custom-table-container">
                        ${portfolio.holdings.length === 0 ? `
                            <p style="color: var(--text-muted); text-align: center; padding: 24px 0;">No active holdings.</p>
                        ` : `
                            <table class="custom-table">
                                <thead>
                                    <tr>
                                        <th>Asset</th>
                                        <th style="text-align: right;">Shares</th>
                                        <th style="text-align: right;">Cost Basis</th>
                                        <th style="text-align: right;">Value</th>
                                        <th style="text-align: right;">P&L</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${portfolio.holdings.slice(0, 4).map(h => `
                                        <tr>
                                            <td style="font-weight: 600;">${h.ticker}</td>
                                            <td style="text-align: right;">${h.shares}</td>
                                            <td style="text-align: right;">$${h.costBasis.toFixed(2)}</td>
                                            <td style="text-align: right; font-weight: 600;">$${h.currentValue.toFixed(2)}</td>
                                            <td style="text-align: right; font-weight: 700; color: ${h.gainLoss >= 0 ? 'var(--color-up)' : 'var(--color-down)'};">
                                                ${h.gainLoss >= 0 ? '+' : ''}${h.gainLossPercent.toFixed(2)}%
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        `}
                    </div>
                </div>
            </div>

            <!-- 2. Right hand sidebar: Watchlist & Quick actions -->
            <div style="grid-column: span 4; display: flex; flex-direction: column; gap: 24px;">
                
                <!-- Watchlist preview -->
                <div class="card" style="flex: 1;">
                    <div class="card-title">Watchlist <a href="#watchlist" style="font-size: 0.8rem; color: var(--color-primary);">Edit list</a></div>
                    <div class="custom-table-container">
                        ${watchlist.length === 0 ? `
                            <p style="color: var(--text-muted); text-align: center; padding: 24px 0;">Watchlist empty.</p>
                        ` : `
                            <table class="custom-table" style="font-size: 0.85rem;">
                                <tbody>
                                    ${watchlist.slice(0, 5).map(s => `
                                        <tr>
                                            <td style="font-weight: 600; cursor: pointer;" class="dash-watch-ticker" data-ticker="${s.ticker}">${s.ticker}</td>
                                            <td>${s.name.split(' ')[0]}</td>
                                            <td style="text-align: right; font-weight: 700;">$${s.basePrice.toFixed(2)}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        `}
                    </div>
                </div>

                <!-- Account info -->
                <div class="card">
                    <div class="card-title">User Account</div>
                    <div style="font-size: 0.9rem; margin-bottom: 12px; display: flex; justify-content: space-between;">
                        <span style="color: var(--text-secondary);">Subscription Tier</span>
                        <strong style="text-transform: uppercase;" class="${user.tier === 'pro' || user.tier === 'ultra_pro' || user.tier === 'enterprise' ? 'glow-text-primary' : ''}">${user.tier.replace('_', ' ')}</strong>
                    </div>
                    <div style="font-size: 0.9rem; margin-bottom: 24px; display: flex; justify-content: space-between;">
                        <span style="color: var(--text-secondary);">Available Cash</span>
                        <strong style="color: var(--color-up);">$${user.balance.toFixed(2)}</strong>
                    </div>
                    ${user.tier === 'free' ? `
                        <a href="#pricing" class="btn btn-primary" style="width: 100%;">Upgrade Tier</a>
                    ` : `
                        <button class="btn btn-secondary" id="dashAddCashBtn" style="width: 100%;">Add Simulation Funds</button>
                    `}
                </div>
            </div>
        </div>
    `;

    lucide.createIcons();

    // Bind click to watchlist items to go to detail
    container.querySelectorAll('.dash-watch-ticker').forEach(el => {
        el.addEventListener('click', () => {
            const ticker = el.getAttribute('data-ticker');
            window.location.hash = `#details?ticker=${ticker}`;
        });
    });

    // Add cash button
    const cashBtn = document.getElementById('dashAddCashBtn');
    if (cashBtn) {
        cashBtn.addEventListener('click', () => {
            document.getElementById('addFundsBtn').click(); // trigger header add funds prompt
        });
    }
}

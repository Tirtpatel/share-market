import { getPortfolioDetails, sellStock } from '../../backend/Portfolio API/portfolioApi.js';
import { getCurrentUser } from '../../backend/Authentication/auth.js';
import { getStocks } from '../../backend/Stock API/stockApi.js';

export function renderPortfolio(container, onPortfolioChange) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px;">Sign in Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please login to track holdings and simulate trades.</p>
                <a href="#login" class="btn btn-primary">Login Now</a>
            </div>
        `;
        return;
    }

    function updatePortfolioView() {
        const portfolio = getPortfolioDetails();
        const stocks = getStocks();

        container.innerHTML = `
            <div style="margin-bottom: 32px;">
                <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">My Portfolio Dashboard</h1>
                <p style="color: var(--text-secondary);">Manage and trace mock financial transactions. Verify your overall return performance.</p>
            </div>

            <!-- Portfolio Net Worth cards -->
            <div class="grid-container" style="margin-bottom: 32px;">
                <div class="card" style="grid-column: span 4;">
                    <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 8px;">Portfolio Valuation</div>
                    <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800;">
                        $${portfolio.summary.totalValue.toFixed(2)}
                    </div>
                </div>

                <div class="card" style="grid-column: span 4;">
                    <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 8px;">Cash Balance</div>
                    <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800; color: var(--color-up);">
                        $${user.balance.toFixed(2)}
                    </div>
                </div>

                <div class="card" style="grid-column: span 4;">
                    <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 8px;">Net Profit / Loss</div>
                    <div style="font-family: var(--font-heading); font-size: 2rem; font-weight: 800; color: ${portfolio.summary.netGainLoss >= 0 ? 'var(--color-up)' : 'var(--color-down)'};">
                        ${portfolio.summary.netGainLoss >= 0 ? '+' : ''}$${portfolio.summary.netGainLoss.toFixed(2)}
                        <span style="font-size: 0.95rem; font-weight: 500;">(${portfolio.summary.netGainLossPercent.toFixed(2)}%)</span>
                    </div>
                </div>
            </div>

            <!-- Holdings Card -->
            <div class="card" style="margin-bottom: 32px;">
                <div class="card-title">Open Holdings</div>
                <div class="custom-table-container">
                    ${portfolio.holdings.length === 0 ? `
                        <p style="text-align: center; color: var(--text-muted); padding: 32px 0;">No active stock holdings. Browse Live Market to buy shares!</p>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Asset</th>
                                    <th>Shares Held</th>
                                    <th style="text-align: right;">Avg Buy Price</th>
                                    <th style="text-align: right;">Current Price</th>
                                    <th style="text-align: right;">Total Cost</th>
                                    <th style="text-align: right;">Current Value</th>
                                    <th style="text-align: right;">P&L ($ / %)</th>
                                    <th style="text-align: right;">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${portfolio.holdings.map(item => `
                                    <tr>
                                        <td style="font-weight: 600;">
                                            <div style="display: flex; flex-direction: column;">
                                                <span>${item.ticker}</span>
                                                <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 400;">${item.name}</span>
                                            </div>
                                        </td>
                                        <td style="font-weight: 500;">${item.shares}</td>
                                        <td style="text-align: right; font-family: var(--font-heading);">$${item.avgBuyPrice.toFixed(2)}</td>
                                        <td style="text-align: right; font-family: var(--font-heading); font-weight: 600;">$${item.currentPrice.toFixed(2)}</td>
                                        <td style="text-align: right; font-family: var(--font-heading);">$${item.costBasis.toFixed(2)}</td>
                                        <td style="text-align: right; font-family: var(--font-heading); font-weight: 600;">$${item.currentValue.toFixed(2)}</td>
                                        <td style="text-align: right; font-family: var(--font-heading); font-weight: 700; color: ${item.gainLoss >= 0 ? 'var(--color-up)' : 'var(--color-down)'};">
                                            ${item.gainLoss >= 0 ? '+' : ''}$${item.gainLoss.toFixed(2)} (${item.gainLossPercent.toFixed(2)}%)
                                        </td>
                                        <td style="text-align: right;">
                                            <button class="btn btn-danger sell-action-btn" data-ticker="${item.ticker}" data-shares="${item.shares}" data-price="${item.currentPrice}" style="padding: 6px 12px; font-size: 0.8rem;">
                                                Sell
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>

            <!-- Transaction Logs -->
            <div class="card">
                <div class="card-title">Transaction Log History</div>
                <div class="custom-table-container">
                    ${portfolio.holdings.length === 0 ? `
                        <p style="text-align: center; color: var(--text-muted); padding: 16px 0;">No transactions recorded.</p>
                    ` : `
                        <table class="custom-table" style="font-size: 0.85rem;">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Asset</th>
                                    <th>Type</th>
                                    <th style="text-align: right;">Shares</th>
                                    <th style="text-align: right;">Price Paid</th>
                                    <th style="text-align: right;">Total Flow</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${portfolio.holdings.flatMap(h => h.transactions).sort((a,b) => b.date.localeCompare(a.date)).map(tx => `
                                    <tr>
                                        <td style="color: var(--text-secondary);">${tx.date}</td>
                                        <td style="font-weight: 600;">${tx.ticker}</td>
                                        <td>
                                            <span class="badge ${tx.qty > 0 ? 'badge-success' : 'badge-danger'}">
                                                ${tx.qty > 0 ? 'BUY' : 'SELL'}
                                            </span>
                                        </td>
                                        <td style="text-align: right; font-weight: 500;">${Math.abs(tx.qty)}</td>
                                        <td style="text-align: right;">$${tx.buyPrice.toFixed(2)}</td>
                                        <td style="text-align: right; font-weight: 600;">$${Math.abs(tx.qty * tx.buyPrice).toFixed(2)}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;

        lucide.createIcons();

        // Bind sell action
        container.querySelectorAll('.sell-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const ticker = e.target.getAttribute('data-ticker');
                const sharesOwned = Number(e.target.getAttribute('data-shares'));
                const currentPrice = Number(e.target.getAttribute('data-price'));

                const overlay = document.getElementById('modalOverlay');
                const box = document.getElementById('modalBox');

                box.innerHTML = `
                    <div class="modal-header">
                        <h2>Sell Asset - ${ticker}</h2>
                        <i data-lucide="x" class="modal-close" id="closeSellModalBtn"></i>
                    </div>
                    
                    <form id="sellForm">
                        <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 20px;">
                            Owned: <strong>${sharesOwned} shares</strong> | Current Price: <strong>$${currentPrice.toFixed(2)}</strong>
                        </div>
                        
                        <div class="form-group">
                            <label>Shares to Sell</label>
                            <input type="number" min="1" max="${sharesOwned}" id="sellQty" value="1" required>
                        </div>

                        <div class="form-group">
                            <label>Estimated Payout</label>
                            <input type="text" id="sellEstPayout" value="$${currentPrice.toFixed(2)}" readonly style="opacity: 0.7;">
                        </div>

                        <div id="sellError" style="color: var(--color-down); background: var(--color-down-glow); border: 1px solid var(--color-down); padding: 12px; border-radius: 8px; margin-bottom: 20px; font-size: 0.85rem; display: none;"></div>

                        <div class="modal-actions">
                            <button type="button" class="btn btn-secondary" id="cancelSellBtn">Cancel</button>
                            <button type="submit" class="btn btn-danger">Execute Sale</button>
                        </div>
                    </form>
                `;

                lucide.createIcons();
                overlay.classList.remove('hidden');

                const closeModal = () => overlay.classList.add('hidden');

                document.getElementById('closeSellModalBtn').addEventListener('click', closeModal);
                document.getElementById('cancelSellBtn').addEventListener('click', closeModal);

                const qtyInput = document.getElementById('sellQty');
                qtyInput.addEventListener('input', () => {
                    const val = Number(qtyInput.value);
                    document.getElementById('sellEstPayout').value = `$${(val * currentPrice).toFixed(2)}`;
                });

                document.getElementById('sellForm').addEventListener('submit', (ev) => {
                    ev.preventDefault();
                    const qty = Number(qtyInput.value);
                    const errBox = document.getElementById('sellError');

                    try {
                        const res = sellStock(ticker, qty, currentPrice);
                        if (res.success) {
                            closeModal();
                            onPortfolioChange(); // Refresh profile values in top bar
                            updatePortfolioView();
                        }
                    } catch (err) {
                        errBox.textContent = err.message;
                        errBox.style.display = 'block';
                    }
                });
            });
        });
    }

    updatePortfolioView();
}

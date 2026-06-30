import { getWatchlistDetails, toggleWatchlist } from '../../backend/Portfolio API/portfolioApi.js';
import { getCurrentUser } from '../../backend/Authentication/auth.js';

export function renderWatchlist(container, onWatchlistChange) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px;">Sign in Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please login to build and view your custom stock watchlist.</p>
                <a href="#login" class="btn btn-primary">Login Now</a>
            </div>
        `;
        return;
    }

    function updateWatchlistView() {
        const watchlist = getWatchlistDetails();

        container.innerHTML = `
            <div style="margin-bottom: 32px;">
                <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">My Stock Watchlist</h1>
                <p style="color: var(--text-secondary);">Keep an eye on key assets. Monitor price action and launch details instantly.</p>
            </div>

            <div class="card">
                <div class="card-title">Monitored Assets <span class="subtitle">${watchlist.length} Tickers</span></div>
                
                <div class="custom-table-container">
                    ${watchlist.length === 0 ? `
                        <p style="text-align: center; color: var(--text-muted); padding: 32px 0;">Your watchlist is currently empty. Explore the Live Market to add stocks!</p>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Ticker</th>
                                    <th>Company</th>
                                    <th>Sector</th>
                                    <th style="text-align: right;">Price</th>
                                    <th style="text-align: right;">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${watchlist.map(stock => `
                                    <tr>
                                        <td style="font-weight: 700; font-family: var(--font-heading);">${stock.ticker}</td>
                                        <td>${stock.name}</td>
                                        <td><span class="badge badge-info">${stock.sector}</span></td>
                                        <td style="text-align: right; font-family: var(--font-heading); font-weight: 700;">
                                            $${stock.basePrice.toFixed(2)}
                                        </td>
                                        <td style="text-align: right; display: flex; justify-content: flex-end; gap: 8px;">
                                            <button class="btn btn-secondary view-details-btn" data-ticker="${stock.ticker}" style="padding: 6px 12px; font-size: 0.8rem;">
                                                Details
                                            </button>
                                            <button class="btn btn-danger remove-watch-btn" data-ticker="${stock.ticker}" style="padding: 6px 12px; font-size: 0.8rem;">
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;

        lucide.createIcons();

        // Bind remove button
        container.querySelectorAll('.remove-watch-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const ticker = e.target.getAttribute('data-ticker');
                toggleWatchlist(ticker);
                updateWatchlistView();
                if (onWatchlistChange) onWatchlistChange();
            });
        });

        // Bind details button
        container.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const ticker = e.target.getAttribute('data-ticker');
                window.location.hash = `#details?ticker=${ticker}`;
            });
        });
    }

    updateWatchlistView();
}

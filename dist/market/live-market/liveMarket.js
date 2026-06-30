import { getStocks, getStockHistory } from '../../../backend/Stock API/stockApi.js';
import { toggleWatchlist, getWatchlistDetails } from '../../../backend/Portfolio API/portfolioApi.js';
import { getCurrentUser } from '../../../backend/Authentication/auth.js';

export function renderLiveMarket(container, onWatchlistChange) {
    const user = getCurrentUser();
    
    function updateMarketView() {
        const stocks = getStocks();
        const watchlistTickers = user ? getWatchlistDetails() : [];
        const searchQuery = document.getElementById('marketSearchInput')?.value.toLowerCase() || '';

        const filteredStocks = stocks.filter(stock => 
            stock.ticker.toLowerCase().includes(searchQuery) ||
            stock.name.toLowerCase().includes(searchQuery) ||
            stock.sector.toLowerCase().includes(searchQuery)
        );

        container.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; flex-wrap: wrap; gap: 16px;">
                <div>
                    <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">Live Market Terminal</h1>
                    <p style="color: var(--text-secondary);">Real-time stock ticker values. Select assets to review technical indicator markers.</p>
                </div>
                <div class="search-box" style="width: 280px;">
                    <i data-lucide="search"></i>
                    <input type="text" placeholder="Search tickers, sectors..." id="marketSearchInput" value="${searchQuery}">
                </div>
            </div>

            <div class="card">
                <div class="card-title">Supported Assets <span class="subtitle">${filteredStocks.length} listed</span></div>
                
                <div class="custom-table-container">
                    ${filteredStocks.length === 0 ? `
                        <p style="text-align: center; color: var(--text-muted); padding: 32px 0;">No matching stocks found.</p>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Ticker</th>
                                    <th>Company Name</th>
                                    <th>Sector</th>
                                    <th style="text-align: right;">Last Traded Price</th>
                                    <th style="text-align: right;">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${filteredStocks.map(stock => {
                                    const isWatchlisted = watchlistTickers.includes(stock.ticker);
                                    
                                    // Calculate mini price trend for sparkline display
                                    const history = getStockHistory(stock.ticker, 5);
                                    const last = history[history.length - 1].close;
                                    const prev = history[history.length - 2].close;
                                    const pct = ((last - prev) / prev) * 100;
                                    const isUp = pct >= 0;

                                    return `
                                        <tr>
                                            <td style="font-weight: 700; font-family: var(--font-heading);">
                                                ${stock.ticker}
                                            </td>
                                            <td>${stock.name}</td>
                                            <td><span class="badge badge-info">${stock.sector}</span></td>
                                            <td style="text-align: right; font-family: var(--font-heading); font-weight: 700;">
                                                <div style="display: flex; flex-direction: column; align-items: flex-end;">
                                                    <span>$${stock.basePrice.toFixed(2)}</span>
                                                    <span style="font-size: 0.75rem; font-weight: 600; color: ${isUp ? 'var(--color-up)' : 'var(--color-down)'};">
                                                        ${isUp ? '+' : ''}${pct.toFixed(2)}%
                                                    </span>
                                                </div>
                                            </td>
                                            <td style="text-align: right; display: flex; justify-content: flex-end; gap: 8px;">
                                                <button class="btn btn-primary view-details-btn" data-ticker="${stock.ticker}" style="padding: 6px 12px; font-size: 0.8rem;">
                                                    Analyze Chart
                                                </button>
                                                ${user ? `
                                                    <button class="btn btn-secondary toggle-watch-btn" data-ticker="${stock.ticker}" style="padding: 6px 12px; font-size: 0.8rem;">
                                                        ${isWatchlisted ? 'Unwatch' : 'Watch'}
                                                    </button>
                                                ` : ''}
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;

        lucide.createIcons();

        // Bind Search Input
        const searchInput = document.getElementById('marketSearchInput');
        searchInput.addEventListener('input', () => {
            updateMarketView();
            // Refocus cursor to end of input text
            const len = searchInput.value.length;
            searchInput.focus();
            searchInput.setSelectionRange(len, len);
        });

        // Bind Chart details btn
        container.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const ticker = e.target.getAttribute('data-ticker');
                window.location.hash = `#details?ticker=${ticker}`;
            });
        });

        // Bind Watchlist toggle
        container.querySelectorAll('.toggle-watch-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const ticker = e.target.getAttribute('data-ticker');
                toggleWatchlist(ticker);
                updateMarketView();
                if (onWatchlistChange) onWatchlistChange();
            });
        });
    }

    updateMarketView();
}

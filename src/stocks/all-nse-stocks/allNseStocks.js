import { getStocks } from '../../../backend/Stock API/stockApi.js';

export function renderAllNseStocks(container) {
    const stocks = getStocks();
    container.innerHTML = `
        <div style="margin-bottom: 32px;">
            <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">NSE Indian Stock Market</h1>
            <p style="color: var(--text-secondary);">Index constituents, derivatives tickers, and live price volumes.</p>
        </div>

        <div class="card" style="padding: 20px;">
            <div class="card-title">All NSE Listed Equities</div>
            <table class="custom-table" style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                <thead>
                    <tr style="background: var(--bg-tertiary);">
                        <th style="padding: 10px; text-align: left;">Symbol</th>
                        <th>Company Name</th>
                        <th>Sector</th>
                        <th style="text-align: right;">Base Price</th>
                    </tr>
                </thead>
                <tbody>
                    ${stocks.map(s => `
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.02); line-height: 28px;">
                            <td style="padding: 12px 10px; font-weight: bold; color: var(--color-primary); cursor: pointer;" onclick="window.location.hash='#details?ticker=${s.ticker}'">${s.ticker}</td>
                            <td>${s.name}</td>
                            <td>${s.sector}</td>
                            <td style="text-align: right; font-weight: bold;">$${s.basePrice.toFixed(2)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

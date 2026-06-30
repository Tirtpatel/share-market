import { getUserAlerts, createAlert, deleteAlert } from '../../backend/Portfolio API/portfolioApi.js';
import { getStocks } from '../../backend/Stock API/stockApi.js';
import { getCurrentUser } from '../../backend/Authentication/auth.js';

export function renderAlerts(container, onAlertTriggered) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px;">Sign in Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please login to create and manage custom stock price alerts.</p>
                <a href="#login" class="btn btn-primary">Login Now</a>
            </div>
        `;
        return;
    }

    const stocks = getStocks();

    function updateAlertsView() {
        const alertsList = getUserAlerts();

        container.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; flex-wrap: wrap; gap: 16px;">
                <div>
                    <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">Price Triggers & Alerts</h1>
                    <p style="color: var(--text-secondary);">Establish custom alert rules. Receive instant updates when conditions are satisfied.</p>
                </div>
                <button class="btn btn-primary" id="openNewAlertModalBtn">
                    <i data-lucide="plus"></i> Create Price Alert
                </button>
            </div>

            <div class="card">
                <div class="card-title">Active Alert Rules <span class="subtitle">${alertsList.length} Active</span></div>
                
                <div class="custom-table-container">
                    ${alertsList.length === 0 ? `
                        <p style="text-align: center; color: var(--text-muted); padding: 32px 0;">No active price alerts set. Use button above to create one!</p>
                    ` : `
                        <table class="custom-table">
                            <thead>
                                <tr>
                                    <th>Stock</th>
                                    <th>Trigger Condition</th>
                                    <th>Target Threshold</th>
                                    <th>Status</th>
                                    <th>Created Date</th>
                                    <th style="text-align: right;">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${alertsList.map(alert => {
                                    const stock = stocks.find(s => s.ticker === alert.ticker);
                                    return `
                                        <tr>
                                            <td style="font-weight: 600;">
                                                <div style="display: flex; flex-direction: column;">
                                                    <span>${alert.ticker}</span>
                                                    <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 400;">${stock ? stock.name : ''}</span>
                                                </div>
                                            </td>
                                            <td>
                                                <span class="badge ${alert.condition === 'greaterThan' ? 'badge-success' : 'badge-danger'}">
                                                    ${alert.condition === 'greaterThan' ? 'Crosses Above' : 'Falls Below'}
                                                </span>
                                            </td>
                                            <td style="font-family: var(--font-heading); font-weight: 700;">$${alert.value.toFixed(2)}</td>
                                            <td>
                                                <span class="badge badge-info">${alert.isActive ? 'Active monitoring' : 'Fired'}</span>
                                            </td>
                                            <td style="color: var(--text-secondary); font-size: 0.85rem;">${alert.createdAt}</td>
                                            <td style="text-align: right;">
                                                <button class="btn btn-danger delete-alert-btn" data-id="${alert.id}" style="padding: 6px 12px; font-size: 0.8rem;">
                                                    Delete
                                                </button>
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

        // Bind delete action
        container.querySelectorAll('.delete-alert-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                deleteAlert(id);
                updateAlertsView();
                if (onAlertTriggered) onAlertTriggered();
            });
        });

        // Open modal
        document.getElementById('openNewAlertModalBtn').addEventListener('click', () => {
            const overlay = document.getElementById('modalOverlay');
            const box = document.getElementById('modalBox');

            box.innerHTML = `
                <div class="modal-header">
                    <h2>New Price Alert</h2>
                    <i data-lucide="x" class="modal-close" id="closeAlertModalBtn"></i>
                </div>
                
                <form id="newAlertForm">
                    <div class="form-group">
                        <label>Asset / Stock</label>
                        <select id="alertTicker" required>
                            ${stocks.map(s => `<option value="${s.ticker}">${s.ticker} - ${s.name} ($${s.basePrice.toFixed(2)})</option>`).join('')}
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Condition</label>
                        <select id="alertCondition" required>
                            <option value="greaterThan">Crosses Above (Price > Target)</option>
                            <option value="lessThan">Falls Below (Price < Target)</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Target Price ($)</label>
                        <input type="number" step="0.01" id="alertValue" placeholder="e.g. 180.00" required>
                    </div>

                    <div class="modal-actions">
                        <button type="button" class="btn btn-secondary" id="cancelAlertBtn">Cancel</button>
                        <button type="submit" class="btn btn-primary">Save Trigger</button>
                    </div>
                </form>
            `;

            lucide.createIcons();
            overlay.classList.remove('hidden');

            const closeModal = () => overlay.classList.add('hidden');

            document.getElementById('closeAlertModalBtn').addEventListener('click', closeModal);
            document.getElementById('cancelAlertBtn').addEventListener('click', closeModal);

            document.getElementById('newAlertForm').addEventListener('submit', (ev) => {
                ev.preventDefault();
                const t = document.getElementById('alertTicker').value;
                const c = document.getElementById('alertCondition').value;
                const v = document.getElementById('alertValue').value;

                createAlert(t, c, v);
                closeModal();
                updateAlertsView();
                if (onAlertTriggered) onAlertTriggered();
            });
        });
    }

    updateAlertsView();
}

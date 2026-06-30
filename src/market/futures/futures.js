import { getCurrentUser } from '../../../backend/Authentication/auth.js';
import { NiftyModule } from '../niftyModule.js';

export function renderFutures(container) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px;">Sign in Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please login to view F&O Futures contracts.</p>
                <a href="#login" class="btn btn-primary">Login Now</a>
            </div>
        `;
        return;
    }

    if (user.tier === 'free') {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px; color: var(--color-warning);">Upgrade to Ultra Pro</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Live Futures pricing, volumes, and premium/discount calculations are exclusive to the Ultra Pro tier.</p>
                <a href="#pricing" class="btn btn-primary">Upgrade Tier</a>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div style="margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px;">
            <div>
                <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">F&O Futures Board</h1>
                <p style="color: var(--text-secondary);">Live Futures pricing, spread matrices, and cost-of-carry premiums.</p>
            </div>
            
            <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
                <div class="form-group" style="margin-bottom: 0;">
                    <select id="futuresIndexSelector" style="height: 42px; padding: 0 16px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-secondary);">
                        ${NiftyModule.indices.map(ind => `<option value="${ind.replace(' ', '')}">${ind}</option>`).join('')}
                    </select>
                </div>
            </div>
        </div>

        <!-- Futures Spread Grid -->
        <div class="grid-container" style="margin-bottom: 24px;">
            <!-- Current Month -->
            <div class="card" style="grid-column: span 4; border: 1px solid var(--border-color); background: var(--bg-secondary); position: relative;">
                <span class="badge" style="background-color: var(--color-primary-glow); color: var(--color-primary); position: absolute; top: 16px; right: 16px; font-size: 0.75rem;">Current Month</span>
                <h3 style="font-family: var(--font-heading); margin-bottom: 8px; font-size: 1.1rem;">NIFTY-I (JUL FUT)</h3>
                <div style="font-size: 1.8rem; font-weight: 800; font-family: var(--font-heading); color: var(--color-up); margin-bottom: 4px;">22,042.50</div>
                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 16px;">Premium: <strong style="color: var(--color-up);">+30.05 (0.14%)</strong></div>
                
                <div style="display: flex; flex-direction: column; gap: 8px; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 12px; font-size: 0.85rem;">
                    <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-muted);">Volume</span><strong>12,450 Lots</strong></div>
                    <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-muted);">Open Interest</span><strong>84.2L Lots</strong></div>
                    <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-muted);">OI Change</span><strong style="color: var(--color-up);">+1.2%</strong></div>
                </div>
            </div>

            <!-- Next Month -->
            <div class="card" style="grid-column: span 4; border: 1px solid var(--border-color); background: var(--bg-secondary); position: relative;">
                <span class="badge" style="background-color: var(--bg-tertiary); color: var(--text-secondary); position: absolute; top: 16px; right: 16px; font-size: 0.75rem;">Next Month</span>
                <h3 style="font-family: var(--font-heading); margin-bottom: 8px; font-size: 1.1rem;">NIFTY-II (AUG FUT)</h3>
                <div style="font-size: 1.8rem; font-weight: 800; font-family: var(--font-heading); color: var(--color-up); margin-bottom: 4px;">22,112.30</div>
                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 16px;">Premium: <strong style="color: var(--color-up);">+99.85 (0.45%)</strong></div>
                
                <div style="display: flex; flex-direction: column; gap: 8px; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 12px; font-size: 0.85rem;">
                    <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-muted);">Volume</span><strong>1,240 Lots</strong></div>
                    <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-muted);">Open Interest</span><strong>12.4L Lots</strong></div>
                    <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-muted);">OI Change</span><strong style="color: var(--color-up);">+3.5%</strong></div>
                </div>
            </div>

            <!-- Far Month -->
            <div class="card" style="grid-column: span 4; border: 1px solid var(--border-color); background: var(--bg-secondary); position: relative;">
                <span class="badge" style="background-color: var(--bg-tertiary); color: var(--text-secondary); position: absolute; top: 16px; right: 16px; font-size: 0.75rem;">Far Month</span>
                <h3 style="font-family: var(--font-heading); margin-bottom: 8px; font-size: 1.1rem;">NIFTY-III (SEP FUT)</h3>
                <div style="font-size: 1.8rem; font-weight: 800; font-family: var(--font-heading); color: var(--color-up); margin-bottom: 4px;">22,185.00</div>
                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 16px;">Premium: <strong style="color: var(--color-up);">+172.55 (0.78%)</strong></div>
                
                <div style="display: flex; flex-direction: column; gap: 8px; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 12px; font-size: 0.85rem;">
                    <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-muted);">Volume</span><strong>250 Lots</strong></div>
                    <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-muted);">Open Interest</span><strong>2.1L Lots</strong></div>
                    <div style="display: flex; justify-content: space-between;"><span style="color: var(--text-muted);">OI Change</span><strong style="color: var(--color-down);">-0.2%</strong></div>
                </div>
            </div>
        </div>

        <!-- Heatmap / Table -->
        <div class="card" style="padding: 20px;">
            <div class="card-title">Futures Spread Board</div>
            <table class="custom-table" style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                <thead>
                    <tr style="background: var(--bg-tertiary);">
                        <th style="padding: 10px; text-align: left;">Symbol</th>
                        <th>Expiry Type</th>
                        <th style="text-align: right;">Spot Price</th>
                        <th style="text-align: right;">Fut Price</th>
                        <th style="text-align: right;">Spread (Pts)</th>
                        <th style="text-align: right;">Carry Cost%</th>
                        <th style="text-align: right;">Rollover%</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 12px 10px; font-weight: bold;">NIFTY 50 (JUL FUT)</td>
                        <td>Near Month</td>
                        <td style="text-align: right;">22,012.45</td>
                        <td style="text-align: right; font-weight: bold; color: var(--color-up);">22,042.50</td>
                        <td style="text-align: right; color: var(--color-up);">+30.05</td>
                        <td style="text-align: right;">6.80%</td>
                        <td style="text-align: right; font-weight: 700; color: var(--color-info);">82.4%</td>
                    </tr>
                    <tr>
                        <td style="padding: 12px 10px; font-weight: bold;">NIFTY 50 (AUG FUT)</td>
                        <td>Next Month</td>
                        <td style="text-align: right;">22,012.45</td>
                        <td style="text-align: right; font-weight: bold; color: var(--color-up);">22,112.30</td>
                        <td style="text-align: right; color: var(--color-up);">+99.85</td>
                        <td style="text-align: right;">7.20%</td>
                        <td style="text-align: right; color: var(--text-muted);">N/A</td>
                    </tr>
                    <tr>
                        <td style="padding: 12px 10px; font-weight: bold;">NIFTY 50 (SEP FUT)</td>
                        <td>Far Month</td>
                        <td style="text-align: right;">22,012.45</td>
                        <td style="text-align: right; font-weight: bold; color: var(--color-up);">22,185.00</td>
                        <td style="text-align: right; color: var(--color-up);">+172.55</td>
                        <td style="text-align: right;">7.45%</td>
                        <td style="text-align: right; color: var(--text-muted);">N/A</td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;

    // Listeners for Futures selectors
    document.getElementById('futuresIndexSelector').addEventListener('change', () => {
        const grid = document.querySelector('.grid-container');
        if (grid) {
            grid.style.opacity = 0.5;
            setTimeout(() => {
                renderFutures(container);
            }, 300);
        }
    });
}

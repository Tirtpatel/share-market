import { getCurrentUser } from '../../../backend/Authentication/auth.js';
import { NiftyModule } from '../niftyModule.js';

export function renderOptionChain(container) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px;">Sign in Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please login to view F&O Option Chains.</p>
                <a href="#login" class="btn btn-primary">Login Now</a>
            </div>
        `;
        return;
    }

    if (user.tier === 'free') {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px; color: var(--color-warning);">Upgrade to Ultra Pro</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Live Option Chains, Implied Volatility (IV), Greeks, and PCR Analysis are exclusive to the Ultra Pro tier.</p>
                <a href="#pricing" class="btn btn-primary">Upgrade Tier</a>
            </div>
        `;
        return;
    }

    // Generate mock options strikes around base price 22000 (Nifty)
    const strikes = [];
    const baseStrike = 22000;
    const interval = 50;
    for (let i = -8; i <= 8; i++) {
        const strike = baseStrike + (i * interval);
        strikes.push(strike);
    }

    container.innerHTML = `
        <div style="margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px;">
            <div>
                <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">F&O Derivatives Chain</h1>
                <p style="color: var(--text-secondary);">Real-time options board containing IV skews, volume distributions, and Greeks markers.</p>
            </div>
            
            <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
                <div class="form-group" style="margin-bottom: 0;">
                    <select id="indexSelector" style="height: 42px; padding: 0 16px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-secondary);">
                        ${NiftyModule.indices.map(ind => `<option value="${ind.replace(' ', '')}">${ind}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <select id="expirySelector" style="height: 42px; padding: 0 16px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-secondary);">
                        <option value="current">02-Jul-2026 (Current Weekly)</option>
                        <option value="next">09-Jul-2026 (Next Weekly)</option>
                        <option value="monthly">30-Jul-2026 (Monthly)</option>
                    </select>
                </div>
            </div>
        </div>

        <!-- PCR & Stats Panel -->
        <div class="grid-container" style="margin-bottom: 24px;">
            <div class="card" style="grid-column: span 3; text-align: center;">
                <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">Nifty Spot</div>
                <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--color-up);">22,012.45</div>
                <div style="font-size: 0.8rem; color: var(--color-up);">+112.50 (+0.51%)</div>
            </div>
            
            <div class="card" style="grid-column: span 3; text-align: center;">
                <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">Options PCR (OI)</div>
                <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--color-info);">1.14</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary);">Bullish Bias</div>
            </div>
            
            <div class="card" style="grid-column: span 3; text-align: center;">
                <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">Total Call Open Interest</div>
                <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--color-down);">14.2L Lts</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary);">Resistance: 22,200</div>
            </div>

            <div class="card" style="grid-column: span 3; text-align: center;">
                <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 6px;">Total Put Open Interest</div>
                <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--color-up);">16.2L Lts</div>
                <div style="font-size: 0.8rem; color: var(--text-secondary);">Support: 21,800</div>
            </div>
        </div>

        <!-- Option Chain Grid -->
        <div class="card" style="padding: 16px; overflow-x: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0 12px 12px 12px; border-bottom: 1px solid var(--border-color);">
                <div style="font-weight: 700; color: var(--color-primary);">CALLS (Buyers expecting rise)</div>
                <div style="font-weight: 700; font-family: var(--font-heading);">STRIKE</div>
                <div style="font-weight: 700; color: var(--color-info);">PUTS (Buyers expecting fall)</div>
            </div>
            
            <table class="custom-table option-chain-table" style="width: 100%; border-collapse: collapse; min-width: 900px; font-size: 0.85rem;">
                <thead>
                    <tr style="background: var(--bg-tertiary); font-weight: 600; text-align: right;">
                        <th style="text-align: left; padding: 8px;">OI (Lts)</th>
                        <th>Chg%</th>
                        <th>Vol</th>
                        <th>IV</th>
                        <th>LTP</th>
                        <th style="text-align: center; width: 120px; background: rgba(255,255,255,0.02);">Strike Price</th>
                        <th style="text-align: left; padding-left: 12px;">LTP</th>
                        <th>IV</th>
                        <th>Vol</th>
                        <th>Chg%</th>
                        <th style="text-align: right; padding-right: 8px;">OI (Lts)</th>
                    </tr>
                </thead>
                <tbody>
                    ${strikes.map(strike => {
                        const spotPrice = 22012.45;
                        const isCallITM = strike < spotPrice;
                        const isPutITM = strike > spotPrice;
                        
                        // Mock price calculations based on distance
                        const dist = Math.abs(strike - spotPrice);
                        const cLtp = isCallITM ? (spotPrice - strike + 50 + Math.random()*10) : (100 / (dist/20 + 1) + Math.random()*5);
                        const pLtp = isPutITM ? (strike - spotPrice + 50 + Math.random()*10) : (100 / (dist/20 + 1) + Math.random()*5);
                        
                        const cOi = Math.floor(Math.random() * 200) + 10;
                        const pOi = Math.floor(Math.random() * 200) + 10;
                        
                        const callBg = isCallITM ? 'background-color: rgba(245, 158, 11, 0.04);' : '';
                        const putBg = isPutITM ? 'background-color: rgba(245, 158, 11, 0.04);' : '';
                        
                        return `
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.02); line-height: 28px;">
                                <!-- CALL DATA -->
                                <td style="text-align: left; padding: 8px; font-weight: 500; ${callBg}">${cOi}</td>
                                <td style="color: ${Math.random() > 0.5 ? 'var(--color-up)' : 'var(--color-down)'}; ${callBg}">${(Math.random() * 40 - 20).toFixed(1)}%</td>
                                <td style="color: var(--text-muted); ${callBg}">${Math.floor(Math.random() * 50000)}</td>
                                <td style="color: var(--text-muted); ${callBg}">${(Math.random() * 10 + 12).toFixed(2)}</td>
                                <td style="font-weight: bold; color: var(--color-up); ${callBg}">₹${cLtp.toFixed(2)}</td>
                                
                                <!-- STRIKE -->
                                <td style="text-align: center; font-weight: 800; font-family: var(--font-heading); background: rgba(255,255,255,0.03); color: var(--text-primary); border-left: 1px solid var(--border-color); border-right: 1px solid var(--border-color);">
                                    ${strike}
                                </td>
                                
                                <!-- PUT DATA -->
                                <td style="font-weight: bold; color: var(--color-up); padding-left: 12px; ${putBg}">₹${pLtp.toFixed(2)}</td>
                                <td style="color: var(--text-muted); ${putBg}">${(Math.random() * 10 + 12).toFixed(2)}</td>
                                <td style="color: var(--text-muted); ${putBg}">${Math.floor(Math.random() * 50000)}</td>
                                <td style="color: ${Math.random() > 0.5 ? 'var(--color-up)' : 'var(--color-down)'}; ${putBg}">${(Math.random() * 40 - 20).toFixed(1)}%</td>
                                <td style="text-align: right; padding-right: 8px; font-weight: 500; ${putBg}">${pOi}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;

    // Listeners for Selectors
    document.getElementById('indexSelector').addEventListener('change', () => {
        // Trigger a refresh/update effect
        const target = document.querySelector('.option-chain-table tbody');
        target.style.opacity = 0.5;
        setTimeout(() => {
            renderOptionChain(container);
        }, 300);
    });

    document.getElementById('expirySelector').addEventListener('change', () => {
        const target = document.querySelector('.option-chain-table tbody');
        target.style.opacity = 0.5;
        setTimeout(() => {
            renderOptionChain(container);
        }, 300);
    });
}

import { getCurrentUser } from '../../../backend/Authentication/auth.js';
import { NiftyModule } from '../niftyModule.js';

export function renderOIAnalysis(container) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px;">Sign in Required</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Please login to view Open Interest (OI) Analysis.</p>
                <a href="#login" class="btn btn-primary">Login Now</a>
            </div>
        `;
        return;
    }

    if (user.tier === 'free') {
        container.innerHTML = `
            <div class="card" style="text-align: center; padding: 40px;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 12px; color: var(--color-warning);">Upgrade to Ultra Pro</h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Live Open Interest (OI) distribution, change in OI, PCR ratios, and implied volatility (IV) smiles are exclusive to the Ultra Pro tier.</p>
                <a href="#pricing" class="btn btn-primary">Upgrade Tier</a>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div style="margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px;">
            <div>
                <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">Open Interest (OI) Analysis</h1>
                <p style="color: var(--text-secondary);">Multi-strike Open Interest builds, Call/Put congestion zones, and support/resistance boundaries.</p>
            </div>
            
            <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
                <div class="form-group" style="margin-bottom: 0;">
                    <select id="oiIndexSelector" style="height: 42px; padding: 0 16px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-secondary);">
                        ${NiftyModule.indices.map(ind => `<option value="${ind.replace(' ', '')}">${ind}</option>`).join('')}
                    </select>
                </div>
            </div>
        </div>

        <!-- Chart Row -->
        <div class="grid-container" style="margin-bottom: 24px;">
            <div class="card" style="grid-column: span 8; min-height: 400px; display: flex; flex-direction: column;">
                <div class="card-title">Strike-wise Call vs Put Open Interest</div>
                <div style="flex: 1; position: relative; width: 100%;">
                    <canvas id="oiChartCanvas"></canvas>
                </div>
            </div>
            
            <!-- Statistics and Signals -->
            <div style="grid-column: span 4; display: flex; flex-direction: column; gap: 24px;">
                <!-- PCR Ratio -->
                <div class="card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; height: 180px;">
                    <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 12px;">Active Put-Call Ratio (PCR)</div>
                    <div style="font-family: var(--font-heading); font-size: 3rem; font-weight: 800; color: var(--color-up);">1.14</div>
                    <span class="badge" style="background-color: var(--color-up-glow); color: var(--color-up); margin-top: 12px; font-size: 0.8rem; padding: 4px 12px;">
                        PUTS > CALLS (Supportive)
                    </span>
                </div>
                
                <!-- OI Build Signals -->
                <div class="card" style="flex: 1;">
                    <div class="card-title" style="margin-bottom: 16px;">Active OI Buildups</div>
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.03); padding-bottom: 8px;">
                            <div>
                                <span style="font-weight: 600;">22,100 CE</span>
                                <div style="font-size: 0.75rem; color: var(--text-muted);">Call Unwinding</div>
                            </div>
                            <span class="badge" style="background-color: var(--color-up-glow); color: var(--color-up);">BULLISH</span>
                        </div>
                        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.03); padding-bottom: 8px;">
                            <div>
                                <span style="font-weight: 600;">22,000 PE</span>
                                <div style="font-size: 0.75rem; color: var(--text-muted);">Put Writing</div>
                            </div>
                            <span class="badge" style="background-color: var(--color-up-glow); color: var(--color-up);">STRONG SUPPORT</span>
                        </div>
                        <div style="display: flex; align-items: center; justify-content: space-between;">
                            <div>
                                <span style="font-weight: 600;">22,200 CE</span>
                                <div style="font-size: 0.75rem; color: var(--text-muted);">Call Writing</div>
                            </div>
                            <span class="badge" style="background-color: var(--color-down-glow); color: var(--color-down);">RESISTANCE</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Historical build data -->
        <div class="card" style="padding: 20px;">
            <div class="card-title">Congestion Zones & Key Ranges</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
                <div style="background: var(--bg-tertiary); padding: 16px; border-radius: 8px; text-align: center;">
                    <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 6px;">Max Pain Strike</div>
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 1.4rem;">22,000</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 4px;">Minimal Option Pain</div>
                </div>
                <div style="background: var(--bg-tertiary); padding: 16px; border-radius: 8px; text-align: center;">
                    <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 6px;">Max Call Accumulation (OI)</div>
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 1.4rem; color: var(--color-down);">22,200</div>
                    <div style="font-size: 0.75rem; color: var(--color-down); margin-top: 4px;">Heavy resistance zone</div>
                </div>
                <div style="background: var(--bg-tertiary); padding: 16px; border-radius: 8px; text-align: center;">
                    <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 6px;">Max Put Accumulation (OI)</div>
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 1.4rem; color: var(--color-up);">21,800</div>
                    <div style="font-size: 0.75rem; color: var(--color-up); margin-top: 4px;">Robust support buffer</div>
                </div>
            </div>
        </div>
    `;

    // Initialize Chart.js
    setTimeout(() => {
        const ctx = document.getElementById('oiChartCanvas').getContext('2d');
        
        // Generate mock data for Strikes 21800 to 22200
        const strikesLabels = ['21800', '21850', '21900', '21950', '22000', '22050', '22100', '22150', '22200'];
        const callOiData = [12.4, 8.2, 14.5, 9.8, 25.4, 18.2, 34.6, 22.4, 45.8];
        const putOiData = [42.1, 28.5, 38.4, 32.1, 56.8, 20.4, 18.2, 10.4, 5.2];
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: strikesLabels,
                datasets: [
                    {
                        label: 'Call Open Interest',
                        data: callOiData,
                        backgroundColor: '#f43f5e', // Rose / Red
                        borderRadius: 4
                    },
                    {
                        label: 'Put Open Interest',
                        data: putOiData,
                        backgroundColor: '#10b981', // Emerald / Green
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        grid: { color: 'rgba(255,255,255,0.03)' },
                        ticks: { color: '#94a3b8' }
                    },
                    y: {
                        grid: { color: 'rgba(255,255,255,0.03)' },
                        ticks: { color: '#94a3b8' },
                        title: {
                            display: true,
                            text: 'OI in Lakh Contracts',
                            color: '#94a3b8'
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: { color: '#f8fafc' }
                    }
                }
            }
        });
    }, 100);

    // Selector refresh listener
    document.getElementById('oiIndexSelector').addEventListener('change', () => {
        const chartWrapper = document.getElementById('oiChartCanvas');
        if (chartWrapper) {
            chartWrapper.style.opacity = 0.5;
            setTimeout(() => {
                renderOIAnalysis(container);
            }, 300);
        }
    });
}

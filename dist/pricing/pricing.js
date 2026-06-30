import { getCurrentUser } from '../../backend/Authentication/auth.js';
import { subscribeToTier } from '../../backend/Payment API/paymentApi.js';
import { SUBSCRIPTION_PLANS } from './subscriptionPlans.js';

export function renderPricing(container, onAuthChange) {
    const user = getCurrentUser();

    function updateView() {
        const currentTier = user ? user.tier : 'none';
        
        const plansHtml = Object.entries(SUBSCRIPTION_PLANS).map(([key, plan]) => {
            const tierCode = key.toLowerCase();
            const isActive = currentTier === tierCode;
            
            // Choose card style classes and style overrides
            let cardStyle = '';
            let btnStyle = '';
            let popularBadge = '';
            let icon = '';
            let textLight = '';
            
            if (tierCode === 'free') {
                icon = '🆓';
                cardStyle = 'width: 100%; border-color: var(--border-color); background-color: var(--bg-secondary); position: relative; display: flex; flex-direction: column;';
                btnStyle = 'width: 100%; margin-top: auto; height: 45px;';
            } else if (tierCode === 'pro') {
                icon = '🚀';
                cardStyle = 'width: 100%; background: linear-gradient(135deg, #1d4ed8 0%, #7c3aed 100%); border: none; position: relative; display: flex; flex-direction: column;';
                btnStyle = 'width: 100%; margin-top: auto; height: 45px; background-color: white; color: black; font-weight: 700;';
                textLight = 'color: white;';
            } else if (tierCode === 'ultra_pro') {
                icon = '💎';
                cardStyle = 'width: 100%; background: linear-gradient(135deg, #6366f1 0%, #d946ef 100%); border: none; position: relative; display: flex; flex-direction: column;';
                btnStyle = 'width: 100%; margin-top: auto; height: 45px; background-color: white; color: black; font-weight: 700;';
                textLight = 'color: white;';
            }
            
            let badgeHtml = '';
            if (plan.badge) {
                let badgeBg = '#4b5563'; // Starter (gray)
                let badgeColor = 'white';
                if (tierCode === 'pro') {
                    badgeBg = '#facc15'; // Popular (yellow)
                    badgeColor = 'black';
                } else if (tierCode === 'ultra_pro') {
                    badgeBg = '#38bdf8'; // Best Value (sky blue)
                    badgeColor = 'black';
                }
                badgeHtml = `
                    <div style="position: absolute; top: 16px; right: 16px; background: ${badgeBg}; color: ${badgeColor}; padding: 4px 12px; border-radius: 9999px; font-size: 0.7rem; font-weight: 800; font-family: var(--font-heading);">
                        ${plan.badge.toUpperCase()}
                    </div>
                `;
            }
            
            const featuresList = plan.features.map(f => `
                <li style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px; ${textLight}">
                    <i data-lucide="check" style="flex-shrink: 0; width: 16px; height: 16px; ${textLight ? 'color: white;' : 'color: var(--color-up);'}"></i> 
                    <span>${f}</span>
                </li>
            `).join('');
            
            return `
                <div class="pricing-card ${isActive ? 'premium' : ''}" style="${cardStyle}">
                    ${badgeHtml}
                    <h2 class="tier-name" style="font-size: 1.6rem; font-weight: 800; display: flex; align-items: center; gap: 8px; ${textLight}">
                        <span>${icon}</span> ${plan.name}
                    </h2>
                    <p style="${textLight ? 'color: rgba(255,255,255,0.8);' : 'color: var(--text-muted);'} font-size: 0.85rem; margin-top: 4px; margin-bottom: 16px;">
                        ${tierCode === 'free' ? 'Perfect for beginners' : tierCode === 'pro' ? 'Complete AI Stock Learning' : 'Elite Professional Suite'}
                    </p>
                    
                    <span class="price" style="font-size: 3rem; font-weight: 800; font-family: var(--font-heading); margin-bottom: 4px; ${textLight}">₹${plan.price}</span>
                    <span style="${textLight ? 'color: rgba(255,255,255,0.8);' : 'color: var(--text-secondary);'} font-size: 0.85rem; margin-bottom: 24px;">
                        ${tierCode === 'free' ? 'Forever' : 'Per Month'}
                    </span>
                    
                    <ul class="features-list" style="margin-top: 12px; list-style: none; padding: 0; ${textLight}">
                        ${featuresList}
                    </ul>
                    
                    <button class="btn ${tierCode === 'free' ? 'btn-secondary' : ''} action-btn" data-tier="${tierCode}" ${isActive ? 'disabled' : ''} style="${btnStyle}">
                        ${isActive ? 'Active Plan' : tierCode === 'free' ? 'Get Started' : `Subscribe ₹${plan.price} / Month`}
                    </button>
                </div>
            `;
        }).join('');
        
        container.innerHTML = `
            <div style="text-align: center; max-width: 600px; margin: 0 auto 40px auto;">
                <h1 style="font-family: var(--font-heading); font-size: 2.5rem; margin-bottom: 12px; font-weight: 800;">AI Stock Market Plans</h1>
                <p style="color: var(--text-secondary);">Learn the Indian Stock Market with AI-powered educational tools.</p>
            </div>

            <div id="pricingError" style="color: var(--color-down); background: var(--color-down-glow); border: 1px solid var(--color-down); padding: 12px; border-radius: 8px; max-width: 600px; margin: 0 auto 20px auto; font-size: 0.85rem; display: none;"></div>
            <div id="pricingSuccess" style="color: var(--color-up); background: var(--color-up-glow); border: 1px solid var(--color-up); padding: 12px; border-radius: 8px; max-width: 600px; margin: 0 auto 20px auto; font-size: 0.85rem; display: none;"></div>

            <!-- Three Column Pricing Grid -->
            <div class="pricing-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); max-width: 1100px; margin: 0 auto 48px auto; gap: 24px;">
                ${plansHtml}
            </div>

            <!-- Disclaimer -->
            <div style="text-align: center; color: var(--text-muted); font-size: 0.85rem; line-height: 1.6; max-width: 600px; margin: 0 auto;">
                <p>📌 Educational Purposes Only</p>
                <p>Not SEBI Registered Investment Advice.</p>
                <p>Investments are subject to market risks.</p>
            </div>
        `;

        lucide.createIcons();

        // Add action listeners
        container.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetTier = e.target.getAttribute('data-tier');
                if (!user) {
                    window.location.hash = '#login';
                    return;
                }
                
                const errBox = document.getElementById('pricingError');
                const succBox = document.getElementById('pricingSuccess');
                errBox.style.display = 'none';
                succBox.style.display = 'none';

                try {
                    const res = subscribeToTier(targetTier);
                    if (res.success) {
                        succBox.textContent = `Successfully updated to ${targetTier.toUpperCase().replace('_', ' ')} tier!`;
                        succBox.style.display = 'block';
                        onAuthChange(); // Reload balance and header
                        setTimeout(() => {
                            window.location.reload();
                        }, 1000);
                    }
                } catch (err) {
                    errBox.textContent = err.message;
                    errBox.style.display = 'block';
                }
            });
        });
    }

    updateView();
}

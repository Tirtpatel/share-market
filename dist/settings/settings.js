import { getCurrentUser } from '../../backend/Authentication/auth.js';

export function renderSettings(container) {
    const user = getCurrentUser();
    container.innerHTML = `
        <div style="margin-bottom: 32px;">
            <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">Settings & Preferences</h1>
            <p style="color: var(--text-secondary);">Manage account defaults, API integrations, and notification channels.</p>
        </div>

        <div class="card" style="max-width: 600px; margin-bottom: 24px;">
            <h3 style="font-family: var(--font-heading); margin-bottom: 16px;">Trading Account Preferences</h3>
            <div style="display: flex; flex-direction: column; gap: 16px;">
                <div class="form-group">
                    <label style="display: block; font-size: 0.85rem; margin-bottom: 6px; color: var(--text-secondary);">Default Underlying Index</label>
                    <select style="width: 100%; height: 42px; padding: 0 12px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-secondary);">
                        <option>NIFTY 50</option>
                        <option>BANKNIFTY</option>
                        <option>FINNIFTY</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label style="display: block; font-size: 0.85rem; margin-bottom: 6px; color: var(--text-secondary);">Default Chart Theme</label>
                    <select style="width: 100%; height: 42px; padding: 0 12px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-secondary);">
                        <option>Dark (Recommended)</option>
                        <option>Light</option>
                    </select>
                </div>
            </div>
        </div>
    `;
}

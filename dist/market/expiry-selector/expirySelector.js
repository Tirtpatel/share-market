export function renderExpirySelector(container, onChange) {
    container.innerHTML = `
        <select class="expiry-select" style="height: 42px; padding: 0 16px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-secondary); min-width: 180px;">
            <option value="weekly-1">02-Jul-2026 (Weekly)</option>
            <option value="weekly-2">09-Jul-2026 (Weekly)</option>
            <option value="monthly">30-Jul-2026 (Monthly)</option>
        </select>
    `;
    container.querySelector('.expiry-select').addEventListener('change', (e) => {
        if (onChange) onChange(e.target.value);
    });
}

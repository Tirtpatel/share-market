export function renderStrikeSelector(container, onChange) {
    container.innerHTML = `
        <select class="strike-select" style="height: 42px; padding: 0 16px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-secondary); min-width: 150px;">
            <option value="all">All Strikes</option>
            <option value="itm">In The Money (ITM)</option>
            <option value="otm">Out of The Money (OTM)</option>
            <option value="atm">Near ATM Only</option>
        </select>
    `;
    container.querySelector('.strike-select').addEventListener('change', (e) => {
        if (onChange) onChange(e.target.value);
    });
}

export function renderTradingViewWidget(container, symbol = "NSE:RELIANCE") {
    container.innerHTML = `<div id="tv_chart_container" style="height: 600px; width: 100%;"></div>`;
    
    // Check if widget is already loaded in window
    if (window.TradingView) {
        new window.TradingView.widget({
            container_id: "tv_chart_container",
            autosize: true,
            symbol: symbol,
            interval: "15",
            theme: "dark",
            locale: "en",
            toolbar_bg: "#131722",
            allow_symbol_change: true,
            studies: ["RSI", "MACD"]
        });
    } else {
        container.innerHTML = `
            <div style="padding: 40px; text-align: center; color: var(--text-muted);">
                <p>TradingView library not loaded. Make sure script is included in index.html.</p>
            </div>
        `;
    }
}

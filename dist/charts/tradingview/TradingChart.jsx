import { useEffect } from "react";

export default function TradingChart() {
  useEffect(() => {
    // Check if TradingView script is loaded
    if (window.TradingView) {
      new window.TradingView.widget({
        container_id: "tv_chart",
        autosize: true,
        symbol: "NSE:RELIANCE",
        interval: "5",
        theme: "dark",
        locale: "en",
        toolbar_bg: "#131722",
        allow_symbol_change: true,
        studies: [
          "RSI",
          "MACD",
          "Supertrend"
        ]
      });
    }
  }, []);

  return <div id="tv_chart" style={{ height: "700px", width: "100%" }} />;
}

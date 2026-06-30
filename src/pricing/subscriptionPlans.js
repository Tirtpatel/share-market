export const SUBSCRIPTION_PLANS = {
  FREE: {
    id: "free",
    name: "Free",
    price: 0,
    currency: "INR",
    billing: "Monthly",
    badge: "Starter",
    features: [
      "Basic Charts",
      "Basic Watchlist",
      "5 AI Analyses / Day",
      "Delayed Market Data"
    ]
  },

  PRO: {
    id: "pro",
    name: "Pro",
    price: 250,
    currency: "INR",
    billing: "Monthly",
    badge: "Popular",
    features: [
      "Live NSE/BSE Market",
      "TradingView Charts",
      "All Technical Indicators",
      "AI Scanner",
      "AI Buy & Sell Signals",
      "Watchlist",
      "Portfolio",
      "Paper Trading",
      "Backtesting",
      "AI Alerts",
      "Priority Support"
    ]
  },

  ULTRA_PRO: {
    id: "ultra_pro",
    name: "Ultra Pro",
    price: 349,
    currency: "INR",
    billing: "Monthly",
    autoRenew: true,
    maxRenewalMonths: 36, // 3 years
    duration: "1 Month",
    badge: "Best Value",
    features: [
      "Everything in Pro",
      "Unlimited AI Analysis",
      "Live NSE/BSE Market",
      "TradingView Premium Charts",
      "Live Option Chain",
      "Live Futures Chain",
      "Open Interest (OI)",
      "PCR Analysis",
      "Implied Volatility (IV)",
      "Greeks",
      "Market Depth",
      "AI Scanner",
      "AI Buy Signal",
      "AI Sell Signal",
      "AI Alerts",
      "AI Future Scanner",
      "Tomorrow Prediction",
      "1 Day Forecast",
      "1 Week Forecast",
      "1 Month Forecast",
      "2 Month Forecast",
      "3 Month Forecast",
      "6 Month Forecast",
      "12 Month Forecast",
      "Unlimited Watchlist",
      "Unlimited Portfolio",
      "Paper Trading",
      "Backtesting",
      "Premium Indicators",
      "Priority Customer Support"
    ]
  }
};

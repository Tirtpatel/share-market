export const MARKET_CONFIG = {
  exchanges: [
    {
      id: "NSE",
      name: "National Stock Exchange",
      enabled: true,
      loadAllSymbols: false,

      segments: [
        "EQ",
        "FNO",
        "ETF",
        "INDEX",
        "SME",
        "MF"
      ]
    },

    {
      id: "BSE",
      name: "Bombay Stock Exchange",
      enabled: true,
      loadAllSymbols: false,

      segments: [
        "EQ",
        "FNO",
        "ETF",
        "INDEX",
        "SME"
      ]
    }
  ],

  indices: [
    "NIFTY 50",
    "NIFTY NEXT 50",
    "BANKNIFTY",
    "FINNIFTY",
    "MIDCPNIFTY",
    "SENSEX",
    "BANKEX"
  ],

  features: {
    liveMarket: true,
    tradingViewChart: true,
    optionChain: true,
    futuresChain: true,
    marketDepth: true,
    oi: true,
    pcr: true,
    iv: true,
    greeks: true,
    aiScanner: true,
    aiSignals: true,
    watchlist: true,
    portfolio: true
  }
};

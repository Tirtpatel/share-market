export const MARKET_CONFIG = {

  exchanges: [
    {
      code: "NSE",
      name: "National Stock Exchange",
      enabled: true,

      segments: [
        "EQ",
        "FNO",
        "ETF",
        "INDEX",
        "MF",
        "SME"
      ]
    },

    {
      code: "BSE",
      name: "Bombay Stock Exchange",
      enabled: true,

      segments: [
        "EQ",
        "FNO",
        "ETF",
        "INDEX",
        "SME"
      ]
    }
  ],

  features: {

    liveMarket: true,

    searchAllStocks: true,

    watchlist: true,

    portfolio: true,

    optionChain: true,

    futuresChain: true,

    tradingViewChart: true,

    marketDepth: true,

    aiScanner: true,

    aiSignals: true
  }

};

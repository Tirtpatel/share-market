export const NiftyModule = {

  charts: {
    tradingView: true,
    liveChart: true,
    multiChart: true,
    fullscreen: true,
    drawingTools: true,
    indicators: true,
    timeFrames: [
      "1m",
      "3m",
      "5m",
      "15m",
      "30m",
      "1H",
      "4H",
      "1D",
      "1W",
      "1M"
    ]
  },

  indices: [
    "NIFTY 50",
    "BANKNIFTY",
    "FINNIFTY",
    "MIDCPNIFTY",
    "NIFTY NEXT 50",
    "NIFTY AUTO",
    "NIFTY IT",
    "NIFTY FMCG",
    "NIFTY PHARMA",
    "NIFTY METAL",
    "NIFTY ENERGY",
    "NIFTY REALTY",
    "NIFTY PSU BANK",
    "NIFTY PRIVATE BANK",
    "NIFTY MEDIA",
    "NIFTY HEALTHCARE",
    "NIFTY CONSUMPTION",
    "NIFTY INFRASTRUCTURE"
  ],

  optionChain: {
    live: true,
    callOptions: true,
    putOptions: true,
    expirySelection: true,
    strikeSelection: true,
    openInterest: true,
    oiChange: true,
    volume: true,
    iv: true,
    delta: true,
    gamma: true,
    theta: true,
    vega: true,
    rho: true,
    pcr: true
  },

  futures: {
    live: true,
    currentMonth: true,
    nextMonth: true,
    farMonth: true,
    volume: true,
    oi: true
  },

  aiAnalysis: {
    buySignal: true,
    sellSignal: true,
    trendPrediction: true,
    supportResistance: true,
    confidenceScore: true
  }
};

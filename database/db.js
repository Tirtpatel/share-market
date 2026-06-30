/**
 * LocalStorage Database Manager (Mock SQLite/Database Engine)
 * Manages tables for Users, Portfolios, Watchlists, Alerts, and News/Stock seed data.
 */

// Seed stocks data
const DEFAULT_STOCKS = [
    { ticker: 'AAPL', name: 'Apple Inc.', sector: 'Technology', basePrice: 175.50, description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.' },
    { ticker: 'MSFT', name: 'Microsoft Corporation', sector: 'Technology', basePrice: 420.10, description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide.' },
    { ticker: 'NVDA', name: 'NVIDIA Corporation', sector: 'Semiconductors', basePrice: 875.00, description: 'NVIDIA Corporation focuses on personal computer graphics, graphics processing units, and also artificial intelligence solutions.' },
    { ticker: 'AMZN', name: 'Amazon.com, Inc.', sector: 'Consumer Cyclical', basePrice: 180.20, description: 'Amazon.com, Inc. engages in the retail sale of consumer products and subscriptions in North America and internationally.' },
    { ticker: 'GOOGL', name: 'Alphabet Inc.', sector: 'Communication Services', basePrice: 170.80, description: 'Alphabet Inc. provides search, online advertising, cloud computing, software, hardware, and other products.' },
    { ticker: 'TSLA', name: 'Tesla, Inc.', sector: 'Automotive', basePrice: 185.00, description: 'Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems.' },
    { ticker: 'META', name: 'Meta Platforms, Inc.', sector: 'Communication Services', basePrice: 485.30, description: 'Meta Platforms, Inc. focuses on building products that enable people to connect and share through mobile devices.' },
    { ticker: 'NFLX', name: 'Netflix, Inc.', sector: 'Entertainment', basePrice: 610.50, description: 'Netflix, Inc. provides entertainment services with paid memberships in approximately 190 countries.' },
    { ticker: 'RELIANCE', name: 'Reliance Industries Limited', sector: 'Energy & Conglomerate', basePrice: 2995.80, description: 'Reliance Industries Limited is a multinational conglomerate company headquartered in Mumbai, India. Its businesses include energy, petrochemicals, natural gas, retail, telecommunications, mass media, and textiles.' }
];

const DEFAULT_NEWS = {
    'AAPL': [
        "Apple targets AI enhancements for Siri in upcoming iOS release.",
        "Global iPhone sales show surprise resilience in major Asian markets.",
        "Supply chain reports suggest minor adjustments to MacBook display modules."
    ],
    'MSFT': [
        "Microsoft cloud revenues hit record levels as Azure demand increases.",
        "Microsoft launches next-generation Copilot features for developer suite.",
        "Regulatory review opens into Microsoft partnership with major AI research firm."
    ],
    'NVDA': [
        "Nvidia introduces high-performance Blackwell chips for AI workloads.",
        "Demand outstrips supply for Nvidia enterprise GPU accelerators.",
        "Semiconductor stock rally continues led by record NVDA quarterly outlook."
    ],
    'AMZN': [
        "Amazon Web Services rolls out new server chips to reduce AI costs.",
        "E-commerce efficiency upgrades lead to improved Amazon shipping speeds.",
        "Amazon logistics network undergoes dynamic optimization changes."
    ],
    'GOOGL': [
        "Google Cloud announces expanded chip partnership at enterprise forum.",
        "Google Gemini updates show strong performance gains in benchmarks.",
        "Legal arguments conclude in advertising division antitrust lawsuit."
    ],
    'TSLA': [
        "Tesla vehicle production reaches milestone at international gigafactory.",
        "Model 3 updates roll out to European and North American showrooms.",
        "Analyst sentiments remain mixed on Tesla autopilot safety standards."
    ],
    'META': [
        "Meta ad platform efficiency increases via deep neural networks.",
        "Llama open-source model downloads surpass major milestones.",
        "Meta announces plans to build sustainable custom energy infrastructure."
    ],
    'NFLX': [
        "Netflix subscriber growth accelerates past analyst estimates.",
        "Streaming giant expands sports broadcast deals with major live event.",
        "Production budgets stabilize as Netflix shifts focus toward localization."
    ],
    'RELIANCE': [
        "Reliance Industries partners with global tech leaders for retail expansion.",
        "Refining margins stabilize as oil demand recovers in domestic hubs.",
        "Jio telecom subscriber additions accelerate following new service rollout."
    ]
};

const DEFAULT_COURSES = [
    { id: 1, title: 'Technical Analysis Foundations', level: 'Beginner', description: 'Learn how to interpret price action, moving averages, and index oscillators.' },
    { id: 2, title: 'Risk & Portfolio Management', level: 'Intermediate', description: 'Strategies to protect capital, set limits, and balance stock assets.' }
];

const DEFAULT_LESSONS = [
    { id: 1, courseId: 1, title: 'Understanding RSI', readTime: '5 mins', content: 'The Relative Strength Index (RSI) is a momentum oscillator that measures the speed and change of price movements. RSI oscillates between 0 and 100. Traditionally, an RSI value of 70 or above indicates that a security is becoming overbought or overvalued and may be primed for a trend reversal or corrective price pullback. An RSI reading of 30 or below indicates an oversold or undervalued condition.', sequenceOrder: 1 },
    { id: 2, courseId: 1, title: 'Decoding the MACD', readTime: '8 mins', content: 'Moving Average Convergence Divergence (MACD) is a trend-following momentum indicator that shows the relationship between two moving averages of a security’s price. The MACD is calculated by subtracting the 26-period Exponential Moving Average (EMA) from the 12-period EMA. A nine-day EMA of the MACD called the "signal line," is then plotted on top of the MACD line, which can function as a trigger for buy and sell signals.', sequenceOrder: 2 },
    { id: 3, courseId: 1, title: 'Candlestick Chart Basics', readTime: '6 mins', content: 'Candlestick charts are a visual representation of price movements on a chart. Each candle displays the open, high, low, and close prices for a specific time period. The "body" represents the range between open and close, while the "wicks" or "shadows" represent the high and low. Bullish candles are typically green (close > open), and bearish candles are red (close < open).', sequenceOrder: 3 },
    { id: 4, courseId: 2, title: 'Portfolio Management Rules', readTime: '10 mins', content: 'Successful trading is 20% strategy and 80% risk management. Key rules include: never risk more than 1-2% of your capital on a single trade, use stop-loss orders to limit losses automatically, and maintain a diversified portfolio across sectors to avoid catastrophic single-industry collapses.', sequenceOrder: 1 }
];

export class LocalDatabase {
    constructor() {
        this.init();
    }

    init() {
        const currentStocks = JSON.parse(localStorage.getItem('stocks') || '[]');
        const relianceStock = currentStocks.find(s => s.ticker === 'RELIANCE');
        const hasUpdatedReliance = relianceStock && relianceStock.basePrice === 2995.80;
        if (!localStorage.getItem('stocks_initialized') || !localStorage.getItem('courses') || currentStocks.length !== DEFAULT_STOCKS.length || !hasUpdatedReliance) {
            localStorage.setItem('stocks', JSON.stringify(DEFAULT_STOCKS));
            localStorage.setItem('news', JSON.stringify(DEFAULT_NEWS));
            localStorage.setItem('learn', JSON.stringify(DEFAULT_LESSONS));
            localStorage.setItem('courses', JSON.stringify(DEFAULT_COURSES));
            localStorage.setItem('lessons', JSON.stringify(DEFAULT_LESSONS));
            localStorage.setItem('users', JSON.stringify([{
                id: 'admin-1',
                email: 'admin@stockai.com',
                password: 'password123', // Clean plain-text/mock hash for local dev
                name: 'StockAI Admin',
                balance: 100000.00,
                tier: 'pro'
            }]));
            
            // Seed transactions
            localStorage.setItem('portfolios', JSON.stringify([
                { id: 'tx-1', userId: 'admin-1', ticker: 'AAPL', qty: 50, buyPrice: 170.20, date: '2026-05-15' },
                { id: 'tx-2', userId: 'admin-1', ticker: 'MSFT', qty: 20, buyPrice: 410.50, date: '2026-05-20' },
                { id: 'tx-3', userId: 'admin-1', ticker: 'NVDA', qty: 10, buyPrice: 850.00, date: '2026-06-01' }
            ]));

            // Seed watchlists
            localStorage.setItem('watchlists', JSON.stringify([
                { userId: 'admin-1', ticker: 'TSLA' },
                { userId: 'admin-1', ticker: 'GOOGL' }
            ]));

            // Seed alerts
            localStorage.setItem('alerts', JSON.stringify([
                { id: 'al-1', userId: 'admin-1', ticker: 'AAPL', condition: 'greaterThan', value: 180, isActive: true, createdAt: '2026-06-20' },
                { id: 'al-2', userId: 'admin-1', ticker: 'TSLA', condition: 'lessThan', value: 175, isActive: true, createdAt: '2026-06-25' }
            ]));

            localStorage.setItem('stocks_initialized', 'true');
        }
    }

    // --- Users ---
    getUsers() {
        return JSON.parse(localStorage.getItem('users') || '[]');
    }

    saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    }

    // --- Stocks ---
    getStocks() {
        return JSON.parse(localStorage.getItem('stocks') || '[]');
    }

    updateStockPrices(pricesMap) {
        const stocks = this.getStocks();
        const updated = stocks.map(stock => {
            if (pricesMap[stock.ticker]) {
                return { ...stock, basePrice: pricesMap[stock.ticker] };
            }
            return stock;
        });
        localStorage.setItem('stocks', JSON.stringify(updated));
    }

    // --- Portfolios ---
    getPortfolio(userId) {
        const txs = JSON.parse(localStorage.getItem('portfolios') || '[]');
        return txs.filter(tx => tx.userId === userId);
    }

    addTransaction(userId, ticker, qty, price, date) {
        const txs = JSON.parse(localStorage.getItem('portfolios') || '[]');
        const newTx = {
            id: 'tx-' + Math.random().toString(36).substr(2, 9),
            userId,
            ticker: ticker.toUpperCase(),
            qty: Number(qty),
            buyPrice: Number(price),
            date: date || new Date().toISOString().split('T')[0]
        };
        txs.push(newTx);
        localStorage.setItem('portfolios', JSON.stringify(txs));
        return newTx;
    }

    removeTransaction(txId) {
        let txs = JSON.parse(localStorage.getItem('portfolios') || '[]');
        txs = txs.filter(tx => tx.id !== txId);
        localStorage.setItem('portfolios', JSON.stringify(txs));
    }

    // --- Watchlists ---
    getWatchlist(userId) {
        const watchlist = JSON.parse(localStorage.getItem('watchlists') || '[]');
        return watchlist.filter(item => item.userId === userId).map(item => item.ticker);
    }

    toggleWatchlist(userId, ticker) {
        let watchlist = JSON.parse(localStorage.getItem('watchlists') || '[]');
        const index = watchlist.findIndex(item => item.userId === userId && item.ticker === ticker);
        if (index > -1) {
            watchlist.splice(index, 1);
            localStorage.setItem('watchlists', JSON.stringify(watchlist));
            return false; // Removed
        } else {
            watchlist.push({ userId, ticker });
            localStorage.setItem('watchlists', JSON.stringify(watchlist));
            return true; // Added
        }
    }

    // --- Alerts ---
    getAlerts(userId) {
        const alerts = JSON.parse(localStorage.getItem('alerts') || '[]');
        return alerts.filter(item => item.userId === userId);
    }

    addAlert(userId, ticker, condition, value) {
        const alerts = JSON.parse(localStorage.getItem('alerts') || '[]');
        const newAlert = {
            id: 'al-' + Math.random().toString(36).substr(2, 9),
            userId,
            ticker: ticker.toUpperCase(),
            condition,
            value: Number(value),
            isActive: true,
            createdAt: new Date().toISOString().split('T')[0]
        };
        alerts.push(newAlert);
        localStorage.setItem('alerts', JSON.stringify(alerts));
        return newAlert;
    }

    deleteAlert(alertId) {
        let alerts = JSON.parse(localStorage.getItem('alerts') || '[]');
        alerts = alerts.filter(item => item.id !== alertId);
        localStorage.setItem('alerts', JSON.stringify(alerts));
    }

    triggerAlert(alertId) {
        const alerts = JSON.parse(localStorage.getItem('alerts') || '[]');
        const alert = alerts.find(item => item.id === alertId);
        if (alert) {
            alert.isActive = false;
            localStorage.setItem('alerts', JSON.stringify(alerts));
        }
    }

    // --- Learn ---
    getLearnArticles() {
        return JSON.parse(localStorage.getItem('learn') || '[]');
    }

    getCourses() {
        return JSON.parse(localStorage.getItem('courses') || '[]');
    }

    getLessons(courseId) {
        const all = JSON.parse(localStorage.getItem('lessons') || '[]');
        return courseId ? all.filter(l => l.courseId === Number(courseId)) : all;
    }

    // --- News ---
    getNews(ticker) {
        const newsMap = JSON.parse(localStorage.getItem('news') || '{}');
        return newsMap[ticker.toUpperCase()] || ["Standard market update for " + ticker];
    }
}

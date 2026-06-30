import { LocalDatabase } from '../../database/db.js';
import { getCurrentUser } from '../Authentication/auth.js';
import { getStocks } from '../Stock API/stockApi.js';

const db = new LocalDatabase();

export function getPortfolioDetails() {
    const user = getCurrentUser();
    if (!user) throw new Error('Unauthorized');

    const txs = db.getPortfolio(user.id);
    const stocks = getStocks();
    
    // Group transactions by ticker
    const holdingsMap = {};
    
    txs.forEach(tx => {
        if (!holdingsMap[tx.ticker]) {
            holdingsMap[tx.ticker] = {
                ticker: tx.ticker,
                shares: 0,
                totalCost: 0,
                transactions: []
            };
        }
        holdingsMap[tx.ticker].shares += tx.qty;
        holdingsMap[tx.ticker].totalCost += tx.qty * tx.buyPrice;
        holdingsMap[tx.ticker].transactions.push(tx);
    });

    const holdings = [];
    let totalPortfolioValue = 0;
    let totalPortfolioCost = 0;

    Object.keys(holdingsMap).forEach(ticker => {
        const item = holdingsMap[ticker];
        if (item.shares <= 0) return; // Sold off completely

        const stock = stocks.find(s => s.ticker === ticker);
        const currentPrice = stock ? stock.basePrice : item.totalCost / item.shares;
        
        const currentValue = item.shares * currentPrice;
        const avgPrice = item.totalCost / item.shares;
        const gainLoss = currentValue - item.totalCost;
        const gainLossPercent = (gainLoss / item.totalCost) * 100;

        totalPortfolioValue += currentValue;
        totalPortfolioCost += item.totalCost;

        holdings.push({
            ticker,
            name: stock ? stock.name : ticker,
            shares: item.shares,
            avgBuyPrice: Number(avgPrice.toFixed(2)),
            currentPrice: Number(currentPrice.toFixed(2)),
            costBasis: Number(item.totalCost.toFixed(2)),
            currentValue: Number(currentValue.toFixed(2)),
            gainLoss: Number(gainLoss.toFixed(2)),
            gainLossPercent: Number(gainLossPercent.toFixed(2)),
            transactions: item.transactions
        });
    });

    const netGainLoss = totalPortfolioValue - totalPortfolioCost;
    const netGainLossPercent = totalPortfolioCost > 0 ? (netGainLoss / totalPortfolioCost) * 100 : 0;

    return {
        holdings,
        summary: {
            totalValue: Number(totalPortfolioValue.toFixed(2)),
            totalCost: Number(totalPortfolioCost.toFixed(2)),
            netGainLoss: Number(netGainLoss.toFixed(2)),
            netGainLossPercent: Number(netGainLossPercent.toFixed(2))
        }
    };
}

export function buyStock(ticker, qty, price) {
    const user = getCurrentUser();
    if (!user) throw new Error('Unauthorized');

    const totalCost = qty * price;
    
    // Check balance
    const users = db.getUsers();
    const uIndex = users.findIndex(u => u.id === user.id);
    if (uIndex === -1) throw new Error('User not found');
    if (users[uIndex].balance < totalCost) {
        throw new Error('Insufficient funds');
    }

    // Deduct balance
    users[uIndex].balance -= totalCost;
    db.saveUsers(users);

    // Save transaction
    const tx = db.addTransaction(user.id, ticker, qty, price);
    return { success: true, transaction: tx, newBalance: users[uIndex].balance };
}

export function sellStock(ticker, qty, price) {
    const user = getCurrentUser();
    if (!user) throw new Error('Unauthorized');

    const portfolio = getPortfolioDetails();
    const holding = portfolio.holdings.find(h => h.ticker === ticker.toUpperCase());
    
    if (!holding || holding.shares < qty) {
        throw new Error('Insufficient shares to complete sale');
    }

    const totalPayout = qty * price;

    // Credit balance
    const users = db.getUsers();
    const uIndex = users.findIndex(u => u.id === user.id);
    if (uIndex === -1) throw new Error('User not found');
    users[uIndex].balance += totalPayout;
    db.saveUsers(users);

    // Add negative transaction to reduce shares
    const tx = db.addTransaction(user.id, ticker, -qty, price);
    return { success: true, transaction: tx, newBalance: users[uIndex].balance };
}

// Watchlist methods
export function getWatchlistDetails() {
    const user = getCurrentUser();
    if (!user) throw new Error('Unauthorized');
    
    const tickers = db.getWatchlist(user.id);
    const stocks = getStocks();
    
    return stocks.filter(s => tickers.includes(s.ticker));
}

export function toggleWatchlist(ticker) {
    const user = getCurrentUser();
    if (!user) throw new Error('Unauthorized');
    
    const added = db.toggleWatchlist(user.id, ticker.toUpperCase());
    return { success: true, added };
}

// Alerts methods
export function getUserAlerts() {
    const user = getCurrentUser();
    if (!user) throw new Error('Unauthorized');
    return db.getAlerts(user.id);
}

export function createAlert(ticker, condition, value) {
    const user = getCurrentUser();
    if (!user) throw new Error('Unauthorized');
    const alert = db.addAlert(user.id, ticker, condition, value);
    return { success: true, alert };
}

export function deleteAlert(id) {
    const user = getCurrentUser();
    if (!user) throw new Error('Unauthorized');
    db.deleteAlert(id);
    return { success: true };
}

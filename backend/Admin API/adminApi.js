import { LocalDatabase } from '../../database/db.js';

const db = new LocalDatabase();

export function getSystemMetrics() {
    const users = db.getUsers();
    const stocks = db.getStocks();
    
    let totalBalances = 0;
    let proCount = 0;
    users.forEach(u => {
        totalBalances += u.balance;
        if (u.tier === 'pro' || u.tier === 'enterprise') proCount++;
    });

    const portfolios = JSON.parse(localStorage.getItem('portfolios') || '[]');
    const alerts = JSON.parse(localStorage.getItem('alerts') || '[]');

    return {
        totalUsers: users.length,
        proUsers: proCount,
        supportedStocks: stocks.length,
        totalTransactionsCount: portfolios.length,
        totalActiveAlertsCount: alerts.filter(a => a.isActive).length,
        systemBalance: Number(totalBalances.toFixed(2))
    };
}

export function resetSystem() {
    localStorage.removeItem('stocks_initialized');
    localStorage.removeItem('stocks');
    localStorage.removeItem('news');
    localStorage.removeItem('learn');
    localStorage.removeItem('users');
    localStorage.removeItem('portfolios');
    localStorage.removeItem('watchlists');
    localStorage.removeItem('alerts');
    
    db.init();
    return { success: true };
}

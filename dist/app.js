// Core Application Shell & SPA Router
import { LocalDatabase } from '../database/db.js';
import { getCurrentUser, logout } from '../backend/Authentication/auth.js';
import { getStocks, getLivePriceTicks } from '../backend/Stock API/stockApi.js';
import { addFunds, getUserProfile } from '../backend/User API/userApi.js';

// Views
import { renderHome } from './home/home.js';
import { renderDashboard } from './dashboard/dashboard.js';
import { renderLiveMarket } from './market/live-market/liveMarket.js';
import { renderOptionChain } from './market/option-chain/optionChain.js';
import { renderFutures } from './market/futures/futures.js';
import { renderOIAnalysis } from './market/oi-analysis/oiAnalysis.js';
import { renderAIScanner } from './ai/ai-scanner/aiScanner.js';
import { renderAIAnalysis } from './ai/ai-analysis/aiAnalysis.js';
import { renderStockDetails } from './stocks/stock-details/stockDetails.js';
import { renderPortfolio } from './portfolio/portfolio.js';
import { renderWatchlist } from './watchlist/watchlist.js';
import { renderAlerts } from './alerts/alerts.js';
import { renderLearn } from './learn/learn.js';
import { renderPricing } from './pricing/pricing.js';
import { renderLogin } from './login/login.js';

const db = new LocalDatabase();
const activeNotifications = [];

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    setupRouter();
    setupGlobalSearch();
    setupHeaderBalance();
    setupNotifications();
    setupTickerTape();
    startPriceTicker();
    
    // Initial navigation
    navigate();
}

// Router Implementation
function setupRouter() {
    window.addEventListener('hashchange', () => {
        navigate();
    });
}

function navigate() {
    const workspace = document.getElementById('mainWorkspace');
    const hash = window.location.hash || '#home';
    const viewName = hash.split('?')[0].replace('#', '');
    
    // Highlight sidebar active item
    document.querySelectorAll('#sidebarNav a').forEach(item => {
        const itemRoute = item.getAttribute('href').split('?')[0].replace('#', '');
        item.classList.toggle('active', itemRoute === viewName);
    });

    // Load view
    switch (viewName) {
        case 'home':
            renderHome(workspace);
            break;
        case 'dashboard':
            renderDashboard(workspace);
            break;
        case 'market':
            renderLiveMarket(workspace, updateAuthHeader);
            break;
        case 'option-chain':
            renderOptionChain(workspace);
            break;
        case 'futures':
            renderFutures(workspace);
            break;
        case 'oi-analysis':
            renderOIAnalysis(workspace);
            break;
        case 'ai-scanner':
            renderAIScanner(workspace);
            break;
        case 'details':
            renderStockDetails(workspace, null, updateAuthHeader);
            break;
        case 'ai-analysis':
            renderAIAnalysis(workspace);
            break;
        case 'portfolio':
            renderPortfolio(workspace, updateAuthHeader);
            break;
        case 'watchlist':
            renderWatchlist(workspace, updateAuthHeader);
            break;
        case 'alerts':
            renderAlerts(workspace, checkCustomAlerts);
            break;
        case 'learn':
            renderLearn(workspace);
            break;
        case 'pricing':
            renderPricing(workspace, updateAuthHeader);
            break;
        case 'login':
            renderLogin(workspace, updateAuthHeader);
            break;
        default:
            renderHome(workspace);
    }
}

// Top Ticker Tape Setup
function setupTickerTape() {
    const container = document.getElementById('tickerContent');
    const stocks = getStocks();
    
    container.innerHTML = stocks.map(s => `
        <div class="ticker-item" id="ticker-${s.ticker}" data-ticker="${s.ticker}">
            <span class="symbol">${s.ticker}</span>
            <span class="price">$${s.basePrice.toFixed(2)}</span>
            <span class="change">0.00%</span>
        </div>
    `).join('');

    // Bind click
    container.querySelectorAll('.ticker-item').forEach(item => {
        item.addEventListener('click', () => {
            const t = item.getAttribute('data-ticker');
            window.location.hash = `#details?ticker=${t}`;
        });
    });
}

// Live price ticking feed simulation
function startPriceTicker() {
    const stocks = getStocks();
    
    setInterval(() => {
        // Pick random stock to tick
        const randomIndex = Math.floor(Math.random() * stocks.length);
        const targetStock = stocks[randomIndex];
        
        const tick = getLivePriceTicks(targetStock.ticker);
        
        // Update ticker DOM
        const tickerEl = document.getElementById(`ticker-${targetStock.ticker}`);
        if (tickerEl) {
            tickerEl.querySelector('.price').textContent = `$${tick.price.toFixed(2)}`;
            const changeEl = tickerEl.querySelector('.change');
            
            const isUp = tick.changePercent >= 0;
            tickerEl.className = `ticker-item ${isUp ? 'up' : 'down'}`;
            changeEl.innerHTML = `${isUp ? '<i data-lucide="trending-up"></i>' : '<i data-lucide="trending-down"></i>'} ${tick.changePercent.toFixed(2)}%`;
            lucide.createIcons({ attrs: { class: 'icon-mini' } });

            // Flash effect
            tickerEl.style.background = isUp ? 'var(--color-up-glow)' : 'var(--color-down-glow)';
            setTimeout(() => {
                tickerEl.style.background = 'none';
            }, 500);
        }

        // Check active triggers
        checkCustomAlerts(targetStock.ticker, tick.price);
    }, 4000);
}

// Custom Alerts Engine check
function checkCustomAlerts(tickerSymbol, currentPrice) {
    const user = getCurrentUser();
    if (!user) return;

    const alertRules = db.getAlerts(user.id);
    alertRules.forEach(rule => {
        if (!rule.isActive || rule.ticker !== tickerSymbol) return;

        let triggered = false;
        if (rule.condition === 'greaterThan' && currentPrice >= rule.value) triggered = true;
        if (rule.condition === 'lessThan' && currentPrice <= rule.value) triggered = true;

        if (triggered) {
            // Trigger alert
            db.triggerAlert(rule.id);
            pushNotification(`${rule.ticker} alert fired! Price reached $${currentPrice.toFixed(2)} (Target: $${rule.value.toFixed(2)})`);
        }
    });
}

function pushNotification(message) {
    const dateStr = new Date().toLocaleTimeString();
    activeNotifications.unshift({ message, time: dateStr });
    
    // Show badge
    const badge = document.getElementById('notifBadge');
    badge.classList.remove('hidden');

    // Re-draw list
    const container = document.getElementById('notificationsList');
    container.innerHTML = activeNotifications.map(n => `
        <div class="notif-item">
            <p>${n.message}</p>
            <p class="time">${n.time}</p>
        </div>
    `).join('');
}

// Notifications toggle
function setupNotifications() {
    const trigger = document.getElementById('notificationsBtn');
    const dropdown = document.getElementById('notificationsDropdown');
    const badge = document.getElementById('notifBadge');

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
        badge.classList.add('hidden'); // Clear badge
    });

    document.addEventListener('click', () => {
        dropdown.classList.remove('active');
    });
}

// Header & Profile Setup
function setupHeaderBalance() {
    updateAuthHeader();

    // Deposit funds button
    document.getElementById('addFundsBtn').addEventListener('click', () => {
        const amountStr = prompt("Enter amount of simulation cash to deposit ($):", "10000");
        if (amountStr) {
            const amt = Number(amountStr);
            if (!isNaN(amt) && amt > 0) {
                addFunds(amt);
                updateAuthHeader();
                navigate(); // Reload active view to pick up new funds
            } else {
                alert("Invalid deposit amount.");
            }
        }
    });
}

export function updateAuthHeader() {
    const user = getCurrentUser();
    const widget = document.getElementById('authWidget');
    const balanceDisplay = document.getElementById('headerBalanceDisplay');
    const balanceValue = document.getElementById('headerBalanceValue');

    if (user) {
        // Update Sidebar avatar widget
        const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
        const displayTier = user.tier.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        widget.innerHTML = `
            <div class="auth-widget-box">
                <div class="user-avatar">${initials}</div>
                <div class="user-info-brief">
                    <div class="name">${user.name}</div>
                    <div class="role ${user.tier}">${displayTier} Plan</div>
                </div>
                <i data-lucide="log-out" class="logout-btn" id="sidebarLogoutBtn" title="Log Out"></i>
            </div>
        `;

        lucide.createIcons();

        document.getElementById('sidebarLogoutBtn').addEventListener('click', () => {
            logout();
            window.location.hash = '#home';
            updateAuthHeader();
        });

        // Update Topbar balance
        balanceValue.textContent = `$${user.balance.toFixed(2)}`;
        balanceDisplay.classList.remove('hidden');
    } else {
        // Sidebar login box
        widget.innerHTML = `
            <button class="login-prompt-btn" onclick="window.location.hash = '#login'">
                <i data-lucide="log-in"></i> Sign In
            </button>
        `;
        lucide.createIcons();
        balanceDisplay.classList.add('hidden');
    }
}

// Global search bar handler
function setupGlobalSearch() {
    const input = document.getElementById('globalStockSearch');
    const dropdown = document.getElementById('searchResultsDropdown');
    const stocks = getStocks();

    input.addEventListener('input', () => {
        const query = input.value.toLowerCase().trim();
        if (!query) {
            dropdown.classList.remove('active');
            return;
        }

        const matches = stocks.filter(s => 
            s.ticker.toLowerCase().includes(query) ||
            s.name.toLowerCase().includes(query)
        );

        if (matches.length === 0) {
            dropdown.innerHTML = `<div style="padding: 12px 16px; color: var(--text-muted); font-size: 0.85rem;">No matches found</div>`;
        } else {
            dropdown.innerHTML = matches.map(s => `
                <div class="search-result-item" data-ticker="${s.ticker}">
                    <span class="ticker">${s.ticker}</span>
                    <span class="name">${s.name}</span>
                </div>
            `).join('');
        }

        dropdown.classList.add('active');

        // Bind clicks
        dropdown.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const tick = item.getAttribute('data-ticker');
                input.value = '';
                dropdown.classList.remove('active');
                window.location.hash = `#details?ticker=${tick}`;
            });
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header-search')) {
            dropdown.classList.remove('active');
        }
    });
}

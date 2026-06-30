import { LocalDatabase } from '../../database/db.js';
import { getCurrentUser } from '../Authentication/auth.js';

const db = new LocalDatabase();

export function subscribeToTier(tier) {
    const activeUser = getCurrentUser();
    if (!activeUser) throw new Error('Unauthorized');
    
    if (tier !== 'free' && tier !== 'pro' && tier !== 'ultra_pro') {
        throw new Error('Invalid subscription tier');
    }
    
    const users = db.getUsers();
    const uIndex = users.findIndex(u => u.id === activeUser.id);
    if (uIndex === -1) throw new Error('User not found');
    
    let cost = 0;
    if (tier === 'pro') cost = 250.00;
    else if (tier === 'ultra_pro') cost = 349.00;
    
    if (users[uIndex].balance < cost) {
        throw new Error('Insufficient balance to pay for subscription');
    }
    
    users[uIndex].balance -= cost;
    users[uIndex].tier = tier;
    db.saveUsers(users);
    
    return { success: true, tier: users[uIndex].tier, balance: users[uIndex].balance };
}

export function renewSubscription(subscription, userId) {
    const MONTHS = 36;

    if (
      subscription.autoRenew &&
      subscription.status === "active" &&
      subscription.renewCount < MONTHS
    ) {
      // Charge ₹349 using your payment gateway
      if (userId) {
          const users = db.getUsers();
          const uIndex = users.findIndex(u => u.id === userId);
          if (uIndex !== -1) {
              if (users[uIndex].balance >= 349.00) {
                  users[uIndex].balance -= 349.00;
                  db.saveUsers(users);
              } else {
                  throw new Error('Insufficient balance to renew subscription');
              }
          }
      }
      // Extend expiry by one month
      subscription.renewCount += 1;
      subscription.expiryDate = addOneMonth(subscription.expiryDate);
    }
    return subscription;
}

function addOneMonth(dateString) {
    const date = new Date(dateString || new Date());
    date.setMonth(date.getMonth() + 1);
    return date.toISOString().split('T')[0];
}

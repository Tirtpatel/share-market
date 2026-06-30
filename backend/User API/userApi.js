import { LocalDatabase } from '../../database/db.js';
import { getCurrentUser } from '../Authentication/auth.js';

const db = new LocalDatabase();

export function getUserProfile() {
    const user = getCurrentUser();
    if (!user) throw new Error('Unauthorized');
    return user;
}

export function addFunds(amount) {
    const activeUser = getCurrentUser();
    if (!activeUser) throw new Error('Unauthorized');
    
    const users = db.getUsers();
    const userIndex = users.findIndex(u => u.id === activeUser.id);
    if (userIndex === -1) throw new Error('User not found');
    
    users[userIndex].balance += Number(amount);
    db.saveUsers(users);
    
    return { success: true, balance: users[userIndex].balance };
}

export function deductFunds(amount) {
    const activeUser = getCurrentUser();
    if (!activeUser) throw new Error('Unauthorized');
    
    const users = db.getUsers();
    const userIndex = users.findIndex(u => u.id === activeUser.id);
    if (userIndex === -1) throw new Error('User not found');
    
    if (users[userIndex].balance < amount) {
        throw new Error('Insufficient funds');
    }
    
    users[userIndex].balance -= Number(amount);
    db.saveUsers(users);
    
    return { success: true, balance: users[userIndex].balance };
}

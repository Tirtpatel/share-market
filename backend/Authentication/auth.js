import { LocalDatabase } from '../../database/db.js';

const db = new LocalDatabase();

export function login(email, password) {
    const users = db.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        throw new Error('Invalid email or password');
    }
    sessionStorage.setItem('active_user_id', user.id);
    return { success: true, user: { id: user.id, email: user.email, name: user.name, tier: user.tier } };
}

export function register(name, email, password) {
    const users = db.getUsers();
    if (users.some(u => u.email === email)) {
        throw new Error('User already exists');
    }
    
    const newUser = {
        id: 'usr-' + Math.random().toString(36).substr(2, 9),
        name,
        email,
        password,
        balance: 50000.00, // starting demo balance
        tier: 'free'
    };
    
    users.push(newUser);
    db.saveUsers(users);
    
    sessionStorage.setItem('active_user_id', newUser.id);
    return { success: true, user: { id: newUser.id, email: newUser.email, name: newUser.name, tier: newUser.tier } };
}

export function getCurrentUser() {
    const userId = sessionStorage.getItem('active_user_id');
    if (!userId) return null;
    
    const users = db.getUsers();
    const user = users.find(u => u.id === userId);
    if (!user) return null;
    
    return {
        id: user.id,
        email: user.email,
        name: user.name,
        balance: user.balance,
        tier: user.tier
    };
}

export function logout() {
    sessionStorage.removeItem('active_user_id');
    return { success: true };
}

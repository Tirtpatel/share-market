import { login, register, getCurrentUser } from '../../backend/Authentication/auth.js';

export function renderLogin(container, onAuthChange) {
    const user = getCurrentUser();
    if (user) {
        // Already logged in, redirect
        window.location.hash = '#dashboard';
        return;
    }

    let isLoginMode = true;

    function updateForm() {
        container.innerHTML = `
            <div class="auth-container">
                <div class="auth-form-card">
                    <h2>${isLoginMode ? 'Welcome Back' : 'Create Account'}</h2>
                    <p>${isLoginMode ? 'Access your AI-powered trading workspace' : 'Start tracking and simulating transactions today'}</p>
                    
                    <div id="authError" style="color: var(--color-down); background: var(--color-down-glow); border: 1px solid var(--color-down); padding: 12px; border-radius: 8px; margin-bottom: 20px; font-size: 0.85rem; display: none;"></div>

                    <form id="authForm">
                        ${!isLoginMode ? `
                        <div class="form-group">
                            <label>Name</label>
                            <input type="text" id="authName" placeholder="Enter your name" required>
                        </div>
                        ` : ''}
                        
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" id="authEmail" placeholder="you@example.com" value="admin@stockai.com" required>
                        </div>
                        
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" id="authPassword" placeholder="••••••••" value="password123" required>
                        </div>
                        
                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px; height: 45px;">
                            ${isLoginMode ? 'Sign In' : 'Sign Up'}
                        </button>
                    </form>
                    
                    <div class="auth-toggle">
                        ${isLoginMode ? `
                            Don't have an account? <a href="#" id="toggleAuthMode">Sign up free</a>
                        ` : `
                            Already have an account? <a href="#" id="toggleAuthMode">Sign in</a>
                        `}
                    </div>
                </div>
            </div>
        `;

        // Bind events
        document.getElementById('toggleAuthMode').addEventListener('click', (e) => {
            e.preventDefault();
            isLoginMode = !isLoginMode;
            updateForm();
        });

        document.getElementById('authForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('authEmail').value;
            const password = document.getElementById('authPassword').value;
            const errorBox = document.getElementById('authError');

            try {
                if (isLoginMode) {
                    const res = login(email, password);
                    if (res.success) {
                        onAuthChange();
                        window.location.hash = '#dashboard';
                    }
                } else {
                    const name = document.getElementById('authName').value;
                    const res = register(name, email, password);
                    if (res.success) {
                        onAuthChange();
                        window.location.hash = '#dashboard';
                    }
                }
            } catch (err) {
                errorBox.textContent = err.message;
                errorBox.style.display = 'block';
            }
        });
    }

    updateForm();
}

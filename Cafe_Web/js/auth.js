// Authentication System for Namrata's Cafe

class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Check if user is logged in
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
    }

    // Simple hash function (for demo purposes only)
    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash.toString();
    }

    // Register new user
    register(name, email, password) {
        // Get existing users
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        // Check if email already exists
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }

        // Validate inputs
        if (!name || !email || !password) {
            return { success: false, message: 'All fields are required' };
        }

        if (password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name,
            email,
            password: this.hashPassword(password),
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        return { success: true, message: 'Registration successful!' };
    }

    // Login user
    login(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === this.hashPassword(password));

        if (user) {
            // Don't store password in current user
            const { password: _, ...userWithoutPassword } = user;
            this.currentUser = userWithoutPassword;
            localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
            return { success: true, message: 'Login successful!', user: userWithoutPassword };
        }

        return { success: false, message: 'Invalid email or password' };
    }

    // Logout user
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        return { success: true, message: 'Logged out successfully' };
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.currentUser !== null;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Password recovery (simulated)
    recoverPassword(email) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email);

        if (user) {
            // In a real app, this would send an email
            return {
                success: true,
                message: 'Password recovery email sent! (Check console for demo password)'
            };
        }

        return { success: false, message: 'Email not found' };
    }

    // Update user profile
    updateProfile(updates) {
        if (!this.currentUser) {
            return { success: false, message: 'Not logged in' };
        }

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === this.currentUser.id);

        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updates };
            localStorage.setItem('users', JSON.stringify(users));

            const { password: _, ...userWithoutPassword } = users[userIndex];
            this.currentUser = userWithoutPassword;
            localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));

            return { success: true, message: 'Profile updated successfully' };
        }

        return { success: false, message: 'User not found' };
    }
}

// Create global auth instance
const auth = new AuthSystem();

// Protect pages that require authentication
function requireAuth() {
    if (!auth.isLoggedIn()) {
        window.location.href = 'login.html';
    }
}

// Redirect if already logged in
function redirectIfLoggedIn() {
    if (auth.isLoggedIn()) {
        window.location.href = 'dashboard.html';
    }
}

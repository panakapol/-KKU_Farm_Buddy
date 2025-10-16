document.addEventListener('DOMContentLoaded', function() {
    const loginFormContainer = document.getElementById('login-form-container');
    const registerFormContainer = document.getElementById('register-form-container');
    const showRegisterLink = document.getElementById('show-register');
    const showLoginLink = document.getElementById('show-login');
    const loginForm = document.getElementById('kku-login-form');
    const registerForm = document.getElementById('kku-register-form');

    // --- Mock Database using localStorage ---
    const db = {
        getUsers: () => JSON.parse(localStorage.getItem('kku_farm_users')) || [],
        saveUser: (newUser) => {
            const users = db.getUsers();
            users.push(newUser);
            localStorage.setItem('kku_farm_users', JSON.stringify(users));
        },
        findUser: (email) => db.getUsers().find(user => user.email === email)
    };

    // --- Redirect if already logged in ---
    if (sessionStorage.getItem('loggedInUser')) {
        window.location.href = 'dashboard.html';
    }

    // --- Event Listeners for switching forms ---
    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginFormContainer.classList.remove('active');
        registerFormContainer.classList.add('active');
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        registerFormContainer.classList.remove('active');
        loginFormContainer.classList.add('active');
    });

    // --- Handle Login ---
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorEl = document.getElementById('login-error-message');
        const btn = this.querySelector('.submit-btn');

        handleLoading(btn, true);
        clearError(errorEl);

        setTimeout(() => { // Simulate server delay
            const user = db.findUser(email);

            if (user && user.password === password) {
                sessionStorage.setItem('loggedInUser', JSON.stringify(user));
                window.location.href = 'dashboard.html';
            } else {
                showError(errorEl, 'อีเมลหรือรหัสผ่านไม่ถูกต้อง');
                handleLoading(btn, false);
            }
        }, 1500);
    });

    // --- Handle Registration ---
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('register-username').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const errorEl = document.getElementById('register-error-message');
        const btn = this.querySelector('.submit-btn');
        
        clearError(errorEl);

        if (!email.toLowerCase().endsWith('@kkumail.com')) {
            return showError(errorEl, 'ต้องใช้อีเมลของมหาวิทยาลัย (@kkumail.com) เท่านั้น');
        }
        if (password.length < 6) {
            return showError(errorEl, 'รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร');
        }
        if (password !== confirmPassword) {
            return showError(errorEl, 'รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน');
        }
        if (db.findUser(email)) {
            return showError(errorEl, 'อีเมลนี้ถูกใช้งานแล้ว');
        }
        
        handleLoading(btn, true);

        setTimeout(() => { // Simulate server delay
            const newUser = { username, email, password };
            db.saveUser(newUser);

            sessionStorage.setItem('loggedInUser', JSON.stringify(newUser));
            window.location.href = 'dashboard.html';
        }, 2000);
    });

    // --- Helper Functions ---
    function showError(element, message) {
        element.textContent = message;
        element.style.display = 'block';
    }
    function clearError(element) {
        element.style.display = 'none';
    }
    function handleLoading(button, isLoading) {
        button.disabled = isLoading;
        button.classList.toggle('loading', isLoading);
    }
});